import { useState, useEffect } from "react";
import "./App.css";

const TECHNIQUES = [
  {
    id: "zero_shot",
    label: "Zero-Shot",
    color: "#6366f1",
    icon: "⚡",
    desc: "Prompt direct, sans exemple",
    sys: () => "You are a helpful assistant. Answer concisely and clearly.",
    prompt: (t) => t,
  },
  {
    id: "few_shot",
    label: "Few-Shot",
    color: "#10b981",
    icon: "📚",
    desc: "Apprentissage par exemples",
    sys: () => "You are an expert analyst. Follow the pattern from examples exactly.",
    prompt: (t) =>
      `Exemples :\n\nEntrée: "Analyser les ventes Q1"\nSortie: "📊 Tendances → comparaison N-1 → anomalies → recommandations"\n\nEntrée: "Résumer ce rapport"\nSortie: "📝 Points clés → contexte → analyse → recommandations"\n\nMaintenant:\nEntrée: "${t}"\nSortie:`,
  },
  {
    id: "cot",
    label: "Chain-of-Thought",
    color: "#f59e0b",
    icon: "🧠",
    desc: "Raisonnement étape par étape",
    sys: () => "You are a systematic thinker. Always show step-by-step reasoning before answering.",
    prompt: (t) =>
      `${t}\n\nRéfléchis étape par étape :\n1. Comprends la demande\n2. Identifie les éléments clés\n3. Raisonne logiquement\n4. Formule la réponse finale\n\nMontre ton raisonnement :`,
  },
  {
    id: "role",
    label: "Role Prompting",
    color: "#ec4899",
    icon: "🎭",
    desc: "Assigner un rôle expert à l'IA",
    sys: () =>
      "You are a senior Data Scientist with 15 years of experience at Google and Meta. You specialize in ML, LLMs and data pipelines. Always provide expert, precise answers with concrete examples and best practices.",
    prompt: (t) => t,
  },
  {
    id: "structured",
    label: "Structured Output",
    color: "#14b8a6",
    icon: "📋",
    desc: "Forcer un format JSON structuré",
    sys: () => "You are a JSON API. You ONLY output valid JSON. Never add text outside the JSON object.",
    prompt: (t) =>
      `${t}\n\nRéponds UNIQUEMENT en JSON valide :\n{\n  "summary": "résumé en 1 phrase",\n  "key_points": ["point 1", "point 2", "point 3"],\n  "recommendation": "action à prendre",\n  "confidence": "high|medium|low",\n  "next_steps": ["étape 1", "étape 2"]\n}`,
  },
  {
    id: "react_p",
    label: "ReAct",
    color: "#8b5cf6",
    icon: "🔄",
    desc: "Raisonnement + Action simulé",
    sys: () =>
      "You are a ReAct agent. Always follow the Thought→Action→Observation pattern strictly before giving a Final Answer.",
    prompt: (t) =>
      `Task: ${t}\n\nThought 1: [Que faire en premier ?]\nAction 1: [Action à effectuer]\nObservation 1: [Ce que j'observe]\nThought 2: [Étape suivante ?]\nAction 2: [Prochaine action]\nObservation 2: [Résultat]\nFinal Answer: [Réponse finale]`,
  },
];

const EXAMPLES = [
  "Explique comment fonctionne un pipeline ETL",
  "Compare PostgreSQL vs MongoDB pour une app de e-commerce",
  "Comment optimiser les performances d'un modèle ML ?",
  "Décris les étapes pour créer une API REST sécurisée",
  "Explique le concept de RAG (Retrieval Augmented Generation)",
];

function TypingText({ text }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!text) return;
    let i = 0;
    const iv = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, ++i));
      } else {
        clearInterval(iv);
        setDone(true);
      }
    }, 6);
    return () => clearInterval(iv);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && <span className="cursor">|</span>}
    </span>
  );
}

export default function App() {
  const [task, setTask] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);
  const [baseRes, setBaseRes] = useState("");
  const [engRes, setEngRes] = useState("");
  const [loading, setLoading] = useState(false);
  const [baseTokens, setBaseTokens] = useState(null);
  const [engTokens, setEngTokens] = useState(null);
  const [error, setError] = useState("");
  const [elapsed, setElapsed] = useState(0);

  const tech = TECHNIQUES.find((t) => t.id === selectedTech);

  const callAPI = async (system, userPrompt) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    const text = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");
    return { text, tokens: data.usage?.output_tokens || 0 };
  };

  const handleRun = async () => {
    if (!task.trim() || !tech) return;
    setError("");
    setBaseRes("");
    setEngRes("");
    setBaseTokens(null);
    setEngTokens(null);
    setLoading(true);
    const start = Date.now();
    const iv = setInterval(() => setElapsed(((Date.now() - start) / 1000).toFixed(1)), 100);
    try {
      const [base, eng] = await Promise.all([
        callAPI("You are a helpful assistant. Answer concisely.", task),
        callAPI(tech.sys(), tech.prompt(task)),
      ]);
      setBaseRes(base.text);
      setEngRes(eng.text);
      setBaseTokens(base.tokens);
      setEngTokens(eng.tokens);
    } catch (e) {
      setError("Erreur API : " + e.message);
    } finally {
      clearInterval(iv);
      setLoading(false);
    }
  };

  const diff = engTokens !== null && baseTokens !== null ? engTokens - baseTokens : null;
  const canRun = task.trim() && selectedTech && !loading;

  return (
    <div className="lab">
      {/* Header */}
      <header className="header">
        <div className="header-row">
          <div className="logo">⚗️</div>
          <div>
            <h1 className="title">
              Prompt Engineering <span>Lab</span>
            </h1>
            <p className="subtitle">BY HANDY CHRIST TSOKA PEME · DATA &amp; AI DEVELOPER</p>
          </div>
          <div className="dots">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div key={c} className="dot" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="divider" />
      </header>

      {/* Task Input */}
      <section className="section">
        <div className="section-label">&gt; TÂCHE À ANALYSER</div>
        <textarea
          className="task-area"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          rows={3}
          placeholder="Ex: Explique comment fonctionne un LLM pour un débutant..."
        />
        <div className="examples">
          {EXAMPLES.map((ex) => (
            <button key={ex} className="example-btn" onClick={() => setTask(ex)}>
              {ex.length > 44 ? ex.slice(0, 44) + "…" : ex}
            </button>
          ))}
        </div>
      </section>

      {/* Technique Selector */}
      <section className="section">
        <div className="section-label">&gt; TECHNIQUE DE PROMPT ENGINEERING</div>
        <div className="tech-grid">
          {TECHNIQUES.map((t) => (
            <button
              key={t.id}
              className={`tech-btn ${selectedTech === t.id ? "active" : ""}`}
              style={
                selectedTech === t.id
                  ? { background: t.color + "18", borderColor: t.color }
                  : {}
              }
              onClick={() => setSelectedTech(t.id)}
            >
              <div className="tech-row">
                <span className="tech-icon">{t.icon}</span>
                <span
                  className="tech-name"
                  style={{ color: selectedTech === t.id ? t.color : undefined }}
                >
                  {t.label}
                </span>
                {selectedTech === t.id && (
                  <div className="active-dot" style={{ background: t.color }} />
                )}
              </div>
              <div className="tech-desc">{t.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Run Button */}
      <section className="section">
        <button
          className="run-btn"
          disabled={!canRun}
          onClick={handleRun}
          style={canRun ? { background: "linear-gradient(135deg,#6366f1,#10b981)" } : {}}
        >
          {loading ? `⚙️  EXÉCUTION... ${elapsed}s` : "▶  LANCER LA COMPARAISON"}
        </button>
      </section>

      {/* Error */}
      {error && <div className="error">{error}</div>}

      {/* Results */}
      {(baseRes || engRes || loading) && (
        <section className="section results-section">
          <div className="section-label">&gt; COMPARAISON DES RÉSULTATS</div>

          {diff !== null && (
            <div className="metrics-bar">
              <span className="metrics-label">MÉTRIQUES</span>
              <div className="metric-badge">
                <span className="metric-val" style={{ color: "#64748b" }}>
                  {baseTokens}
                </span>
                <span className="metric-lbl">Tokens base</span>
              </div>
              <div className="metric-badge">
                <span className="metric-val" style={{ color: tech?.color }}>
                  {engTokens}
                </span>
                <span className="metric-lbl">Tokens {tech?.label}</span>
              </div>
              <div className="metric-badge">
                <span
                  className="metric-val"
                  style={{ color: diff > 0 ? "#f59e0b" : "#10b981" }}
                >
                  {diff > 0 ? "+" : ""}
                  {diff}
                </span>
                <span className="metric-lbl">Différence</span>
              </div>
              <span className="metrics-tech">
                Technique :{" "}
                <span style={{ color: tech?.color }}>[{tech?.label}]</span>
              </span>
            </div>
          )}

          <div className="results-grid">
            {/* Base */}
            <div className="result-card" style={{ borderColor: "#1e293b" }}>
              <div className="result-header">
                <div className="header-dot" style={{ background: "#475569" }} />
                <span style={{ color: "#64748b" }}>PROMPT DE BASE</span>
              </div>
              <div className="result-body">
                <div className="prompt-preview">
                  System: &quot;You are a helpful assistant.&quot;{"\n"}
                  User: &quot;{task.slice(0, 70)}{task.length > 70 ? "…" : ""}&quot;
                </div>
                <div className="response-text" style={{ color: "#94a3b8" }}>
                  {loading && !baseRes ? (
                    <span className="loading-text">Génération…</span>
                  ) : (
                    <TypingText text={baseRes} />
                  )}
                </div>
              </div>
            </div>

            {/* Engineered */}
            <div
              className="result-card"
              style={{ borderColor: (tech?.color || "#6366f1") + "50" }}
            >
              <div className="result-header">
                <div className="header-dot" style={{ background: tech?.color }} />
                <span style={{ color: tech?.color }}>
                  {tech?.icon} ENGINEERED — {tech?.label}
                </span>
              </div>
              <div className="result-body">
                <div
                  className="prompt-preview"
                  style={{ borderLeft: `2px solid ${tech?.color}50` }}
                >
                  System: &quot;{tech?.sys().slice(0, 70)}…&quot;{"\n"}
                  Technique: {tech?.desc}
                </div>
                <div className="response-text" style={{ color: "#e2e8f0" }}>
                  {loading && !engRes ? (
                    <span className="loading-text" style={{ color: tech?.color }}>
                      Application de {tech?.label}…
                    </span>
                  ) : (
                    <TypingText text={engRes} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <span>PROMPT ENGINEERING LAB · CLAUDE API · ANTHROPIC</span>
        <span>github.com/MonsterH-H · handytsoka89@gmail.com</span>
      </footer>
    </div>
  );
}
