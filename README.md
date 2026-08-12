<!--
  ┌──────────────────────────────────────────────────────────────────┐
  │  HEADS-UP: replace every `#` placeholder below with real URLs      │
  │  (Live Demo / GitHub links per project) and swap `your-username`   │
  │  in the optional stats block near the bottom before publishing.    │
  └──────────────────────────────────────────────────────────────────┘
-->

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24&height=210&section=header&text=Hardik%20Gupta&fontSize=58&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=AI%2FML%20Engineer%20%C2%B7%20LLM%20Systems%20%C2%B7%20Inference%20Infrastructure%20%C2%B7%20AI%20Backend&descAlignY=58&descSize=16" width="100%"/>

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com/?font=Fira+Code&weight=600&size=22&duration=2800&pause=900&color=8B5CF6&center=true&vCenter=true&width=680&lines=Building+end-to-end+LLM+systems;Multi-provider+inference+gateways;RAG+reliability+%26+evaluation+platforms;Model+quantization%2C+serving+%26+routing;Shipping+for+performance+%26+production+scale" alt="Typing SVG" />
</a>

<br/>

<img src="https://img.shields.io/badge/focus-inference%20infra-8B5CF6?style=flat-square&labelColor=0d1117" />
<img src="https://img.shields.io/badge/focus-LLMOps-06B6D4?style=flat-square&labelColor=0d1117" />
<img src="https://img.shields.io/badge/focus-AI%20backend-22C55E?style=flat-square&labelColor=0d1117" />
<img src="https://img.shields.io/badge/mindset-production--first-F59E0B?style=flat-square&labelColor=0d1117" />

</div>

---

## `> whoami`

```text
AI/ML Engineer building end-to-end LLM systems, inference infrastructure,
and AI backends. I work close to the metal of production AI — multi-provider
inference gateways, RAG evaluation & reliability platforms, and model
quantization / serving runtimes — with an obsession for performance,
scalability, and clean deployment.
```

---

## `> tech.stack`

<div align="center">

**Languages**

![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![C++](https://img.shields.io/badge/C%2B%2B-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=for-the-badge&logo=postgresql&logoColor=white)

**AI / ML**

![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![Transformers](https://img.shields.io/badge/Transformers-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![XGBoost](https://img.shields.io/badge/XGBoost-337AB7?style=for-the-badge&logoColor=white)
![LoRA / QLoRA](https://img.shields.io/badge/LoRA%20%2F%20QLoRA-9146FF?style=for-the-badge&logoColor=white)
![Quantization](https://img.shields.io/badge/Quantization%20FP32%2FFP16%2FINT8-1F6FEB?style=for-the-badge&logoColor=white)

**LLM Systems**

![RAG](https://img.shields.io/badge/RAG-10A37F?style=for-the-badge&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![Hybrid Retrieval](https://img.shields.io/badge/Hybrid%20Retrieval%20(BM25%2BDense)-5B21B6?style=for-the-badge&logoColor=white)
![Reranking](https://img.shields.io/badge/Cross--Encoder%20Reranking-7C3AED?style=for-the-badge&logoColor=white)
![NLI](https://img.shields.io/badge/NLI%20Verification-4338CA?style=for-the-badge&logoColor=white)
![LLM Eval](https://img.shields.io/badge/LLM%20Evaluation-DB2777?style=for-the-badge&logoColor=white)
![Model Routing](https://img.shields.io/badge/Model%20Routing-0EA5E9?style=for-the-badge&logoColor=white)
![Prompt Caching](https://img.shields.io/badge/Prompt%20Caching-EA580C?style=for-the-badge&logoColor=white)

**Backend & Infrastructure**

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-FF4438?style=for-the-badge&logo=redis&logoColor=white)
![Qdrant](https://img.shields.io/badge/Qdrant-DC244C?style=for-the-badge&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![OpenTelemetry](https://img.shields.io/badge/OpenTelemetry-425CC7?style=for-the-badge&logo=opentelemetry&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-000000?style=for-the-badge&logo=linux&logoColor=FCC624)

</div>

---

## `> featured.projects`

> Four systems built around a single thesis: **AI in production is an infrastructure problem.**

<br/>

### 🛰️ &nbsp; Veriducta — Causal Reliability & Evals Platform for RAG

<sub>`Advanced Retrieval` · `Evals` · `Observability` · `Tracing` · `Context Engineering` · `LLMOps`</sub>

[![Live Demo](https://img.shields.io/badge/▶%20Live%20Demo-8B5CF6?style=for-the-badge)](#)&nbsp;[![GitHub](https://img.shields.io/badge/Source-181717?style=for-the-badge&logo=github&logoColor=white)](#)

> **Problem** — RAG systems return wrong answers, but conventional logs can't tell you *whether retrieval, ranking, context, generation, or verification* caused the failure.
>
> **Solution** — A causal RAG reliability layer that records execution evidence and replays controlled pipeline changes to isolate the exact stage responsible for a bad response.

- 🔍 **Advanced retrieval** — BM25 + dense retrieval, Reciprocal Rank Fusion, temporal filtering, cross-encoder reranking, and parent/child expansion.
- 🧪 **Causal evals & observability** — controlled replay with OpenTelemetry + Prometheus, evidence logging, NLI verification, counterevidence search, and regression evals.
- 📊 **Impact** — reproducible eval suite hitting **92.8% code coverage**, **40 golden QA records**, and **60 synthetic context-corruption scenarios**.

![Python](https://img.shields.io/badge/-Python-3670A0?style=flat-square&logo=python&logoColor=white)
![LangGraph](https://img.shields.io/badge/-LangGraph-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![LangSmith](https://img.shields.io/badge/-LangSmith-1C3C3C?style=flat-square)
![FastAPI](https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/-Redis-FF4438?style=flat-square&logo=redis&logoColor=white)
![Qdrant](https://img.shields.io/badge/-Qdrant-DC244C?style=flat-square)
![RAGAS](https://img.shields.io/badge/-RAGAS-5B21B6?style=flat-square)
![OpenAI](https://img.shields.io/badge/-OpenAI-412991?style=flat-square&logo=openai&logoColor=white)

<br/>

### ⚗️ &nbsp; SynthQuanta — AI Research Engineering & Model Serving Runtime

<sub>`Synthetic Data` · `Model Serving` · `Quantization` · `Benchmarking` · `ML Infrastructure` · `Inference Optimization`</sub>

[![Live Demo](https://img.shields.io/badge/▶%20Live%20Demo-06B6D4?style=for-the-badge)](#)&nbsp;[![GitHub](https://img.shields.io/badge/Source-181717?style=for-the-badge&logo=github&logoColor=white)](#)

> **Problem** — Most ML workflows stop at training accuracy, ignoring data quality, distribution-shift robustness, model compression, and inference efficiency.
>
> **Solution** — A reproducible model-engineering platform spanning synthetic sensor-data generation, fault injection, LoRA/QLoRA fine-tuning, robustness evaluation, quantization, and serving.

- 🌫️ **Synthetic data engineering** — controlled sensor faults (noise, drift, dropout, clipping, timestamp gaps, sampling jitter) feeding fine-tuning and distribution-shift evaluation.
- ⚙️ **Serving & optimization** — FP32/FP16/INT8 optimization, a serving runtime, model registration, experiment lineage, and promotion gates.
- 📈 **Impact** — automated benchmark pipeline tracking **P50/P95/P99 latency**, throughput, memory, model size, **F1, IoU, and robustness** across FP32 / FP16 / INT8 variants.

![Python](https://img.shields.io/badge/-Python-3670A0?style=flat-square&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/-PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white)
![XGBoost](https://img.shields.io/badge/-XGBoost-337AB7?style=flat-square)
![MLflow](https://img.shields.io/badge/-MLflow-0194E2?style=flat-square&logo=mlflow&logoColor=white)
![FastAPI](https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Docker](https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![ONNX](https://img.shields.io/badge/-ONNX-005CED?style=flat-square&logo=onnx&logoColor=white)
![Optuna](https://img.shields.io/badge/-Optuna-2A6DB0?style=flat-square)
![NumPy](https://img.shields.io/badge/-NumPy-013243?style=flat-square&logo=numpy&logoColor=white)
![Pandas](https://img.shields.io/badge/-Pandas-150458?style=flat-square&logo=pandas&logoColor=white)

<br/>

### 🛡️ &nbsp; ContraGate — Agent Execution Safety & Governance Proxy

<sub>`MCP` · `Tool Calling` · `Multi-Agent Systems` · `Human-in-the-Loop` · `Governance` · `Distributed Systems`</sub>

[![Live Demo](https://img.shields.io/badge/▶%20Live%20Demo-22C55E?style=for-the-badge)](#)&nbsp;[![GitHub](https://img.shields.io/badge/Source-181717?style=for-the-badge&logo=github&logoColor=white)](#)

> **Problem** — Autonomous agents can execute destructive database operations with no understanding of their blast radius, reversibility, or historical precedent.
>
> **Solution** — An inline MCP Agent Runtime that intercepts tool calls, analyzes consequences, retrieves historical context, simulates risky mutations, and routes high-risk actions through human approval.

- 🧯 **MCP proxy** — intercepts JSON-RPC tool calls and applies deterministic risk & policy gates *before* execution.
- 🤖 **Multi-agent safety stack** — 3-agent LangGraph orchestration, **6 permission-scoped MCP servers**, PostgreSQL/pgvector memory, transaction sandboxing, audit logging, and async approval workflows.
- ✅ **Impact** — validated **13 end-to-end execution workflows** (auto-execution, HITL review, permanent ops, constrained re-analysis) across a **680+ test regression suite**.

![MCP](https://img.shields.io/badge/-MCP-000000?style=flat-square)
![LangGraph](https://img.shields.io/badge/-LangGraph-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![FastAPI](https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL%2Fpgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Python](https://img.shields.io/badge/-Python-3670A0?style=flat-square&logo=python&logoColor=white)

<br/>

### 🧠 &nbsp; InferaCordon — Dynamic Compute & Cost Control Plane for Reasoning Models

<sub>`AI Platform` · `LLMOps` · `Inference Optimization` · `Cost Engineering` · `Guardrails` · `Model Routing`</sub>

[![Live Demo](https://img.shields.io/badge/▶%20Live%20Demo-F59E0B?style=for-the-badge)](#)&nbsp;[![GitHub](https://img.shields.io/badge/Source-181717?style=for-the-badge&logo=github&logoColor=white)](#)

> **Problem** — Reasoning models burn excessive hidden reasoning tokens, inflating inference cost and latency with no fine-grained, per-request compute control.
>
> **Solution** — A governed AI inference control plane that scores request complexity, assigns compute budgets, routes to the right model, and escalates failed verification to higher budgets.

- 🎚️ **Budget routing** — a complexity scorer with **4 budget classes** mapped to model selection and reasoning-token limits.
- 🔐 **Inference & governance** — semantic caching and **vLLM token enforcement** with guardrails, verification evals, W3C tracing, cost attribution, and audit logging.
- 🎯 **Impact** — a **500-sample evaluation harness across 5 datasets and 6 inference baselines** measuring reasoning-token efficiency, cost per correct answer, quality, latency, and fallback behavior.

![Python](https://img.shields.io/badge/-Python-3670A0?style=flat-square&logo=python&logoColor=white)
![vLLM](https://img.shields.io/badge/-vLLM-1F6FEB?style=flat-square)
![FastAPI](https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![OpenTelemetry](https://img.shields.io/badge/-OpenTelemetry-425CC7?style=flat-square&logo=opentelemetry&logoColor=white)
![Guardrails](https://img.shields.io/badge/-Guardrails-7C3AED?style=flat-square)

---

<!--
  OPTIONAL — GitHub stats. Uncomment and replace `your-username`
  once you're happy to show them.

<div align="center">

<img height="165" src="https://github-readme-stats.vercel.app/api?username=your-username&show_icons=true&hide_border=true&theme=tokyonight&icon_color=8B5CF6&title_color=8B5CF6" />
<img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=your-username&layout=compact&hide_border=true&theme=tokyonight&title_color=8B5CF6" />

</div>
-->

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24&height=120&section=footer" width="100%"/>

<sub><code>designed & maintained by Hardik Gupta · built for production AI</code></sub>

</div>
