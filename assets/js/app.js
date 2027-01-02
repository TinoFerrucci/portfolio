// ==================== PREFERENCES ====================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Cross-fades a repaint that touches most of the page. Unsupported browsers and
// anyone who asked for less motion get the plain mutation, same end state.
function withViewTransition(mutate) {
    if (typeof document.startViewTransition !== 'function' || reduceMotion.matches) {
        mutate();
        return;
    }
    document.startViewTransition(mutate);
}

// ==================== i18n ====================
// English is the source of truth and lives inline in the HTML (so the page is
// readable with JS off and indexable in English). This table holds both locales
// because switching back to EN needs the strings too.
const I18N = {
    en: {
        "chat.modelPrompt": "Model…",
        "chat.providerPrompt": "Provider…",
        "chat.submit": "Send",
        "chat.log": "Conversation with the assistant",
        "chat.agent": "constantino-ai",
        "chat.figure": "FIG 06 &middot; ASSISTANT",
        "project.fig_02": "FIG 02",
        "project.synergyx_ai": "SynergyX-AI",
        "project.github": "GitHub &#8599;",
        "project.fig_02_synergyx_ai_architecture": "FIG 03: SynergyX-AI architecture",
        "project.brief_and_cv_parsing_feed_semantic_embeddings": "Brief and CV parsing feed semantic embeddings matching, routed via FastAPI projects, talent and teams routers to explainable teams and SQLite.",
        "project.brief": "Brief",
        "project.plain_text": "plain text",
        "project.cv_parsing": "CV parsing",
        "project.skill_profiles": "skill profiles",
        "project.embeddings": "Embeddings",
        "project.semantic_match": "semantic match",
        "project.fastapi_api": "FastAPI API",
        "project.projects_talent_teams": "projects / talent / teams",
        "project.explainable_teams": "explainable teams",
        "project.react_ts_sqlite": "React &middot; TS &middot; SQLite",
        "project.embeddings_matching_explainable_teams_fastapi_react": "Structured outputs &middot; Explainable teams &middot; FastAPI + React",
        "project.python_fastapi_react_typescript_vite_embeddings_sqlite": "Python &middot; FastAPI &middot; SQLModel &middot; OpenAI &middot; React &middot; TypeScript &middot; Vite &middot; Tailwind &middot; SQLite",
        "project.fig_03": "FIG 03",
        "project.datagentra": "Datagentra",
        "project.fig_03_datagentra_architecture": "FIG 02: Datagentra architecture",
        "project.5_step_agent_generates_sql_passes_through": "A six-step pipeline plans the query and generates SQL, which passes an application-layer read-only guard before it runs on SQLite, PostgreSQL, MySQL or uploaded CSV and Excel data, on OpenAI or Ollama with Docker Compose.",
        "project.5_step_agent": "6-step pipeline",
        "project.sql_retry_chart": "plan &middot; SQL &middot; retry",
        "project.read_only_guard": "Read-only guard",
        "project.blocks_dml_drop": "blocks writes / DDL",
        "project.sqlite": "SQL or files",
        "project.sql_chart_summary": "SQLite, Postgres, CSV",
        "project.openai_or_ollama_docker_compose": "OpenAI or Ollama &middot; Docker Compose",
        "project.5_step_agent_read_only_sql_guard": "6-step pipeline &middot; Read-only SQL guard &middot; OpenAI or Ollama",
        "project.python_langchain_react_docker_ollama_typescript_sqlite": "Python &middot; LangChain &middot; FastAPI &middot; React &middot; TypeScript &middot; Docker &middot; Ollama &middot; SQLite",
        "project.fig_04": "FIG 04",
        "project.fastapi_fastmcp_autogen": "fastapi-fastmcp-autogen",
        "project.fig_04_fastapi_fastmcp_autogen_architecture": "FIG 04: fastapi-fastmcp-autogen architecture",
        "project.bidirectional_bridge_using_dynamic_pydantic_models_between": "Bidirectional bridge using dynamic Pydantic models between FastMCP tools and FastAPI POST endpoints with Swagger docs.",
        "project.mcp_tools": "MCP tools",
        "project.fastmcp": "FastMCP",
        "project.pydantic": "Pydantic",
        "project.dynamic_models": "dynamic models",
        "project.shared_handler": "shared handler",
        "project.rest_api": "REST API",
        "project.post_swagger": "POST + Swagger",
        "project.write_logic_once_mcp_fastapi": "Write logic once &middot; MCP &harr; FastAPI",
        "project.mcp_rest_bidirectional_dynamic_pydantic_models_swagger": "MCP&#8596;REST bidirectional &middot; Dynamic Pydantic models &middot; Swagger docs",
        "project.python_fastapi_fastmcp_pydantic_uvicorn": "Python &middot; FastAPI &middot; FastMCP &middot; Pydantic &middot; Uvicorn",
        "project.fig_05": "FIG 05",
        "project.fig_05_dog_breed_recognition_pipeline_architecture": "FIG 05: Dog breed recognition pipeline architecture",
        "project.async_fastapi_202_jobs_feed_three_stages": "Async FastAPI 202 jobs feed three stages: similarity search over pgvector embeddings, supervised classification, and object detection, scored with NDCG@10, precision, recall and F1.",
        "project.fastapi": "FastAPI",
        "project.202_jobs": "202 + jobs",
        "project.1_search": "1. Search",
        "project.pgvector": "pgvector",
        "project.2_classify": "2. Classify",
        "project.supervised": "supervised",
        "project.3_detect": "3. Detect",
        "project.objects": "objects",
        "project.eval_ndcg_10_precision_f1": "EVAL: NDCG@10 &middot; Precision &middot; F1",
        "project.ndcg_10_scored_async_202_jobs_pgvector": "NDCG@10 scored &middot; Async 202 jobs &middot; pgvector",
        "project.pytorch_fastapi_pgvector_gradio_docker": "PyTorch &middot; FastAPI &middot; pgvector &middot; Gradio &middot; Docker",
        "project.discord_agent": "Discord agent",
        "project.arrow": "&#8599;",
        "project.rag_over_video_game_data": "RAG over video-game data",
        "project.rainfall_prediction_shap": "Rainfall prediction + SHAP",
        "project.sqlalchemy_fastapi": "SQLAlchemy + FastAPI",
        "project.all_repositories_on_github": "All repositories on GitHub",
        "project.brief_cv_parsing_embeddings_fastapi_api_projects": "Brief + CV parsing <span class=\"flow-arrow\">&rarr;</span> Embeddings <span class=\"flow-arrow\">&rarr;</span> FastAPI API (projects / talent / teams) <span class=\"flow-arrow\">&rarr;</span> React + SQLite",
        "project.5_step_agent_read_only_sql_guard_": "6-step pipeline <span class=\"flow-arrow\">&rarr;</span> Read-only SQL guard <span class=\"flow-arrow\">&rarr;</span> SQLite, PostgreSQL, MySQL or CSV <span class=\"flow-arrow\">&rarr;</span> summary and chart (OpenAI or Ollama)",
        "project.mcp_tools_fastmcp_dynamic_pydantic_models_rest": "MCP tools (FastMCP) <span class=\"flow-arrow\">&harr;</span> Dynamic Pydantic models <span class=\"flow-arrow\">&harr;</span> REST API (POST + Swagger)",
        "project.fastapi_202_1_search_pgvector_2_classify": "FastAPI 202 <span class=\"flow-arrow\">&rarr;</span> 1. Search (pgvector) <span class=\"flow-arrow\">&rarr;</span> 2. Classify <span class=\"flow-arrow\">&rarr;</span> 3. Detect <span class=\"flow-arrow\">&rarr;</span> Eval (NDCG@10, P/R/F1)",
        "ledger.apple_via_tata_consultancy_services_contractor_based": "Apple, via Tata Consultancy Services (contractor) &middot; Based in Montevideo, Uruguay",
        "ledger.wiener_lab_rosario_argentina": "Wiener lab. &middot; Rosario, Argentina",
        "ledger.universidad_nacional_de_rosario_rosario_argentina": "Universidad Nacional de Rosario &middot; Rosario, Argentina",
        "ledger.eetp_n_466_manuel_n_savio_rosario": "EETP N&deg; 466 Manuel N. Savio &middot; Rosario, Argentina",
        "stack.01_04": "01 / 04",
        "stack.rag": "RAG",
        "stack.hybrid_search": "Hybrid search",
        "stack.vector_search": "Vector search",
        "stack.chunking_strategies": "Chunking strategies",
        "stack.query_rewriting": "Query rewriting",
        "stack.hyde": "HyDE",
        "stack.metadata_filtering": "Metadata filtering",
        "stack.cross_encoder_re_ranking": "Cross-encoder re-ranking",
        "stack.multi_layer_retrieval": "Multi-layer retrieval",
        "stack.langchain": "LangChain",
        "stack.langgraph": "LangGraph",
        "stack.llamaindex": "LlamaIndex",
        "stack.mcp": "MCP",
        "stack.prompt_orchestration": "Prompt orchestration",
        "stack.context_engineering": "Context engineering",
        "stack.function_calling": "Function calling",
        "stack.structured_outputs": "Structured outputs",
        "stack.agentic_workflows": "Agentic workflows",
        "stack.tool_use": "Tool use",
        "stack.evals": "Evals",
        "stack.ragas": "RAGAS",
        "stack.hallucination_mitigation": "Hallucination mitigation",
        "stack.guardrails": "Guardrails",
        "stack.answer_traceability": "Answer traceability",
        "stack.token_budgeting": "Token budgeting",
        "stack.semantic_caching": "Semantic caching",
        "stack.feedback_loops": "Feedback loops",
        "stack.openai_api": "OpenAI API",
        "stack.hugging_face": "Hugging Face",
        "stack.openrouter": "OpenRouter",
        "stack.vllm": "vLLM",
        "stack.ollama": "Ollama",
        "stack.streaming_responses": "Streaming responses",
        "stack.02_04": "02 / 04",
        "stack.pytorch": "PyTorch",
        "stack.tensorflow": "TensorFlow",
        "stack.scikit_learn": "scikit-learn",
        "stack.transformers": "Transformers",
        "stack.onnx": "ONNX",
        "stack.numpy": "NumPy",
        "stack.pandas": "pandas",
        "stack.opencv": "OpenCV",
        "stack.yolo": "YOLO",
        "stack.resnet": "ResNet",
        "stack.vision_transformers": "Vision Transformers",
        "stack.object_detection": "Object detection",
        "stack.semantic_segmentation": "Semantic segmentation",
        "stack.ocr_document_ai": "OCR / Document AI",
        "stack.data_augmentation": "Data augmentation",
        "stack.transfer_learning": "Transfer learning",
        "stack.spacy": "spaCy",
        "stack.tokenization": "Tokenization",
        "stack.ner": "NER",
        "stack.text_classification": "Text classification",
        "stack.sentence_embeddings": "Sentence embeddings",
        "stack.topic_modelling": "Topic modelling",
        "stack.ndcg_k": "NDCG@k",
        "stack.map": "mAP",
        "stack.precision_recall_f1": "Precision / Recall / F1",
        "stack.shap": "SHAP",
        "stack.cross_validation": "Cross-validation",
        "stack.hyperparameter_tuning": "Hyperparameter tuning",
        "stack.03_04": "03 / 04",
        "stack.python": "Python",
        "stack.uvicorn": "Uvicorn",
        "stack.asyncio": "asyncio",
        "stack.rest_design": "REST design",
        "stack.openapi": "OpenAPI",
        "stack.websockets": "WebSockets",
        "stack.sse_streaming": "SSE streaming",
        "stack.background_jobs": "Background jobs",
        "stack.postgresql": "PostgreSQL",
        "stack.sql": "SQL",
        "stack.sqlalchemy": "SQLAlchemy",
        "stack.alembic": "Alembic",
        "stack.redis": "Redis",
        "stack.chromadb": "ChromaDB",
        "stack.qdrant": "Qdrant",
        "stack.query_optimization": "Query optimization",
        "stack.indexing": "Indexing",
        "stack.html": "HTML",
        "stack.css": "CSS",
        "stack.gradio": "Gradio",
        "stack.streamlit": "Streamlit",
        "stack.04_04": "04 / 04",
        "stack.docker": "Docker",
        "stack.docker_compose": "Docker Compose",
        "stack.health_checks": "Health checks",
        "stack.cloudflare_workers": "Cloudflare Workers",
        "stack.git": "Git",
        "stack.github_actions": "GitHub Actions",
        "stack.linux": "Linux",
        "stack.bash": "Bash",
        "stack.uv": "uv",
        "stack.opentelemetry": "OpenTelemetry",
        "stack.structured_logging": "Structured logging",
        "stack.metrics": "Metrics",
        "stack.tracing": "Tracing",
        "stack.claude_code": "Claude Code",
        "stack.cursor": "Cursor",
        "stack.vs_code": "VS Code",
        "stack.jupyter": "Jupyter",
        "stack.colab": "Colab",
        "stack.postman": "Postman",
        "contact.linkedin": "LinkedIn &#8599;",
        "project.view_synergyx_ai_on_github": "View SynergyX-AI on GitHub",
        "project.view_datagentra_on_github": "View Datagentra on GitHub",
        "project.view_fastapi_fastmcp_autogen_on_github": "View fastapi-fastmcp-autogen on GitHub",
        "project.view_the_dog_recognition_pipeline_on_github": "View the dog recognition pipeline on GitHub",
        "ledger.filter_experience_tracks": "Filter experience tracks",
        "ledger.all": "All",
        "hero.name": "Constantino<br>Ferrucci",
        "hero.projects": "View projects",
        "hero.base": "Montevideo <span>Uruguay</span>",
        "hero.status": "<span class=\"status-inline\"><span class=\"status-dot\" aria-hidden=\"true\"></span>Open to international roles</span>",
        "hero.portrait": "Portrait of Constantino Ferrucci",
        "hero.summary": "Current profile summary",
        "about.focus": "What I do",
        "fig.label": "FIG 01 &middot; REFERENCE AGENT ARCHITECTURE",
        "fig.idx_supervisor": "01",
        "fig.supervisor_langgraph": "Supervisor (LangGraph)",
        "fig.stateful_graph_plans_steps_and_routes_work": "Stateful graph plans steps and routes work",
        "fig.idx_retrieval": "02a",
        "fig.retrieval_agent": "Retrieval agent",
        "fig.hybrid_search_over": "Hybrid search over",
        "fig.documents": "documents",
        "fig.idx_data": "02b",
        "fig.data_agent": "Data agent",
        "fig.sql_behind_a": "SQL behind a",
        "fig.read_only_guard": "read-only guard",
        "fig.idx_tool": "02c",
        "fig.tool_agent": "Tool agent",
        "fig.calls_apis_and": "Calls APIs and",
        "fig.services": "services",
        "fig.a2a_agent_cards_task_delegation": "A2A: agent cards, task delegation",
        "fig.mcp_tool_layer": "MCP tool layer",
        "fig.fastmcp_servers": "FastMCP servers",
        "fig.rest_harr_mcp": "REST &harr; MCP",
        "fig.typed_schemas_pydantic": "Typed schemas (Pydantic)",
        "fig.autogen_review_loop": "AutoGen review loop",
        "fig.planner_and_critic_agents": "Planner and critic agents",
        "fig.check_the_draft": "check the draft",
        "fig.idx_answer": "03",
        "fig.answer": "Answer",
        "fig.cited_validated_returned": "Cited, validated, returned",
        "fig.stateful_graph_plans_steps": "Stateful graph plans steps",
        "fig.and_routes_work": "and routes work",
        "fig.hybrid_search_over_documents": "Hybrid search over documents",
        "fig.sql_behind_a_read_only_guard": "SQL behind a read-only guard",
        "fig.calls_apis_and_services": "Calls APIs and services",
        "fig.wide": "FIG 01: Reference agent architecture",
        "fig.vertical": "FIG 01: Vertical reference agent architecture",
        "fig.wideDesc": "01 Supervisor (LangGraph) plans and routes work across 02a Retrieval agent, 02b Data agent, and 02c Tool agent linked via A2A agent cards and task delegation. Agents call the MCP tool layer bidirectionally (FastMCP servers, REST to MCP, typed Pydantic schemas), while drafts flow from the agents row into the AutoGen review loop and 03 Answer. Dashed OpenTelemetry traces and offline evaluations return to Supervisor.",
        "fig.verticalDesc": "Vertical flow from 01 Supervisor (LangGraph), through 02a Retrieval agent, 02b Data agent, and 02c Tool agent connected by A2A delegation, with bidirectional calls to the MCP tool layer and drafts routed from the agents into the AutoGen review loop and 03 Answer, plus a dashed OpenTelemetry feedback loop returning to Supervisor.",
        "fig.step1": "01 Supervisor (LangGraph): Stateful graph plans steps and routes work to three specialist agents.",
        "fig.step2": "02a Retrieval agent: Hybrid search over documents. 02b Data agent: SQL behind a read-only guard. 02c Tool agent: Calls APIs and services. Agents coordinate via A2A agent cards and task delegation, and exchange calls bidirectionally with the MCP tool layer (FastMCP servers, REST to MCP, and typed Pydantic schemas).",
        "fig.step3": "AutoGen review loop: Draft outputs flow from the agents into planner and critic agents before returning.",
        "fig.step4": "03 Answer: Cited, validated, returned. OpenTelemetry traces and offline evaluations inform how routing gets revised.",
        "fig.loop": "<strong>LOOP:</strong> Traces and offline evals are how routing gets revised.",
        "about.evidence.exp-wiener": "Evidence: <a href=\"#exp-wiener\">Wiener lab.</a>, <a href=\"#exp-apple\">Apple</a>",
        "about.evidence.exp-apple": "Evidence: <a href=\"#exp-apple\">Apple</a>, <a href=\"#project-datagentra\">Datagentra</a>, <a href=\"#project-fastmcp\">fastapi-fastmcp-autogen</a>",
        "about.evidence.project-dog-pipeline": "Evidence: <a href=\"#project-dog-pipeline\">UNR pipeline</a>, <a href=\"#exp-unr-cv\">UNR Computer Vision</a>, <a href=\"#exp-unr-nlp\">UNR NLP</a>",

        'nav.home': 'Home', 'nav.chat': 'Assistant', 'nav.about': 'About', 'nav.skills': 'Stack',
        'nav.exp': 'Experience', 'nav.projects': 'Projects', 'nav.contact': 'Contact',
        'meta.title': 'Constantino Ferrucci | Senior GenAI Engineer',
        'meta.description': 'Constantino Ferrucci, Senior Generative AI Engineer in Montevideo, Uruguay. RAG and agent systems with LangGraph and MCP, AI backends, and Computer Vision teaching at UNR. Projects, experience and an assistant you can ask.',
        'meta.og_description': 'Senior Generative AI Engineer in Montevideo. RAG and agent systems with LangGraph and MCP, the backends behind them, and Computer Vision teaching at UNR.',
        'meta.twitter_description': 'Senior Generative AI Engineer. RAG and agent systems with LangGraph and MCP, AI backends, Computer Vision at UNR.',
        'meta.og_image_alt': 'Constantino Ferrucci — Senior Generative AI Engineer, Montevideo, Uruguay',
        'nav.lang': 'ES — Cambiar a español', 'nav.langShort': 'ES',
        'nav.langHref': '/es/', 'nav.langCode': 'es',
        'pr.p3case': 'Read the case study <span aria-hidden="true">&rarr;</span>', 'pr.p3caseHref': '/projects/datagentra/',
        'chat.notice': 'Conversations are stored to improve this assistant, and sent through OpenRouter to the selected AI provider. Do not share sensitive information. Clearing the chat removes it from this page only.',
        'chat.noscript': 'JavaScript is required to use the interactive assistant. You can reach Constantino directly via the <a href="#contact">contact section</a>.',
        'nav.themeLight': 'Switch to light theme', 'nav.themeDark': 'Switch to dark theme',

        'hero.tag': 'Open to international opportunities',
        'hero.sub': "I build AI assistants that connect language models to documents and APIs. I also teach computer vision at UNR.",
        'hero.ctaChat': "Ask my assistant",
        'hero.ctaCv': "Download CV",
        'hero.title': "Senior GenAI Engineer.",
        'hero.nowLabel': "Currently", 'hero.now': "Apple <span>contractor via TCS</span>",
        'hero.teachLabel': "Teaching", 'hero.teach': "UNR <span>Computer Vision</span>",
        'hero.baseLabel': "Based in", 'hero.statusLabel': "Status",

        'sk.retrieval': 'Retrieval', 'sk.orch': 'Orchestration',
        'sk.rel': 'Reliability &amp; evaluation', 'sk.serving': 'Models &amp; serving',
        'sk.frameworks': 'Frameworks', 'sk.cv': 'Computer Vision', 'sk.nlp': 'NLP', 'sk.eval': 'Evaluation',
        'sk.apis': 'APIs &amp; services', 'sk.data': 'Data &amp; storage', 'sk.front': 'Front end',
        'sk.deploy': 'Containers &amp; deploy', 'sk.ci': 'Platform &amp; CI',
        'sk.obs': 'Observability', 'sk.dev': 'Daily drivers',
        'flow.label': 'the pipeline i ship',
        'flow.caption': 'How a question becomes an answer you can trace back to a source',
        'flow.n1': 'Query', 'flow.d1': 'Rewritten and expanded before it ever hits the index',
        'flow.n2': 'Retrieve', 'flow.d2': 'Hybrid: semantic + keyword, filtered by metadata',
        'flow.n3': 'Re-rank', 'flow.d3': 'Cross-encoder trims dozens of candidates to a handful',
        'flow.n4': 'Ground', 'flow.d4': 'Controlled context injection, aligned to business rules',
        'flow.n5': 'Answer', 'flow.d5': 'Cited, traceable, and scored by the eval suite',
        'flow.loop': 'Evaluation, observability and feedback loops run back into retrieval &mdash; that is the part that keeps quality from drifting.',
        'cmd.title': 'Command palette', 'cmd.open': 'Open command palette',
        'cmd.inputLabel': 'Search commands', 'cmd.results': 'Results',
        'cmd.closeAction': 'Close', 'cmd.closeBtn': 'Close command palette',
        'cmd.placeholder': 'Jump to a section, ask a question, change the theme…',
        'cmd.nav': 'navigate', 'cmd.run': 'run', 'cmd.close': 'close',
        'cmd.empty': 'Nothing matches that.',
        'cmd.gNav': 'Go to', 'cmd.gAsk': 'Ask the assistant',
        'cmd.gSet': 'Settings', 'cmd.gLinks': 'Elsewhere',
        'cmd.theme': 'Toggle light / dark theme',
        'cmd.themeSystem': 'Use system theme', 'cmd.themeSystemHint': 'system',
        'cmd.lang': 'Switch to Spanish',
        'cmd.cv': 'Download CV', 'cmd.github': 'Open GitHub', 'cmd.linkedin': 'Open LinkedIn',
        'cmd.email': 'Send an email',
        'exp.label': 'what i do',
        'exp.title': 'Beyond the demo',
        'exp.desc': 'Most GenAI projects die between the notebook and production. My work is the part that comes after: making retrieval accurate, answers traceable, and the whole thing stable under real load.',
        'exp.p1t': "Retrieval and evaluation",
        'exp.p1d': "Search systems over technical manuals, PDFs, and databases combine hybrid search, metadata filters, and re-ranking so answers trace back to their sources. Grounding checks and business-rule filters keep responses tied to verified records.",
        'exp.p2t': "Agents, MCP and the backend behind them",
        'exp.p2d': "Tool-calling agent workflows on LangChain, LangGraph, and MCP connect language models to APIs and databases. These services ship with FastAPI and Docker for container deployment.",
        'exp.p3t': "Computer vision and teaching",
        'exp.p3d': "The three-stage course pipeline covers similarity search, classification, and object detection. In the UNR vision pipeline, I evaluate similarity search with NDCG@10. Teaching at UNR covers Computer Vision today and previously covered Natural Language Processing.",

        'chat.label': "Assistant",
        'chat.title': 'Talk to my assistant',
        'chat.desc': "Ask about my work, projects, or teaching at UNR, or pick one of the questions below.",
        'chat.loading': "Loading models…",
        'chat.model': 'Model', 'chat.clear': 'Clear',
        'chat.provider': 'Model provider', 'chat.modelLabel': 'Language model',
        'chat.assistant': 'Assistant', 'chat.you': 'You', 'chat.thinking': 'Thinking…',
        'chat.greeting': "Hi! I’m Constantino’s assistant. What would you like to know about him?",
        'chat.s1': 'What is he working on at Apple?',
        'chat.s2': 'How does he build RAG for production?',
        'chat.s3': 'What does he teach at UNR?',
        'chat.s4': 'Is he open to relocating?',
        'chat.inputLabel': 'Your question',
        'chat.placeholder': 'Ask something…',
        'chat.send': 'Send message',
        'chat.ready': '%n models available',
        'chat.pick': 'Pick a provider and a model to start.',
        'chat.failed': 'Could not load the models. Please reload the page.',
        'chat.err': 'I could not answer: %m. Try again, or pick another model.',
        'chat.empty': '(empty response)',
        'chat.retry': 'Retry',
        'chat.noModels': 'No models are available right now.',
        'chat.loadErr': 'Could not load models: %m',
        'chat.timeout': 'The request timed out.',
        'chat.streamTimeout': 'The response stalled before finishing.',
        'chat.interrupted': 'Response interrupted before completion.',
        'chat.invalidReply': 'The server returned an unexpected response.',
        'chat.httpError': 'The server responded with HTTP %s.',
        'chat.apiError': 'The assistant service returned an error.',
        'chat.responding': 'Assistant is responding…',
        'chat.replyReady': 'Assistant replied',
        'chat.cleared': 'Conversation cleared.',
        'chat.jumpLatest': 'Jump to latest',

        'about.label': "About",
        'about.title': "About me",
        'about.p1': "My path in applied AI began with three years at <strong>Wiener lab.</strong>, where I built internal assistants for technical support and customer service, along with document computer vision and data pipelines for clinical laboratory workflows. Today I work with <strong>Apple</strong> as a contractor through Tata Consultancy Services, connecting language models to enterprise data, APIs and internal workflows with LangChain, LangGraph and MCP.",
        'about.p2': "At the <strong>Universidad Nacional de Rosario</strong>, I teach Computer Vision as an Auxiliar de Primera and previously taught Natural Language Processing on the same degree.",
        'about.p3': "An earlier secondary technical degree in electromechanics led to the Tecnicatura Universitaria en Inteligencia Artificial from UNR, and the Licenciatura en Inteligencia Artificial is currently in progress.",
        'about.p4': 'Before software I completed a secondary technical degree in electromechanics; since 2022 I\'ve worked full-time in AI engineering.',
        'about.s1': 'Years in AI engineering', 'about.s2': 'UNR courses taught',
        'about.s3': 'Worked across', 'about.s4': 'Professional working',

        'skills.label': 'tech stack', 'skills.title': "Tools I use",
        'skills.desc': 'Four areas, broken down the way I actually think about them &mdash; not one flat wall of logos. Each card ends with where you can see it running.',
        'skills.proof1': "Embeddings, agents, and MCP appear in SynergyX-AI, Datagentra, and fastapi-fastmcp-autogen.",
        'skills.proof2': "Datagentra uses SQLite. The dog breed recognition pipeline uses FastAPI and pgvector.",
        'skills.proof3': "I wrote the dog breed recognition pipeline for my Computer Vision course at UNR.",
        'skills.proof4': "This site's assistant runs on a Cloudflare Worker.",
        'skills.g1': 'GenAI &amp; LLM systems', 'skills.g2': 'ML, CV &amp; NLP',
        'skills.g3': 'Backend &amp; data', 'skills.g4': 'Infra &amp; tooling',

        'tl.label': 'track record', 'tl.title': "Experience and education",
        'tl.desc': 'Two tracks running in parallel: building AI systems in industry, and teaching them at the Universidad Nacional de Rosario.',
        'tl.d1': "May 2026 &ndash; Present", 'tl.t1': 'Senior Generative AI Engineer',
        'tl.c1': 'Apple (contractor) via Tata Consultancy Services · Montevideo, Uruguay',
        'tl.b1': "This role focuses on GenAI automations for business and IT use cases alongside automation architects, product owners, and business stakeholders. The systems connect language models to APIs, scripts, RPA, and event-driven flows, including agent workflows on LangChain, LangGraph, and MCP, RAG pipelines over vector databases, structured outputs, guardrails, and security and compliance controls through rollout and monitoring.",
        'tl.d2': "Oct 2024 &ndash; Present", 'tl.t2': "Auxiliar de Primera, Computer Vision",
        'tl.c2': 'Universidad Nacional de Rosario · Rosario, Argentina',
        'tl.b2': "I teach Computer Vision in the Tecnicatura Universitaria en Inteligencia Artificial, covering fundamentals and hands-on assignments in Python, PyTorch, OpenCV, and Hugging Face Transformers. Course work builds on the three-stage pipeline I authored, alongside faculty collaboration on curriculum and assessments.",
        'tl.d3': "Jun 2023 &ndash; Apr 2026", 'tl.t3': 'AI Developer',
        'tl.c3': 'Wiener lab. · Rosario, Argentina',
        'tl.b3': "I built LLM assistants for technical support, customer service, and product-knowledge automation grounded on internal documentation, technical manuals, PDFs, relational databases, and search engines. The RAG pipelines combined vector search, metadata filtering, and business rules, backed by ingestion pipelines for medical and technical data and integrations with internal APIs and authentication layers.",
        'tl.d4': "2022 &ndash; 2024", 'tl.t4': 'Tecnicatura Universitaria en Inteligencia Artificial',
        'tl.c4': 'Universidad Nacional de Rosario',
        'tl.b4': "Technical degree in Artificial Intelligence covering deep learning, computer vision, NLP, and industrial applications.",

        'tl.pro': 'Professional', 'tl.aca': 'Academic &amp; teaching',
        'tl.d5': "Oct 2024 &ndash; May 2026", 'tl.t5': "Auxiliar de Primera, NLP",
        'tl.c5': 'Universidad Nacional de Rosario · Rosario, Argentina',
        'tl.b5': "Natural Language Processing instruction on the same degree covered fundamentals, embeddings, transformers, and applied language modelling, along with course materials and practical assessments.",
        'tl.d7': "2024 &ndash; Present", 'tl.t7': 'Licenciatura en Inteligencia Artificial',
        'tl.c7': 'Universidad Nacional de Rosario',
        'tl.b7': "Bachelor's degree in Artificial Intelligence, in progress. Continuation of the technical degree completed in 2024.",
        'tl.d6': "2014 &ndash; 2020", 'tl.t6': 'Secondary technical degree in electromechanics',
        'tl.c6': 'EETP N° 466 Manuel N. Savio · Rosario, Argentina',
        'tl.b6': 'Secondary technical degree (EETP N° 466).',
        'pr.label': 'projects', 'pr.title': "Selected projects",
        'pr.desc': 'A selection of what I build when nobody assigns it to me.',
        'pr.new': 'Latest',
        'pr.p1lead': "SynergyX-AI turns a pool of CVs and a project brief into three explainable team options (Lean, Balanced and Premium), with role assignments and skill gaps.",
        'pr.p1a': "OpenAI structured outputs extract roles, technologies, knowledge areas and seniority from PDF or TXT CVs into SQLite",
        'pr.p1b': "Embeddings (text-embedding-3-small) pre-rank candidates once the pool passes 15 people, before the model composes the teams",
        'pr.p1c': "Each team explains its synergy, the role of every member and the skill gaps it leaves",
        'pr.p1d': "FastAPI and SQLModel backend with projects, talent and teams routers; React 19, Vite, TypeScript and Tailwind CSS 4 front end",
        'pr.p1e': "Built for universities, hackathons and innovation programmes; 19 backend and 8 frontend tests run in GitHub Actions CI",
        'pr.p2lead': "The same handler can serve a REST endpoint and an MCP tool without duplicating route logic in either direction.",
        'pr.p2a': "MCP to FastAPI: inspects registered tools, builds Pydantic models dynamically, and registers matching POST endpoints",
        'pr.p2b': "FastAPI to MCP: walks defined routes, extracts their Pydantic models, and exposes them as MCP tools",
        'pr.p2c': "FastAPI generates the Swagger documentation automatically",
        'pr.p3lead': "Datagentra takes a question in plain English, generates SQL, explains the result, and suggests a chart.",
        'pr.p3a': "Six-step pipeline: plan the query, generate SQL, execute with retries, summarize, suggest a chart, and respond",
        'pr.p3b': "Application-layer read-only guard that blocks write and schema statements (INSERT, UPDATE, DELETE, DROP, CREATE, ALTER and more) before they reach the database",
        'pr.p3c': "Queries SQLite, PostgreSQL, MySQL or uploaded CSV and Excel files, on OpenAI or locally via Ollama; 87 backend and 15 frontend tests run in GitHub Actions CI",
        'pr.p4title': 'Dog breed recognition pipeline',
        'pr.p4lead': "I wrote this computer-vision pipeline for the course I teach at UNR.",
        'pr.p4a': "Three stages: similarity search over embeddings, supervised classification, and object detection",
        'pr.p4b': "Async FastAPI returning HTTP 202 and job IDs, pgvector storage with cosine and L2 distance, and swappable embedding backbones",
        'pr.p4c': "Students train their own models against it. Evaluation uses NDCG@10, precision, recall, and F1.",
        'pr.more': 'More on GitHub',

        'ct.label': 'contact', 'ct.title': "Get in touch",
        'ct.desc': "I am open to international roles in Generative AI engineering, LLM systems architecture, and AI backend engineering: full-time or contract, remote, hybrid or on-site, and open to relocation.",
        'ct.email': 'Email me',
        'cf.title': 'Send me a message', 'cf.draftTitle': 'Review your message',
        'cf.name': 'Your name', 'cf.email': 'Your email', 'cf.message': 'Message',
        'cf.send': 'Send message', 'cf.sending': 'Sending…',
        'cf.sent': 'Message sent. I will reply by email.',
        'cf.limit': 'Too many messages in a row. Wait a minute and try again.',
        'cf.invalid': 'Check your name, email and message.',
        'cf.err': 'The message could not be sent. Try again, or write to constantinoferrucci@gmail.com.',
        'cf.draftReady': 'Your message is ready. Review it and press the button to send it.',
        'ft.made': 'Built by', 'ft.loc': 'Montevideo, Uruguay',
        'a11y.skip': 'Skip to content', 'a11y.nav': 'Main navigation',
        'a11y.theme': 'Toggle theme', 'a11y.menu': 'Open menu', 'a11y.menuClose': 'Close menu',
        'a11y.top': 'Back to top', 'a11y.log': 'Conversation with the assistant'
    },

    es: {
        "chat.modelPrompt": "Modelo…",
        "chat.providerPrompt": "Proveedor…",
        "chat.submit": "Enviar",
        "chat.log": "Conversación con el asistente",
        "chat.agent": "constantino-ai",
        "chat.figure": "FIG 06 &middot; ASISTENTE",
        "project.fig_02": "FIG 02",
        "project.synergyx_ai": "SynergyX-AI",
        "project.github": "GitHub &#8599;",
        "project.fig_02_synergyx_ai_architecture": "FIG 03: Arquitectura de SynergyX-AI",
        "project.brief_and_cv_parsing_feed_semantic_embeddings": "La descripción del proyecto y los perfiles extraídos de los currículos se comparan mediante vectores. FastAPI organiza los proyectos, los candidatos y los equipos; el sistema explica sus recomendaciones y guarda los datos en SQLite.",
        "project.brief": "Proyecto",
        "project.plain_text": "texto libre",
        "project.cv_parsing": "Análisis de CV",
        "project.skill_profiles": "competencias",
        "project.embeddings": "Vectores",
        "project.semantic_match": "afinidad semántica",
        "project.fastapi_api": "API en FastAPI",
        "project.projects_talent_teams": "proyectos / perfiles / equipos",
        "project.explainable_teams": "selección explicada",
        "project.react_ts_sqlite": "React &middot; TS &middot; SQLite",
        "project.embeddings_matching_explainable_teams_fastapi_react": "Salidas estructuradas &middot; Equipos explicados &middot; FastAPI + React",
        "project.python_fastapi_react_typescript_vite_embeddings_sqlite": "Python &middot; FastAPI &middot; SQLModel &middot; OpenAI &middot; React &middot; TypeScript &middot; Vite &middot; Tailwind &middot; SQLite",
        "project.fig_03": "FIG 03",
        "project.datagentra": "Datagentra",
        "project.fig_03_datagentra_architecture": "FIG 02: Arquitectura de Datagentra",
        "project.5_step_agent_generates_sql_passes_through": "Un pipeline de seis pasos planifica la consulta y genera SQL. Un control de solo lectura en la aplicación la revisa antes de ejecutarla sobre SQLite, PostgreSQL, MySQL o archivos CSV y Excel. Funciona con OpenAI u Ollama y Docker Compose.",
        "project.5_step_agent": "Flujo de 6 pasos",
        "project.sql_retry_chart": "plan &middot; SQL &middot; reintento",
        "project.read_only_guard": "Solo lectura",
        "project.blocks_dml_drop": "bloquea escritura / DDL",
        "project.sqlite": "SQL o archivos",
        "project.sql_chart_summary": "SQLite, Postgres, CSV",
        "project.openai_or_ollama_docker_compose": "OpenAI u Ollama &middot; Docker Compose",
        "project.5_step_agent_read_only_sql_guard": "Pipeline de seis pasos &middot; SQL de solo lectura &middot; OpenAI u Ollama",
        "project.python_langchain_react_docker_ollama_typescript_sqlite": "Python &middot; LangChain &middot; FastAPI &middot; React &middot; TypeScript &middot; Docker &middot; Ollama &middot; SQLite",
        "project.fig_04": "FIG 04",
        "project.fastapi_fastmcp_autogen": "fastapi-fastmcp-autogen",
        "project.fig_04_fastapi_fastmcp_autogen_architecture": "FIG 04: Arquitectura de fastapi-fastmcp-autogen",
        "project.bidirectional_bridge_using_dynamic_pydantic_models_between": "Un puente bidireccional conecta herramientas de FastMCP con rutas POST de FastAPI mediante modelos dinámicos de Pydantic. Incluye documentación de Swagger.",
        "project.mcp_tools": "Herramientas MCP",
        "project.fastmcp": "FastMCP",
        "project.pydantic": "Pydantic",
        "project.dynamic_models": "modelos dinámicos",
        "project.shared_handler": "lógica compartida",
        "project.rest_api": "API REST",
        "project.post_swagger": "POST + Swagger",
        "project.write_logic_once_mcp_fastapi": "Una sola implementación &middot; MCP &harr; FastAPI",
        "project.mcp_rest_bidirectional_dynamic_pydantic_models_swagger": "MCP&#8596;REST bidireccional &middot; Modelos dinámicos de Pydantic &middot; Documentación de Swagger",
        "project.python_fastapi_fastmcp_pydantic_uvicorn": "Python &middot; FastAPI &middot; FastMCP &middot; Pydantic &middot; Uvicorn",
        "project.fig_05": "FIG 05",
        "project.fig_05_dog_breed_recognition_pipeline_architecture": "FIG 05: Arquitectura del sistema de reconocimiento de razas de perros",
        "project.async_fastapi_202_jobs_feed_three_stages": "FastAPI devuelve HTTP 202 e inicia tareas asíncronas para tres etapas: búsqueda por similitud en pgvector, clasificación supervisada y detección de objetos. La evaluación usa NDCG@10, precisión, exhaustividad y F1.",
        "project.fastapi": "FastAPI",
        "project.202_jobs": "202 + tareas",
        "project.1_search": "1. Buscar",
        "project.pgvector": "pgvector",
        "project.2_classify": "2. Clasificar",
        "project.supervised": "supervisada",
        "project.3_detect": "3. Detectar",
        "project.objects": "objetos",
        "project.eval_ndcg_10_precision_f1": "EVAL.: NDCG@10 &middot; Precisión &middot; F1",
        "project.ndcg_10_scored_async_202_jobs_pgvector": "Evaluación con NDCG@10 &middot; Tareas asíncronas con HTTP 202 &middot; pgvector",
        "project.pytorch_fastapi_pgvector_gradio_docker": "PyTorch &middot; FastAPI &middot; pgvector &middot; Gradio &middot; Docker",
        "project.discord_agent": "Agente de Discord",
        "project.arrow": "&#8599;",
        "project.rag_over_video_game_data": "RAG con datos de videojuegos",
        "project.rainfall_prediction_shap": "Predicción de lluvias con SHAP",
        "project.sqlalchemy_fastapi": "SQLAlchemy + FastAPI",
        "project.all_repositories_on_github": "Todos los repositorios en GitHub",
        "project.brief_cv_parsing_embeddings_fastapi_api_projects": "Descripción y análisis de CV <span class=\"flow-arrow\">&rarr;</span> Vectores <span class=\"flow-arrow\">&rarr;</span> API en FastAPI (proyectos, candidatos y equipos) <span class=\"flow-arrow\">&rarr;</span> React y SQLite",
        "project.5_step_agent_read_only_sql_guard_": "Pipeline de seis pasos <span class=\"flow-arrow\">&rarr;</span> Control de solo lectura <span class=\"flow-arrow\">&rarr;</span> SQLite, PostgreSQL, MySQL o CSV <span class=\"flow-arrow\">&rarr;</span> resumen y gráfico (OpenAI u Ollama)",
        "project.mcp_tools_fastmcp_dynamic_pydantic_models_rest": "Herramientas MCP (FastMCP) <span class=\"flow-arrow\">&harr;</span> Modelos dinámicos de Pydantic <span class=\"flow-arrow\">&harr;</span> API REST (POST y Swagger)",
        "project.fastapi_202_1_search_pgvector_2_classify": "FastAPI 202 <span class=\"flow-arrow\">&rarr;</span> 1. Buscar (pgvector) <span class=\"flow-arrow\">&rarr;</span> 2. Clasificar <span class=\"flow-arrow\">&rarr;</span> 3. Detectar <span class=\"flow-arrow\">&rarr;</span> Evaluar (NDCG@10, precisión, exhaustividad y F1)",
        "ledger.apple_via_tata_consultancy_services_contractor_based": "Apple, a través de Tata Consultancy Services (contratista) &middot; Mi base es Montevideo, Uruguay",
        "ledger.wiener_lab_rosario_argentina": "Wiener lab. &middot; Rosario, Argentina",
        "ledger.universidad_nacional_de_rosario_rosario_argentina": "Universidad Nacional de Rosario &middot; Rosario, Argentina",
        "ledger.eetp_n_466_manuel_n_savio_rosario": "EETP N&deg; 466 Manuel N. Savio &middot; Rosario, Argentina",
        "stack.01_04": "01 / 04",
        "stack.rag": "RAG",
        "stack.hybrid_search": "Búsqueda híbrida",
        "stack.vector_search": "Búsqueda vectorial",
        "stack.chunking_strategies": "Segmentación de documentos",
        "stack.query_rewriting": "Reformulación de consultas",
        "stack.hyde": "HyDE",
        "stack.metadata_filtering": "Filtros de metadatos",
        "stack.cross_encoder_re_ranking": "Reordenación con codificador cruzado",
        "stack.multi_layer_retrieval": "Recuperación en varias etapas",
        "stack.langchain": "LangChain",
        "stack.langgraph": "LangGraph",
        "stack.llamaindex": "LlamaIndex",
        "stack.mcp": "MCP",
        "stack.prompt_orchestration": "Coordinación de instrucciones",
        "stack.context_engineering": "Diseño de contexto",
        "stack.function_calling": "Llamadas a funciones",
        "stack.structured_outputs": "Salidas estructuradas",
        "stack.agentic_workflows": "Flujos con agentes",
        "stack.tool_use": "Uso de herramientas",
        "stack.evals": "Evaluaciones",
        "stack.ragas": "RAGAS",
        "stack.hallucination_mitigation": "Mitigación de alucinaciones",
        "stack.guardrails": "Controles de seguridad",
        "stack.answer_traceability": "Trazabilidad de respuestas",
        "stack.token_budgeting": "Presupuesto de tokens",
        "stack.semantic_caching": "Caché semántica",
        "stack.feedback_loops": "Ciclos de retroalimentación",
        "stack.openai_api": "API de OpenAI",
        "stack.hugging_face": "Hugging Face",
        "stack.openrouter": "OpenRouter",
        "stack.vllm": "vLLM",
        "stack.ollama": "Ollama",
        "stack.streaming_responses": "Respuestas en flujo",
        "stack.02_04": "02 / 04",
        "stack.pytorch": "PyTorch",
        "stack.tensorflow": "TensorFlow",
        "stack.scikit_learn": "scikit-learn",
        "stack.transformers": "Transformers",
        "stack.onnx": "ONNX",
        "stack.numpy": "NumPy",
        "stack.pandas": "pandas",
        "stack.opencv": "OpenCV",
        "stack.yolo": "YOLO",
        "stack.resnet": "ResNet",
        "stack.vision_transformers": "Transformadores visuales",
        "stack.object_detection": "Detección de objetos",
        "stack.semantic_segmentation": "Segmentación semántica",
        "stack.ocr_document_ai": "OCR y análisis de documentos",
        "stack.data_augmentation": "Aumento de datos",
        "stack.transfer_learning": "Aprendizaje por transferencia",
        "stack.spacy": "spaCy",
        "stack.tokenization": "Tokenización",
        "stack.ner": "NER",
        "stack.text_classification": "Clasificación de texto",
        "stack.sentence_embeddings": "Vectores de oraciones",
        "stack.topic_modelling": "Modelado de temas",
        "stack.ndcg_k": "NDCG@k",
        "stack.map": "mAP",
        "stack.precision_recall_f1": "Precisión / Exhaustividad / F1",
        "stack.shap": "SHAP",
        "stack.cross_validation": "Validación cruzada",
        "stack.hyperparameter_tuning": "Ajuste de hiperparámetros",
        "stack.03_04": "03 / 04",
        "stack.python": "Python",
        "stack.uvicorn": "Uvicorn",
        "stack.asyncio": "asyncio",
        "stack.rest_design": "Diseño de API REST",
        "stack.openapi": "OpenAPI",
        "stack.websockets": "WebSockets",
        "stack.sse_streaming": "Transmisión por SSE",
        "stack.background_jobs": "Tareas en segundo plano",
        "stack.postgresql": "PostgreSQL",
        "stack.sql": "SQL",
        "stack.sqlalchemy": "SQLAlchemy",
        "stack.alembic": "Alembic",
        "stack.redis": "Redis",
        "stack.chromadb": "ChromaDB",
        "stack.qdrant": "Qdrant",
        "stack.query_optimization": "Optimización de consultas",
        "stack.indexing": "Indexación",
        "stack.html": "HTML",
        "stack.css": "CSS",
        "stack.gradio": "Gradio",
        "stack.streamlit": "Streamlit",
        "stack.04_04": "04 / 04",
        "stack.docker": "Docker",
        "stack.docker_compose": "Docker Compose",
        "stack.health_checks": "Comprobaciones de estado",
        "stack.cloudflare_workers": "Cloudflare Workers",
        "stack.git": "Git",
        "stack.github_actions": "GitHub Actions",
        "stack.linux": "Linux",
        "stack.bash": "Bash",
        "stack.uv": "uv",
        "stack.opentelemetry": "OpenTelemetry",
        "stack.structured_logging": "Registros estructurados",
        "stack.metrics": "Métricas",
        "stack.tracing": "Trazas",
        "stack.claude_code": "Claude Code",
        "stack.cursor": "Cursor",
        "stack.vs_code": "VS Code",
        "stack.jupyter": "Jupyter",
        "stack.colab": "Colab",
        "stack.postman": "Postman",
        "contact.linkedin": "LinkedIn &#8599;",
        "project.view_synergyx_ai_on_github": "Ver SynergyX-AI en GitHub",
        "project.view_datagentra_on_github": "Ver Datagentra en GitHub",
        "project.view_fastapi_fastmcp_autogen_on_github": "Ver fastapi-fastmcp-autogen en GitHub",
        "project.view_the_dog_recognition_pipeline_on_github": "Ver el proyecto de reconocimiento de razas de perros en GitHub",
        "ledger.filter_experience_tracks": "Filtrar la experiencia por ámbito",
        "ledger.all": "Todas",
        "hero.name": "Constantino<br>Ferrucci",
        "hero.projects": "Ver proyectos",
        "hero.base": "Montevideo <span>Uruguay</span>",
        "hero.status": "<span class=\"status-inline\"><span class=\"status-dot\" aria-hidden=\"true\"></span>Disponible para puestos internacionales</span>",
        "hero.portrait": "Retrato de Constantino Ferrucci",
        "hero.summary": "Perfil actual",
        "about.focus": "Mi trabajo",
        "fig.label": "FIG 01 &middot; ARQUITECTURA DE REFERENCIA DE AGENTES",
        "fig.idx_supervisor": "01",
        "fig.supervisor_langgraph": "Supervisor (LangGraph)",
        "fig.stateful_graph_plans_steps_and_routes_work": "Planifica y asigna tareas según el estado",
        "fig.idx_retrieval": "02a",
        "fig.retrieval_agent": "Agente RAG",
        "fig.hybrid_search_over": "Búsqueda híbrida en",
        "fig.documents": "documentos",
        "fig.idx_data": "02b",
        "fig.data_agent": "Agente de datos",
        "fig.sql_behind_a": "SQL en modo de",
        "fig.read_only_guard": "solo lectura",
        "fig.idx_tool": "02c",
        "fig.tool_agent": "Agente de APIs",
        "fig.calls_apis_and": "Llama a API y",
        "fig.services": "servicios",
        "fig.a2a_agent_cards_task_delegation": "A2A: fichas de agente, delegación",
        "fig.mcp_tool_layer": "Capa de herramientas MCP",
        "fig.fastmcp_servers": "Servidores FastMCP",
        "fig.rest_harr_mcp": "REST &harr; MCP",
        "fig.typed_schemas_pydantic": "Esquemas tipados (Pydantic)",
        "fig.autogen_review_loop": "Revisión con AutoGen",
        "fig.planner_and_critic_agents": "El planificador y el crítico",
        "fig.check_the_draft": "revisan el borrador",
        "fig.idx_answer": "03",
        "fig.answer": "Respuesta",
        "fig.cited_validated_returned": "Validada y con citas",
        "fig.stateful_graph_plans_steps": "Planifica según el estado",
        "fig.and_routes_work": "y asigna las tareas",
        "fig.hybrid_search_over_documents": "Búsqueda híbrida en documentos",
        "fig.sql_behind_a_read_only_guard": "SQL en modo de solo lectura",
        "fig.calls_apis_and_services": "Llama a API y servicios",
        "fig.wide": "FIG 01: Arquitectura de referencia de agentes",
        "fig.vertical": "FIG 01: Arquitectura de referencia de agentes en vertical",
        "fig.wideDesc": "01 Supervisor (LangGraph) reparte las tareas entre 02a Agente RAG, 02b Agente de datos y 02c Agente de APIs mediante A2A. Los agentes intercambian llamadas con la capa MCP y envían los borradores a AutoGen para su revisión antes de la 03 Respuesta. Las trazas de OpenTelemetry y las evaluaciones orientan las decisiones de enrutamiento.",
        "fig.verticalDesc": "Diagrama vertical. 01 Supervisor (LangGraph) reparte las tareas entre 02a Agente RAG, 02b Agente de datos y 02c Agente de APIs mediante A2A. Los agentes intercambian llamadas con la capa MCP y envían los borradores a AutoGen para su revisión antes de la 03 Respuesta. Las trazas de OpenTelemetry y las evaluaciones orientan las decisiones de enrutamiento.",
        "fig.step1": "01 Supervisor (LangGraph): planifica los pasos según el estado y asigna trabajo a tres agentes especializados.",
        "fig.step2": "02a Agente RAG: búsqueda híbrida en documentos. 02b Agente de datos: SQL en modo de solo lectura. 02c Agente de APIs: llamadas a API y servicios. Los agentes coordinan las tareas mediante fichas y delegación A2A. Intercambian llamadas con la capa MCP, que incluye servidores FastMCP, acceso entre REST y MCP y esquemas tipados con Pydantic.",
        "fig.step3": "Revisión con AutoGen: el planificador y el crítico revisan los borradores de los agentes antes de devolverlos.",
        "fig.step4": "03 Respuesta: se valida y se devuelve con citas. Las trazas de OpenTelemetry y las evaluaciones sin conexión sirven para revisar las rutas.",
        "fig.loop": "<strong>RETROALIMENTACIÓN:</strong> Las trazas y las evaluaciones sin conexión sirven para revisar las rutas.",
        "about.evidence.exp-wiener": "Referencias: <a href=\"#exp-wiener\">Wiener lab.</a>, <a href=\"#exp-apple\">Apple</a>",
        "about.evidence.exp-apple": "Referencias: <a href=\"#exp-apple\">Apple</a>, <a href=\"#project-datagentra\">Datagentra</a>, <a href=\"#project-fastmcp\">fastapi-fastmcp-autogen</a>",
        "about.evidence.project-dog-pipeline": "Referencias: <a href=\"#project-dog-pipeline\">Proyecto de la UNR</a>, <a href=\"#exp-unr-cv\">Visión por computadora en la UNR</a>, <a href=\"#exp-unr-nlp\">Procesamiento del lenguaje natural en la UNR</a>",

        'nav.home': 'Inicio', 'nav.chat': 'Asistente', 'nav.about': 'Sobre mí', 'nav.skills': 'Tecnologías',
        'nav.exp': 'Experiencia', 'nav.projects': 'Proyectos', 'nav.contact': 'Contacto',
        'meta.title': 'Constantino Ferrucci | Ingeniero sénior de IA generativa',
        'meta.description': 'Constantino Ferrucci, ingeniero sénior de IA generativa en Montevideo, Uruguay. Sistemas RAG y de agentes con LangGraph y MCP, backends de IA y docencia de visión por computadora en la UNR. Proyectos, experiencia y un asistente al que le podés preguntar.',
        'meta.og_description': 'Ingeniero sénior de IA generativa en Montevideo. Sistemas RAG y de agentes con LangGraph y MCP, los backends que los sostienen y docencia de visión por computadora en la UNR.',
        'meta.twitter_description': 'Ingeniero sénior de IA generativa. Sistemas RAG y de agentes con LangGraph y MCP, backends de IA y visión por computadora en la UNR.',
        'meta.og_image_alt': 'Constantino Ferrucci — Ingeniero sénior de IA generativa, Montevideo, Uruguay',
        'nav.lang': 'EN — Switch to English', 'nav.langShort': 'EN',
        'nav.langHref': '/', 'nav.langCode': 'en',
        'pr.p3case': 'Leé el caso de estudio <span aria-hidden="true">&rarr;</span>', 'pr.p3caseHref': '/es/projects/datagentra/',
        'chat.notice': 'Las conversaciones se guardan para mejorar el asistente y se envían a través de OpenRouter al proveedor de IA seleccionado. No compartas datos sensibles. Al borrar el chat, el historial solo se elimina de esta página.',
        'chat.noscript': 'Se necesita JavaScript para usar el asistente interactivo. Podés contactar a Constantino directamente desde la <a href="#contact">sección de contacto</a>.',
        'nav.themeLight': 'Cambiar a tema claro', 'nav.themeDark': 'Cambiar a tema oscuro',

        'hero.tag': 'Abierto a oportunidades internacionales',
        'hero.sub': "Desarrollo asistentes de IA que conectan modelos de lenguaje con documentos y API. También enseño visión por computadora en la UNR.",
        'hero.ctaChat': "Preguntar a mi asistente",
        'hero.ctaCv': "Descargar CV",
        'hero.title': "Ingeniero sénior de IA generativa.",
        'hero.nowLabel': "Actualmente", 'hero.now': "Apple <span>contratista a través de TCS</span>",
        'hero.teachLabel': "Docencia", 'hero.teach': "UNR <span>Visión por computadora</span>",
        'hero.baseLabel': "Residencia", 'hero.statusLabel': "Disponibilidad",

        'sk.retrieval': 'Recuperación', 'sk.orch': 'Orquestación',
        'sk.rel': 'Confiabilidad y evaluación', 'sk.serving': 'Modelos y serving',
        'sk.frameworks': 'Frameworks', 'sk.cv': 'Visión computacional', 'sk.nlp': 'NLP', 'sk.eval': 'Evaluación',
        'sk.apis': 'APIs y servicios', 'sk.data': 'Datos y almacenamiento', 'sk.front': 'Front end',
        'sk.deploy': 'Contenedores y deploy', 'sk.ci': 'Plataforma y CI',
        'sk.obs': 'Observabilidad', 'sk.dev': 'Herramientas del día a día',
        'flow.label': 'el pipeline que construyo',
        'flow.caption': 'Cómo una pregunta se convierte en una respuesta que podés rastrear hasta su fuente',
        'flow.n1': 'Consulta', 'flow.d1': 'Reescrita y expandida antes de tocar el índice',
        'flow.n2': 'Recuperación', 'flow.d2': 'Híbrida: semántica + keyword, filtrada por metadata',
        'flow.n3': 'Re-ranking', 'flow.d3': 'Un cross-encoder recorta decenas de candidatos a un puñado',
        'flow.n4': 'Grounding', 'flow.d4': 'Inyección de contexto controlada, alineada a reglas de negocio',
        'flow.n5': 'Respuesta', 'flow.d5': 'Citada, trazable y puntuada por la suite de evaluación',
        'flow.loop': 'La evaluación, la observabilidad y los feedback loops vuelven a alimentar la recuperación &mdash; esa es la parte que evita que la calidad se degrade.',
        'cmd.title': 'Paleta de comandos', 'cmd.open': 'Abrir la paleta de comandos',
        'cmd.inputLabel': 'Buscar comandos', 'cmd.results': 'Resultados',
        'cmd.closeAction': 'Cerrar', 'cmd.closeBtn': 'Cerrar paleta de comandos',
        'cmd.placeholder': 'Ir a una sección, preguntar algo, cambiar el tema…',
        'cmd.nav': 'moverse', 'cmd.run': 'ejecutar', 'cmd.close': 'cerrar',
        'cmd.empty': 'No hay nada que coincida.',
        'cmd.gNav': 'Ir a', 'cmd.gAsk': 'Preguntarle al asistente',
        'cmd.gSet': 'Ajustes', 'cmd.gLinks': 'En otro lado',
        'cmd.theme': 'Cambiar tema claro / oscuro',
        'cmd.themeSystem': 'Usar tema del sistema', 'cmd.themeSystemHint': 'sistema',
        'cmd.lang': 'Cambiar a inglés',
        'cmd.cv': 'Descargar CV', 'cmd.github': 'Abrir GitHub', 'cmd.linkedin': 'Abrir LinkedIn',
        'cmd.email': 'Enviar un mail',
        'exp.label': 'a qué me dedico',
        'exp.title': 'Más allá de la demo',
        'exp.desc': 'La mayoría de los proyectos de GenAI se mueren entre la notebook y producción. Mi trabajo es lo que viene después: que la recuperación sea precisa, que las respuestas sean trazables y que todo aguante carga real.',
        'exp.p1t': "Recuperación de información y evaluación",
        'exp.p1d': "Los sistemas de búsqueda combinan búsqueda híbrida, filtros de metadatos y reordenación de resultados en manuales técnicos, archivos PDF y bases de datos. Así es posible rastrear las fuentes de cada respuesta. Los controles contrastan las respuestas con registros verificados y aplican las reglas de negocio.",
        'exp.p2t': "Agentes, MCP y servicios de backend",
        'exp.p2d': "Los agentes desarrollados con LangChain, LangGraph y MCP usan herramientas para conectar modelos de lenguaje con API y bases de datos. Estos servicios se implementan con FastAPI y se despliegan en contenedores Docker.",
        'exp.p3t': "Visión por computadora y docencia",
        'exp.p3d': "El proyecto del curso abarca búsqueda por similitud, clasificación y detección de objetos. En la UNR evalúo la búsqueda por similitud con NDCG@10. Actualmente enseño visión por computadora; antes enseñé procesamiento del lenguaje natural.",

        'chat.label': "Asistente",
        'chat.title': 'Hablá con mi asistente',
        'chat.desc': "Puedes preguntar por mi trabajo, mis proyectos o mis clases en la UNR, o elegir una de las preguntas de abajo.",
        'chat.loading': "Cargando modelos…",
        'chat.model': 'Modelo', 'chat.clear': 'Limpiar',
        'chat.provider': 'Proveedor del modelo', 'chat.modelLabel': 'Modelo de lenguaje',
        'chat.assistant': 'Asistente', 'chat.you': 'Vos', 'chat.thinking': 'Pensando…',
        'chat.greeting': "Hola, soy el asistente de Constantino. ¿Qué te gustaría saber sobre él?",
        'chat.s1': '¿En qué trabaja en Apple?',
        'chat.s2': '¿Cómo arma RAG para producción?',
        'chat.s3': '¿Qué enseña en la UNR?',
        'chat.s4': '¿Está abierto a relocarse?',
        'chat.inputLabel': 'Tu pregunta',
        'chat.placeholder': 'Escribí tu pregunta…',
        'chat.send': 'Enviar mensaje',
        'chat.ready': '%n modelos disponibles',
        'chat.pick': 'Elegí un proveedor y un modelo para empezar.',
        'chat.failed': 'No se pudieron cargar los modelos. Recargá la página.',
        'chat.err': 'No pude responder: %m. Probá de nuevo o elegí otro modelo.',
        'chat.empty': '(respuesta vacía)',
        'chat.retry': 'Reintentar',
        'chat.noModels': 'No hay modelos disponibles en este momento.',
        'chat.loadErr': 'No se pudieron cargar los modelos: %m',
        'chat.timeout': 'La solicitud excedió el tiempo de espera.',
        'chat.streamTimeout': 'La respuesta se detuvo antes de finalizar.',
        'chat.interrupted': 'La respuesta se interrumpió antes de completarse.',
        'chat.invalidReply': 'El servidor devolvió una respuesta inesperada.',
        'chat.httpError': 'El servidor respondió con HTTP %s.',
        'chat.apiError': 'El servicio del asistente devolvió un error.',
        'chat.responding': 'El asistente está respondiendo…',
        'chat.replyReady': 'Respuesta del asistente',
        'chat.cleared': 'Conversación borrada.',
        'chat.jumpLatest': 'Ir al último mensaje',

        'about.label': "Perfil",
        'about.title': "Sobre mí",
        'about.p1': "Trabajé tres años en <strong>Wiener lab.</strong>, donde desarrollé asistentes internos de soporte técnico y atención al cliente, sistemas de visión por computadora para analizar documentos y procesos de datos para laboratorios clínicos. Hoy trabajo con <strong>Apple</strong> como contratista a través de Tata Consultancy Services. Conecto modelos de lenguaje con datos de la empresa, API y procesos internos mediante LangChain, LangGraph y MCP.",
        'about.p2': "En la <strong>Universidad Nacional de Rosario</strong> enseño visión por computadora como auxiliar de primera. Antes enseñé procesamiento del lenguaje natural en la misma carrera.",
        'about.p3': "Tras completar la secundaria técnica en electromecánica, obtuve el título de la Tecnicatura Universitaria en Inteligencia Artificial de la UNR. Actualmente curso la Licenciatura en Inteligencia Artificial.",
        'about.p4': 'Antes del software completé una tecnicatura secundaria en electromecánica; desde 2022 trabajo full-time en ingeniería de IA.',
        'about.s1': 'Años en ingeniería de IA', 'about.s2': 'Cátedras dictadas en UNR',
        'about.s3': 'Países donde trabajé', 'about.s4': 'Nivel profesional',

        'skills.label': 'tech stack', 'skills.title': "Herramientas que uso",
        'skills.desc': 'Cuatro áreas, desglosadas como las pienso en la práctica &mdash; no un muro plano de logos. Cada tarjeta cierra con dónde podés verlo funcionando.',
        'skills.proof1': "SynergyX-AI, Datagentra y fastapi-fastmcp-autogen usan representaciones vectoriales, agentes o MCP.",
        'skills.proof2': "Datagentra usa SQLite. El proyecto de reconocimiento de razas de perros usa FastAPI y pgvector.",
        'skills.proof3': "Desarrollé el sistema de reconocimiento de razas de perros para mi curso de visión por computadora en la UNR.",
        'skills.proof4': 'El asistente de este sitio corre en un Cloudflare Worker.',
        'skills.g1': 'GenAI y sistemas LLM', 'skills.g2': 'ML, CV y NLP',
        'skills.g3': 'Backend y datos', 'skills.g4': 'Infra y herramientas',

        'tl.label': 'trayectoria', 'tl.title': "Experiencia y formación",
        'tl.desc': 'Dos carriles en paralelo: construir sistemas de IA en la industria y enseñarlos en la Universidad Nacional de Rosario.',
        'tl.d1': "Mayo de 2026 &ndash; actualidad", 'tl.t1': 'Ingeniero Senior de IA Generativa',
        'tl.c1': 'Apple (contratista) vía Tata Consultancy Services · Montevideo, Uruguay',
        'tl.b1': "Desarrollo automatizaciones con IA generativa para equipos de negocio y de TI junto con arquitectos de automatización, responsables de producto y equipos de negocio. Conectamos modelos de lenguaje con API, scripts, RPA y flujos basados en eventos. Usamos agentes con LangChain, LangGraph y MCP, RAG con bases de datos vectoriales y salidas estructuradas. Aplicamos controles de seguridad y cumplimiento durante el despliegue y la supervisión.",
        'tl.d2': "Octubre de 2024 &ndash; actualidad", 'tl.t2': "Auxiliar de Primera, Visión por Computadora",
        'tl.c2': 'Universidad Nacional de Rosario · Rosario, Argentina',
        'tl.b2': "Enseño visión por computadora en la Tecnicatura Universitaria en Inteligencia Artificial. Las prácticas combinan fundamentos con Python, PyTorch, OpenCV y Hugging Face Transformers. Desarrollé el sistema de tres etapas que usan los estudiantes y colaboro con el equipo docente en el programa y las evaluaciones.",
        'tl.d3': "Junio de 2023 &ndash; abril de 2026", 'tl.t3': 'Desarrollador de IA',
        'tl.c3': 'Wiener lab. · Rosario, Argentina',
        'tl.b3': "Desarrollé asistentes basados en modelos de lenguaje para soporte técnico, atención al cliente y consultas sobre productos. Consultaban documentación interna, manuales técnicos, archivos PDF, bases de datos relacionales y buscadores. Los sistemas RAG combinaban búsqueda vectorial, filtros de metadatos y reglas de negocio. También incorporaban datos médicos y técnicos y se integraban con API internas y servicios de autenticación.",
        'tl.d4': "2022 &ndash; 2024", 'tl.t4': 'Tecnicatura Universitaria en Inteligencia Artificial',
        'tl.c4': 'Universidad Nacional de Rosario',
        'tl.b4': "Tecnicatura en inteligencia artificial con formación en aprendizaje profundo, visión por computadora, procesamiento del lenguaje natural y aplicaciones industriales.",

        'tl.pro': 'Profesional', 'tl.aca': 'Académico y docencia',
        'tl.d5': "Octubre de 2024 &ndash; mayo de 2026", 'tl.t5': "Auxiliar de Primera, Procesamiento del Lenguaje Natural",
        'tl.c5': 'Universidad Nacional de Rosario · Rosario, Argentina',
        'tl.b5': "En la misma carrera enseñé los fundamentos del procesamiento del lenguaje natural, representaciones vectoriales, transformadores y modelado del lenguaje aplicado. Preparé materiales y evaluaciones prácticas.",
        'tl.d7': "2024 &ndash; actualidad", 'tl.t7': 'Licenciatura en Inteligencia Artificial',
        'tl.c7': 'Universidad Nacional de Rosario',
        'tl.b7': "Licenciatura en inteligencia artificial en curso. Continuación de la tecnicatura que completé en 2024.",
        'tl.d6': "2014 &ndash; 2020", 'tl.t6': 'Tecnicatura secundaria en electromecánica',
        'tl.c6': 'EETP N° 466 Manuel N. Savio · Rosario, Argentina',
        'tl.b6': 'Tecnicatura secundaria (EETP N° 466).',
        'pr.label': 'proyectos', 'pr.title': "Proyectos seleccionados",
        'pr.desc': 'Una selección de lo que hago cuando nadie me lo pide.',
        'pr.new': 'Lo último',
        'pr.p1lead': "SynergyX-AI convierte un conjunto de currículos y la descripción de un proyecto en tres opciones de equipo explicadas (Lean, Balanced y Premium), con roles asignados y brechas de competencias.",
        'pr.p1a': "Las salidas estructuradas de OpenAI extraen roles, tecnologías, áreas de conocimiento y seniority de currículos en PDF o TXT y los guardan en SQLite.",
        'pr.p1b': "Los embeddings (text-embedding-3-small) preordenan a los candidatos cuando hay más de 15, antes de que el modelo arme los equipos.",
        'pr.p1c': "Cada equipo explica su sinergia, el rol de cada integrante y las competencias que le faltan.",
        'pr.p1d': "El backend en FastAPI y SQLModel separa proyectos, candidatos y equipos en módulos de rutas. La interfaz usa React 19, Vite, TypeScript y Tailwind CSS 4.",
        'pr.p1e': "Pensado para universidades, hackatones y programas de innovación. 19 tests de backend y 8 de frontend corren en CI con GitHub Actions.",
        'pr.p2lead': "Una misma función puede atender una ruta REST y una herramienta MCP sin duplicar la lógica en ninguna de las dos direcciones.",
        'pr.p2a': "De MCP a FastAPI: inspecciona las herramientas registradas, genera modelos de Pydantic y registra las rutas POST correspondientes.",
        'pr.p2b': "De FastAPI a MCP: recorre las rutas, extrae sus modelos de Pydantic y las expone como herramientas MCP.",
        'pr.p2c': "FastAPI genera la documentación de Swagger automáticamente.",
        'pr.p3lead': "Datagentra recibe una pregunta en inglés, genera SQL, explica el resultado y sugiere un gráfico.",
        'pr.p3a': "El pipeline planifica la consulta, genera SQL, la ejecuta con reintentos, resume el resultado, sugiere un gráfico y responde.",
        'pr.p3b': "Un control de solo lectura en la aplicación bloquea las sentencias de escritura y de esquema (INSERT, UPDATE, DELETE, DROP, CREATE, ALTER y otras) antes de que lleguen a la base de datos.",
        'pr.p3c': "Consulta SQLite, PostgreSQL, MySQL o archivos CSV y Excel subidos, con OpenAI o con Ollama en local. 87 tests de backend y 15 de frontend corren en CI con GitHub Actions.",
        'pr.p4title': 'Pipeline de reconocimiento de razas de perros',
        'pr.p4lead': "Desarrollé este sistema para el curso de visión por computadora que dicto en la UNR.",
        'pr.p4a': "Tres etapas: búsqueda por similitud entre vectores, clasificación supervisada y detección de objetos.",
        'pr.p4b': "FastAPI devuelve HTTP 202 y un identificador de tarea. Los vectores se guardan en pgvector, con distancias coseno y L2. El modelo que los genera se puede sustituir.",
        'pr.p4c': "Los estudiantes entrenan sus propios modelos. La evaluación usa NDCG@10, precisión, exhaustividad y F1.",
        'pr.more': 'Más en GitHub',

        'ct.label': 'contacto', 'ct.title': "Contacto",
        'ct.desc': "Me interesan las oportunidades internacionales en IA generativa, arquitectura de sistemas con modelos de lenguaje e ingeniería de backend: en relación de dependencia o por contrato, en modalidad remota, híbrida o presencial, y con disposición a mudarme.",
        'ct.email': 'Escribime',
        'cf.title': 'Mandame un mensaje', 'cf.draftTitle': 'Revisá tu mensaje',
        'cf.name': 'Tu nombre', 'cf.email': 'Tu mail', 'cf.message': 'Mensaje',
        'cf.send': 'Enviar mensaje', 'cf.sending': 'Enviando…',
        'cf.sent': 'Mensaje enviado. Te respondo por mail.',
        'cf.limit': 'Demasiados mensajes seguidos. Esperá un minuto y probá de nuevo.',
        'cf.invalid': 'Revisá el nombre, el mail y el mensaje.',
        'cf.err': 'No se pudo enviar el mensaje. Probá de nuevo o escribime a constantinoferrucci@gmail.com.',
        'cf.draftReady': 'Tu mensaje está listo. Revisalo y apretá el botón para enviarlo.',
        'ft.made': 'Hecho por', 'ft.loc': 'Montevideo, Uruguay',
        'a11y.skip': 'Saltar al contenido', 'a11y.nav': 'Navegación principal',
        'a11y.theme': 'Cambiar tema', 'a11y.menu': 'Abrir menú', 'a11y.menuClose': 'Cerrar menú',
        'a11y.top': 'Volver arriba', 'a11y.log': 'Conversación con el asistente'
    }
};

let lang = 'en';

function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function applyLang(next, translateContent = true) {
    lang = (next === 'es') ? 'es' : 'en';
    document.documentElement.setAttribute('lang', lang);

    if (translateContent) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.innerHTML = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });
        // "placeholder:chat.placeholder;aria-label:chat.send"
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
                const [attr, key] = pair.split(':');
                if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
            });
        });
    }

    const langBtn = document.getElementById('langToggle');
    langBtn.setAttribute('aria-label', t('nav.lang'));
    langBtn.setAttribute('lang', lang === 'en' ? 'es' : 'en');
    langBtn.querySelector('.lang-code').textContent = t('nav.langShort');

    document.dispatchEvent(new CustomEvent('langchange'));
}

// Each language has its own URL (/ and /es/, pre-rendered by scripts/build-es.mjs),
// so the page's own lang decides the content. The head script handles the
// redirect from / for Spanish readers; the toggle stores the explicit choice
// and navigates to the other URL, keeping the current section.
const pageLang = document.documentElement.lang === 'es' ? 'es' : 'en';

// The toggle is a plain link to the other URL (works without JS); with JS it
// also stores the explicit choice and keeps the current section.
document.getElementById('langToggle').addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
    e.preventDefault();
    const next = pageLang === 'en' ? 'es' : 'en';
    try { localStorage.setItem('lang', next); } catch (err) { /* storage blocked */ }
    const url = new URL(e.currentTarget.getAttribute('href'), location.href);
    url.hash = location.hash;
    location.assign(url.href);
});

// Content is already in the page language; only refresh dynamic labels.
applyLang(pageLang, false);

// ==================== THEME ====================
// Three states: explicit "light", explicit "dark", or unset = follow the OS.
// Rendering is separated from persisting so first visits track OS changes
// without writing to localStorage; only an explicit choice persists.
const THEME_COLORS = { light: '#f6f5f1', dark: '#0e0e0c' };
const themeToggle = document.getElementById('themeToggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredTheme() {
    try {
        const stored = localStorage.getItem('theme');
        return (stored === 'light' || stored === 'dark') ? stored : null;
    } catch (e) {
        return null;
    }
}

function currentTheme() {
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'light' || explicit === 'dark') return explicit;
    return systemDark.matches ? 'dark' : 'light';
}

function syncThemeColorMeta(theme) {
    const color = THEME_COLORS[theme] || THEME_COLORS.dark;
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
        meta.setAttribute('content', color);
    });
}

function syncThemeLabel() {
    themeToggle.setAttribute('aria-label', t(currentTheme() === 'dark' ? 'nav.themeLight' : 'nav.themeDark'));
}

function renderTheme(override) {
    if (override === 'light' || override === 'dark') {
        document.documentElement.setAttribute('data-theme', override);
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    const effective = currentTheme();
    syncThemeColorMeta(effective);
    syncThemeLabel();
    document.dispatchEvent(new CustomEvent('themechange', {
        detail: { theme: effective, source: override ? 'explicit' : 'system' }
    }));
}

function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
        try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked */ }
        renderTheme(theme);
    } else {
        try { localStorage.removeItem('theme'); } catch (e) { /* storage blocked */ }
        renderTheme(null);
    }
}

themeToggle.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    withViewTransition(() => applyTheme(next));
});

// The label describes the *next* state, so it has to follow a language change.
document.addEventListener('langchange', syncThemeLabel);

// Follow the OS while the user has not made an explicit choice
systemDark.addEventListener('change', () => {
    if (!document.documentElement.hasAttribute('data-theme')) {
        renderTheme(null);
    }
});

renderTheme(getStoredTheme());

// ==================== OVERLAY & FOCUS HELPERS ====================
// Single owner for document body scroll lock across modal overlays
// (mobile drawer and command palette).
const scrollLockOwners = new Set();

function acquireScrollLock(owner) {
    scrollLockOwners.add(owner);
    document.body.style.overflow = 'hidden';
}

function releaseScrollLock(owner) {
    scrollLockOwners.delete(owner);
    if (scrollLockOwners.size === 0) {
        document.body.style.overflow = '';
    }
}

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
].join(', ');

function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(el => {
        if (el.closest('[hidden], [inert]')) return false;
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden';
    });
}

function trapTabInContainer(event, container) {
    if (event.key !== 'Tab') return;
    const focusables = getFocusableElements(container);
    if (!focusables.length) {
        event.preventDefault();
        return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (!container.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
    }
}

function findSectionHeading(target) {
    if (!target) return null;
    if (/^H[1-6]$/.test(target.tagName)) return target;
    return target.querySelector('h1, h2, h3, h4, h5, h6') || target;
}

function focusHeadingTemporarily(heading) {
    if (!heading) return;
    if (!heading.hasAttribute('tabindex')) {
        heading.setAttribute('tabindex', '-1');
        heading.addEventListener('blur', () => {
            if (heading.getAttribute('tabindex') === '-1') {
                heading.removeAttribute('tabindex');
            }
        }, { once: true });
    }
    heading.focus({ preventScroll: true });
}

function navigateToSection(hash, { updateHash = false } = {}) {
    const target = hash ? document.querySelector(hash) : null;
    if (!target) return;
    if (updateHash && window.location.hash !== hash) {
        try { history.pushState(null, '', hash); } catch (e) { /* restricted history */ }
    }
    target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    focusHeadingTemporarily(findSectionHeading(target));
}

// ==================== MOBILE NAV ====================
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
const navBackdrop = document.getElementById('navBackdrop');
const mobileNavQuery = window.matchMedia('(max-width: 900px)');

// Background regions and other nav controls made inert while the mobile drawer
// is open as a modal. #hamburger stays interactive so pointer users can close
// via the X button; #navBackdrop stays clickable to dismiss.
const drawerInertTargets = [
    document.querySelector('.skip-link'),
    document.getElementById('main'),
    document.querySelector('footer.site-foot'),
    document.getElementById('toTop'),
    document.querySelector('.nav .brand'),
    ...Array.from(document.querySelectorAll('.nav-actions > *')).filter(el => el !== hamburger)
].filter(Boolean);

function isMenuOpen() {
    return hamburger.getAttribute('aria-expanded') === 'true';
}

function syncMenuLabel() {
    const open = isMenuOpen();
    hamburger.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menu'));
    if (open) {
        navLinksEl.setAttribute('aria-label', t('a11y.nav'));
    }
}

function setDrawerBackgroundInert(inert) {
    drawerInertTargets.forEach(el => {
        el.inert = inert;
    });
}

function setMenu(open, { restoreFocus = false } = {}) {
    const wasOpen = isMenuOpen();
    if (open && !mobileNavQuery.matches) return;
    if (open === wasOpen) {
        syncMenuLabel();
        return;
    }
    navLinksEl.classList.toggle('mobile-open', open);
    navBackdrop.classList.toggle('visible', open);
    hamburger.setAttribute('aria-expanded', String(open));
    if (open) {
        navLinksEl.setAttribute('role', 'dialog');
        navLinksEl.setAttribute('aria-modal', 'true');
        navLinksEl.setAttribute('aria-label', t('a11y.nav'));
        setDrawerBackgroundInert(true);
        acquireScrollLock('nav');
    } else {
        navLinksEl.removeAttribute('role');
        navLinksEl.removeAttribute('aria-modal');
        navLinksEl.removeAttribute('aria-label');
        setDrawerBackgroundInert(false);
        releaseScrollLock('nav');
    }
    syncMenuLabel();
    if (open) {
        const firstLink = navLinksEl.querySelector('.nav-link');
        if (firstLink) firstLink.focus();
    } else if (restoreFocus && window.getComputedStyle(hamburger).display !== 'none') {
        hamburger.focus();
    }
}

hamburger.addEventListener('click', () => {
    const next = !isMenuOpen();
    setMenu(next, { restoreFocus: !next });
});
navBackdrop.addEventListener('click', () => setMenu(false, { restoreFocus: true }));
navLinksEl.addEventListener('click', e => {
    const link = e.target.closest('.nav-link');
    if (!link || !isMenuOpen()) return;
    const hash = link.getAttribute('href');
    if (hash && hash.startsWith('#')) {
        e.preventDefault();
        setMenu(false, { restoreFocus: false });
        navigateToSection(hash, { updateHash: true });
    } else {
        setMenu(false, { restoreFocus: false });
    }
});
document.addEventListener('keydown', e => {
    if (!isMenuOpen() || isCmdkOpen()) return;
    if (e.key === 'Escape') {
        e.preventDefault();
        setMenu(false, { restoreFocus: true });
        return;
    }
    if (e.key === 'Tab') {
        trapTabInContainer(e, navLinksEl);
    }
});
// Leaving the mobile breakpoint must not strand the page in the open state
mobileNavQuery.addEventListener('change', e => {
    if (!e.matches && isMenuOpen()) setMenu(false, { restoreFocus: false });
});
document.addEventListener('langchange', syncMenuLabel);
syncMenuLabel();

// ==================== NAV STATE ON SCROLL ====================
// rAF-throttled: the old handler ran a querySelector + offsetTop read per link
// on every scroll event, which forced a layout on each one.
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');
let scrollTicking = false;

function syncToTopLabel() {
    toTop.setAttribute('aria-label', t('a11y.top'));
}
document.addEventListener('langchange', syncToTopLabel);
syncToTopLabel();

function onScrollFrame() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 50);
    toTop.classList.toggle('visible', y > 600);
    scrollTicking = false;
}

window.addEventListener('scroll', () => {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScrollFrame); }
}, { passive: true });

toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});

// Active link tracking via IntersectionObserver instead of scroll math
const navLinkEls = Array.from(document.querySelectorAll('.nav-link'));
let heroVisible = true;
let currentSection = null;
function syncCurrentLink() {
    navLinkEls.forEach(link => {
        const active = !heroVisible && link.hash === '#' + currentSection;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    });
}
const heroObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    syncCurrentLink();
});
heroObserver.observe(document.getElementById('hero'));

const sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
        if (entry.isIntersecting) currentSection = entry.target.id;
    }
    syncCurrentLink();
}, { rootMargin: '-45% 0px -50% 0px' });

navLinkEls.forEach(l => {
    const target = document.querySelector(l.getAttribute('href'));
    if (target) sectionObserver.observe(target);
});

// ==================== REVEAL ON SCROLL ====================
// Keep .reveal content visible by default; only enable reveal hiding after
// the IntersectionObserver is installed so JS failure never hides #chat.
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) el.classList.add('visible');
    });
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);          // reveal is one-shot
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => {
        if (!el.classList.contains('visible')) revealObserver.observe(el);
    });
    document.documentElement.classList.add('js');
} else {
    revealEls.forEach(el => el.classList.add('visible'));
}

// ==================== CHAT BOT ====================
const WORKER_URL = 'https://prueba.constantino-ferrucci.workers.dev';

// Exact id, not a substring: 'gpt-5.6-terra' is also a prefix of
// 'gpt-5.6-terra-pro', so includes() could silently pick the wrong one.
const DEFAULT_MODEL_ID = 'openai/gpt-5.6-terra';

// Stay well under the Worker's request limits (worker/worker.js: MAX_MESSAGES 40,
// MAX_TOTAL_CHARS 24 000, MAX_REQUEST_BYTES 64 KiB) so long conversations keep
// working: the oldest turns are dropped first. 16 000 chars stays under the
// byte cap even with multi-byte text and JSON escaping.
const HISTORY_MAX_MESSAGES = 30;
const HISTORY_MAX_CHARS = 16_000;

function trimHistory(messages) {
    const out = messages.slice();
    let total = out.reduce((n, m) => n + m.content.length, 0);
    while (out.length > 1 && (out.length > HISTORY_MAX_MESSAGES || total > HISTORY_MAX_CHARS)) {
        total -= out.shift().content.length;
        // The conversation sent upstream always starts with a visitor turn.
        while (out.length > 1 && out[0].role !== 'user') total -= out.shift().content.length;
    }
    return out;
}

const MODELS_TIMEOUT_MS = 20_000;
const CHAT_TOTAL_TIMEOUT_MS = 60_000;
const STREAM_IDLE_TIMEOUT_MS = 20_000;
const SCROLL_BOTTOM_THRESHOLD_PX = 48;

let conversationTurns = [];
let conversationGen = 0;
let conversationId = newConversationId();

// Groups the stored turns of one chat. It lives in memory and identifies nobody.
// Without it the Worker stores nothing: that is how "Do Not Track" and ?stats=off opt out.
function newConversationId() {
    try {
        if (navigator.doNotTrack === '1' || localStorage.getItem('umami.disabled')) return undefined;
        return crypto.randomUUID();
    } catch {
        return undefined;
    }
}
let nextTurnId = 1;
let isSending = false;
let activeSendToken = 0;
let activeAbort = null;
let stickToBottom = true;
let announceTimer = null;

let allModels = [];
let modelsByProvider = {};
let modelsPromise = null;
let modelsState = 'idle'; // 'idle' | 'loading' | 'ready' | 'empty' | 'error' | 'pick'
let modelsErrorDetail = '';

// Standalone incremental SSE parser (WHATWG EventSource framing).
// Supports CR, LF and CRLF line endings across chunk boundaries, multi-line
// data fields, SSE comments, [DONE] termination, and EOF-without-[DONE].
function createSSEParser(onEvent) {
    let lineBuffer = '';
    let dataLines = [];
    let eventType = '';
    let pendingCR = false;
    let sawStart = false;
    let completed = false;

    function dispatchEvent() {
        if (completed) return;
        if (dataLines.length === 0) {
            eventType = '';
            return;
        }
        const data = dataLines.join('\n');
        const event = eventType || 'message';
        dataLines = [];
        eventType = '';
        if (data.trim() === '[DONE]') {
            completed = true;
            if (onEvent) onEvent({ type: 'done', event, data: '[DONE]' });
            return;
        }
        if (onEvent) onEvent({ type: 'event', event, data });
    }

    function processLine(line) {
        if (completed) return;
        if (line === '') {
            dispatchEvent();
            return;
        }
        if (line.startsWith(':')) return;
        const colonIdx = line.indexOf(':');
        let field;
        let value;
        if (colonIdx === -1) {
            field = line;
            value = '';
        } else {
            field = line.slice(0, colonIdx);
            value = line.slice(colonIdx + 1);
            if (value.startsWith(' ')) value = value.slice(1);
        }
        if (field === 'data') {
            dataLines.push(value);
        } else if (field === 'event') {
            eventType = value;
        }
    }

    function feed(chunk) {
        if (!chunk || completed) return;
        let i = 0;
        if (!sawStart) {
            sawStart = true;
            if (chunk.charCodeAt(0) === 0xFEFF) i = 1;
        }
        if (pendingCR) {
            pendingCR = false;
            if (i < chunk.length && chunk.charCodeAt(i) === 10) i += 1;
        }
        let segStart = i;
        while (i < chunk.length && !completed) {
            const code = chunk.charCodeAt(i);
            if (code === 13 || code === 10) {
                if (i > segStart) lineBuffer += chunk.slice(segStart, i);
                const line = lineBuffer;
                lineBuffer = '';
                processLine(line);
                if (code === 13) {
                    if (i + 1 < chunk.length) {
                        if (chunk.charCodeAt(i + 1) === 10) i += 1;
                    } else {
                        pendingCR = true;
                    }
                }
                i += 1;
                segStart = i;
            } else {
                i += 1;
            }
        }
        if (!completed && segStart < chunk.length) {
            lineBuffer += chunk.slice(segStart);
        }
    }

    function finish() {
        const hasTrailingData = !completed && (lineBuffer.length > 0 || dataLines.length > 0);
        return {
            completed,
            interrupted: !completed,
            hasTrailingData
        };
    }

    return {
        feed,
        finish,
        isCompleted: () => completed
    };
}

// ==================== LAZY CHAT MARKDOWN DEPS ====================
// marked + DOMPurify ship zero bytes on first paint. They are injected on the
// first sign the visitor wants the chat (input focus/click, a suggestion tap,
// or the chat section scrolling into view) and the promise is cached, so the
// pair loads at most once. Until they arrive — or if the CDN fails —
// renderMarkdown() below falls back to escaped plain text, never innerHTML
// of untrusted content.
const CHAT_DEPS = [
    'https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js',
    'https://cdn.jsdelivr.net/npm/dompurify@3.1.6/dist/purify.min.js'
];
let chatDepsPromise = null;

function ensureChatDeps() {
    if (typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined') {
        return Promise.resolve();
    }
    if (!chatDepsPromise) {
        chatDepsPromise = Promise.all(CHAT_DEPS.map(src => new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src;
            s.async = true;
            s.onload = resolve;
            s.onerror = () => reject(new Error('Failed to load ' + src));
            document.head.appendChild(s);
        })));
    }
    return chatDepsPromise;
}

let chatDepsKicked = false;
function kickChatDeps() {
    if (chatDepsKicked) return chatDepsPromise;
    chatDepsKicked = true;
    ensureChatDeps().catch(() => { /* renderMarkdown() falls back to plain text */ });
    return chatDepsPromise;
}
const chatMessagesEl = document.getElementById('chatMessages');
const userInputEl = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const suggestionsEl = document.getElementById('chatSuggestions');
const statusEl = document.getElementById('modelsStatus');
const retryModelsBtn = document.getElementById('retryModelsBtn');
const providerSelectEl = document.getElementById('providerSelect');
const modelSelectEl = document.getElementById('modelSelectEl');
const selectedModelEl = document.getElementById('selectedModel');
const jumpLatestBtn = document.getElementById('jumpLatestBtn');
const chatLiveStatusEl = document.getElementById('chatLiveStatus');

// ==================== CONTACT MESSAGES ====================
// One form, two places: the Contact section, and a prefilled copy inside the
// chat when the assistant drafts a message. Only the visitor can send either.
const CONTACT_MARKER = '[[CONTACT_DRAFT]]';
const contactFormEl = document.getElementById('contactForm');

// Tells assets/js/analytics.js about results; never pass what the visitor wrote.
function reportStat(name, data) {
    document.dispatchEvent(new CustomEvent('site:track', { detail: { name, data } }));
}

function bindContactForm(form, source) {
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.contact-status');
    const report = (key, failed) => {
        status.textContent = t(key);
        status.classList.toggle('err', failed);
    };
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (button.disabled) return;
        button.disabled = true;
        report('cf.sending', false);
        let sent = false;
        try {
            const response = await fetch(`${WORKER_URL}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), source }),
                signal: AbortSignal.timeout(20_000)
            });
            sent = response.ok;
            if (sent) reportStat('contact-sent', { source });
            if (sent) report('cf.sent', false);
            else report(response.status === 429 ? 'cf.limit' : response.status === 400 ? 'cf.invalid' : 'cf.err', true);
        } catch {
            report('cf.err', true);
        }
        if (sent && source === 'assistant') {
            form.querySelectorAll('input, textarea').forEach(field => { field.readOnly = true; });
            return;
        }
        if (sent) form.reset();
        button.disabled = false;
    });
    form.hidden = false;
}

// Text the visitor may see: everything before the marker. While streaming, also
// hold back a tail that could still turn into the marker.
function visibleChatText(text, streaming = false) {
    const at = text.indexOf(CONTACT_MARKER);
    if (at !== -1) return text.slice(0, at);
    if (streaming) {
        for (let n = Math.min(CONTACT_MARKER.length - 1, text.length); n > 0; n--) {
            if (text.endsWith(CONTACT_MARKER.slice(0, n))) return text.slice(0, -n);
        }
    }
    return text;
}

function parseContactDraft(text) {
    const at = text.indexOf(CONTACT_MARKER);
    if (at === -1) return null;
    const json = text.slice(at + CONTACT_MARKER.length);
    try {
        const draft = JSON.parse(json.slice(json.indexOf('{'), json.lastIndexOf('}') + 1));
        return ['name', 'email', 'message'].every(key => typeof draft?.[key] === 'string') ? draft : null;
    } catch {
        return null;
    }
}

function appendContactDraft(msgEl, draft) {
    const form = contactFormEl.cloneNode(true);
    form.removeAttribute('id');
    form.querySelector('.contact-trap').remove();
    form.reset();
    form.querySelector('.contact-form-title').textContent = t('cf.draftTitle');
    form.querySelector('button[type="submit"]').disabled = false;
    const status = form.querySelector('.contact-status');
    status.textContent = '';
    status.classList.remove('err');
    for (const key of ['name', 'email', 'message']) form.elements[key].value = draft[key];
    bindContactForm(form, 'assistant');
    msgEl.querySelector('.msg-body').appendChild(form);
    maybeScrollToLatest(false);
}

bindContactForm(contactFormEl, 'form');

function greetingHTML() {
    return `
        <div class="message assistant">
            <div class="message-header">
                <div class="msg-avatar" aria-hidden="true">CF</div>
                <span class="msg-label" data-i18n="chat.assistant">${t('chat.assistant')}</span>
            </div>
            <div class="msg-body" data-i18n="chat.greeting">${t('chat.greeting')}</div>
        </div>`;
}

// The advanced panel is collapsed by default: picking a model is a power-user
// detour, not the thing a recruiter came here to do.
const advancedBtn = document.getElementById('advancedBtn');
const advancedPanel = document.getElementById('advancedPanel');
advancedBtn.addEventListener('click', () => {
    const open = advancedBtn.getAttribute('aria-expanded') !== 'true';
    advancedBtn.setAttribute('aria-expanded', String(open));
    advancedPanel.hidden = !open;
    if (open) ensureModels();
});

// One tap to ask the questions people actually want answered
suggestionsEl.addEventListener('click', e => {
    kickChatDeps();
    const chip = e.target.closest('.suggestion');
    if (!chip || isSending) return;
    userInputEl.value = chip.textContent.trim();
    sendMessage();
});

// First chat intent pulls the markdown deps in the background, so they are
// warm by the time the first reply needs rendering.
userInputEl.addEventListener('focus', kickChatDeps, { once: true });
userInputEl.addEventListener('click', kickChatDeps, { once: true });
if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries, obs) => {
        if (entries[0].isIntersecting) { kickChatDeps(); obs.disconnect(); }
    }).observe(document.getElementById('chat'));
}

const overlay = document.getElementById('loadingOverlay');
function setOverlayVisible(visible) {
    overlay.hidden = !visible;
    overlay.classList.toggle('hidden', !visible);
}
setOverlayVisible(false);

function extractErrorMessage(data, fallback) {
    if (!data || typeof data !== 'object') return fallback;
    if (typeof data.error === 'string' && data.error.trim()) return data.error.trim();
    if (data.error && typeof data.error.message === 'string' && data.error.message.trim()) {
        return data.error.message.trim();
    }
    return fallback;
}

async function readHttpError(response) {
    const fallback = t('chat.httpError').replace('%s', String(response.status));
    try {
        const text = await response.text();
        if (!text) return fallback;
        try {
            const parsed = JSON.parse(text);
            return extractErrorMessage(parsed, fallback);
        } catch {
            return fallback;
        }
    } catch {
        return fallback;
    }
}

function renderModelsStatus() {
    if (modelsState === 'ready') {
        statusEl.textContent = t('chat.ready').replace('%n', allModels.length);
        statusEl.className = 'advanced-hint ok';
        retryModelsBtn.hidden = true;
    } else if (modelsState === 'empty') {
        statusEl.textContent = t('chat.noModels');
        statusEl.className = 'advanced-hint err';
        retryModelsBtn.hidden = false;
    } else if (modelsState === 'error') {
        statusEl.textContent = t('chat.loadErr').replace('%m', modelsErrorDetail || t('chat.apiError'));
        statusEl.className = 'advanced-hint err';
        retryModelsBtn.hidden = false;
    } else if (modelsState === 'pick') {
        statusEl.textContent = t('chat.pick');
        statusEl.className = 'advanced-hint err';
        retryModelsBtn.hidden = true;
    } else {
        statusEl.textContent = '';
        statusEl.className = 'advanced-hint';
        retryModelsBtn.hidden = true;
    }
}

function ensureModels() {
    if (!modelsPromise) modelsPromise = loadModels();
    return modelsPromise;
}

async function loadModels() {
    modelsState = 'loading';
    modelsErrorDetail = '';
    retryModelsBtn.disabled = true;
    setOverlayVisible(true);

    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
    }, MODELS_TIMEOUT_MS);

    try {
        const response = await fetch(`${WORKER_URL}/models`, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(await readHttpError(response));
        }
        let data;
        try {
            data = await response.json();
        } catch {
            throw new Error(t('chat.invalidReply'));
        }
        if (!data || typeof data !== 'object') {
            throw new Error(t('chat.invalidReply'));
        }
        if (data.error) {
            throw new Error(extractErrorMessage(data, t('chat.apiError')));
        }
        if (!Array.isArray(data.data)) {
            throw new Error(t('chat.invalidReply'));
        }

        allModels = data.data.filter(model => {
            if (!model || typeof model.id !== 'string') return false;
            const arch = model.architecture;
            if (!arch) return true;
            const input = Array.isArray(arch.input_modalities) ? arch.input_modalities : [];
            const output = Array.isArray(arch.output_modalities) ? arch.output_modalities : [];
            return input.includes('text') && output.includes('text');
        });

        allModels.sort((a, b) => (a.name || a.id).localeCompare(b.name || b.id));

        modelsByProvider = {};
        allModels.forEach(model => {
            const parts = model.id.split('/');
            const provider = parts.length > 1 ? parts[0] : 'other';
            (modelsByProvider[provider] = modelsByProvider[provider] || []).push(model);
        });

        populateProviders();

        if (allModels.length === 0) {
            onProviderChange();
            modelsState = 'empty';
            modelsPromise = null; // allow a later attempt or Retry to refetch
            renderModelsStatus();
            return false;
        }

        const defaultModel = allModels.find(m => m.id === DEFAULT_MODEL_ID)
            || allModels.find(m => m.id.includes('gpt-4o-mini'))
            || allModels[0];
        if (defaultModel) {
            const parts = defaultModel.id.split('/');
            providerSelectEl.value = parts.length > 1 ? parts[0] : 'other';
            onProviderChange();
            modelSelectEl.value = defaultModel.id;
            selectedModelEl.value = defaultModel.id;
        }

        modelsState = 'ready';
        renderModelsStatus();
        return true;
    } catch (error) {
        modelsState = 'error';
        modelsErrorDetail = timedOut
            ? t('chat.timeout')
            : (error && error.message ? error.message : t('chat.apiError'));
        modelsPromise = null; // clear failed promise so a later attempt refetches
        renderModelsStatus();
        return false;
    } finally {
        clearTimeout(timer);
        retryModelsBtn.disabled = false;
        setOverlayVisible(false);
    }
}

function populateProviders() {
    providerSelectEl.textContent = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.setAttribute('data-i18n', 'chat.providerPrompt');
    placeholder.textContent = t('chat.providerPrompt');
    providerSelectEl.appendChild(placeholder);
    Object.keys(modelsByProvider).sort().forEach(provider => {
        const opt = document.createElement('option');
        opt.value = provider;
        opt.textContent = provider;
        providerSelectEl.appendChild(opt);
    });
}

function onProviderChange() {
    const provider = providerSelectEl.value;
    modelSelectEl.textContent = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.setAttribute('data-i18n', 'chat.modelPrompt');
    placeholder.textContent = t('chat.modelPrompt');
    modelSelectEl.appendChild(placeholder);
    selectedModelEl.value = '';

    if (!provider || !modelsByProvider[provider]) return;

    modelsByProvider[provider].forEach(model => {
        const opt = document.createElement('option');
        opt.value = model.id;
        const parts = model.id.split('/');
        opt.textContent = model.name || (parts.length > 1 ? parts.slice(1).join('/') : model.id);
        modelSelectEl.appendChild(opt);
    });
    // Auto-pick the first model so the send button is never silently inert
    if (modelSelectEl.options.length > 1) {
        modelSelectEl.selectedIndex = 1;
        selectedModelEl.value = modelSelectEl.value;
    }
}

function onModelChange() {
    selectedModelEl.value = modelSelectEl.value;
    if (selectedModelEl.value && modelsState === 'pick') {
        modelsState = 'ready';
        renderModelsStatus();
    }
}

function setBusy(busy) {
    sendBtn.disabled = busy;
    if (busy) {
        sendBtn.setAttribute('aria-busy', 'true');
        chatMessagesEl.setAttribute('aria-busy', 'true');
    } else {
        sendBtn.removeAttribute('aria-busy');
        chatMessagesEl.removeAttribute('aria-busy');
    }
}

function announceStatus(message) {
    if (!chatLiveStatusEl) return;
    clearTimeout(announceTimer);
    chatLiveStatusEl.textContent = '';
    if (!message) return;
    announceTimer = setTimeout(() => {
        chatLiveStatusEl.textContent = message;
    }, 30);
}

function isNearBottom() {
    const distance = chatMessagesEl.scrollHeight - chatMessagesEl.scrollTop - chatMessagesEl.clientHeight;
    return distance <= SCROLL_BOTTOM_THRESHOLD_PX;
}

function maybeScrollToLatest(force = false) {
    if (force || stickToBottom) {
        chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
        stickToBottom = true;
        jumpLatestBtn.hidden = true;
    } else {
        jumpLatestBtn.hidden = false;
    }
}

function removeTurnById(turnId) {
    const idx = conversationTurns.findIndex(turn => turn.id === turnId);
    if (idx !== -1) conversationTurns.splice(idx, 1);
}

function markTurnComplete(turnId) {
    const turn = conversationTurns.find(item => item.id === turnId);
    if (turn) turn.status = 'complete';
}

function clearConversation() {
    conversationGen += 1;
    activeSendToken += 1;
    if (activeAbort) {
        const abort = activeAbort;
        activeAbort = null;
        abort('clear');
    }
    isSending = false;
    setBusy(false);
    conversationTurns = [];
    conversationId = newConversationId();
    chatMessagesEl.innerHTML = greetingHTML();
    stickToBottom = true;
    jumpLatestBtn.hidden = true;
    suggestionsEl.classList.remove('hidden');
    announceStatus(t('chat.cleared'));
    userInputEl.focus();
}

providerSelectEl.addEventListener('change', onProviderChange);
modelSelectEl.addEventListener('change', onModelChange);
retryModelsBtn.addEventListener('click', () => { ensureModels(); });
document.getElementById('clearBtn').addEventListener('click', clearConversation);
sendBtn.addEventListener('click', () => { sendMessage(); });

chatMessagesEl.addEventListener('scroll', () => {
    stickToBottom = isNearBottom();
    jumpLatestBtn.hidden = stickToBottom;
}, { passive: true });

jumpLatestBtn.addEventListener('click', () => {
    maybeScrollToLatest(true);
    chatMessagesEl.focus({ preventScroll: true });
});

document.addEventListener('langchange', () => {
    if (modelsState !== 'idle' && modelsState !== 'loading') renderModelsStatus();
});

// Enter sends, Shift+Enter breaks the line; ignore Enter during IME composition.
userInputEl.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});
userInputEl.addEventListener('input', () => {
    userInputEl.style.height = 'auto';
    userInputEl.style.height = Math.min(userInputEl.scrollHeight, 140) + 'px';
});

async function sendMessage() {
    if (isSending) return;
    const rawDraft = userInputEl.value;
    const userInput = rawDraft.trim();
    if (!userInput) return;

    // Acquire the send lock synchronously before the first await.
    isSending = true;
    const myToken = ++activeSendToken;
    const myGen = conversationGen;
    setBusy(true);

    let typing = null;
    let userTurnId = null;
    let totalTimer = null;
    let abortReason = null;

    try {
        if (!selectedModelEl.value) {
            await ensureModels();
        }
        if (myGen !== conversationGen) return;

        const modelId = selectedModelEl.value;
        if (!modelId) {
            advancedBtn.setAttribute('aria-expanded', 'true');
            advancedPanel.hidden = false;
            if (modelsState === 'ready' || modelsState === 'idle') {
                modelsState = 'pick';
                renderModelsStatus();
            }
            return;
        }

        suggestionsEl.classList.add('hidden');
        addMessage('user', userInput, { forceScroll: true });
        reportStat('assistant-question', {});
        if (userInputEl.value === rawDraft) {
            userInputEl.value = '';
            userInputEl.style.height = 'auto';
        }

        typing = document.createElement('div');
        typing.className = 'message assistant';
        typing.setAttribute('aria-live', 'off');
        typing.setAttribute('aria-busy', 'true');
        typing.innerHTML = `
            <div class="message-header">
                <div class="msg-avatar" aria-hidden="true">CF</div>
                <span class="msg-label"></span>
            </div>
            <div class="typing-indicator" aria-hidden="true">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        typing.querySelector('.msg-label').textContent = t('chat.thinking');
        chatMessagesEl.appendChild(typing);
        maybeScrollToLatest(false);
        announceStatus(t('chat.responding'));

        userTurnId = nextTurnId++;
        conversationTurns.push({
            id: userTurnId,
            gen: myGen,
            role: 'user',
            content: userInput,
            status: 'pending'
        });

        const outboundMessages = trimHistory(conversationTurns
            .filter(turn => turn.gen === myGen && (turn.status === 'complete' || turn.id === userTurnId))
            .map(({ role, content }) => ({ role, content })));

        const controller = new AbortController();
        const abortRequest = reason => {
            if (!abortReason) abortReason = reason;
            controller.abort();
        };
        activeAbort = abortRequest;
        totalTimer = setTimeout(() => abortRequest('total-timeout'), CHAT_TOTAL_TIMEOUT_MS);

        const response = await fetch(`${WORKER_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: modelId, messages: outboundMessages, temperature: 0.7, stream: true, contact_drafts: true, conversation: conversationId }),
            signal: controller.signal
        });

        if (myGen !== conversationGen) return;

        if (!response.ok) {
            const httpErr = await readHttpError(response);
            if (myGen !== conversationGen) return;
            if (abortReason === 'total-timeout') throw new Error(t('chat.timeout'));
            throw new Error(httpErr);
        }

        // The Worker deploys separately from this page. An older Worker ignores
        // `stream` and answers with buffered JSON, so branch on what came back
        // rather than on what we asked for.
        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        const streaming = Boolean(response.body) && contentType.includes('text/event-stream');

        if (streaming) {
            const result = await streamReply(response, typing, {
                myGen,
                signal: controller.signal,
                getAbortReason: () => abortReason,
                onIdleTimeout: () => abortRequest('idle-timeout')
            });
            typing = null;
            if (myGen !== conversationGen || result.status === 'aborted') return;

            if (result.status === 'complete') {
                if (result.text) {
                    markTurnComplete(userTurnId);
                    conversationTurns.push({
                        id: nextTurnId++,
                        gen: myGen,
                        role: 'assistant',
                        content: result.text,
                        status: 'complete'
                    });
                } else {
                    removeTurnById(userTurnId);
                }
                const announced = result.msgEl
                    ? (result.msgEl.querySelector('.msg-body')?.textContent || '').trim()
                    : result.text;
                announceStatus(announced ? `${t('chat.replyReady')}: ${announced}` : t('chat.empty'));
            } else {
                // Interrupted stream: never store as a successful assistant turn.
                removeTurnById(userTurnId);
                if (!result.msgEl) {
                    addMessage('assistant', '', { interrupted: true, note: result.reason || t('chat.interrupted') });
                }
                announceStatus(result.reason || t('chat.interrupted'));
            }
        } else {
            let data;
            try {
                data = await response.json();
            } catch {
                if (myGen !== conversationGen) return;
                if (abortReason === 'total-timeout') throw new Error(t('chat.timeout'));
                throw new Error(t('chat.invalidReply'));
            }
            if (myGen !== conversationGen) return;
            typing.remove();
            typing = null;

            if (!data || typeof data !== 'object') {
                throw new Error(t('chat.invalidReply'));
            }
            if (data.error) {
                throw new Error(extractErrorMessage(data, t('chat.apiError')));
            }
            if (!Array.isArray(data.choices) || data.choices.length === 0
                || typeof data.choices[0]?.message?.content !== 'string') {
                throw new Error(t('chat.invalidReply'));
            }

            const reply = data.choices[0].message.content.trim();
            const draft = parseContactDraft(reply);
            const msgEl = addMessage('assistant', visibleChatText(reply).trim() || t(draft ? 'cf.draftReady' : 'chat.empty'));
            if (draft) appendContactDraft(msgEl, draft);
            if (reply) {
                markTurnComplete(userTurnId);
                conversationTurns.push({
                    id: nextTurnId++,
                    gen: myGen,
                    role: 'assistant',
                    content: reply,
                    status: 'complete'
                });
            } else {
                removeTurnById(userTurnId);
            }
            const announced = (msgEl.querySelector('.msg-body')?.textContent || '').trim();
            announceStatus(announced ? `${t('chat.replyReady')}: ${announced}` : t('chat.empty'));
        }
    } catch (error) {
        if (typing) {
            typing.remove();
            typing = null;
        }
        if (userTurnId !== null) removeTurnById(userTurnId);
        if (myGen !== conversationGen) return;

        const errText = abortReason === 'total-timeout'
            ? t('chat.timeout')
            : abortReason === 'idle-timeout'
                ? t('chat.streamTimeout')
                : ((error && error.name === 'AbortError')
                    ? t('chat.timeout')
                    : ((error && error.message) ? error.message : t('chat.apiError')));
        const displayErr = t('chat.err').replace('%m', errText);
        addMessage('assistant', displayErr, { plainText: true });
        announceStatus(displayErr);
    } finally {
        clearTimeout(totalTimer);
        if (typing) typing.remove();
        if (activeSendToken === myToken) {
            activeAbort = null;
            isSending = false;
            setBusy(false);
        }
    }
}

// Reads the Worker's SSE relay and paints tokens as they arrive into a
// non-live visual bubble. Returns completion status so interrupted replies
// are flagged visually and kept out of conversation history.
async function streamReply(response, typing, { myGen, signal, getAbortReason, onIdleTimeout }) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    let msgEl = null;
    let liveBody = null;
    let textNode = null;
    let queued = false;
    let rafId = null;
    let pending = '';
    let shownLength = 0;
    let streamError = null;
    let invalidPayload = false;
    let idleTimer = null;

    const clearIdle = () => {
        if (idleTimer !== null) {
            clearTimeout(idleTimer);
            idleTimer = null;
        }
    };
    const armIdle = () => {
        clearIdle();
        idleTimer = setTimeout(() => {
            onIdleTimeout();
            reader.cancel().catch(() => { /* already closed */ });
        }, STREAM_IDLE_TIMEOUT_MS);
    };
    const onSignalAbort = () => {
        reader.cancel().catch(() => { /* already closed */ });
    };
    signal.addEventListener('abort', onSignalAbort, { once: true });

    // Append only new text while streaming; format once at finalization.
    const paint = () => {
        if (queued || !liveBody) return;
        queued = true;
        rafId = requestAnimationFrame(() => {
            queued = false;
            rafId = null;
            if (!liveBody || myGen !== conversationGen) return;
            if (pending) {
                textNode.appendData(pending);
                pending = '';
                maybeScrollToLatest(false);
            }
        });
    };

    const parser = createSSEParser(evt => {
        if (evt.type === 'done') return;
        if (evt.event === 'error') {
            throw new Error(evt.data || t('chat.apiError'));
        }
        if (evt.event !== 'message') return;

        let json;
        try {
            json = JSON.parse(evt.data);
        } catch {
            invalidPayload = true;
            throw new Error(t('chat.invalidReply'));
        }
        if (!json || typeof json !== 'object') {
            invalidPayload = true;
            throw new Error(t('chat.invalidReply'));
        }
        if (json.error) {
            throw new Error(extractErrorMessage(json, t('chat.apiError')));
        }
        if (json.choices !== undefined && !Array.isArray(json.choices)) {
            invalidPayload = true;
            throw new Error(t('chat.invalidReply'));
        }

        const choice = Array.isArray(json.choices) ? json.choices[0] : undefined;
        if (choice !== undefined && (choice === null || typeof choice !== 'object')) {
            invalidPayload = true;
            throw new Error(t('chat.invalidReply'));
        }
        const deltaObj = choice ? choice.delta : undefined;
        if (deltaObj !== undefined && (deltaObj === null || typeof deltaObj !== 'object')) {
            invalidPayload = true;
            throw new Error(t('chat.invalidReply'));
        }
        // Absent or null content is a metadata-only chunk: OpenRouter's role-only
        // opening chunk sends {"role":"assistant","content":null}.
        if (!deltaObj || deltaObj.content === undefined || deltaObj.content === null) {
            return;
        }
        if (typeof deltaObj.content !== 'string') {
            invalidPayload = true;
            throw new Error(t('chat.invalidReply'));
        }

        const delta = deltaObj.content;
        if (!delta) return;

        text += delta;
        const fresh = visibleChatText(text, true).slice(shownLength);
        if (!fresh) return;
        shownLength += fresh.length;

        // Swap the thinking dots for a real bubble on the first token.
        if (!liveBody) {
            typing.remove();
            msgEl = createMessageElement('assistant', '', { streaming: true });
            chatMessagesEl.appendChild(msgEl);
            liveBody = msgEl.querySelector('.msg-body');
            textNode = liveBody.appendChild(document.createTextNode(''));
            maybeScrollToLatest(false);
        }
        pending += fresh;
        paint();
    });

    try {
        armIdle();
        for (;;) {
            const { done, value } = await reader.read();
            if (myGen !== conversationGen) {
                return { status: 'aborted', text: '', msgEl: null };
            }
            if (done) break;
            armIdle();
            parser.feed(decoder.decode(value, { stream: true }));
            if (parser.isCompleted()) break;
        }
        clearIdle();
        if (!parser.isCompleted()) {
            const tail = decoder.decode();
            if (tail) parser.feed(tail);
        }
    } catch (err) {
        streamError = err;
    } finally {
        clearIdle();
        signal.removeEventListener('abort', onSignalAbort);
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        reader.cancel().catch(() => { /* already closed */ });
        try { reader.releaseLock(); } catch { /* ignore */ }
        typing.remove();
    }

    if (myGen !== conversationGen) {
        return { status: 'aborted', text: '', msgEl: null };
    }

    const summary = parser.finish();
    const draft = parseContactDraft(text);
    const trimmedText = visibleChatText(text).trim() || (draft ? t('cf.draftReady') : '');
    const abortReason = getAbortReason();

    if (!streamError && summary.completed && !abortReason) {
        if (liveBody) {
            liveBody.classList.remove('streaming');
            liveBody.innerHTML = renderMarkdown(trimmedText || t('chat.empty'));
            msgEl.removeAttribute('aria-busy');
            msgEl.removeAttribute('aria-live');
            liveBody = null;
            maybeScrollToLatest(false);
        } else {
            msgEl = addMessage('assistant', trimmedText || t('chat.empty'));
        }
        if (draft) appendContactDraft(msgEl, draft);
        // Keep the draft in the history so the visitor can ask to change it.
        return { status: 'complete', text: draft ? text.trim() : trimmedText, msgEl };
    }

    let reason;
    if (abortReason === 'idle-timeout') {
        reason = t('chat.streamTimeout');
    } else if (abortReason === 'total-timeout') {
        reason = t('chat.timeout');
    } else if (streamError && streamError.name !== 'AbortError' && streamError.message) {
        reason = streamError.message;
    } else {
        reason = t('chat.interrupted');
    }

    if (liveBody) {
        liveBody.classList.remove('streaming');
        liveBody.innerHTML = renderMarkdown(trimmedText);
        const noteEl = document.createElement('p');
        noteEl.className = 'msg-note';
        noteEl.textContent = reason;
        liveBody.appendChild(noteEl);
        msgEl.classList.add('is-interrupted');
        msgEl.removeAttribute('aria-busy');
        msgEl.removeAttribute('aria-live');
        liveBody = null;
        maybeScrollToLatest(false);
        return { status: 'interrupted', text: trimmedText, reason, msgEl };
    }

    if ((streamError || abortReason) && !invalidPayload) {
        throw new Error(reason);
    }
    return { status: 'interrupted', text: '', reason, msgEl: null };
}

function createMessageElement(role, content, options = {}) {
    const { streaming = false, interrupted = false, note = '', plainText = false } = options;
    const div = document.createElement('div');
    div.className = `message ${role}${interrupted ? ' is-interrupted' : ''}`;
    if (streaming) {
        div.setAttribute('aria-live', 'off');
        div.setAttribute('aria-busy', 'true');
    }
    const avatar = role === 'user' ? '/' : 'CF';
    const label = role === 'user' ? t('chat.you') : t('chat.assistant');
    div.innerHTML = `
        <div class="message-header">
            <div class="msg-avatar" aria-hidden="true">${avatar}</div>
            <span class="msg-label"></span>
        </div>
        <div class="msg-body${streaming ? ' streaming' : ''}"></div>
    `;
    div.querySelector('.msg-label').textContent = label;
    const body = div.querySelector('.msg-body');
    if (content) {
        body.innerHTML = (role === 'user' || plainText) ? escapeHtml(content) : renderMarkdown(content);
    }
    if (note) {
        const noteEl = document.createElement('p');
        noteEl.className = 'msg-note';
        noteEl.textContent = note;
        body.appendChild(noteEl);
    }
    return div;
}

function addMessage(role, content, options = {}) {
    const { forceScroll = false, ...rest } = options;
    const div = createMessageElement(role, content, rest);
    chatMessagesEl.appendChild(div);
    maybeScrollToLatest(forceScroll);
    return div;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
}

// Model output is untrusted input: parse it, then sanitize before it touches the DOM.
// Before the lazy deps arrive (or if the CDN fails), fall back to escaped
// plain text — safe by construction, just less pretty.
function renderMarkdown(text) {
    try {
        if (typeof marked === 'undefined' || typeof marked.parse !== 'function') {
            return escapeHtml(text);
        }
        const html = marked.parse(text);
        return (typeof DOMPurify !== 'undefined') ? DOMPurify.sanitize(html) : escapeHtml(text);
    } catch (err) {
        return escapeHtml(text);
    }
}


// ==================== COMMAND PALETTE (Ctrl/Cmd + K) ====================
// Keyboard-first navigation. Every entry is something you can also reach by
// mouse; the palette just makes it one keystroke away.
const cmdk = document.getElementById('cmdk');
const cmdkInput = document.getElementById('cmdkInput');
const cmdkClose = document.getElementById('cmdkClose');
const cmdkList = document.getElementById('cmdkList');
const cmdkTrigger = document.getElementById('cmdkTrigger');
const supportsNativeDialog = typeof cmdk.showModal === 'function';
let cmdkIndex = 0;
let cmdkMatches = [];
let cmdkReturnFocus = null;
let cmdkPointerDownInside = false;
let cmdkFallbackInertTargets = [];

const CMDK_ICONS = {
    section: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>',
    cv: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
    ask: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>',
    theme: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>',
    lang: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>',
    link: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>',
    mail: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>'
};

function isCmdkOpen() {
    return supportsNativeDialog ? cmdk.open : cmdk.hasAttribute('open');
}

function syncCmdkLabels() {
    cmdkList.setAttribute('aria-label', t('cmd.results'));
    cmdkClose.setAttribute('aria-label', t('cmd.closeBtn'));
}

function goTo(hash) {
    navigateToSection(hash);
}

function askAssistant(question) {
    goTo('#chat');
    if (isSending) return;
    kickChatDeps();
    userInputEl.value = question;
    sendMessage();
}

function buildCommands() {
    const nav = [
        ['nav.home', '#hero'], ['nav.chat', '#chat'], ['nav.about', '#about'],
        ['nav.skills', '#skills'], ['nav.exp', '#experience'],
        ['nav.projects', '#projects'], ['nav.contact', '#contact']
    ].map(([key, hash]) => ({
        group: t('cmd.gNav'), icon: 'section', label: t(key), stat: `/${hash}`, movesFocus: true,
        run: () => goTo(hash)
    }));

    const ask = ['chat.s1', 'chat.s2', 'chat.s3', 'chat.s4'].map((key, i) => ({
        group: t('cmd.gAsk'), icon: 'ask', label: t(key), stat: `Assistant: suggestion ${i + 1}`, movesFocus: true,
        run: () => askAssistant(t(key))
    }));

    const settings = [
        { group: t('cmd.gSet'), icon: 'theme', label: t('cmd.theme'), hint: 'theme',
          run: () => withViewTransition(() => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark')) },
        { group: t('cmd.gSet'), icon: 'theme', label: t('cmd.themeSystem'), hint: t('cmd.themeSystemHint'),
          run: () => withViewTransition(() => applyTheme(null)) },
        { group: t('cmd.gSet'), icon: 'lang', label: t('cmd.lang'), hint: t('nav.langShort'),
          run: () => document.getElementById('langToggle').click() }
    ];

    const links = [
        { group: t('cmd.gLinks'), icon: 'cv', label: t('cmd.cv'), stat: 'Download CV',
          run: () => { const a = document.createElement('a'); a.href = '/assets/cv/Constantino_Ferrucci_CV.pdf'; a.download = ''; a.click(); } },
        { group: t('cmd.gLinks'), icon: 'link', label: t('cmd.github'), stat: 'github.com/TinoFerrucci',
          run: () => window.open('https://github.com/TinoFerrucci', '_blank', 'noopener') },
        { group: t('cmd.gLinks'), icon: 'link', label: t('cmd.linkedin'), stat: 'linkedin.com/in/constantinoferrucci',
          run: () => window.open('https://www.linkedin.com/in/constantinoferrucci', '_blank', 'noopener') },
        { group: t('cmd.gLinks'), icon: 'mail', label: t('cmd.email'), stat: 'Email',
          run: () => { window.location.href = 'mailto:constantinoferrucci@gmail.com'; } }
    ];

    return nav.concat(ask, settings, links);
}

let COMMANDS = buildCommands();
syncCmdkLabels();
document.addEventListener('langchange', () => {
    COMMANDS = buildCommands();
    syncCmdkLabels();
    if (isCmdkOpen()) renderCmdk();
});

function renderCmdk() {
    const q = cmdkInput.value.trim().toLowerCase();
    cmdkMatches = q
        ? COMMANDS.filter(c => (c.label + ' ' + c.group).toLowerCase().includes(q))
        : COMMANDS.slice();

    if (cmdkIndex >= cmdkMatches.length) cmdkIndex = 0;

    if (!cmdkMatches.length) {
        cmdkList.innerHTML = `<li class="cmdk-empty" role="presentation">${t('cmd.empty')}</li>`;
        cmdkInput.removeAttribute('aria-activedescendant');
        return;
    }

    let html = '';
    let lastGroup = null;
    cmdkMatches.forEach((c, i) => {
        if (c.group !== lastGroup) {
            html += `<li class="cmdk-group" role="presentation">${c.group}</li>`;
            lastGroup = c.group;
        }
        html += `<li class="cmdk-item" id="cmdk-opt-${i}" role="option" data-i="${i}" aria-selected="${i === cmdkIndex}">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">${CMDK_ICONS[c.icon]}</svg>
            <span>${c.label}</span>
            ${c.hint ? `<span class="cmdk-hint">${c.hint}</span>` : ''}
        </li>`;
    });
    cmdkList.innerHTML = html;
    cmdkInput.setAttribute('aria-activedescendant', 'cmdk-opt-' + cmdkIndex);
    const active = cmdkList.querySelector('[aria-selected="true"]');
    if (active) active.scrollIntoView({ block: 'nearest' });
}

function openCmdk() {
    if (isCmdkOpen()) return;
    // Close the mobile drawer first so only one modal owns focus and scroll lock;
    // restoring focus to #hamburger ensures cmdkReturnFocus stays visible on mobile.
    if (isMenuOpen()) {
        setMenu(false, { restoreFocus: true });
    }
    cmdkReturnFocus = document.activeElement;
    cmdkInput.value = '';
    cmdkIndex = 0;
    renderCmdk();
    if (supportsNativeDialog) {
        cmdk.showModal();
    } else {
        cmdk.classList.add('cmdk-fallback');
        cmdk.setAttribute('open', '');
        cmdkFallbackInertTargets = Array.from(document.body.children).filter(el => el !== cmdk && !el.inert);
        cmdkFallbackInertTargets.forEach(el => { el.inert = true; });
    }
    acquireScrollLock('cmdk');
    cmdkInput.focus();
}

function closeCmdk({ restoreFocus = true } = {}) {
    if (!isCmdkOpen()) return;
    if (supportsNativeDialog) {
        cmdk.close();
    } else {
        cmdk.removeAttribute('open');
        cmdk.classList.remove('cmdk-fallback');
        cmdkFallbackInertTargets.forEach(el => { el.inert = false; });
        cmdkFallbackInertTargets = [];
    }
    releaseScrollLock('cmdk');
    const returnTarget = cmdkReturnFocus;
    cmdkReturnFocus = null;
    if (restoreFocus && returnTarget && typeof returnTarget.focus === 'function' && returnTarget.isConnected) {
        if (window.getComputedStyle(returnTarget).display !== 'none') {
            returnTarget.focus();
        }
    }
}

function runCmdk(i) {
    const cmd = cmdkMatches[i];
    if (!cmd) return;
    if (cmd.stat) reportStat('click', { target: cmd.stat, section: 'cmdk' });
    closeCmdk({ restoreFocus: !cmd.movesFocus });
    cmd.run();
}

cmdkTrigger.addEventListener('click', openCmdk);
cmdkClose.addEventListener('click', () => closeCmdk({ restoreFocus: true }));
cmdk.addEventListener('pointerdown', e => {
    cmdkPointerDownInside = e.target !== cmdk;
});
cmdk.addEventListener('click', e => {
    const startedInside = cmdkPointerDownInside;
    cmdkPointerDownInside = false;
    if (e.target === cmdk && !startedInside) closeCmdk({ restoreFocus: true });
});
cmdk.addEventListener('cancel', e => {
    e.preventDefault();
    closeCmdk({ restoreFocus: true });
});
cmdk.addEventListener('close', () => {
    releaseScrollLock('cmdk');
});
cmdk.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
        trapTabInContainer(e, cmdk);
    }
});
cmdkInput.addEventListener('input', () => { cmdkIndex = 0; renderCmdk(); });

cmdkList.addEventListener('click', e => {
    const item = e.target.closest('.cmdk-item');
    if (item) runCmdk(Number(item.dataset.i));
});

cmdkInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!cmdkMatches.length) return;
        cmdkIndex = (cmdkIndex + 1) % cmdkMatches.length;
        renderCmdk();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!cmdkMatches.length) return;
        cmdkIndex = (cmdkIndex - 1 + cmdkMatches.length) % cmdkMatches.length;
        renderCmdk();
    } else if (e.key === 'Enter') {
        e.preventDefault();
        runCmdk(cmdkIndex);
    }
});

document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        isCmdkOpen() ? closeCmdk({ restoreFocus: true }) : openCmdk();
        return;
    }
    if (e.key === 'Escape' && isCmdkOpen()) {
        e.preventDefault();
        closeCmdk({ restoreFocus: true });
    }
});

// macOS shows the Command symbol; everyone else gets Ctrl
if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
    document.querySelector('.cmdk-mod').textContent = '⌘';
}

// ==================== RAG DIAGRAM RAIL ====================
// The travelling pulse has to cross exactly one column, so measure it.
const flowTrack = document.querySelector('.flow-track');

function measureFlow() {
    if (!flowTrack || window.innerWidth <= 900) return;
    const nodes = flowTrack.children;
    if (nodes.length < 2) return;
    const span = nodes[1].offsetLeft - nodes[0].offsetLeft - 50;
    flowTrack.style.setProperty('--flow-span', Math.max(span, 40) + 'px');
}

measureFlow();
window.addEventListener('resize', measureFlow, { passive: true });
document.addEventListener('langchange', measureFlow);
