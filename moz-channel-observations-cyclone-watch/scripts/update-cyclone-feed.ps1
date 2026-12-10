[CmdletBinding()]
param(
  [string]$OutputPath = "data/cyclone-watch.json",
  [switch]$SelfTest
)

$ErrorActionPreference = "Stop"
$FeedUrl = "https://inam.gov.mz/api/cap/rss.xml"
$MaxItems = 30
$CyclonePattern = '(?i)\b(?:ciclone\w*|cyclon\w*|tropical\s+(?:storm|depression|cyclone)|depressao\s+tropical|tempete\s+tropicale|hurricane|furacao|storm\s+surge)\b'

function Get-DirectChildElements {
  param(
    [System.Xml.XmlNode]$Node,
    [string]$Name
  )

  foreach ($child in $Node.ChildNodes) {
    if ($child.NodeType -eq [System.Xml.XmlNodeType]::Element -and $child.LocalName -eq $Name) {
      $child
    }
  }
}

function Get-DirectChildText {
  param(
    [System.Xml.XmlNode]$Node,
    [string]$Name
  )

  foreach ($child in $Node.ChildNodes) {
    if ($child.NodeType -eq [System.Xml.XmlNodeType]::Element -and $child.LocalName -eq $Name) {
      return $child.InnerText.Trim()
    }
  }
  return ""
}

function ConvertTo-UtcIso {
  param([DateTimeOffset]$Date)
  return $Date.ToUniversalTime().ToString("yyyy-MM-dd'T'HH:mm:ss'Z'", [Globalization.CultureInfo]::InvariantCulture)
}

function ConvertFrom-CapDate {
  param([string]$Value)
  if ([string]::IsNullOrWhiteSpace($Value)) { return $null }
  try {
    return [DateTimeOffset]::Parse($Value, [Globalization.CultureInfo]::InvariantCulture).ToUniversalTime()
  } catch {
    return $null
  }
}

function Test-SafeInamUrl {
  param(
    [string]$Value,
    [switch]$CapOnly
  )
  if ([string]::IsNullOrWhiteSpace($Value)) { return $false }
  try {
    $url = [Uri]$Value
  } catch {
    return $false
  }
  if ($url.Scheme -ne "https" -or $url.Host -ne "inam.gov.mz") { return $false }
  if ($CapOnly) { return $url.AbsolutePath.StartsWith("/api/cap/", [StringComparison]::Ordinal) }
  return $url.AbsolutePath.StartsWith("/api/cap/", [StringComparison]::Ordinal) -or
    $url.AbsolutePath.StartsWith("/alertas/", [StringComparison]::Ordinal)
}

function ConvertFrom-CapAlert {
  param(
    [string]$XmlText,
    [DateTimeOffset]$Now,
    [string]$RssTitle,
    [string]$CapUrl
  )

  if ($XmlText -match '(?i)<!DOCTYPE') { throw "CAP XML must not contain a document type." }
  $document = New-Object System.Xml.XmlDocument
  $document.XmlResolver = $null
  $document.LoadXml($XmlText)
  $root = $document.DocumentElement
  $status = Get-DirectChildText $root "status"
  $messageType = Get-DirectChildText $root "msgType"
  $sender = Get-DirectChildText $root "sender"
  $identifier = Get-DirectChildText $root "identifier"
  $references = @()
  $referenceText = Get-DirectChildText $root "references"
  foreach ($reference in ($referenceText -split '\s+')) {
    $parts = $reference.Split(',')
    if ($parts.Count -ge 2 -and $parts[0] -and $parts[1]) {
      $references += ($parts[0] + "|" + $parts[1])
    }
  }

  $result = [ordered]@{
    alert = $null
    references = @($references)
    message_type = $messageType
    status = $status
  }
  if ($status -ne "Actual" -or $messageType -notin @("Alert", "Update")) {
    return [pscustomobject]$result
  }

  foreach ($info in @(Get-DirectChildElements $root "info")) {
    $event = Get-DirectChildText $info "event"
    $headline = Get-DirectChildText $info "headline"
    $description = Get-DirectChildText $info "description"
    $searchText = @($RssTitle, $event, $headline, $description) -join " "
    if ($searchText -notmatch $CyclonePattern) { continue }

    $expires = ConvertFrom-CapDate (Get-DirectChildText $info "expires")
    if (-not $expires -or $expires -le $Now.ToUniversalTime()) { continue }

    $effective = ConvertFrom-CapDate (Get-DirectChildText $info "effective")
    $onset = ConvertFrom-CapDate (Get-DirectChildText $info "onset")
    $sent = ConvertFrom-CapDate (Get-DirectChildText $root "sent")
    $webUrl = Get-DirectChildText $info "web"
    if (-not (Test-SafeInamUrl $webUrl)) { $webUrl = $CapUrl }
    $effectiveIso = $null
    $onsetIso = $null
    $sentIso = $null
    if ($effective) { $effectiveIso = ConvertTo-UtcIso $effective }
    if ($onset) { $onsetIso = ConvertTo-UtcIso $onset }
    if ($sent) { $sentIso = ConvertTo-UtcIso $sent }

    $areas = @()
    foreach ($area in @(Get-DirectChildElements $info "area")) {
      $areaName = Get-DirectChildText $area "areaDesc"
      if ($areaName -and $areaName -notin $areas) { $areas += $areaName }
    }

    if ([string]::IsNullOrWhiteSpace($headline)) { $headline = $RssTitle }
    $result.alert = [pscustomobject]@{
      title = $RssTitle
      event = $event
      headline = $headline
      description = $description
      severity = Get-DirectChildText $info "severity"
      urgency = Get-DirectChildText $info "urgency"
      certainty = Get-DirectChildText $info "certainty"
      areas = @($areas | Select-Object -First 8)
      sent = $sentIso
      effective = $effectiveIso
      onset = $onsetIso
      expires = ConvertTo-UtcIso $expires
      web_url = $webUrl
      sender = $sender
      identifier = $identifier
    }
    break
  }
  return [pscustomobject]$result
}

function Invoke-InamRequest {
  param([string]$Url)
  $response = Invoke-WebRequest -Uri $Url -Method Get -UseBasicParsing -TimeoutSec 30 -Headers @{
    "User-Agent" = "Marineink-Cyclone-Watch/1.0"
    "Accept" = "application/rss+xml, application/xml, text/xml"
  }
  return $response.Content
}

function New-CycloneSnapshot {
  param(
    [DateTimeOffset]$Now,
    [scriptblock]$Fetcher
  )

  $feedXml = & $Fetcher $FeedUrl
  if ($feedXml -match '(?i)<!DOCTYPE') { throw "INAM RSS must not contain a document type." }
  $feedDocument = New-Object System.Xml.XmlDocument
  $feedDocument.XmlResolver = $null
  $feedDocument.LoadXml($feedXml)
  $channel = @(Get-DirectChildElements $feedDocument.DocumentElement "channel") | Select-Object -First 1
  if (-not $channel) { throw "INAM RSS response has no channel element." }

  $feedUpdated = ConvertFrom-CapDate (Get-DirectChildText $channel "lastBuildDate")
  $items = @(Get-DirectChildElements $channel "item")
  $warnings = New-Object System.Collections.Generic.List[string]
  if ($items.Count -gt $MaxItems) {
    $warnings.Add("Only the newest $MaxItems feed entries were checked.")
  }
  $itemsToReview = @($items | Select-Object -First $MaxItems)
  $candidates = @{}
  $cancelled = @{}
  $reviewedCount = 0

  foreach ($item in $itemsToReview) {
    $title = Get-DirectChildText $item "title"
    $capUrl = Get-DirectChildText $item "link"
    if (-not (Test-SafeInamUrl $capUrl -CapOnly)) {
      $warnings.Add("An RSS entry had an invalid CAP URL.")
      continue
    }

    try {
      $capXml = & $Fetcher $capUrl
      if ($capXml.Length -gt 3000000) { throw "CAP document exceeded the size limit." }
      $parsed = ConvertFrom-CapAlert -XmlText $capXml -Now $Now -RssTitle $title -CapUrl $capUrl
      $reviewedCount++
      if ($parsed.status -eq "Actual" -and $parsed.message_type -in @("Update", "Cancel")) {
        foreach ($reference in $parsed.references) { $cancelled[$reference] = $true }
      }
      if ($parsed.alert) {
        $key = $parsed.alert.sender + "|" + $parsed.alert.identifier
        $candidates[$key] = $parsed.alert
      }
    } catch {
      $warnings.Add("At least one INAM CAP entry could not be verified.")
      Write-Warning $_.Exception.Message
    }
  }

  foreach ($key in @($cancelled.Keys)) { $candidates.Remove($key) }
  $alerts = @($candidates.Values | Sort-Object sent -Descending)
  $status = "ok"
  if ($warnings.Count -gt 0) { $status = "partial" }
  $feedUpdatedIso = $null
  if ($feedUpdated) { $feedUpdatedIso = ConvertTo-UtcIso $feedUpdated }
  return [pscustomobject][ordered]@{
    schema_version = 1
    status = $status
    fetched_at = ConvertTo-UtcIso $Now
    feed_updated_at = $feedUpdatedIso
    source = "INAM CAP RSS"
    source_url = $FeedUrl
    items_reviewed = $reviewedCount
    items_total = $items.Count
    warnings = @($warnings.ToArray())
    alerts = @($alerts | Select-Object -First 20)
  }
}

function Invoke-SelfTest {
  $now = [DateTimeOffset]::Parse("2026-12-07T05:00:00Z")
  $activeXml = @'
<cap:alert xmlns:cap="urn:oasis:names:tc:emergency:cap:1.2"><cap:identifier>storm-1</cap:identifier><cap:sender>mozmet@inam.gov.mz</cap:sender><cap:sent>2026-12-07T04:00:00Z</cap:sent><cap:status>Actual</cap:status><cap:msgType>Alert</cap:msgType><cap:scope>Public</cap:scope><cap:info><cap:event>Ciclone Tropical</cap:event><cap:headline>Aviso de ciclone</cap:headline><cap:description>Ventos fortes associados a ciclone.</cap:description><cap:severity>Severe</cap:severity><cap:urgency>Immediate</cap:urgency><cap:certainty>Likely</cap:certainty><cap:expires>2026-12-07T10:00:00Z</cap:expires><cap:web>https://inam.gov.mz/alertas/ciclone/</cap:web><cap:area><cap:areaDesc>Inhambane</cap:areaDesc></cap:area></cap:info></cap:alert>
'@
  $active = ConvertFrom-CapAlert -XmlText $activeXml -Now $now -RssTitle "Cyclone notice" -CapUrl "https://inam.gov.mz/api/cap/test.xml"
  if (-not $active.alert -or $active.alert.event -ne "Ciclone Tropical") {
    throw "Self-test failed: an active cyclone CAP alert was not recognized."
  }

  $expiredXml = $activeXml.Replace("2026-12-07T10:00:00Z", "2026-12-07T04:00:00Z")
  $expired = ConvertFrom-CapAlert -XmlText $expiredXml -Now $now -RssTitle "Cyclone notice" -CapUrl "https://inam.gov.mz/api/cap/test.xml"
  if ($expired.alert) { throw "Self-test failed: an expired CAP alert was retained." }

  $rainXml = $activeXml.Replace("Ciclone Tropical", "Chuva moderada").Replace("Aviso de ciclone", "Aviso de chuva").Replace("associados a ciclone", "associados a chuva")
  $rain = ConvertFrom-CapAlert -XmlText $rainXml -Now $now -RssTitle "Rain notice" -CapUrl "https://inam.gov.mz/api/cap/test.xml"
  if ($rain.alert) { throw "Self-test failed: a non-cyclone CAP alert was classified as a cyclone." }

  $cancelXml = @'
<cap:alert xmlns:cap="urn:oasis:names:tc:emergency:cap:1.2"><cap:identifier>cancel-1</cap:identifier><cap:sender>mozmet@inam.gov.mz</cap:sender><cap:sent>2026-12-07T04:30:00Z</cap:sent><cap:status>Actual</cap:status><cap:msgType>Cancel</cap:msgType><cap:scope>Public</cap:scope><cap:references>mozmet@inam.gov.mz,storm-1,2026-12-07T04:00:00Z</cap:references></cap:alert>
'@
  $cancel = ConvertFrom-CapAlert -XmlText $cancelXml -Now $now -RssTitle "Cancel notice" -CapUrl "https://inam.gov.mz/api/cap/test.xml"
  if ($cancel.references -notcontains "mozmet@inam.gov.mz|storm-1") {
    throw "Self-test failed: CAP cancellation references were not parsed."
  }
  Write-Output "Cyclone feed self-tests passed."
}

if ($SelfTest) {
  Invoke-SelfTest
  return
}

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$snapshot = New-CycloneSnapshot -Now ([DateTimeOffset]::UtcNow) -Fetcher { param($url) Invoke-InamRequest $url }
$json = ConvertTo-Json -InputObject $snapshot -Depth 8
$repoRoot = Split-Path $PSScriptRoot -Parent
$resolvedOutputPath = if ([IO.Path]::IsPathRooted($OutputPath)) { $OutputPath } else { Join-Path $repoRoot $OutputPath }
$outputDirectory = Split-Path $resolvedOutputPath -Parent
if (-not (Test-Path -LiteralPath $outputDirectory)) {
  New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
}
$encoding = [System.Text.UTF8Encoding]::new($false)
[IO.File]::WriteAllText($resolvedOutputPath, $json + [Environment]::NewLine, $encoding)
Write-Output ("INAM feed checked: {0} entries reviewed, {1} active cyclone alert(s), status={2}." -f $snapshot.items_reviewed, $snapshot.alerts.Count, $snapshot.status)
