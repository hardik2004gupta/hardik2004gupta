# CLAUDE.md — HARDIK // AI SYSTEMS LAB
## Engineering & Design Specification for GitHub Profile README

> **This document is the single source of truth for the design, content, and implementation of Hardik Gupta's GitHub profile README.**
> A future Claude Code session should be able to read this file and understand exactly what to build, why, how it should look, what is trustworthy, what can move, and what must never appear.

---

## 1. PROJECT PURPOSE

Build a GitHub profile README that functions as a **sophisticated AI systems engineering identity** — not a developer portfolio template, not a resume on GitHub, not a badge collection.

The visitor's intended experience:

1. Opens the profile → immediate signal: *"This doesn't look like a normal GitHub README."*
2. Reads the hero → understands within 5 seconds: *"This person builds AI systems infrastructure."*
3. Inspects the systems map → realizes: *"These four projects are different layers of a unified engineering lab."*
4. Reads a flagship project → thinks: *"I want to look at this repository."*

The profile must differentiate Hardik from the large population of developers who build applications *on top of* AI models, and correctly signal that Hardik builds the **infrastructure, governance, observability, and reliability systems around models**.

Target audiences:
- Senior engineers evaluating a potential colleague
- Technical recruiters screening for AI/ML systems engineering roles
- Researchers looking for collaboration
- Anyone reading who can distinguish "I call the OpenAI API" from "I build inference control planes"

---

## 2. BRAND POSITIONING

**Single positioning statement:**
> AI/ML Engineer building the infrastructure layer between models and production: inference governance, agent safety, RAG reliability, and model engineering.

**Differentiation:**
Most AI developer profiles communicate:
- "I train models"
- "I use LLMs"
- "I build RAG apps"
- "I integrate APIs"

Hardik's profile must communicate:
- "I build systems that govern how models are invoked"
- "I build safety layers that prevent agents from causing harm"
- "I build reliability platforms that diagnose why RAG fails"
- "I build model engineering pipelines that systematically optimize for deployment"

**Domain cluster (all claims verified against source documents):**
- Inference optimization & cost engineering (InferaCordon)
- Agent execution safety & governance (ContraGate)
- RAG causal reliability & observability (Veriducta)
- Model engineering, quantization & serving (SynthQuanta)
- Multi-provider inference routing (Velora — secondary)

**Tone:**
Precise. Technical. Minimal. Not verbose. Not humble-bragging. Not "passionate about AI." Engineering communicates for itself.

---

## 3. CORE CREATIVE CONCEPT

```
HARDIK // AI SYSTEMS LAB
```

The README should feel like opening a **systems engineering control plane** — not a portfolio website, not a resume. Think: the aesthetic of a premium observability dashboard (Datadog, Grafana, Linear) applied to a GitHub profile.

Visual metaphor: **A laboratory where AI systems are designed, instrumented, and validated.**

The four flagship projects are not four unrelated side projects. They are **four engineering systems operating at four different layers of an AI stack**:

```
              REQUEST / AGENT / DATA
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
   INFERACORDON    CONTRAGATE     VERIDUCTA
   (inference)     (agents)       (retrieval)
        │              │              │
        └──────────────┼──────────────┘
                       │
                       ▼
                  SYNTHQUANTA
                (model engineering)
```

This is the narrative. These systems form one coherent AI infrastructure story.

---

## 4. DESIGN PRINCIPLES

1. **Technical identity over aesthetic appeal.** Every design choice should communicate engineering sophistication. If it looks pretty but communicates nothing, remove it.

2. **Restraint is strength.** One animated SVG that perfectly communicates AI systems architecture is worth more than twenty animated badges.

3. **Verified signal only.** Every number, claim, and link must be traceable to the source documents. Never fabricate. Never embellish.

4. **Architecture over description.** Show the system's structure visually. A flow diagram communicates more than a paragraph of text.

5. **No template patterns.** If it looks like something that could have been generated from a GitHub README template, redesign it. The differentiator is specificity.

6. **Degradation with dignity.** Every animated element must have a static fallback. If animation is blocked, the SVG must still be informative and legible.

7. **System-level narrative.** The four flagship projects should feel like they belong together — different colors, same visual language. One lab, four systems.

8. **Text economy.** Every word that can be removed should be removed. No filler sentences.

9. **No deception.** Status indicators, metrics, and claims must be design language, not implied production telemetry. "ACTIVE" as a visual style choice ≠ a running production service.

10. **Mobile consciousness.** Architecture diagrams need simplified or scrollable forms on narrow viewports. Visitors on mobile must get the signal even if they can't read every label.

---

## 5. COLOR SYSTEM

All colors defined for use inside SVG assets and HTML elements within GitHub README.

### Base Palette

| Token | Hex | Role |
|---|---|---|
| `--bg-base` | `#050508` | Deepest background (SVG canvas) |
| `--bg-surface` | `#0c0c14` | Card / panel interior |
| `--bg-elevated` | `#121220` | Elevated surface / highlighted area |
| `--border-subtle` | `#1e1e30` | Default border / divider |
| `--border-active` | `#2d2d4a` | Active/hover/focused border |
| `--text-primary` | `#e2e2f0` | Primary readable text |
| `--text-secondary` | `#8888aa` | Secondary / label / caption text |
| `--text-tertiary` | `#4a4a6a` | Very muted / decorative text |

### Accent Palette

| Token | Hex | Semantic Role |
|---|---|---|
| `--accent-blue` | `#4c9eff` | Primary accent — inference, data flow, connections |
| `--accent-cyan` | `#00d4ff` | Signal transmission, packet motion |
| `--accent-violet` | `#8b5cf6` | Agents, governance, policy |
| `--accent-amber` | `#f59e0b` | Risk, escalation, warning signals |
| `--accent-emerald` | `#10b981` | Verified, pass, success, model engineering |
| `--accent-rose` | `#f43f5e` | Reject, abort, critical failure path |

### System Color Identity

Each flagship system has an assigned primary color that appears consistently in its section, card, and architecture diagram:

| System | Color | Hex | Rationale |
|---|---|---|---|
| ContraGate | Violet | `#8b5cf6` | Governance, safety, policy — violet reads as authoritative |
| InferaCordon | Blue | `#4c9eff` | Inference, compute, routing — electric blue reads as data processing |
| Veriducta | Cyan | `#00d4ff` | Retrieval, tracing, observability — cyan reads as signal/telemetry |
| SynthQuanta | Emerald | `#10b981` | Model engineering, quantization — emerald reads as precision/science |

### Glow/Halo Values (for SVG use only)

```
--glow-blue:    rgba(76, 158, 255, 0.12)
--glow-violet:  rgba(139, 92, 246, 0.12)
--glow-cyan:    rgba(0, 212, 255, 0.12)
--glow-emerald: rgba(16, 185, 129, 0.12)
```

**Glow rule:** Glow is a subtle halo on key nodes only. It must never dominate. Radius should be tight (2–4px blur for inline use, 8–12px for hero/map centerpieces).

### What to avoid:
- Rainbow gradients
- Neon-on-black oversaturation (Matrix green, hot pink, etc.)
- Pure white backgrounds in SVGs (clashes with GitHub dark mode)
- Transparency artifacts (always use explicit background fills in SVGs)

---

## 6. TYPOGRAPHY

GitHub markdown does not offer font control. Typography is governed by visual hierarchy through heading levels, weight, code blocks, and HTML.

### Hierarchy in Markdown

| Level | Usage | GitHub renders as |
|---|---|---|
| `# H1` | Not used in body — implied by profile name | ~32px bold |
| `## H2` | Section titles | ~24px bold |
| `### H3` | Project names, subsections | ~20px bold |
| `**bold**` | Key terms, metrics, system names | Bold inline |
| `` `code` `` | Command-style labels, identifiers, config values | Monospace |
| `> blockquote` | Core positioning statements, one-liners | Indented, visual emphasis |

### Typography in SVG Assets

Within SVGs, use these specifications:

| Use | Font | Size | Weight | Color |
|---|---|---|---|---|
| System name | `JetBrains Mono, 'Courier New', monospace` | 16–20px | 700 | `#e2e2f0` |
| Architecture label | `JetBrains Mono, monospace` | 11–13px | 500 | `#8888aa` |
| Status/badge text | `JetBrains Mono, monospace` | 10px | 400 | varies |
| Data packet label | `JetBrains Mono, monospace` | 9px | 400 | `#00d4ff` |
| Section tag / category | `JetBrains Mono, monospace` | 12px | 600 | system accent |

**Fallback font stack for SVGs:** `'JetBrains Mono', 'Fira Code', 'Consolas', 'Courier New', monospace`

**Why monospace:** This is a technical engineering profile. Monospace type reads as code, terminals, systems — not marketing copy.

---

## 7. SPACING / LAYOUT SYSTEM

### Markdown spacing rules:
- One blank line between all major sections
- Use `---` horizontal rules sparingly — only at major section transitions, not between every subsection
- Avoid deeply nested bullets (max 2 levels)
- Tables for structured data (stacks, metrics); bullets for feature lists

### SVG internal spacing:
- Node padding: 12px minimum internal
- Node-to-node gap: 40–60px (enough to show connecting lines clearly)
- SVG viewBox: target 800×400 for landscape diagrams, 400×600 for vertical flows
- Margins within SVG: 24px minimum from edge to content

### GitHub README width:
- GitHub renders README content at approximately 780px max on desktop
- All SVGs should use `width="100%"` with `viewBox` set — never use fixed pixel widths on `<img>` tags
- On mobile, SVG scales to viewport width — ensure legibility at 375px minimum

---

## 8. README INFORMATION ARCHITECTURE

Final section ordering (optimized for narrative flow and content density):

```
01  HERO
    — Name, positioning, animated identity SVG, contact links

02  SYSTEM IDENTITY
    — "I build systems around models." — concise engineering scope

03  AI SYSTEMS MAP
    — Centerpiece animated SVG connecting all four flagship systems

04  FLAGSHIP: CONTRAGATE
    — Architecture, purpose, key engineering, verified metrics

05  FLAGSHIP: INFERACORDON
    — Architecture, purpose, key engineering, verified metrics

06  FLAGSHIP: VERIDUCTA
    — Architecture, purpose, key engineering, verified metrics

07  FLAGSHIP: SYNTHQUANTA
    — Architecture, purpose, key engineering, verified metrics

08  ENGINEERING STACK
    — Visual taxonomy (NOT a badge wall)

09  ADDITIONAL SYSTEMS
    — Velora (secondary project — concise card)
    — MeitY (professional experience — inline)

10  VERIFIED ENGINEERING SIGNAL
    — Real metrics only, no fabrication

11  ENGINEERING PHILOSOPHY
    — Concise technical principles

12  EXPERIENCE & EDUCATION
    — Condensed, visually subordinate to flagship systems

13  ACHIEVEMENTS
    — HackWithMAIT, IEEE SmartOHack, DSA

14  CONTACT / SOCIALS
    — Clean, minimal, verified links only

15  SIGNATURE FOOTER
    — Lab branding mark
```

**Rationale for this ordering:**
- The systems map (03) must follow system identity (02) to establish narrative before showing architecture
- Flagship projects (04–07) are front-loaded because they are the strongest differentiator
- Stack (08) placed after projects so the technologies are contextualized (visitor already knows what was built with them)
- Personal sections (experience, education, achievements) placed late — they are credential validators, not lead generators
- Contact at the end — they'll know how to reach you by then; putting it first reads as desperate

---

## 9. HERO SPECIFICATION

### Layout concept:
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│   HARDIK GUPTA                                              │
│   AI / ML SYSTEMS ENGINEER                                  │
│                                                             │
│   LLM Systems · Inference · Agents · AI Backends           │
│                                                             │
│   [GitHub]  [LinkedIn]  [Portfolio]  [Email]                │
│                                                             │
│   ─────── animated architecture signal ───────              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Implementation approach:
- A single hand-authored SVG file: `assets/hero/hero-banner.svg`
- Dark background (`#050508`)
- Name rendered in large, high-contrast monospace text
- Subtitle with positioning ("AI / ML SYSTEMS ENGINEER")
- Three-word descriptor row: `LLM SYSTEMS · INFERENCE · AGENTS · AI BACKENDS`
- **Animated element:** A minimal horizontal signal line below the text with data packets moving left-to-right (stroke-dashoffset animation on a path). The path shape implies a pipeline — not a decorative line.
- Contact icons as clean symbols (not third-party badge services)
- Reduced-motion fallback: static version of the animation frames (first frame)

### Animation spec for hero:
- Signal path: horizontal line with 3 waypoints and subtle node circles
- Data packet: a small rectangular element that traverses the path via `animateMotion`
- Duration: 4s per cycle, `repeatCount="indefinite"`, `ease-in-out`
- Node pulse: `opacity` keyframes on node circles — 0.3 → 1.0 → 0.3 over 3s, offset by 1s per node
- Colors: packet in `#00d4ff`, path in `#1e1e30`, active nodes in `#4c9eff`

### What NOT to put in the hero:
- capsule-render (external service, unreliable, generic aesthetic)
- typing-svg (used everywhere, not distinctive)
- GitHub stats (not in the hero)
- Emojis
- "Hi, I'm Hardik 👋"
- Progress bars
- Learning trackers

---

## 10. AI SYSTEMS MAP SPECIFICATION

This is the **most important visual asset** in the README. It is the centerpiece.

### Purpose:
Communicate that the four flagship projects are not four unrelated apps — they are four systems operating at different layers of an AI engineering stack, conceived as one unified laboratory.

### Logical architecture to visualize:

```
         ┌─────────────────────────────────────┐
         │        REQUEST / QUERY / AGENT       │
         └──────────────┬──────────────────────┘
                        │
          ┌─────────────┼──────────────┐
          │             │              │
          ▼             ▼              ▼
    ┌──────────┐  ┌──────────┐  ┌──────────┐
    │  INFERA  │  │ CONTRA   │  │ VERI     │
    │  CORDON  │  │  GATE    │  │ DUCTA    │
    │inference │  │ agents   │  │retrieval │
    └──────────┘  └──────────┘  └──────────┘
          │             │              │
          └─────────────┼──────────────┘
                        │
                        ▼
               ┌──────────────┐
               │  SYNTH       │
               │  QUANTA      │
               │model eng.    │
               └──────────────┘
```

### SVG composition:

File: `assets/systems/systems-map.svg`
ViewBox: `0 0 900 520`
Background: `#050508`

**Nodes:**
- Top bar: "AI REQUESTS / AGENT ACTIONS / DATA QUERIES" — text label, no box, in `--text-tertiary`
- Middle row: 3 system nodes (InferaCordon, ContraGate, Veriducta) as rounded rectangles
  - Each node: 180×80px, rounded corners (8px), border in system accent color, fill `#0c0c14`
  - System name in bold monospace, system tagline below in small secondary text
  - Small accent dot (4px circle) in system color at top-left of each node
- Connection hub: a central diamond shape below middle row
- Bottom node: SynthQuanta — slightly different shape to signal it's a foundational layer (rectangle with different styling — subtle horizontal rule on top, label "MODEL ENGINEERING LAYER")
- Arrows: thin lines (1.5px) with small arrowheads, in `#2d2d4a`, animated

**Animations:**
1. **Signal packets on connection lines:**
   - Small circles (4px radius) traverse the path lines from top to each system node
   - Color: `#4c9eff`
   - `animateMotion` with `dur="3s"`, staggered start times per line
2. **Node pulse:**
   - Each node's accent border does a subtle `stroke-opacity` pulse: 0.4 → 1.0 → 0.4
   - Duration: 4s, offset by 1.3s per node so they pulse in sequence, not all at once
3. **Hub activity:**
   - Central hub diamond pulses with `fill-opacity`

**Labels to include per node:**

| Node | Name | Tagline |
|---|---|---|
| InferaCordon | `INFERACORDON` | `Compute & Cost Control Plane` |
| ContraGate | `CONTRAGATE` | `Agent Safety & Governance Proxy` |
| Veriducta | `VERIDUCTA` | `Causal Reliability & Evals for RAG` |
| SynthQuanta | `SYNTHQUANTA` | `Model Engineering & Serving Runtime` |

**Static fallback:** The SVG must still be fully readable with animation CSS removed. All text, boxes, and connection arrows should be visible.

**Dark/light mode:** Use `<picture>` element in README:
```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/systems/systems-map-dark.svg">
  <img src="assets/systems/systems-map-light.svg" alt="AI Systems Architecture Map">
</picture>
```
For Phase 2, prioritize the dark version first. Light version TBD in Phase 3.

---

## 11. PROJECT SYSTEM SPECIFICATIONS

### 11a. ContraGate — Agent Execution Safety & Governance Proxy

**System color:** Violet `#8b5cf6`
**Tags (from source):** MCP · Tool Calling · Multi-Agent Systems · Human-in-the-Loop · Agent Memory · Governance · Workflow Orchestration · Distributed Systems

**Problem (exact wording from source):**
> Autonomous agents can execute destructive database operations without understanding their blast radius, reversibility, or historical precedent.

**Solution summary:**
> Inline MCP Agent Runtime intercepting tool calls, analyzing consequences, retrieving historical context, simulating risky mutations, routing high-risk actions through Human-in-the-Loop approval.

**Architecture to visualize (file: `assets/projects/contragate-arch.svg`):**
```
      AGENT
        │
        ▼ JSON-RPC
  ┌── MCP PROXY ──────────────── AUDIT LOG
  │       │
  │  RISK ANALYSIS ◄──── pgvector MEMORY
  │       │
  │  ┌────┴────┐
  │  │         │
  LOW RISK   HIGH RISK
  │  │         │
  │  EXECUTE  SIMULATE
  │             │
  │          POLICY GATE
  │          │        │
  │        PASS      FAIL
  │          │        │
  │        EXECUTE   HITL ──── APPROVED ─── EXECUTE
  │                        │── REJECTED ─── ABORT
  └───────────────────────────────────────────────
```

**Key technical concepts to highlight (all from source):**
- MCP Proxy: Intercepts JSON-RPC tool calls, applies deterministic risk and policy gates
- 3-agent LangGraph orchestration
- 6 permission-scoped MCP servers
- PostgreSQL/pgvector memory for historical context retrieval
- Transaction sandboxing
- Audit logging
- Asynchronous approval workflows

**Verified metrics (from source):**
- 13 end-to-end execution workflows
- 680+ test regression suite
- Workflows spanning: auto-execution, HITL review, permanent operations, constrained re-analysis

**DO NOT claim:**
- Production deployment
- Users
- Uptime
- Any metric not listed above

**Stack (from source):** LangGraph, MCP, PostgreSQL/pgvector, Python, async workflows

**Links:** "Live Demo | GitHub" — placeholder until Hardik provides URLs. Do not fabricate URLs.

---

### 11b. InferaCordon — Dynamic Compute & Cost Control Plane for Reasoning Models

**System color:** Blue `#4c9eff`
**Tags (from source):** AI Platform · LLMOps · Inference Optimization · Cost Engineering · Guardrails · Governance · Observability · Model Routing

**Problem (exact wording from source):**
> Reasoning models can consume excessive hidden reasoning tokens, increasing inference cost and latency without fine-grained per-request compute control.

**Solution summary:**
> Governed AI inference control plane that scores request complexity, assigns compute budgets, routes requests to appropriate models, and escalates failed verification to higher budgets.

**Architecture to visualize (file: `assets/projects/inferacordon-arch.svg`):**
```
         REQUEST
            │
            ▼
    COMPLEXITY SCORER
            │
    ┌───────┼───────┬───────┐
    ▼       ▼       ▼       ▼
  MICRO  STANDARD EXTENDED  MAX
  (budget classes)
            │
            ▼
     SEMANTIC CACHE ──── HIT ──── RETURN
            │ MISS
            ▼
      MODEL ROUTER
            │
            ▼
   vLLM INFERENCE
   (reasoning-token budget enforced)
            │
            ▼
    VERIFICATION EVAL
       │          │
      PASS        FAIL
       │          │
    RETURN    ESCALATE TO HIGHER BUDGET
                  │
              AUDIT LOG
              COST ATTRIBUTION
```

**Key technical concepts (all from source):**
- Complexity scorer with 4 budget classes mapped to model selection
- Reasoning-token limit enforcement via vLLM
- Semantic caching
- Guardrails integration
- Verification Evals
- W3C tracing
- Cost attribution
- Audit logging

**Verified metrics (from source):**
- 500-sample evaluation harness
- 5 datasets
- 6 inference baselines
- Measures: reasoning-token efficiency, cost per correct answer, quality, latency, fallback behavior

**Stack (from source):** vLLM, Guardrails, FastAPI, Python, W3C tracing, async

**Links:** Placeholder. Do not fabricate URLs.

---

### 11c. Veriducta — Causal Reliability & Evals Platform for RAG

**System color:** Cyan `#00d4ff`
**Tags (from source):** Advanced Retrieval · Evals · Observability · Tracing · Context Engineering · Reliability · LLMOps

**Problem (exact wording from source):**
> RAG systems can produce incorrect answers while conventional logs cannot identify whether retrieval, ranking, context construction, generation, or verification caused the failure.

**Solution summary:**
> Causal RAG reliability layer that records execution evidence and replays controlled pipeline changes to isolate the stage responsible for an incorrect response.

**Architecture to visualize (file: `assets/projects/veriducta-arch.svg`):**
```
         QUERY
            │
            ▼
   HYBRID RETRIEVAL
   ├── BM25
   ├── DENSE
   └── RRF FUSION
            │
            ▼
      RANKING LAYER
   ├── TEMPORAL FILTER
   ├── CROSS-ENCODER RERANK
   └── PARENT/CHILD EXPAND
            │
            ▼
   CONTEXT CONSTRUCTION
            │
            ▼
       GENERATION
            │
            ▼
      VERIFICATION
   ├── NLI CHECK
   └── COUNTEREVIDENCE SEARCH
       │            │
      PASS          FAIL
       │            │
    RETURN     CAUSAL REPLAY
               ┌────┴─────────────────────┐
               │  Isolate failure stage:  │
               │  RETRIEVAL?              │
               │  RANKING?                │
               │  CONTEXT?                │
               │  GENERATION?             │
               │  VERIFICATION?           │
               └──────────────────────────┘
```

**Key technical concepts (all from source):**
- BM25 + dense retrieval combination
- Reciprocal Rank Fusion (RRF)
- Temporal filtering
- Cross-encoder reranking
- Parent/child expansion
- Controlled corruption and deterministic replay
- OpenTelemetry tracing
- Prometheus metrics
- Evidence logging
- NLI verification
- Counterevidence search
- RAGAS evaluation framework
- LangSmith integration

**Verified metrics (from source):**
- 92.8% code coverage
- 40 golden QA records
- 60 synthetic context-corruption scenarios

**Stack (from source):** LangGraph, LangSmith, FastAPI, PostgreSQL, Redis, Qdrant, RAGAS, OpenAI, OpenTelemetry, Prometheus, Python

**Links:** Placeholder. Do not fabricate URLs.

---

### 11d. SynthQuanta — AI Research Engineering & Model Serving Runtime

**System color:** Emerald `#10b981`
**Tags (from source):** Synthetic Data · AI Research Engineering · Model Serving · Quantization · Benchmarking · ML Infrastructure · Inference Optimization

**Problem (exact wording from source):**
> Traditional ML workflows often stop at training accuracy without systematically testing data quality, distribution-shift robustness, model compression, and inference efficiency.

**Solution summary:**
> Reproducible model-engineering platform spanning synthetic sensor-data generation, fault injection, LoRA/QLoRA fine-tuning, robustness evaluation, quantization, and model serving.

**Architecture to visualize (file: `assets/projects/synthquanta-arch.svg`):**
```
         DATA
            │
            ▼
   FAULT INJECTION
   ├── NOISE
   ├── DRIFT
   ├── DROPOUT
   ├── CLIPPING
   ├── TIMESTAMP GAPS
   └── SAMPLING JITTER
            │
            ▼
   LoRA / QLoRA FINE-TUNING
            │
            ▼
   DISTRIBUTION-SHIFT EVAL
            │
            ▼
     QUANTIZATION
   ├── FP32
   ├── FP16
   └── INT8
            │
            ▼
   BENCHMARK HARNESS
   ├── P50/P95/P99 LATENCY
   ├── THROUGHPUT
   ├── MEMORY
   ├── MODEL SIZE
   └── F1 / IoU / ROBUSTNESS
            │
            ▼
    PROMOTION GATE
       │         │
      PASS       FAIL
       │         │
   SQRUNTIME  REJECTED
    SERVING
```

**Key technical concepts (all from source):**
- Controlled sensor fault generation with 6 fault modes
- LoRA/QLoRA fine-tuning
- Distribution-shift robustness evaluation
- FP32/FP16/INT8 quantization pipeline
- SQRuntime (model serving runtime)
- Model registration system
- Experiment lineage tracking
- Promotion gates
- Automated benchmarking pipeline
- P50/P95/P99 latency profiling

**Verified metrics (from source):**
- Automated benchmark pipeline tracking P50/P95/P99 latency, throughput, memory, model size, F1, IoU, and robustness across FP32, FP16, INT8 variants
- Distribution-shift evaluation across multiple fault injection scenarios

**Stack (from source):** PyTorch, XGBoost, MLflow, FastAPI, Docker, ONNX, Optuna, NumPy, Pandas, Python

**Links:** Placeholder. Do not fabricate URLs.

---

## 12. ENGINEERING STACK

**Design principle:** This is a taxonomy, not a badge wall. Group technologies by domain. Show engineering depth, not breadth.

### Visual approach:
A clean table or styled section with 6–7 domain groups. No Shields.io badges (they homogenize the aesthetic and break with external dependency). Use simple text with minimal icons if needed.

### Verified technology groups (extracted from resume + project docs only):

**MODEL ENGINEERING**
`PyTorch` `Transformers` `LoRA/QLoRA` `Quantization (FP32/FP16/INT8)` `ONNX` `Optuna` `XGBoost` `scikit-learn` `MLflow`

**RETRIEVAL & RAG**
`Hybrid Retrieval (BM25 + Dense)` `Qdrant` `Cross-Encoder Reranking` `RRF` `RAGAS` `NLI Verification` `LangSmith` `Embeddings`

**INFERENCE & SERVING**
`vLLM` `FastAPI` `Model Routing` `Semantic Caching` `OpenTelemetry` `Prompt Caching` `Docker`

**AGENT SYSTEMS**
`LangGraph` `MCP (Model Context Protocol)` `Tool Calling` `pgvector` `PostgreSQL` `HITL Workflows`

**OBSERVABILITY**
`OpenTelemetry` `Prometheus` `W3C Tracing` `LangSmith` `Audit Logging` `Cost Attribution`

**DATA & INFRASTRUCTURE**
`PostgreSQL` `Redis` `Docker` `Linux` `Git` `CI/CD`

**SOFTWARE ENGINEERING**
`Python` `C++` `SQL` `REST APIs` `System Design` `Distributed Systems` `DSA`

### DO NOT add:
- TensorFlow, Keras (not in source documents for Hardik's current positioning)
- AWS, GCP, Azure (not mentioned in source documents)
- React, Next.js (mentioned in Velora stack but not core AI systems positioning)
- Kubernetes (not mentioned in source)
- Technologies that are popular in AI but not evidenced in source documents

---

## 13. ANIMATION RULES

### Permitted animation techniques (GitHub README compatible):
1. CSS `@keyframes` inside `<style>` blocks within SVG files
2. SVG `<animate>` element (SMIL animation)
3. SVG `<animateMotion>` for path-following movement
4. SVG `<animateTransform>` for rotation/scale/translate
5. `stroke-dashoffset` animation for path drawing effects
6. `opacity` keyframes for pulsing elements
7. `fill` keyframes for color transitions

### Prohibited animation techniques:
- JavaScript in any form (blocked by GitHub's SVG sandboxing)
- External CSS references
- `requestAnimationFrame`
- CSS custom property animations in SVGs (unreliable cross-browser)
- CSS `animation` on SVG elements served via `<img>` (must use SMIL or inline style keyframes)

### Animation speed philosophy:
- **Slow is sophisticated.** Animations should communicate information, not attract attention.
- Signal packets: 2–4 second transit time per path
- Node pulses: 3–5 second cycle
- Path draws: 1.5–2 second draw-in
- Never use `animation-duration < 1s` (it reads as frantic)
- `ease-in-out` for most transitions; `linear` for steady packet motion

### Motion intensity scale:
| Level | Usage |
|---|---|
| 0 — Static | Architecture diagrams that don't need to communicate flow |
| 1 — Subtle pulse | Node alive indicators — very low opacity change |
| 2 — Signal flow | Data packets moving along connection paths |
| 3 — Draw-in | Path stroke-dashoffset revealing on load (once, not looping) |

### Reduced-motion fallback:
All SVGs must include:
```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

### Animation inventory (commit to these, no scope creep):
| Asset | Animation type | Level |
|---|---|---|
| `hero-banner.svg` | Signal path + packet motion | 2 |
| `systems-map.svg` | Packet motion on all connection lines + node pulse | 2 |
| `contragate-arch.svg` | Packet down flow path + HITL branch indicator | 1 |
| `inferacordon-arch.svg` | Request packet + cache hit/miss indicator | 1 |
| `veriducta-arch.svg` | Query flow + causal replay branch | 1 |
| `synthquanta-arch.svg` | Quantization pipeline progression | 1 |

**Important:** Project architecture SVGs should use Level 1 animation only. The systems map is the centerpiece and can use Level 2. If any animation makes the diagram harder to read, remove it.

---

## 14. GITHUB COMPATIBILITY RULES

### What GitHub README supports:
- Markdown (GFM + some HTML)
- HTML: `<div>`, `<table>`, `<img>`, `<picture>`, `<br>`, `<p>`, `<h1-h6>`, `<a>`, `<strong>`, `<em>`, `<code>`, `<pre>`, `<details>`, `<summary>`, `<blockquote>`
- `align` attribute on `<div>` and `<p>` for centering
- SVG via `<img src="...">` (animated SVGs work; scripts do not)
- `<picture>` with `<source media="(prefers-color-scheme: ...)">`
- Data URIs (but avoid — bloats file)

### What GitHub README does NOT support:
- `<script>` tags (stripped)
- `<style>` tags in markdown body (stripped in some contexts)
- `<iframe>`
- External JS loading
- CSS classes and IDs in markdown HTML (mostly stripped)
- Interactive elements (forms, inputs, buttons)
- JavaScript event handlers (`onclick`, etc.)

### SVG-specific GitHub rules:
- SVGs embedded via `<img>` are sandboxed (no JS, no external requests)
- CSS animations IN SVG work (SMIL + inline CSS @keyframes)
- External fonts in SVGs are blocked — always use system font stacks
- SVGs served from the same repository work reliably
- External CDN SVGs (Shields.io, capsule-render, etc.) introduce reliability risk

### Recommended asset hosting:
All SVG assets should be committed to the repository itself in the `assets/` directory. Reference them with relative paths:
```markdown
![Hero](assets/hero/hero-banner.svg)
```

This avoids external service dependency failures.

### External services to avoid:
- `capsule-render.vercel.app` — external, style is overused
- `readme-typing-svg.demolab.com` — external, generic
- `github-readme-stats.vercel.app` — external, often overloaded
- `github-readme-streak-stats.herokuapp.com` — external, unreliable
- `shields.io` (for decorative badges) — external; OK for specific metadata only
- `skillicons.dev` — external

### Dark mode strategy:
GitHub respects `prefers-color-scheme` media queries. Use the `<picture>` pattern for SVGs that need color adaptation:
```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/path/image-dark.svg">
  <img src="assets/path/image-light.svg" alt="Description">
</picture>
```
Phase 2 priority: dark version only. Light version in Phase 3 QA.

### Mobile compatibility:
- All `<img>` tags for SVGs: do not set fixed `width` — use `width="100%"` or omit width (scales to container)
- Tables with many columns: test at 375px — may need to use `<details>` collapse or simplify
- Architecture diagrams at mobile widths: acceptable to be smaller/scrollable — as long as system name and purpose remain legible

### Accessibility:
- All `<img>` tags: include meaningful `alt` text
- SVG titles: include `<title>` element inside each SVG
- Color is not the sole differentiator for information — system names and labels are always present alongside color

---

## 15. CONTENT INTEGRITY RULES

**This section governs what can and cannot be claimed in the README.**

### Source of truth hierarchy:
1. `projects resume.pdf` — primary source for project architecture, benchmarks, and engineering details
2. `Hardik_Gupta_Resume.pdf` — primary source for identity, experience, education, achievements, skills
3. Current repository (if any additional files are later added) — secondary

### Verified facts (may be used directly):

**Identity:**
- Name: Hardik Gupta
- Title: AI/ML Engineer | LLM Systems • Inference Infrastructure • AI Backend
- Location: New Delhi, India
- Education: B.Tech Electronics Engineering (VLSI Design & Technology), Maharaja Agrasen Institute of Technology, 2023–2027
- Experience: Project Intern, Ministry of Electronics & Information Technology (MeitY), Jul 2025 – Sep 2025

**Verified metrics (use exactly as stated — no rounding up, no embellishment):**
- ContraGate: 13 end-to-end execution workflows, 680+ test regression suite
- InferaCordon: 500-sample evaluation harness, 5 datasets, 6 inference baselines
- Veriducta: 92.8% code coverage, 40 golden QA records, 60 synthetic context-corruption scenarios
- MeitY: R² > 0.92 on DTC/DTS sonic wave prediction, <100ms FastAPI inference
- Achievements: Winner HackWithMAIT 6.0 (650+ participants), First Runner-Up IEEE SmartOHack 3.0 (120+ participants), 500+ DSA problems

**Verified links (from current README.md):**
- LinkedIn: `https://linkedin.com/in/hardikgupta2004`
- Portfolio: `https://hardik-gupta.netlify.app`
- GitHub: `https://github.com/hardik2004gupta`
- Email: `hardik2004gupta@gmail.com`

**Unverified (placeholder — do not use until Hardik confirms):**
- Individual project GitHub URLs (resume says "GitHub" link exists per project but doesn't include the URL)
- Individual project Live Demo URLs (resume says "Live Demo" exists per project but doesn't include the URL)
- LeetCode profile URL (resume lists "LeetCode" as a link but no URL given)
- Codeforces profile URL (resume lists "Codeforces" as a link but no URL given)

### NEVER fabricate:
- GitHub stars, forks, watchers
- Production users, DAU, MAU
- Requests per second, traffic numbers
- Uptime percentages
- Revenue or cost savings
- Customer counts
- Downloads
- Any metric not found verbatim in the source documents
- Technologies not mentioned in source documents
- Job titles or roles beyond what's documented

### Status indicator policy:
Visual design elements like colored dots (●), "ACTIVE", "ONLINE", "v1.0.0" badges may be used as **design language** to establish aesthetic — but they must be clearly non-literal. Do NOT imply that a project is running production infrastructure with live traffic.

Acceptable use: A small `●` colored dot next to a project name as a visual accent within a design that clearly reads as a static portfolio.

Unacceptable use: A "SYSTEM STATUS: OPERATIONAL" badge that implies real production monitoring.

---

## 16. ASSET ORGANIZATION

Planned directory structure for the repository:

```
hardik2004gupta/                     ← GitHub profile repo
├── README.md                        ← The profile
├── CLAUDE.md                        ← This spec (hidden by GitHub profile display)
├── assets/
│   ├── hero/
│   │   ├── hero-banner.svg          ← Animated hero (dark)
│   │   └── hero-banner-light.svg    ← Light mode variant (Phase 3)
│   │
│   ├── systems/
│   │   ├── systems-map.svg          ← AI Systems Map centerpiece (dark)
│   │   └── systems-map-light.svg    ← Light mode variant (Phase 3)
│   │
│   ├── projects/
│   │   ├── contragate-arch.svg      ← ContraGate architecture diagram
│   │   ├── inferacordon-arch.svg    ← InferaCordon architecture diagram
│   │   ├── veriducta-arch.svg       ← Veriducta architecture diagram
│   │   └── synthquanta-arch.svg     ← SynthQuanta architecture diagram
│   │
│   └── stack/
│       └── stack-taxonomy.svg       ← Engineering stack visual (optional)
```

Note: If a `stack-taxonomy.svg` proves difficult to make work cleanly in markdown, the engineering stack can be rendered as a well-designed markdown table instead. Functionality > aesthetics.

---

## 17. PHASE 2 IMPLEMENTATION PLAN

Phase 2 is the complete implementation of the README.

### Order of implementation:

**Step 1 — Create directory structure**
```
mkdir assets/hero assets/systems assets/projects assets/stack
```

**Step 2 — Build `assets/hero/hero-banner.svg`**
- SVG dimensions: `viewBox="0 0 900 200"`, `width="100%"`
- Background: `#050508`
- Elements: name text, title, descriptor row, animated signal line with data packet
- Animation: `animateMotion` on packet, `animate` on node opacities
- Test rendering on GitHub by pushing to branch and viewing in browser

**Step 3 — Build `assets/systems/systems-map.svg`**
- SVG dimensions: `viewBox="0 0 900 500"`, `width="100%"`
- Full architecture node layout per spec in Section 10
- Animated packets on all connection lines
- Pulsing node borders
- This asset should be reviewed and validated before other project SVGs (it sets the visual language)

**Step 4 — Build four project architecture SVGs**
- Each SVG: `viewBox="0 0 760 480"` or similar
- Follow architecture specs in Section 11 (a–d) exactly
- Same visual language as systems-map, scaled down
- Level 1 animation only (subtle)
- Order of build: ContraGate → InferaCordon → Veriducta → SynthQuanta

**Step 5 — Write README.md structure**
- Start with HTML skeleton and section markers
- Follow information architecture in Section 8 exactly
- Populate text content section by section
- Use only verified facts (Section 15)

**Step 6 — Integrate SVG assets**
- Embed using `<picture>` elements where dark/light mode matters
- Use `width="100%"` on all `<img>` tags

**Step 7 — Write system identity section**
- Short, punchy philosophy statement
- Visual key using simple markdown or minimal SVG

**Step 8 — Write engineering stack section**
- Use a clean table or visual block
- Taxonomy as defined in Section 12

**Step 9 — Write philosophy, signal, experience, achievements, contact**
- Follow Section 8 ordering
- Keep experience/education/achievements concise

**Step 10 — Write signature footer**
- Minimal, branded
- `HARDIK // AI SYSTEMS LAB`

**Step 11 — Verify all links**
- Replace placeholder links with confirmed URLs or mark as TBD
- Confirm LinkedIn, portfolio, GitHub, email are correct

**Step 12 — Test rendering**
- View on GitHub desktop (dark mode)
- View on GitHub desktop (light mode)
- View on GitHub mobile
- Check all images render
- Check all animations play

### Content verification checklist before marking Phase 2 complete:
- [ ] Every metric in README matches source documents exactly
- [ ] No fabricated URLs
- [ ] No external service dependencies for critical visual assets
- [ ] No claim of production status without evidence
- [ ] Dark mode rendering tested
- [ ] Mobile rendering tested

---

## 18. QA PLAN (Phase 3)

Phase 3 is visual QA, polish, and validation.

### Visual audit:
- [ ] Hero loads in under 2 seconds (SVG should be fast)
- [ ] Hero communicates identity in 5 seconds of reading
- [ ] Systems map correctly shows four systems as a unified architecture
- [ ] Each project section communicates its engineering purpose without reading every word
- [ ] Stack section reads as taxonomy, not badge wall
- [ ] Profile has consistent visual rhythm (sections don't feel randomly assembled)
- [ ] No generic README patterns visible (no "Hi, I'm...", no progress bars, no contribution graphs)

### Animation audit:
- [ ] All animations run in GitHub-rendered SVGs
- [ ] No animation is distracting or attention-grabbing in a negative way
- [ ] `prefers-reduced-motion` suppresses all animations
- [ ] Static fallback of each animated SVG is fully informative

### Content audit:
- [ ] All metrics trace to source documents
- [ ] All URLs are functional or clearly marked as TBD
- [ ] No fabricated claims
- [ ] No technologies claimed that aren't in source documents

### Cross-platform audit:
- [ ] GitHub.com (desktop, dark mode)
- [ ] GitHub.com (desktop, light mode)
- [ ] GitHub.com (mobile, dark)
- [ ] README renders without horizontal scroll on 375px viewport

### Differentiation check:
- [ ] Does the profile look like any other GitHub README you've seen? (It should not)
- [ ] Does it communicate "AI systems infrastructure" within 5 seconds? (It must)
- [ ] Would a senior engineer stop and read the project sections? (The test)

### Light mode SVG production (Phase 3 addition):
- Produce light-mode variants for hero and systems-map
- Dark backgrounds become `#f8f8fc`, borders become `#e0e0ef`, text becomes `#1a1a2e`
- System accent colors remain (they work in both modes)

---

## APPENDIX A — VERIFIED IDENTITY SUMMARY

For quick reference during implementation:

```
Name:        Hardik Gupta
Role:        AI/ML Engineer | LLM Systems · Inference Infrastructure · AI Backend
Location:    New Delhi, India
Education:   B.Tech Electronics Engineering (VLSI), MAIT Delhi, 2023–2027
Experience:  Project Intern, MeitY, Jul–Sep 2025
Email:       hardik2004gupta@gmail.com
GitHub:      https://github.com/hardik2004gupta
LinkedIn:    https://linkedin.com/in/hardikgupta2004
Portfolio:   https://hardik-gupta.netlify.app
LeetCode:    URL unknown — confirm with Hardik
Codeforces:  URL unknown — confirm with Hardik
```

---

## APPENDIX B — WHAT THE CURRENT README GETS WRONG

The existing README.md (as of initial commit) has these specific issues that Phase 2 must correct:

1. **Missing flagship projects entirely.** ContraGate, InferaCordon, Veriducta, SynthQuanta are all absent. The current README shows Sonic Wave Predictor, OtakuNet, NASA APOD Pipeline, and Microplastic Detector — all older, less sophisticated work.

2. **Generic hero.** capsule-render + typing SVG reads as template use, not engineering identity.

3. **Badge wall positioning.** Tech stack as rows of Shields.io badges communicates "I know these tools" not "I build with these tools at this level."

4. **GitHub stats widgets.** External dependencies that fluctuate; not meaningful for positioning; looks like every other profile.

5. **Positioning mismatch.** The profile says "ML Engineer | Data Scientist | Builder" — the actual positioning (per current resume) is "AI/ML Engineer | LLM Systems • Inference Infrastructure • AI Backend." These are significantly different.

6. **No systems narrative.** The current README has no concept that the projects form a unified story.

7. **"What I'm Learning" progress bars.** These are speculative, unverified, and aesthetically generic. Remove entirely.

8. **"Let's Build Something That Matters"** — generic CTA. The actual CTA should be technical and specific.
