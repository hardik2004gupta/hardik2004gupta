<div align="center">

![Hero Banner](assets/hero/hero-banner.svg)

---

### **I BUILD SYSTEMS AROUND MODELS**

Not applications that *call* models. Infrastructure that *governs* them: inference control planes, agent safety proxies, RAG reliability platforms, and model engineering runtimes.

**The four systems below represent different layers of AI systems engineering.**

</div>

---

## AI SYSTEMS ARCHITECTURE

<div align="center">

![AI Systems Map](assets/systems/systems-map.svg)

</div>

The architecture connects four foundational systems:

- **INFERACORDON** — Compute & cost control plane for inference
- **CONTRAGATE** — Safety & governance proxy for agent execution
- **VERIDUCTA** — Causal reliability & evals platform for RAG
- **SYNTHQUANTA** — Model engineering & serving runtime

Together, they form a unified approach to AI systems infrastructure.

---

## CONTRAGATE

### Agent Execution Safety & Governance Proxy

<div align="center">

![ContraGate Architecture](assets/projects/contragate-arch.svg)

</div>

**Problem:** Autonomous agents can execute destructive database operations without understanding their blast radius, reversibility, or historical precedent.

**Solution:** An inline MCP Agent Runtime that intercepts tool calls, analyzes consequences, retrieves historical context, simulates risky mutations, and routes high-risk actions through Human-in-the-Loop approval.

### System Components

`LangGraph` · `MCP (Model Context Protocol)` · `Tool Calling` · `PostgreSQL/pgvector` · `Transaction Sandboxing` · `Audit Logging` · `HITL Workflows`

### Verified Signal

- **13** end-to-end execution workflows (auto-execution, HITL review, permanent operations, constrained re-analysis)
- **680+** test regression suite
- **3-agent** LangGraph orchestration with 6 permission-scoped MCP servers

[GitHub ↗](#) | [Live Demo ↗](#)

---

## INFERACORDON

### Dynamic Compute & Cost Control Plane for Reasoning Models

<div align="center">

![InferaCordon Architecture](assets/projects/inferacordon-arch.svg)

</div>

**Problem:** Reasoning models can consume excessive hidden reasoning tokens, increasing inference cost and latency without fine-grained per-request compute control.

**Solution:** A governed AI inference control plane that scores request complexity, assigns compute budgets, routes requests to appropriate models, and escalates failed verification to higher budgets.

### System Components

`vLLM` · `Complexity Scoring` · `Model Routing` · `Semantic Caching` · `Guardrails` · `W3C Tracing` · `Cost Attribution` · `OpenTelemetry`

### Verified Signal

- **500-sample** evaluation harness
- **5** datasets
- **6** inference baselines
- Measures: reasoning-token efficiency, cost per correct answer, quality, latency, fallback behavior

[GitHub ↗](#) | [Live Demo ↗](#)

---

## VERIDUCTA

### Causal Reliability & Evals Platform for RAG

<div align="center">

![Veriducta Architecture](assets/projects/veriducta-arch.svg)

</div>

**Problem:** RAG systems can produce incorrect answers while conventional logs cannot identify whether retrieval, ranking, context construction, generation, or verification caused the failure.

**Solution:** A causal RAG reliability layer that records execution evidence and replays controlled pipeline changes to isolate the stage responsible for an incorrect response.

### System Components

`Hybrid Retrieval (BM25 + Dense)` · `RRF` · `Cross-Encoder Reranking` · `NLI Verification` · `Counterevidence Search` · `Controlled Replay` · `OpenTelemetry` · `Prometheus` · `RAGAS` · `Qdrant`

### Verified Signal

- **92.8%** code coverage
- **40** golden QA records
- **60** synthetic context-corruption scenarios for causal failure analysis

[GitHub ↗](#) | [Live Demo ↗](#)

---

## SYNTHQUANTA

### AI Research Engineering & Model Serving Runtime

<div align="center">

![SynthQuanta Architecture](assets/projects/synthquanta-arch.svg)

</div>

**Problem:** Traditional ML workflows often stop at training accuracy without systematically testing data quality, distribution-shift robustness, model compression, and inference efficiency.

**Solution:** A reproducible model-engineering platform spanning synthetic sensor-data generation, fault injection, LoRA/QLoRA fine-tuning, robustness evaluation, quantization, and model serving.

### System Components

`PyTorch` · `XGBoost` · `Synthetic Fault Injection` · `LoRA / QLoRA` · `Quantization (FP32/FP16/INT8)` · `MLflow` · `ONNX` · `Model Serving` · `Benchmarking`

### Verified Signal

- Automated benchmark pipeline tracking **P50/P95/P99** latency, throughput, memory, model size, F1, IoU
- Distribution-shift robustness evaluation across **FP32, FP16, INT8** variants
- Experiment lineage and promotion gates

[GitHub ↗](#) | [Live Demo ↗](#)

---

## ENGINEERING STACK

### Model Engineering
`PyTorch` · `Transformers` · `LoRA/QLoRA` · `Quantization (FP32/FP16/INT8)` · `ONNX` · `Optuna` · `XGBoost` · `scikit-learn` · `MLflow`

### Inference & Serving
`vLLM` · `FastAPI` · `Model Routing` · `Semantic Caching` · `OpenTelemetry` · `Prompt Caching` · `Docker`

### Retrieval & RAG
`Hybrid Retrieval (BM25 + Dense)` · `Qdrant` · `Cross-Encoder Reranking` · `RRF` · `RAGAS` · `NLI Verification` · `LangSmith`

### Agent Systems
`LangGraph` · `MCP (Model Context Protocol)` · `Tool Calling` · `pgvector` · `PostgreSQL` · `HITL Workflows`

### Evaluation & Observability
`OpenTelemetry` · `Prometheus` · `W3C Tracing` · `LangSmith` · `Audit Logging` · `Cost Attribution`

### Infrastructure & DevOps
`PostgreSQL` · `Redis` · `Docker` · `Linux` · `Git` · `CI/CD`

### Software Engineering
`Python` · `C++` · `SQL` · `REST APIs` · `System Design` · `Distributed Systems` · `DSA`

---

## ADDITIONAL SYSTEMS

### Velora — Multi-Provider AI Inference Gateway

FastAPI gateway abstracting OpenAI, Anthropic, and Google Gemini behind a unified provider interface. Implements policy-driven request routing, provider fallback, Redis prompt caching, PostgreSQL analytics, and OpenTelemetry tracing.

**Stack:** `FastAPI` · `PostgreSQL` · `Redis` · `OpenTelemetry`

[GitHub ↗](#) | [Live Demo ↗](#)

### MeitY — Ministry of Electronics & Information Technology

**Project Intern, Jul 2025 – Sep 2025**

XGBoost regression on sonic wave travel time prediction (compressional/shear) from well-log data: **R² > 0.92**. Built FastAPI inference service with <**100 ms** latency, feature preprocessing, and model artifact management. Demonstrated ML alternative to direct sonic logging in oil & gas workflows.

---

## VERIFIED ENGINEERING SIGNAL

These are engineering validation metrics, not production telemetry:

| System | Metric | Value |
|---|---|---|
| **ContraGate** | Execution workflows | 13 |
| **ContraGate** | Regression test suite | 680+ |
| **InferaCordon** | Evaluation samples | 500 |
| **InferaCordon** | Inference baselines | 6 |
| **Veriducta** | Code coverage | 92.8% |
| **Veriducta** | Golden QA records | 40 |
| **Veriducta** | Corruption scenarios | 60 |

---

## ENGINEERING PHILOSOPHY

**A MODEL IS NOT A SYSTEM.**
Models are components. Systems require governance, observability, reliability layers, and careful trade-off optimization.

**INFERENCE WITHOUT OBSERVABILITY IS A BLACK BOX.**
You cannot optimize what you cannot measure. Tracing, cost attribution, and latency profiling are non-negotiable.

**RAG NEEDS DIAGNOSTICS, NOT JUST RETRIEVAL.**
When RAG fails, you need to know which stage caused the failure. Causal diagnosis is the difference between debugging in the dark and surgical optimization.

**AGENTS NEED GOVERNANCE BEFORE AUTONOMY.**
An autonomous agent without a policy layer and blast-radius analysis is a footgun. Safety first, then scaling.

**BENCHMARK WHAT YOU DEPLOY.**
Production models need systematic evaluation across latency, throughput, robustness, and quantization variants. Make trade-off decisions visible.

**OPTIMIZE FOR CORRECTNESS × COST × LATENCY.**
These three constraints form a triangle. All engineering decisions live within this space.

---

## EXPERIENCE

### Ministry of Electronics & Information Technology (MeitY)
**Project Intern** | Jul 2025 – Sep 2025

Developed XGBoost regression for sonic wave travel time prediction from well-log data (R² > 0.92). Built FastAPI inference service (<100ms latency) with feature preprocessing and model artifact serving. Delivered ML alternative to direct sonic logging.

---

## EDUCATION

**Maharaja Agrasen Institute of Technology, Delhi**  
Bachelor of Technology in Electronics Engineering (VLSI Design & Technology)  
2023 – 2027

Relevant Coursework: Machine Learning · Probability & Statistics · Linear Algebra · Signals & Systems

---

## ACHIEVEMENTS

| Award | Description |
|---|---|
| **HackWithMAIT 6.0** | Winner — 1st of 650+ participants for real-time OpenCV-based microplastic detection system |
| **IEEE SmartOHack 3.0** | First Runner-Up — 120+ participants for AI-powered structural crack detection and risk-analysis system |
| **Competitive Programming** | 500+ Data Structures & Algorithms problems solved |
| **Leadership** | Former Vice-President, IOSD MAIT — led technical operations and developer-focused initiatives |

---

## CONTACT & SOCIAL

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-hardik2004gupta-181717?style=flat-square&logo=github)](https://github.com/hardik2004gupta)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-hardikgupta2004-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/hardikgupta2004)
[![Email](https://img.shields.io/badge/Email-hardik2004gupta%40gmail.com-EA4335?style=flat-square&logo=gmail)](mailto:hardik2004gupta@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-hardik--gupta.netlify.app-000000?style=flat-square&logo=globe)](https://hardik-gupta.netlify.app)

</div>

---

<div align="center">

### **HARDIK // AI SYSTEMS LAB**

*Build → Measure → Break → Rebuild*

</div>