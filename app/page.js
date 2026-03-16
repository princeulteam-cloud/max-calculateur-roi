"use client";

import { useState, useEffect, useRef } from "react";

const METIERS = [
  { id: "plombier", label: "Plombier", emoji: "\u{1F527}", avgDevis: 1800, avgPerMonth: 12 },
  { id: "electricien", label: "\u00C9lectricien", emoji: "\u26A1", avgDevis: 1500, avgPerMonth: 15 },
  { id: "macon", label: "Ma\u00E7on", emoji: "\u{1F9F1}", avgDevis: 4500, avgPerMonth: 8 },
  { id: "peintre", label: "Peintre", emoji: "\u{1F3A8}", avgDevis: 2200, avgPerMonth: 10 },
  { id: "menuisier", label: "Menuisier", emoji: "\u{1FA9A}", avgDevis: 3000, avgPerMonth: 9 },
  { id: "couvreur", label: "Couvreur", emoji: "\u{1F3E0}", avgDevis: 5000, avgPerMonth: 6 },
  { id: "carreleur", label: "Carreleur", emoji: "\u{1F532}", avgDevis: 2800, avgPerMonth: 9 },
  { id: "autre", label: "Autre m\u00E9tier", emoji: "\u{1F528}", avgDevis: 2500, avgPerMonth: 10 },
];

function AnimatedNumber({ value, prefix = "", suffix = "", duration = 600 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const startRef = useRef(0);
  const startTime = useRef(null);

  useEffect(() => {
    startRef.current = display;
    startTime.current = null;
    const animate = (ts) => {
      if (!startTime.current) startTime.current = ts;
      const progress = Math.min((ts - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startRef.current + (value - startRef.current) * eased));
      if (progress < 1) ref.current = requestAnimationFrame(animate);
    };
    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

function Slider({ label, value, onChange, min, max, step = 1, unit = "", helpText }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <label style={{ fontSize: 14, fontWeight: 600, color: "#e0e0e0", letterSpacing: "0.02em" }}>{label}</label>
        <span style={{ fontSize: 22, fontWeight: 700, color: "#23C55E", fontFamily: "'JetBrains Mono', monospace" }}>
          {value.toLocaleString("fr-FR")}{unit}
        </span>
      </div>
      {helpText && <p style={{ fontSize: 12, color: "#777", margin: "0 0 8px 0" }}>{helpText}</p>}
      <div style={{ position: "relative", height: 36, display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", width: "100%", height: 6, background: "#2a2a2a", borderRadius: 3 }} />
        <div style={{ position: "absolute", width: `${pct}%`, height: 6, background: "linear-gradient(90deg, #23C55E, #26D367)", borderRadius: 3, transition: "width 0.1s" }} />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ position: "absolute", width: "100%", height: 36, opacity: 0, cursor: "pointer", zIndex: 2 }}
        />
        <div style={{
          position: "absolute", left: `calc(${pct}% - 12px)`, width: 24, height: 24,
          background: "#23C55E", borderRadius: "50%", boxShadow: "0 0 16px rgba(35,197,94,0.4)",
          transition: "left 0.1s", pointerEvents: "none",
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 11, color: "#555" }}>{min.toLocaleString("fr-FR")}{unit}</span>
        <span style={{ fontSize: 11, color: "#555" }}>{max.toLocaleString("fr-FR")}{unit}</span>
      </div>
    </div>
  );
}

function ResultCard({ icon, label, value, suffix, color, sub }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: 16, padding: "20px 16px", textAlign: "center", flex: 1, minWidth: 140,
    }}>
      <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.1 }}>
        <AnimatedNumber value={value} suffix={suffix} />
      </div>
      {sub && <div style={{ fontSize: 11, color: "#666", marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

export default function Page() {
  const [step, setStep] = useState(0);
  const [metier, setMetier] = useState(null);
  const [devisParMois, setDevisParMois] = useState(10);
  const [montantMoyen, setMontantMoyen] = useState(2000);
  const [tempsParDevis, setTempsParDevis] = useState(45);
  const [tauxRelance, setTauxRelance] = useState(30);
  const [tauxHoraire, setTauxHoraire] = useState(45);
  const [showResults, setShowResults] = useState(false);

  const selectMetier = (m) => {
    setMetier(m);
    setDevisParMois(m.avgPerMonth);
    setMontantMoyen(m.avgDevis);
    setTimeout(() => setStep(1), 200);
  };

  const devisNonRelances = Math.round(devisParMois * (tauxRelance / 100));
  const caPerduMois = Math.round(devisNonRelances * montantMoyen * 0.25);
  const heuresAdminMois = Math.round((devisParMois * tempsParDevis) / 60);
  const coutAdminMois = heuresAdminMois * tauxHoraire;
  const heuresEconomisesMois = Math.round((devisParMois * (tempsParDevis - 2)) / 60);
  const perteTotaleMois = caPerduMois + coutAdminMois;
  const perteTotaleAn = perteTotaleMois * 12;
  const coutMax = 45;
  const roiMois = perteTotaleMois - coutMax;
  const roiMultiple = Math.round(roiMois / coutMax);

  const handleCalculate = () => {
    setShowResults(true);
    setTimeout(() => {
      document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const whatsappNumber = "33660094667";
  const whatsappMsg = encodeURIComponent(
    `Salut ! Je viens de calculer combien je perds en admin chaque mois\u2026 ${perteTotaleMois.toLocaleString("fr-FR")} \u20AC. Je veux tester MAX gratuitement !`
  );

  return (
    <div style={{ background: "#0F0F0F", color: "#fff", minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* Header */}
      <div style={{ padding: "32px 24px 24px", textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(35,197,94,0.1)", border: "1px solid rgba(35,197,94,0.2)",
          borderRadius: 100, padding: "6px 16px", marginBottom: 16,
        }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: "#23C55E", letterSpacing: "-0.02em" }}>MAX</span>
          <span style={{ fontSize: 12, color: "#23C55E", opacity: 0.7 }}>{"\u2022"}</span>
          <span style={{ fontSize: 12, color: "#999" }}>Calculateur ROI</span>
        </div>
        <h1 style={{
          fontSize: 28, fontWeight: 900, lineHeight: 1.1, margin: "0 0 8px",
          background: "linear-gradient(135deg, #fff 0%, #aaa 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Combien tu perds<br />
          <span style={{ WebkitTextFillColor: "#23C55E" }}>sans MAX ?</span>
        </h1>
        <p style={{ fontSize: 14, color: "#777", margin: 0, maxWidth: 340, marginInline: "auto" }}>
          D&eacute;couvre en 60 secondes combien te co&ucirc;te ta gestion admin actuelle
        </p>
      </div>

      <div style={{ maxWidth: 480, margin: "0 auto", padding: "24px 20px 60px" }}>
        {/* Step 0: M\u00E9tier */}
        {step === 0 && (
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "#e0e0e0" }}>Quel est ton m&eacute;tier ?</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {METIERS.map((m) => (
                <button key={m.id} onClick={() => selectMetier(m)}
                  style={{
                    background: metier?.id === m.id ? "rgba(35,197,94,0.15)" : "rgba(255,255,255,0.03)",
                    border: metier?.id === m.id ? "1px solid #23C55E" : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14, padding: "16px 12px", cursor: "pointer",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                    transition: "all 0.2s", color: "#fff", fontFamily: "inherit",
                  }}
                >
                  <span style={{ fontSize: 28 }}>{m.emoji}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Sliders */}
        {step === 1 && (
          <div>
            <button onClick={() => { setStep(0); setShowResults(false); }}
              style={{ background: "none", border: "none", color: "#23C55E", fontSize: 13, cursor: "pointer", padding: 0, marginBottom: 20, fontWeight: 600, fontFamily: "inherit" }}>
              &larr; Changer de m&eacute;tier
            </button>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(35,197,94,0.08)", borderRadius: 10, padding: "8px 14px", marginBottom: 24 }}>
              <span style={{ fontSize: 20 }}>{metier?.emoji}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#23C55E" }}>{metier?.label}</span>
            </div>

            <Slider label="Devis envoy&eacute;s par mois" value={devisParMois} onChange={setDevisParMois} min={1} max={40} helpText="Compte tous les devis, m&ecirc;me les petits" />
            <Slider label="Montant moyen d'un devis" value={montantMoyen} onChange={setMontantMoyen} min={200} max={15000} step={100} unit=" &euro;" />
            <Slider label="Temps pass&eacute; par devis" value={tempsParDevis} onChange={setTempsParDevis} min={10} max={120} step={5} unit=" min" helpText="Chiffrage + r&eacute;daction + mise en forme + envoi" />
            <Slider label="Devis non relanc&eacute;s" value={tauxRelance} onChange={setTauxRelance} min={0} max={80} step={5} unit="%" helpText="Le % de devis que tu oublies de relancer" />
            <Slider label="Ton taux horaire" value={tauxHoraire} onChange={setTauxHoraire} min={25} max={80} unit=" &euro;/h" helpText="Ce que tu factures en chantier" />

            <button onClick={handleCalculate}
              style={{
                width: "100%", background: "linear-gradient(135deg, #23C55E, #1ea84e)", color: "#0F0F0F",
                border: "none", borderRadius: 14, padding: "18px 24px", fontSize: 16, fontWeight: 800,
                cursor: "pointer", marginTop: 8, letterSpacing: "-0.01em",
                boxShadow: "0 4px 24px rgba(35,197,94,0.3)", fontFamily: "inherit",
              }}>
              Voir combien je perds &rarr;
            </button>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <div id="results-section" style={{ marginTop: 40 }}>
            <div style={{
              background: "linear-gradient(135deg, rgba(220,38,38,0.08), rgba(220,38,38,0.02))",
              border: "1px solid rgba(220,38,38,0.15)", borderRadius: 20, padding: "28px 20px",
              textAlign: "center", marginBottom: 20,
            }}>
              <div style={{ fontSize: 12, color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 8 }}>Tu perds chaque ann&eacute;e</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#ef4444", fontFamily: "'JetBrains Mono', monospace", lineHeight: 1 }}>
                <AnimatedNumber value={perteTotaleAn} suffix={" \u20AC"} duration={800} />
              </div>
              <div style={{ fontSize: 13, color: "#888", marginTop: 8 }}>
                soit <span style={{ color: "#ef4444", fontWeight: 700 }}><AnimatedNumber value={perteTotaleMois} suffix={" \u20AC"} /></span> par mois
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              <ResultCard icon={"\u{1F4B8}"} label="CA perdu" value={caPerduMois} suffix={" \u20AC/mois"} color="#ef4444" sub={`${devisNonRelances} devis non relanc\u00E9s`} />
              <ResultCard icon={"\u23F0"} label="Temps admin" value={heuresAdminMois} suffix="h/mois" color="#f59e0b" sub={`soit ${coutAdminMois.toLocaleString("fr-FR")} \u20AC perdus`} />
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(35,197,94,0.1), rgba(35,197,94,0.02))",
              border: "1px solid rgba(35,197,94,0.2)", borderRadius: 20, padding: "24px 20px", marginBottom: 20,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: "#23C55E" }}>MAX</span>
                <span style={{ fontSize: 13, color: "#888" }}>peut changer &ccedil;a</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { icon: "\u{1F399}\uFE0F", text: "Devis en 30 sec par message vocal", detail: `${tempsParDevis} min \u2192 2 min par devis` },
                  { icon: "\u{1F504}", text: "Relances automatiques", detail: `${devisNonRelances} devis/mois ne passent plus \u00E0 la trappe` },
                  { icon: "\u23F1\uFE0F", text: `${heuresEconomisesMois}h r\u00E9cup\u00E9r\u00E9es par mois`, detail: `${heuresEconomisesMois}h de chantier en plus = ${(heuresEconomisesMois * tauxHoraire).toLocaleString("fr-FR")} \u20AC potentiels` },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 20, lineHeight: 1.3 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#e0e0e0" }}>{item.text}</div>
                      <div style={{ fontSize: 12, color: "#23C55E", opacity: 0.8 }}>{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20, padding: "24px 20px", marginBottom: 24,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>Co&ucirc;t MAX</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono', monospace" }}>
                    45 &euro;<span style={{ fontSize: 14, fontWeight: 500, color: "#666" }}>/mois</span>
                  </div>
                </div>
                <div style={{ fontSize: 32, color: "#333" }}>&rarr;</div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>Retour sur investissement</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#23C55E", fontFamily: "'JetBrains Mono', monospace" }}>x{roiMultiple}</div>
                </div>
              </div>
              <div style={{
                background: "rgba(35,197,94,0.06)", borderRadius: 12, padding: "12px 16px",
                textAlign: "center", fontSize: 13, color: "#23C55E", fontWeight: 600,
              }}>
                MAX te rapporte <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16 }}>{roiMois.toLocaleString("fr-FR")} &euro;</span> de plus par mois &mdash; pour 45 &euro; investis
              </div>
            </div>

            <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%",
                background: "linear-gradient(135deg, #23C55E, #1ea84e)", color: "#0F0F0F", border: "none",
                borderRadius: 14, padding: "18px 24px", fontSize: 16, fontWeight: 800, cursor: "pointer",
                textAlign: "center", letterSpacing: "-0.01em", boxShadow: "0 4px 24px rgba(35,197,94,0.3)",
                textDecoration: "none", marginBottom: 10, boxSizing: "border-box",
              }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#0F0F0F">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Essai gratuit 14 jours sur WhatsApp
            </a>

            <a href="https://max-app.eu" target="_blank" rel="noopener noreferrer"
              style={{
                display: "block", width: "100%", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "14px", color: "#888", fontSize: 13, fontWeight: 600,
                cursor: "pointer", textAlign: "center", textDecoration: "none", marginBottom: 16, boxSizing: "border-box",
              }}>
              En savoir plus sur MAX &rarr;
            </a>
            <p style={{ textAlign: "center", fontSize: 12, color: "#555", margin: "0 0 20px" }}>
              Sans engagement &middot; Sans carte bancaire &middot; 100% WhatsApp
            </p>
            <button onClick={() => setShowResults(false)}
              style={{
                display: "block", width: "100%", background: "none",
                border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12,
                padding: "12px", color: "#666", fontSize: 12, cursor: "pointer", fontFamily: "inherit",
              }}>
              &#x21BB; Recalculer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
