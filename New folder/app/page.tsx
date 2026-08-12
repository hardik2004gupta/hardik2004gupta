const systems = [
  { name: 'VELORA', type: 'MULTI-PROVIDER AI INFERENCE PLATFORM', image: '/assets/projects/velora-architecture.svg', signal: 'ROUTING / FALLBACK / CACHE / TRACE', thesis: 'One operating surface for provider choice, request visibility, and resilient serving.' },
  { name: 'VERIDUCTA', type: 'CAUSAL RAG RELIABILITY & EVALUATION', image: '/assets/projects/veriducta-architecture.svg', signal: '92.8% COVERAGE / 40 GOLDEN QA', thesis: 'A reliability layer that makes retrieval quality and counterevidence inspectable.' },
  { name: 'SYNTHQUANTA', type: 'MODEL SERVING & QUANTIZATION RUNTIME', image: '/assets/projects/synthquanta-architecture.svg', signal: 'ADAPTATION / ROBUSTNESS / BENCHMARKING', thesis: 'A research-to-serving path for adapting, compressing, and measuring models.' },
]

const domains = ['MODEL SYSTEMS', 'RETRIEVAL & EVALUATION', 'INFRASTRUCTURE', 'SYSTEM RELIABILITY']

export default function Page() {
  return (
    <main className="portfolio-shell" aria-label="Hardik Gupta AI and ML engineering portfolio">
      <header className="topbar"><span className="eyebrow">SYSTEM // HARDIK_GUPTA</span><span className="status"><i /> ONLINE</span></header>
      <section className="hero-grid">
        <div className="hero-copy"><p className="eyebrow violet">AI/ML ENGINEER</p><h1>Building the<br /><span>operating layer</span><br />for intelligent systems.</h1><p className="hero-lede">LLM systems, inference infrastructure, and AI backends engineered for reliability, visibility, and cost-aware scale.</p><div className="signal-row"><span>ROUTING</span><b>•</b><span>EVALUATION</span><b>•</b><span>SERVING</span><b>•</b><span>OBSERVABILITY</span></div></div>
        <div className="hero-visual"><img src="/assets/hero/system-panel.svg" alt="Hardik Gupta AI and ML engineering system interface" /></div>
      </section>
      <section className="telemetry"><div><span>FOCUS</span><strong>LLM SYSTEMS / INFERENCE / AI BACKENDS</strong></div><div><span>MODE</span><strong>PRODUCTION-ORIENTED ML INFRASTRUCTURE</strong></div><div><span>BUILDING</span><strong>RELIABLE · OBSERVABLE · COST-AWARE</strong></div></section>
      <section className="section mission"><div className="section-label">01 / MISSION</div><div><h2>Capable models<br /><em>need reliable systems.</em></h2><p>I engineer production-oriented AI systems across model serving, retrieval, evaluation, routing, and observability. My work focuses on turning capable models into reliable infrastructure that can be measured, optimized, and operated.</p></div></section>
      <section className="section"><div className="section-label">02 / DOMAINS</div><div className="domain-grid">{domains.map((domain, i) => <div className="domain" key={domain}><span>0{i + 1}</span><h3>{domain}</h3><p>{['Python · PyTorch · Transformers · LoRA / QLoRA · Quantization', 'RAG · Embeddings · Hybrid Retrieval · Reranking · NLI', 'FastAPI · PostgreSQL · Redis · Docker · OpenTelemetry', 'Model Routing · Prompt Caching · Cost Control · Production Serving'][i]}</p></div>)}</div></section>
      <section className="section systems"><div className="section-label">03 / SELECTED SYSTEMS</div><div className="system-list">{systems.map((system) => <article className="system-card" key={system.name}><div className="system-meta"><div><p className="eyebrow violet">{system.type}</p><h2>{system.name}</h2></div><p className="system-signal">{system.signal}</p></div><p className="system-thesis">{system.thesis}</p><img src={system.image} alt={`${system.name} architecture diagram`} /></article>)}</div></section>
      <section className="section lab"><div className="section-label">04 / ARCHITECTURE LAB</div><div className="lab-grid"><img src="/assets/diagrams/inference-flow.svg" alt="AI inference flow" /><img src="/assets/diagrams/evaluation-loop.svg" alt="Evaluation loop" /></div></section>
      <section className="metrics"><div className="section-label">05 / ENGINEERING SIGNAL</div><div className="metric-grid">{[['500+', 'DSA PROBLEMS'], ['650+', 'HACKWITHMAIT'], ['92.8%', 'VERIDUCTA COVERAGE'], ['680+', 'REGRESSION TESTS']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
      <footer><div><p className="eyebrow violet">OPEN TO CONVERSATIONS ABOUT</p><h2>LLM SYSTEMS<br />INFERENCE INFRASTRUCTURE<br />AI BACKENDS</h2></div><div className="footer-meta"><span>PYTHON / PYTORCH / FASTAPI</span><span>SYSTEM // HARDIK_GUPTA</span><span>END OF TRANSMISSION</span></div></footer>
    </main>
  )
}
