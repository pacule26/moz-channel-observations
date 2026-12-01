const translations = {
  en: {
    navHome: "Home", navAbout: "About", navResearch: "Research", navSources: "Data sources", navWorkspace: "Workspace", navContact: "Submit data",
    heroEyebrow: "MARINE SCIENCE · OCEAN DATA · COASTAL INSIGHT", heroTitle: "Making ocean data<br><em>matter for coasts.</em>",
    heroLead: "I’m João Pacule — an Oceanography MSc student and Marine Geology graduate exploring the ocean through real, well-documented data.",
    credentialMSc: "MSc student · Oceanography", credentialBSc: "BSc · Marine Geology", heroCta: "Explore my research", heroMore: "Meet João",
    visualLive: "OCEAN OBSERVATION", visualCaption: "From observations to insight", visualChip: "Mozambique Channel", heroBottom: "INDEPENDENT RESEARCH · MOZAMBIQUE", scrollHint: "SCROLL TO EXPLORE ↓",
    aboutLabel: "ABOUT", aboutTitle: "Curiosity guided<br>by evidence.",
    aboutLead: "I’m João Pacule, currently pursuing a Master’s degree in Oceanography, with a Bachelor’s degree in Marine Geology.",
    aboutText: "Marineink Service is my space to share processed ocean and coastal data as clear, reproducible analyses. I work with satellite observations, geospatial tools and marine datasets to explore questions relevant to Mozambique’s coasts.",
    researchLabel: "RESEARCH & ANALYSIS", researchTitle: "Evidence from the ocean.", researchIntro: "Published analyses, with their methods, source datasets and visual results.",
    emptyTitle: "Research is being prepared.", emptyText: "Published analyses will appear here with their data sources, methods, charts and files.",
    sourcesLabel: "DATA SOURCES", sourcesTitle: "Start with trusted data.", sourcesIntro: "Explore these portals to find, download and cite datasets for your own analysis.",
    sourceCds: "ERA5 reanalysis and climate variables. Review the licence and cite the dataset.",
    sourceNasa: "Earth-observation data access and account management for NASA datasets.",
    sourceMarine: "Marine observations and model products for physical and biogeochemical analysis.",
    sourceUsgs: "Search and download satellite imagery and geospatial datasets.",
    sourceNote: "Some portals require an account. Always record the product name, version, time period, access date and licence with your analysis.",
    workflowLabel: "FROM DATA TO INSIGHT", workflowTitle: "A clear trail from<br>source to result.",
    stepOneTitle: "Source", stepOneText: "Choose and cite an authoritative dataset.",
    stepTwoTitle: "Process", stepTwoText: "Document methods, variables and time range.",
    stepThreeTitle: "Interpret", stepThreeText: "Explain the finding, uncertainty and limitations.",
    stepFourTitle: "Share", stepFourText: "Publish charts, maps, tables and supporting files.",
    workspaceLabel: "RESEARCH WORKSPACE", workspaceTitle: "Your next analysis<br>starts here.",
    workspaceIntro: "Sign in to add a bilingual analysis and upload processed figures, maps, tables or supporting data files.",
    privacyNote: "Only the site owner can sign in. Files attached to a published analysis are publicly accessible. Do not upload private or restricted data.",
    backendMissing: "The upload workspace needs Supabase configuration. See the setup guide in the public repository.",
    backendReady: "Supabase is connected. Sign in with the owner account to manage analyses.",
    backendLibraryMissing: "The Supabase client could not load. Check your internet connection and reload the page.",
    backendConfigInvalid: "Supabase configuration is invalid: ",
    loginTitle: "Owner sign in", emailLabel: "Email", passwordLabel: "Password", loginButton: "Sign in securely",
    editorTitle: "Analysis editor", signOut: "Sign out", formBasics: "Analysis details",
    titleEn: "Title (English)", titlePt: "Title (Português)", periodLabel: "Period", locationLabel: "Study area",
    summaryEn: "Summary (English)", summaryPt: "Summary (Português)", questionEn: "Research question (English)", questionPt: "Research question (Português)",
    methodsEn: "Data and methods (English)", methodsPt: "Data and methods (Português)", resultsEn: "Findings (English)", resultsPt: "Findings (Português)",
    sourceNameLabel: "Dataset / product", sourceUrlLabel: "Dataset URL", filesLabel: "Figures, maps, tables and supporting files",
    filesHint: "Up to 8 files, 50 MB each. Attachments are public when uploaded; use only data you are allowed to share.",
    statusLabel: "Visibility", draftOption: "Draft", publishedOption: "Publish publicly", saveAnalysis: "Save analysis",
    cancelEdit: "Cancel edit", myAnalyses: "My analyses", footerCredentials: "MSc student in Oceanography · BSc in Marine Geology", existingFiles: "Existing attachments are kept when you save this analysis.",
    loginRequired: "Connect Supabase and sign in to manage your work.", signedInAs: "Signed in as ",
    statusDraft: "Draft", statusPublished: "Published", edit: "Edit", remove: "Delete", confirmDelete: "Delete this analysis and its uploaded files?",
    questionLabel: "Research question", methodsLabel: "Data and methods", findingsLabel: "Findings",
    sourcePrefix: "Dataset: ", periodPrefix: "Period: ", locationPrefix: "Study area: ", attachmentsLabel: "Files and figures",
    saveSuccess: "Analysis saved.", deleteSuccess: "Analysis and files deleted.", noOwnerRows: "No analyses in your workspace yet.",
    loginError: "Sign-in failed: ", loadError: "Could not load analyses: ", saveError: "Could not save analysis: ",
    deleteError: "Could not delete analysis: ", fileLimitError: "Choose no more than 8 files, including files already attached.",
    fileTypeError: "One or more files have an unsupported file type.", fileSizeError: "Each file must be 50 MB or smaller.",
    secureUrlError: "The dataset link must use HTTPS.", chooseFilesError: "Please select a supported file before saving.",
    uploading: "Uploading files and saving analysis…", signInProgress: "Signing in…"
  },
  pt: {
    navHome: "Início", navAbout: "Sobre", navResearch: "Pesquisa", navSources: "Fontes de dados", navWorkspace: "Área de trabalho", navContact: "Enviar dados",
    heroEyebrow: "CIÊNCIA MARINHA · DADOS OCEÂNICOS · CONHECIMENTO COSTEIRO", heroTitle: "Dados oceânicos<br><em>ao serviço da costa.</em>",
    heroLead: "Sou João Pacule — estudante de mestrado em Oceanografia e licenciado em Geologia Marinha. Exploro o oceano com dados reais e bem documentados.",
    credentialMSc: "Mestrando · Oceanografia", credentialBSc: "Licenciado · Geologia Marinha", heroCta: "Explorar pesquisas", heroMore: "Conhecer João",
    visualLive: "OBSERVAÇÃO OCEÂNICA", visualCaption: "Da observação ao conhecimento", visualChip: "Canal de Moçambique", heroBottom: "PESQUISA INDEPENDENTE · MOÇAMBIQUE", scrollHint: "DESLIZE PARA EXPLORAR ↓",
    aboutLabel: "SOBRE", aboutTitle: "Curiosidade guiada<br>pela evidência.",
    aboutLead: "Sou João Pacule, atualmente estudante de mestrado em Oceanografia e licenciado em Geologia Marinha.",
    aboutText: "Marineink Service é o meu espaço para partilhar dados oceânicos e costeiros processados em análises claras e reproduzíveis. Trabalho com observações de satélite, ferramentas geoespaciais e conjuntos de dados marinhos para explorar questões relevantes para a costa de Moçambique.",
    researchLabel: "PESQUISA E ANÁLISE", researchTitle: "Evidências do oceano.", researchIntro: "Análises publicadas, com os respetivos métodos, fontes de dados e resultados visuais.",
    emptyTitle: "As análises estão a ser preparadas.", emptyText: "As análises publicadas aparecerão aqui com fontes de dados, métodos, gráficos e ficheiros.",
    sourcesLabel: "FONTES DE DADOS", sourcesTitle: "Começar com dados fiáveis.", sourcesIntro: "Explore estes portais para encontrar, descarregar e citar dados para as suas análises.",
    sourceCds: "Reanálise ERA5 e variáveis climáticas. Consulte a licença e cite o conjunto de dados.",
    sourceNasa: "Acesso a dados de observação da Terra e gestão de conta para conjuntos NASA.",
    sourceMarine: "Observações oceânicas e produtos de modelos para análise física e biogeoquímica.",
    sourceUsgs: "Pesquise e descarregue imagens de satélite e conjuntos de dados geoespaciais.",
    sourceNote: "Alguns portais exigem uma conta. Registe sempre o nome do produto, versão, período, data de acesso e licença.",
    workflowLabel: "DOS DADOS AO CONHECIMENTO", workflowTitle: "Um caminho claro<br>da fonte ao resultado.",
    stepOneTitle: "Fonte", stepOneText: "Escolher e citar um conjunto de dados fidedigno.",
    stepTwoTitle: "Processamento", stepTwoText: "Documentar métodos, variáveis e período.",
    stepThreeTitle: "Interpretação", stepThreeText: "Explicar resultados, incertezas e limitações.",
    stepFourTitle: "Partilha", stepFourText: "Publicar gráficos, mapas, tabelas e ficheiros de apoio.",
    workspaceLabel: "ÁREA DE PESQUISA", workspaceTitle: "A sua próxima análise<br>começa aqui.",
    workspaceIntro: "Inicie sessão para adicionar uma análise bilingue e carregar figuras, mapas, tabelas ou ficheiros de dados processados.",
    privacyNote: "Apenas o proprietário do site pode iniciar sessão. Ficheiros associados a análises publicadas ficam acessíveis publicamente. Não carregue dados privados ou restritos.",
    backendMissing: "A área de carregamento precisa de configuração do Supabase. Consulte o guia no repositório público.",
    backendReady: "Supabase ligado. Inicie sessão com a conta do proprietário para gerir análises.",
    backendLibraryMissing: "Não foi possível carregar o cliente Supabase. Verifique a ligação à internet e atualize a página.",
    backendConfigInvalid: "Configuração inválida do Supabase: ",
    loginTitle: "Acesso do proprietário", emailLabel: "Email", passwordLabel: "Palavra-passe", loginButton: "Iniciar sessão com segurança",
    editorTitle: "Editor de análises", signOut: "Terminar sessão", formBasics: "Detalhes da análise",
    titleEn: "Título (English)", titlePt: "Título (Português)", periodLabel: "Período", locationLabel: "Área de estudo",
    summaryEn: "Resumo (English)", summaryPt: "Resumo (Português)", questionEn: "Pergunta de investigação (English)", questionPt: "Pergunta de investigação (Português)",
    methodsEn: "Dados e métodos (English)", methodsPt: "Dados e métodos (Português)", resultsEn: "Resultados (English)", resultsPt: "Resultados (Português)",
    sourceNameLabel: "Conjunto de dados / produto", sourceUrlLabel: "URL dos dados", filesLabel: "Figuras, mapas, tabelas e ficheiros de apoio",
    filesHint: "Até 8 ficheiros, com 50 MB no máximo cada. Os anexos ficam públicos; carregue apenas dados que possa partilhar.",
    statusLabel: "Visibilidade", draftOption: "Rascunho", publishedOption: "Publicar publicamente", saveAnalysis: "Guardar análise",
    cancelEdit: "Cancelar edição", myAnalyses: "As minhas análises", footerCredentials: "Mestrando em Oceanografia · Licenciado em Geologia Marinha", existingFiles: "Os anexos existentes serão mantidos ao guardar esta análise.",
    loginRequired: "Ligue o Supabase e inicie sessão para gerir o seu trabalho.", signedInAs: "Sessão iniciada como ",
    statusDraft: "Rascunho", statusPublished: "Publicado", edit: "Editar", remove: "Apagar", confirmDelete: "Apagar esta análise e os ficheiros carregados?",
    questionLabel: "Pergunta de investigação", methodsLabel: "Dados e métodos", findingsLabel: "Resultados",
    sourcePrefix: "Dados: ", periodPrefix: "Período: ", locationPrefix: "Área de estudo: ", attachmentsLabel: "Ficheiros e figuras",
    saveSuccess: "Análise guardada.", deleteSuccess: "Análise e ficheiros apagados.", noOwnerRows: "Ainda não há análises na sua área.",
    loginError: "Falha ao iniciar sessão: ", loadError: "Não foi possível carregar as análises: ", saveError: "Não foi possível guardar a análise: ",
    deleteError: "Não foi possível apagar a análise: ", fileLimitError: "Escolha até 8 ficheiros, incluindo os anexos existentes.",
    fileTypeError: "Um ou mais ficheiros têm um formato não permitido.", fileSizeError: "Cada ficheiro deve ter no máximo 50 MB.",
    secureUrlError: "O link dos dados tem de usar HTTPS.", chooseFilesError: "Selecione um ficheiro permitido antes de guardar.",
    uploading: "A carregar ficheiros e a guardar a análise…", signInProgress: "A iniciar sessão…"
  }
};

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const languageButton = document.querySelector(".language-toggle");
let language = "en";
let client = null;
let session = null;
let backendProblem = "";
let backendProblemDetail = "";
let analysisBeingEdited = null;
let existingAssets = [];
let ownerRows = [];

const backendStatus = document.getElementById("backend-status");
const loginForm = document.getElementById("login-form");
const editor = document.getElementById("workspace-editor");
const publicList = document.getElementById("published-analyses");
const ownerList = document.getElementById("owner-analyses");
const analysisForm = document.getElementById("analysis-form");

function t(key) {
  return translations[language][key] || translations.en[key] || key;
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = t(element.dataset.i18n);
    if (element.tagName === "H1" || element.tagName === "H2") element.innerHTML = value;
    else element.textContent = value;
  });
  languageButton.textContent = language === "en" ? "PT" : "EN";
  languageButton.setAttribute("aria-label", language === "en" ? "Mudar para português" : "Switch to English");
  menuButton.setAttribute("aria-label", language === "en" ? "Open menu" : "Abrir menu");
  updateBackendStatus();
  renderPublicAnalyses();
  renderOwnerAnalyses();
}

function updateBackendStatus() {
  if (backendProblem === "library") {
    backendStatus.textContent = t("backendLibraryMissing");
  } else if (backendProblem === "config") {
    backendStatus.textContent = t("backendConfigInvalid") + backendProblemDetail;
  } else if (!client) {
    backendStatus.textContent = t("backendMissing");
  } else {
    backendStatus.textContent = t("backendReady");
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function emptyPublicState(title = t("emptyTitle"), text = t("emptyText")) {
  const state = makeElement("div", "empty-state");
  state.append(makeElement("span", "empty-icon", "↗"), makeElement("h3", "", title), makeElement("p", "", text));
  publicList.replaceChildren(state);
}

function activeText(row, englishField, portugueseField) {
  if (language === "pt") return row[portugueseField] || row[englishField] || "";
  return row[englishField] || row[portugueseField] || "";
}

function addMeta(meta, prefix, value) {
  if (!value) return;
  meta.append(makeElement("span", "", prefix + value));
}

function renderAssets(container, assets) {
  if (!Array.isArray(assets) || !assets.length) return;
  const section = makeElement("div", "analysis-assets");
  assets.forEach(asset => {
    if (!asset || typeof asset.url !== "string" || !/^https:\/\//i.test(asset.url)) return;
    if (asset.type && asset.type.startsWith("image/") && asset.type !== "image/tiff") {
      const link = document.createElement("a");
      link.href = asset.url;
      link.target = "_blank";
      link.rel = "noopener";
      const image = document.createElement("img");
      image.src = asset.url;
      image.alt = asset.name || "Analysis figure";
      image.loading = "lazy";
      link.append(image);
      section.append(link);
    } else {
      const link = makeElement("a", "asset-link", "↓ " + (asset.name || "Download file"));
      link.href = asset.url;
      link.target = "_blank";
      link.rel = "noopener";
      section.append(link);
    }
  });
  if (section.childElementCount) {
    container.append(makeElement("h4", "", t("attachmentsLabel")), section);
  }
}

function renderPublicAnalyses(rows = []) {
  if (!publicList) return;
  if (!rows.length) {
    emptyPublicState();
    return;
  }

  const cards = rows.map(row => {
    const card = makeElement("article", "analysis-card");
    const body = makeElement("div", "analysis-card-body");
    const meta = makeElement("div", "analysis-card-meta");
    addMeta(meta, t("periodPrefix"), row.period);
    addMeta(meta, t("locationPrefix"), row.location);
    const title = makeElement("h3", "", activeText(row, "title_en", "title_pt"));
    body.append(meta, title);

    const summary = activeText(row, "summary_en", "summary_pt");
    if (summary) body.append(makeElement("p", "", summary));

    const question = activeText(row, "question_en", "question_pt");
    if (question) {
      const questionBlock = makeElement("p", "analysis-methods");
      const label = makeElement("strong", "", t("questionLabel") + ": ");
      questionBlock.append(label, document.createTextNode(question));
      body.append(questionBlock);
    }

    const findings = activeText(row, "results_en", "results_pt");
    if (findings) {
      const resultBlock = makeElement("p", "");
      resultBlock.append(makeElement("strong", "", t("findingsLabel") + ": "), document.createTextNode(findings));
      body.append(resultBlock);
    }

    const methods = activeText(row, "methods_en", "methods_pt");
    if (methods) {
      const methodBlock = makeElement("p", "analysis-methods");
      methodBlock.append(makeElement("strong", "", t("methodsLabel") + ": "), document.createTextNode(methods));
      body.append(methodBlock);
    }

    const sourceUrl = typeof row.source_url === "string" && /^https:\/\//i.test(row.source_url) ? row.source_url : "";
    if (sourceUrl) {
      const source = makeElement("a", "source-citation", t("sourcePrefix") + (row.source_name || sourceUrl) + " ↗");
      source.href = sourceUrl;
      source.target = "_blank";
      source.rel = "noopener";
      body.append(source);
    }
    renderAssets(body, row.assets);
    card.append(body);
    return card;
  });
  publicList.replaceChildren(...cards);
}

function renderOwnerAnalyses() {
  if (!ownerList) return;
  if (!ownerRows.length) {
    ownerList.replaceChildren(makeElement("p", "form-feedback", t("noOwnerRows")));
    return;
  }

  const rows = ownerRows.map(row => {
    const item = makeElement("div", "owner-analysis");
    const details = makeElement("div");
    details.append(
      makeElement("strong", "", activeText(row, "title_en", "title_pt")),
      makeElement("small", "", row.status === "published" ? t("statusPublished") : t("statusDraft"))
    );
    const actions = makeElement("div", "owner-actions");
    const edit = makeElement("button", "", t("edit"));
    edit.type = "button";
    edit.addEventListener("click", () => startEdit(row));
    const remove = makeElement("button", "", t("remove"));
    remove.type = "button";
    remove.addEventListener("click", () => deleteAnalysis(row));
    actions.append(edit, remove);
    item.append(details, actions);
    return item;
  });
  ownerList.replaceChildren(...rows);
}

async function loadPublishedAnalyses() {
  if (!client) return;
  const { data, error } = await client
    .from("analyses")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });
  if (error) {
    emptyPublicState(t("loadError"), error.message);
    return;
  }
  renderPublicAnalyses(data || []);
}

async function loadOwnerAnalyses() {
  if (!client || !session) return;
  const { data, error } = await client
    .from("analyses")
    .select("*")
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false });
  if (error) {
    ownerList.replaceChildren(makeElement("p", "form-feedback error", t("loadError") + error.message));
    return;
  }
  ownerRows = data || [];
  renderOwnerAnalyses();
}

function setFeedback(elementId, message, isError = false) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function updateWorkspace() {
  const signedIn = Boolean(session);
  loginForm.hidden = signedIn;
  editor.hidden = !signedIn;
  if (signedIn) {
    document.getElementById("signed-in-user").textContent = t("signedInAs") + session.user.email;
    loadOwnerAnalyses();
  } else {
    ownerRows = [];
    renderOwnerAnalyses();
  }
}

function resetAnalysisForm() {
  analysisBeingEdited = null;
  existingAssets = [];
  analysisForm.reset();
  document.getElementById("analysis-id").value = "";
  document.getElementById("cancel-edit").hidden = true;
  document.getElementById("existing-files").hidden = true;
  document.getElementById("existing-files").textContent = "";
}

function startEdit(row) {
  analysisBeingEdited = row;
  existingAssets = Array.isArray(row.assets) ? row.assets : [];
  document.getElementById("analysis-id").value = row.id;
  document.getElementById("title-en").value = row.title_en || "";
  document.getElementById("title-pt").value = row.title_pt || "";
  document.getElementById("period").value = row.period || "";
  document.getElementById("location").value = row.location || "";
  document.getElementById("summary-en").value = row.summary_en || "";
  document.getElementById("summary-pt").value = row.summary_pt || "";
  document.getElementById("question-en").value = row.question_en || "";
  document.getElementById("question-pt").value = row.question_pt || "";
  document.getElementById("methods-en").value = row.methods_en || "";
  document.getElementById("methods-pt").value = row.methods_pt || "";
  document.getElementById("results-en").value = row.results_en || "";
  document.getElementById("results-pt").value = row.results_pt || "";
  document.getElementById("source-name").value = row.source_name || "";
  document.getElementById("source-url").value = row.source_url || "";
  document.getElementById("publish-status").value = row.status || "draft";
  const existingFiles = document.getElementById("existing-files");
  existingFiles.textContent = t("existingFiles") + (existingAssets.length ? ` (${existingAssets.length})` : "");
  existingFiles.hidden = existingAssets.length === 0;
  document.getElementById("cancel-edit").hidden = false;
  analysisForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

const allowedExtensions = new Set(["png", "jpg", "jpeg", "webp", "tif", "tiff", "pdf", "csv", "xlsx", "nc"]);

function validateFiles(files) {
  if (files.length + existingAssets.length > 8) return t("fileLimitError");
  for (const file of files) {
    const extension = file.name.split(".").pop().toLowerCase();
    if (!allowedExtensions.has(extension)) return t("fileTypeError");
    if (file.size > 50 * 1024 * 1024) return t("fileSizeError");
  }
  return "";
}

function safeFileName(name) {
  return name.normalize("NFKC").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "attachment";
}

function contentTypeFor(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  const types = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    tif: "image/tiff",
    tiff: "image/tiff",
    pdf: "application/pdf",
    csv: "text/csv",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    nc: "application/x-netcdf"
  };
  return types[extension] || file.type;
}

async function uploadFiles(files, analysisId) {
  const uploaded = [];
  for (const file of files) {
    const path = `${session.user.id}/${analysisId}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
    const { error } = await client.storage.from("analysis-assets").upload(path, file, {
      cacheControl: "3600",
      contentType: contentTypeFor(file),
      upsert: false
    });
    if (error) {
      if (uploaded.length) {
        const cleanup = await client.storage.from("analysis-assets").remove(uploaded.map(asset => asset.path));
        if (cleanup.error) throw new Error(`${error.message}; uploaded-file cleanup also failed: ${cleanup.error.message}`);
      }
      throw error;
    }
    const { data } = client.storage.from("analysis-assets").getPublicUrl(path);
    uploaded.push({ name: file.name, type: contentTypeFor(file), path, url: data.publicUrl });
  }
  return uploaded;
}

async function deleteAnalysis(row) {
  if (!window.confirm(t("confirmDelete"))) return;
  setFeedback("editor-feedback", "");

  const paths = Array.isArray(row.assets) ? row.assets.map(asset => asset.path).filter(Boolean) : [];
  if (paths.length) {
    const { error: storageError } = await client.storage.from("analysis-assets").remove(paths);
    if (storageError) {
      setFeedback("editor-feedback", t("deleteError") + storageError.message, true);
      return;
    }
  }
  const { error } = await client.from("analyses").delete().eq("id", row.id).eq("user_id", session.user.id);
  if (error) {
    setFeedback("editor-feedback", t("deleteError") + error.message, true);
    return;
  }
  setFeedback("editor-feedback", t("deleteSuccess"));
  await Promise.all([loadOwnerAnalyses(), loadPublishedAnalyses()]);
}

function value(id) {
  return document.getElementById(id).value.trim();
}

async function saveAnalysis(event) {
  event.preventDefault();
  if (!client || !session) {
    setFeedback("editor-feedback", t("loginRequired"), true);
    return;
  }

  const sourceUrl = value("source-url");
  if (!/^https:\/\//i.test(sourceUrl)) {
    setFeedback("editor-feedback", t("secureUrlError"), true);
    return;
  }

  const files = Array.from(document.getElementById("analysis-files").files || []);
  const fileError = validateFiles(files);
  if (fileError) {
    setFeedback("editor-feedback", fileError, true);
    return;
  }

  const rowId = analysisBeingEdited?.id || crypto.randomUUID();
  const saveButton = analysisForm.querySelector('button[type="submit"]');
  saveButton.disabled = true;
  setFeedback("editor-feedback", t("uploading"));

  let newAssets = [];
  try {
    newAssets = await uploadFiles(files, rowId);
    const payload = {
      user_id: session.user.id,
      title_en: value("title-en"),
      title_pt: value("title-pt"),
      period: value("period") || null,
      location: value("location") || null,
      summary_en: value("summary-en"),
      summary_pt: value("summary-pt"),
      question_en: value("question-en") || null,
      question_pt: value("question-pt") || null,
      methods_en: value("methods-en"),
      methods_pt: value("methods-pt"),
      results_en: value("results-en"),
      results_pt: value("results-pt"),
      source_name: value("source-name"),
      source_url: sourceUrl,
      status: document.getElementById("publish-status").value,
      assets: [...existingAssets, ...newAssets],
      updated_at: new Date().toISOString()
    };

    const result = analysisBeingEdited
      ? await client.from("analyses").update(payload).eq("id", rowId).eq("user_id", session.user.id).select().single()
      : await client.from("analyses").insert({ ...payload, id: rowId }).select().single();
    if (result.error) {
      if (newAssets.length) {
        const cleanup = await client.storage.from("analysis-assets").remove(newAssets.map(asset => asset.path));
        if (cleanup.error) throw new Error(`${result.error.message}; uploaded-file cleanup also failed: ${cleanup.error.message}`);
      }
      throw result.error;
    }

    resetAnalysisForm();
    setFeedback("editor-feedback", t("saveSuccess"));
    await Promise.all([loadOwnerAnalyses(), loadPublishedAnalyses()]);
  } catch (error) {
    setFeedback("editor-feedback", t("saveError") + error.message, true);
  } finally {
    saveButton.disabled = false;
  }
}

function initializeBackend() {
  const projectUrl = window.MARINEINK_SUPABASE_URL;
  const publicKey = window.MARINEINK_SUPABASE_ANON_KEY;
  if (!projectUrl || !publicKey) return;
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    backendProblem = "library";
    return;
  }
  try {
    client = window.supabase.createClient(projectUrl, publicKey);
  } catch (error) {
    backendProblem = "config";
    backendProblemDetail = error.message;
  }
}

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
languageButton.addEventListener("click", () => setLanguage(language === "en" ? "pt" : "en"));
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!client) {
    setFeedback("login-feedback", t("loginRequired"), true);
    return;
  }
  const submitButton = loginForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  setFeedback("login-feedback", t("signInProgress"));
  const { data, error } = await client.auth.signInWithPassword({
    email: document.getElementById("login-email").value.trim(),
    password: document.getElementById("login-password").value
  });
  submitButton.disabled = false;
  if (error) {
    setFeedback("login-feedback", t("loginError") + error.message, true);
    return;
  }
  session = data.session;
  setFeedback("login-feedback", "");
  updateWorkspace();
});
document.getElementById("sign-out").addEventListener("click", async () => {
  const { error } = await client.auth.signOut();
  if (error) {
    setFeedback("editor-feedback", error.message, true);
    return;
  }
  session = null;
  updateWorkspace();
});
analysisForm.addEventListener("submit", saveAnalysis);
document.getElementById("cancel-edit").addEventListener("click", resetAnalysisForm);

initializeBackend();
setLanguage("en");
if (client) {
  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      setFeedback("login-feedback", t("loginError") + error.message, true);
      return;
    }
    session = data.session;
    updateWorkspace();
  });
  client.auth.onAuthStateChange((_event, nextSession) => {
    session = nextSession;
    updateWorkspace();
  });
  loadPublishedAnalyses();
}
