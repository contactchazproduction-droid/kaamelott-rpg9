import { useState, useEffect, useRef, useCallback } from "react";
import { CLASSES, SCENES, RANDOM_EVENTS, COMBAT_ENNEMIS } from "./story";
import CombatPokemon, { getSceneImage } from "./CombatPokemon";
import AmbientMusic from "./Music";
import { ACHIEVEMENTS, checkAchievements, loadUnlockedAchievements, saveUnlockedAchievements } from "./achievements";

const STAT_LABELS = {
  courage: { label: "Courage", color: "#C0392B", emoji: "⚔️" },
  intelligence: { label: "Intelligence", color: "#1a6b8a", emoji: "🧠" },
  lachete: { label: "Lâcheté", color: "#7B5EA7", emoji: "🏃" },
  incomprehension: { label: "Incompréhension", color: "#D4A843", emoji: "❓" },
  charisme: { label: "Charisme", color: "#2D6A4F", emoji: "✨" },
};

function StatBar({ stat, value, flash }) {
  const info = STAT_LABELS[stat];
  if (!info) return null;
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "#a89070", fontFamily: "serif" }}>{info.emoji} <span style={{ display: "inline" }}>{info.label}</span></span>
        <span className="sidebar-stat-value" style={{ fontSize: 11, color: flash ? "#FFD700" : info.color, fontWeight: 700, transition: "color 0.3s" }}>{value}</span>
      </div>
      <div className="sidebar-stat-bar" style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 4, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(value * 7, 100)}%`, height: "100%", background: info.color, borderRadius: 100, transition: "width 0.5s" }} />
      </div>
    </div>
  );
}

function HPBar({ pv, pvMax }) {
  const pct = Math.max(0, (pv / pvMax) * 100);
  const color = pct > 60 ? "#2D6A4F" : pct > 30 ? "#D4A843" : "#C0392B";
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "#a89070", fontFamily: "serif" }}>❤️ Points de vie</span>
        <span style={{ fontSize: 11, color, fontWeight: 700 }}>{pv}/{pvMax}</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 6, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 100, transition: "width 0.5s" }} />
      </div>
    </div>
  );
}

function TypewriterText({ text, speed = 18, onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    idx.current = 0;
    const interval = setInterval(() => {
      if (idx.current < text.length) {
        setDisplayed(text.slice(0, idx.current + 1));
        idx.current++;
      } else {
        clearInterval(interval);
        setDone(true);
        if (onDone) onDone();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayed}{!done && <span style={{ opacity: 0.5 }}>▋</span>}</span>;
}

// NOUVEAU COMPOSANT COMBAT - remplace l'ancien

function EndCard({ stats, inventaire, selectedClass, history, onRestart, fin, gameStats, newGamePlus, onNewGamePlus }) {
  const unlockedNow = gameStats ? checkAchievements(gameStats) : [];
  const allUnlocked = (() => { try { return saveUnlockedAchievements(unlockedNow.map(a => a.id)); } catch { return unlockedNow.map(a => a.id); } })();
  const canvasRef = useRef(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 600, H = 400;
    canvas.width = W; canvas.height = H;

    ctx.fillStyle = "#0d0a06";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(212,168,67,0.3)";
    ctx.strokeRect(10, 10, W-20, H-20);
    ctx.strokeRect(14, 14, W-28, H-28);

    ctx.fillStyle = "#D4A843";
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("CAMELOT, C'EST NUL. RPG", W/2, 55);

    ctx.fillStyle = "#a89070";
    ctx.font = "italic 14px Georgia, serif";
    ctx.fillText("Le RPG", W/2, 78);

    ctx.fillStyle = "rgba(212,168,67,0.1)";
    ctx.fillRect(20, 95, W-40, 1);

    ctx.fillStyle = "#c8a87a";
    ctx.font = "16px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(`${selectedClass?.emoji} ${selectedClass?.nom}`, 40, 130);

    ctx.font = "12px Georgia, serif";
    ctx.fillStyle = "#7a5c2a";
    ctx.fillText(`${history.length} scènes · ${inventaire.length} objets`, 40, 152);

    let sx = 40, sy = 185;
    Object.entries(stats).filter(([k]) => STAT_LABELS[k]).forEach(([k, v], i) => {
      if (i === 3) { sx = 320; sy = 185; }
      const info = STAT_LABELS[k];
      ctx.fillStyle = "#5a3a1a";
      ctx.font = "11px Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText(`${info.emoji} ${info.label}`, sx, sy);
      ctx.fillStyle = info.color;
      ctx.font = "bold 11px Georgia, serif";
      ctx.fillText(`${v}`, sx + 140, sy);
      sy += 22;
    });

    if (inventaire.length > 0) {
      ctx.fillStyle = "rgba(212,168,67,0.1)";
      ctx.fillRect(20, 300, W-40, 1);
      ctx.fillStyle = "#7a5c2a";
      ctx.font = "11px Georgia, serif";
      ctx.textAlign = "left";
      const itemStr = inventaire.slice(0, 3).join("  ·  ") + (inventaire.length > 3 ? `  +${inventaire.length - 3}` : "");
      ctx.fillText(itemStr, 40, 322);
    }

    ctx.fillStyle = "#3a2810";
    ctx.font = "11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("camelot-rpgv2.vercel.app", W/2, H - 20);
  }, []);

  const download = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Sur mobile : tenter le partage natif (Threads, Insta, etc.) via Web Share API
    try {
      const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
      if (blob && navigator.canShare) {
        const file = new File([blob], "camelot-quete.png", { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Camelot, c'est nul.",
            text: "Ma quête du Graal ! kaamelott-rpgv3.vercel.app",
          });
          setDownloaded(true);
          return;
        }
      }
    } catch (e) {
      // l'utilisateur a annulé ou pas supporté — on tombe sur le fallback
    }
    // Desktop / fallback : téléchargement classique
    try {
      const link = document.createElement("a");
      link.download = "camelot-quete.png";
      link.href = canvas.toDataURL();
      link.click();
      setDownloaded(true);
    } catch (e) {
      // Dernier recours : ouvrir l'image dans un nouvel onglet pour appui long
      const dataUrl = canvas.toDataURL();
      const w = window.open();
      if (w) w.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
    }
  };

  const lacheteMax = stats.lachete > 12;
  const incomprehensionMax = stats.incomprehension > 12;
  const charismMax = stats.charisme > 12;
  const courageMax = stats.courage > 12;

  const ending = lacheteMax
    ? "Vous avez fui tellement de fois que vous êtes devenu champion régional de fuite. Arthur a encadré votre lettre de démission."
    : incomprehensionMax
    ? "Vous n'avez rien compris à cette quête du début à la fin. Et pourtant vous avez le Graal. La vie est décidément très bizarre."
    : charismMax
    ? "Votre charme légendaire a résolu chaque problème sans combattre. Lancelot est jaloux. C'est la plus belle victoire."
    : courageMax
    ? "Votre bravoure était soit admirable soit complètement irresponsable. Probablement les deux. Camelot a besoin des deux."
    : "Une quête honnête. Ni héroïque ni catastrophique. Exactement ce que Camelot méritait.";

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "serif" }}>
      <div style={{ maxWidth: 640, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>{fin?.emoji || "🏆"}</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 28, marginBottom: 6, letterSpacing: -1 }}>{fin?.titre || "Vous avez trouvé le Graal"}</h1>
        <p style={{ color: "#7a5c2a", fontStyle: "italic", marginBottom: 24, fontSize: 14, lineHeight: 1.7 }}>{fin?.desc}</p>

        <div style={{ background: "rgba(212,168,67,0.03)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 16, padding: "24px", marginBottom: 24 }}>
          <p style={{ color: "#a89070", lineHeight: 2.2, fontStyle: "italic", fontSize: 15 }}>
            Arthur regarde le Graal. Léodagan regarde Arthur.<br />
            Perceval regarde le plafond. Bohort chuchote des références.<br />
            Lancelot vérifie son reflet dans son armure.<br /><br />
            — Bon, dit Arthur. C'est bien.<br />
            — Merci Sire.<br />
            — Vous pouvez vous rasseoir.<br /><br />
            Vous vous rasseyez. La Table Ronde continue.<br />
            Mais le Graal est là. C'est déjà ça.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
          {Object.entries(stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
            <div key={k} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,168,67,0.1)", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>{STAT_LABELS[k]?.emoji}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: STAT_LABELS[k]?.color }}>{v}</div>
              <div style={{ fontSize: 9, color: "#5a3a1a", textTransform: "uppercase", letterSpacing: 1 }}>{STAT_LABELS[k]?.label}</div>
            </div>
          ))}
        </div>

        {inventaire.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, color: "#5a3a1a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Inventaire final</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {inventaire.map((item, i) => (
                <span key={i} style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "4px 12px", fontSize: 11, color: "#D4A843" }}>{item}</span>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <canvas ref={canvasRef} style={{ display: "none" }} />
          <button onClick={download} style={{ background: downloaded ? "rgba(45,106,79,0.2)" : "rgba(212,168,67,0.15)", border: `1px solid rgba(212,168,67,${downloaded ? "0.2" : "0.4"})`, color: downloaded ? "#2D6A4F" : "#D4A843", padding: "12px 28px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif", marginBottom: 12 }}>
            {downloaded ? "✓ C'est fait !" : "📸 Partager / Télécharger ma carte"}
          </button>
          <div style={{ fontSize: 11, color: "#3a2810", marginBottom: 16 }}>Partage ton résultat sur Threads !</div>
        </div>

        {/* SUCCÈS DÉBLOQUÉS */}
        {unlockedNow.length > 0 && (
          <div style={{ marginBottom: 24, background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 12, padding: "20px" }}>
            <div style={{ fontSize: 11, color: "#D4A843", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14, fontFamily: "'Cinzel', serif" }}>
              🎖️ Succès débloqués ({unlockedNow.length})
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {unlockedNow.map(a => (
                <div key={a.id} title={a.desc} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 100, padding: "6px 12px" }}>
                  <span style={{ fontSize: 16 }}>{a.emoji}</span>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 11, color: "#D4A843", fontWeight: 700 }}>{a.nom}</div>
                    <div style={{ fontSize: 9, color: "#7a5c2a" }}>{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 10, color: "#5a3a1a", marginTop: 12 }}>
              {allUnlocked.length}/{ACHIEVEMENTS.length} succès débloqués au total
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onRestart} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "14px 32px", borderRadius: 4, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
            Recommencer
          </button>
          {fin?.type !== "lachete" && !newGamePlus && (
            <button onClick={onNewGamePlus} style={{ background: "rgba(192,57,43,0.15)", border: "1px solid rgba(192,57,43,0.4)", color: "#C0392B", padding: "14px 28px", borderRadius: 4, fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase" }}>
              ♾️ New Game + (plus dur)
            </button>
          )}
        </div>
        {newGamePlus && <div style={{ fontSize: 11, color: "#C0392B", marginTop: 12, fontFamily: "'Cinzel', serif" }}>♾️ Mode New Game + actif — ennemis renforcés</div>}
      </div>
    </div>
  );
}

export default function CamelotRPG() {
  const [phase, setPhase] = useState("title");
  const [selectedClass, setSelectedClass] = useState(null);
  const [stats, setStats] = useState({});
  const [pvMax, setPvMax] = useState(20);
  const [inventaire, setInventaire] = useState([]);
  const [sceneId, setSceneId] = useState("intro");
  const [textIdx, setTextIdx] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [lastRep, setLastRep] = useState("");
  const [showRep, setShowRep] = useState(false);
  const [statFlash, setStatFlash] = useState(null);
  const [flashStats, setFlashStats] = useState({});
  const [history, setHistory] = useState([]);
  const [journal, setJournal] = useState([]);
  const [showJournal, setShowJournal] = useState(false);
  const [randomEvent, setRandomEvent] = useState(null);
  const [showRandomEvent, setShowRandomEvent] = useState(false);
  const [combatId, setCombatId] = useState(null);
  const [showCombat, setShowCombat] = useState(false);
  const [pendingNext, setPendingNext] = useState(null);
  const [cervoiseCount, setCervoiseCount] = useState(0);
  const [gameStats, setGameStats] = useState({ combatsGagnes: 0, cervoisesBues: 0, romances: 0, objetsMax: 0, scenesVisitees: 0, dragueGuenievre: false, enigmeMerlin: false, cuisine: false });
  const [newGamePlus, setNewGamePlus] = useState(false);
  const [memories, setMemories] = useState({ demetra: false, dameLac: false, guenievre: false });
  const [newAchievements, setNewAchievements] = useState([]);
  const [showAchievements, setShowAchievements] = useState(false);
  const [konami, setKonami] = useState([]);
  const [showKonami, setShowKonami] = useState(false);
  const KONAMI_CODE = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

  const scene = SCENES[sceneId];

  useEffect(() => {
    const saved = localStorage.getItem("camelot_save");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        if (s.phase === "game") {
          setPhase(s.phase); setSelectedClass(s.selectedClass); setStats(s.stats);
          setPvMax(s.pvMax || 20); setInventaire(s.inventaire || []);
          setSceneId(s.sceneId); setHistory(s.history || []);
          setJournal(s.journal || []);
          setTextIdx(0); setShowChoices(false);
        }
      } catch(e) {}
    }
  }, []);

  useEffect(() => {
    if (phase === "game") {
      localStorage.setItem("camelot_save", JSON.stringify({
        phase, selectedClass, stats, pvMax, inventaire, sceneId, history, journal
      }));
    }
  }, [phase, sceneId, stats, inventaire]);

  useEffect(() => {
    const handler = (e) => {
      setKonami(prev => {
        const next = [...prev, e.key].slice(-10);
        if (next.join(",") === KONAMI_CODE.join(",")) setShowKonami(true);
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Filet de sécurité : si une scène affiche son texte mais que les choix ne s'affichent pas
  // après un délai (typewriter bloqué), on les force pour ne jamais rester bloqué.
  useEffect(() => {
    if (phase !== "game" || showCombat || showChoices) return;
    const sc = SCENES[sceneId];
    const texts = sc?.texte || [];
    const totalChars = texts.join("").length;
    const delay = Math.max(3000, totalChars * 25 + 2500);
    const timer = setTimeout(() => {
      setTextIdx(texts.length - 1);
      setShowChoices(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [sceneId, phase, showCombat, showChoices]);

  const startGame = (cls) => {
    setSelectedClass(cls);
    const initStats = { ...cls.stats };
    setStats(initStats);
    setPvMax(initStats.pv || 20);
    setInventaire([]);
    setSceneId("intro");
    setTextIdx(0);
    setShowChoices(false);
    setHistory([]);
    setCervoiseCount(0);
    setGameStats({ combatsGagnes: 0, cervoisesBues: 0, romances: 0, objetsMax: 0, scenesVisitees: 0, dragueGuenievre: false, enigmeMerlin: false, cuisine: false });
    setMemories({ demetra: false, dameLac: false, guenievre: false });
    setNewAchievements([]);
    setJournal(["📖 La quête commence à Camelot."]);
    localStorage.removeItem("camelot_save");
    setPhase("game");
  };

  const restart = () => {
    localStorage.removeItem("camelot_save");
    setPhase("title");
    setSelectedClass(null);
    setShowCombat(false);
    setCombatId(null);
    setNewGamePlus(false);
  };

  const startNewGamePlus = () => {
    setNewGamePlus(true);
    localStorage.removeItem("camelot_save");
    setPhase("select");
    setSelectedClass(null);
    setShowCombat(false);
    setCombatId(null);
  };

  const applyEffets = (effet, currentStats) => {
    const newStats = { ...currentStats };
    const changes = [];
    Object.entries(effet || {}).forEach(([k, v]) => {
      if (k === "pv") {
        newStats.pv = Math.min(pvMax, Math.max(1, (newStats.pv || 10) + v));
        changes.push({ k: "pv", v });
      } else if (newStats[k] !== undefined) {
        newStats[k] = Math.max(0, newStats[k] + v);
        if (v !== 0) changes.push({ k, v });
      }
    });
    return { newStats, changes };
  };

  const applyChoix = (choix) => {
    if (choix.suivant === "RESTART") { restart(); return; }
    if (choix.suivant === "FIN") { setPhase("fin"); return; }

    if (choix.rep) {
      setLastRep(choix.rep);
      setShowRep(true);
      setTimeout(() => setShowRep(false), 2000);
    }

    const { newStats, changes } = applyEffets(choix.effet, stats);
    setStats(newStats);

    if (changes.length > 0) {
      const flashMap = {};
      changes.forEach(c => { flashMap[c.k] = true; });
      setFlashStats(flashMap);
      setTimeout(() => setFlashStats({}), 1500);
      const msgs = changes.filter(c => STAT_LABELS[c.k]).map(c => `${c.v > 0 ? "+" : ""}${c.v} ${STAT_LABELS[c.k]?.label}`);
      if (msgs.length > 0) {
        setStatFlash(msgs.join(" · "));
        setTimeout(() => setStatFlash(null), 2000);
      }
    }

    if (choix.item) setInventaire(prev => [...prev, choix.item]);

    // Tracking pour les succès
    setGameStats(prev => {
      const next = { ...prev };
      if (choix.suivant === "guenièvre_romance") next.dragueGuenievre = true;
      if (choix.suivant === "merlin_reussi" && sceneId === "merlin_epreuve") next.enigmeMerlin = true;
      if (choix.suivant === "grotte_cuisinier" || choix.suivant === "boss_intro" && sceneId === "grotte_cuisinier") next.cuisine = true;
      // Romances : détecter les scènes de drague
      if (["demetra_drague", "dame_romance", "guenièvre_romance"].includes(choix.suivant)) next.romances = (prev.romances || 0) + 1;
      return next;
    });

    // Mémoire des PNJ
    if (choix.suivant === "demetra_drague" || choix.suivant === "demetra_chope") setMemories(m => ({ ...m, demetra: true }));
    if (choix.suivant === "dame_romance") setMemories(m => ({ ...m, dameLac: true }));
    if (choix.suivant === "guenièvre_romance") setMemories(m => ({ ...m, guenievre: true }));

    // Système de cervoise : compteur d'ivresse
    if (choix.cervoise) {
      const newCount = cervoiseCount + 1;
      setCervoiseCount(newCount);
      setGameStats(prev => ({ ...prev, cervoisesBues: (prev.cervoisesBues || 0) + 1 }));
      if (newCount >= 4) {
        setHistory(prev => [...prev, sceneId]);
        setJournal(prev => [...prev, `🍺 Cervoise n°${newCount} — une de trop...`]);
        goToScene("trop_bourre");
        return;
      }
    }

    setHistory(prev => [...prev, sceneId]);
    setJournal(prev => [...prev, `📍 ${SCENES[sceneId]?.lieu || sceneId} — ${choix.texte}`]);

    if (choix.combat && choix.combatId) {
      setCombatId(choix.combatId);
      // Destination après le combat : si "suivant" est COMBAT_xxx (donc pointe vers l'ennemi
      // lui-même), on utilise le mapping de secours ; sinon on prend la scène indiquée.
      const cleanSuivant = choix.suivant.replace("COMBAT_", "");
      const COMBAT_DEST = {
        bandit: "foret",
        gobelin: "lac",
        chevalier_noir: "graal_final",
        tournoi_chevalier: "tournoi_victoire",
        spectre: "foret",
        garde_leodagan: "domaine_leodagan",
        gardien_ultime: "graal_final",
      };
      // Si la scène "suivant" existe vraiment, on la garde, sinon fallback sur le mapping.
      const dest = SCENES[cleanSuivant] ? cleanSuivant : (COMBAT_DEST[choix.combatId] || "foret");
      setPendingNext(dest);
      setShowCombat(true);
      return;
    }

    const nextScene = SCENES[choix.suivant.replace("COMBAT_", "")];
    if (nextScene?.randomEvent && Math.random() < 0.4) {
      const ev = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      setRandomEvent(ev);
      setShowRandomEvent(true);
      setPendingNext(choix.suivant);
    } else {
      goToScene(choix.suivant);
    }
  };

  const goToScene = (nextId) => {
    const cleanId = nextId.replace("COMBAT_", "");
    setSceneId(cleanId);
    setTextIdx(0);
    setShowChoices(false);
    setShowRandomEvent(false);
    setShowCombat(false);
    setPendingNext(null);
  };

  const handleRandomEventDone = () => {
    if (randomEvent?.effet) {
      const { newStats } = applyEffets(randomEvent.effet, stats);
      setStats(newStats);
    }
    if (randomEvent?.item) setInventaire(prev => [...prev, randomEvent.item]);
    goToScene(pendingNext);
  };

  const handleCombatVictoire = (loot) => {
    if (loot) setInventaire(prev => [...prev, loot]);
    setStats(prev => ({ ...prev, courage: (prev.courage || 3) + 2 }));
    setGameStats(prev => ({ ...prev, combatsGagnes: (prev.combatsGagnes || 0) + 1 }));
    const dest = pendingNext || "foret";
    setShowCombat(false);
    setCombatId(null);
    setTimeout(() => goToScene(dest), 50);
  };

  const handleCombatDefaite = () => {
    setStats(prev => ({ ...prev, pv: Math.max(1, (prev.pv || 10) - 5), lachete: (prev.lachete || 5) + 1 }));
    // Défaite contre le boss : on retourne au sanctuaire, pas au Graal
    const dest = combatId === "gardien_ultime" ? "boss_intro" : (pendingNext || "foret");
    setShowCombat(false);
    setCombatId(null);
    setTimeout(() => goToScene(dest), 50);
  };

  const handleCombatFuite = () => {
    setStats(prev => ({ ...prev, lachete: (prev.lachete || 5) + 2 }));
    const dest = combatId === "gardien_ultime" ? "boss_intro" : (pendingNext || "foret");
    setShowCombat(false);
    setCombatId(null);
    setTimeout(() => goToScene(dest), 50);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=IM+Fell+English:ital@0;1&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0d0a06; }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: #1a1208; }
    ::-webkit-scrollbar-thumb { background: #5a3a1a; border-radius: 2px; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes glow { 0%,100% { text-shadow: 0 0 20px rgba(212,168,67,0.3); } 50% { text-shadow: 0 0 40px rgba(212,168,67,0.7); } }
    @keyframes statFlash { 0% { opacity:0; transform:translateY(4px); } 20% { opacity:1; } 80% { opacity:1; } 100% { opacity:0; transform:translateY(-16px); } }
    @keyframes flicker { 0%,100%{opacity:1} 45%{opacity:0.9} 50%{opacity:0.85} 55%{opacity:0.9} }
    @keyframes slideIn { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }
  `;

  if (phase === "title") return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif", padding: 20 }}>
      <style>{css}</style>
      {showKonami && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#1a0a06", border: "2px solid #C0392B", borderRadius: 20, padding: "48px 40px", maxWidth: 440, textAlign: "center", color: "#fff" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🕵️</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", marginBottom: 12 }}>Code Konami détecté !</h2>
            <p style={{ color: "#a89070", marginBottom: 20, lineHeight: 1.7 }}>T'as vraiment tapé ↑↑↓↓←→←→BA dans un RPG Camelot. Chapeau l'artiste.</p>
            <div style={{ background: "rgba(192,57,43,0.2)", border: "1px solid rgba(192,57,43,0.4)", borderRadius: 12, padding: "16px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>Code secret :</div>
              <div style={{ fontFamily: "monospace", fontSize: 22, fontWeight: 900, color: "#C0392B", letterSpacing: 3 }}>KONAMI69</div>
              <div style={{ fontSize: 11, color: "#555", marginTop: 6 }}>-30% (non je déconne c'est juste pour rire)</div>
            </div>
            <button onClick={() => setShowKonami(false)} style={{ background: "#C0392B", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 100, cursor: "pointer", fontWeight: 700 }}>Fermer</button>
          </div>
        </div>
      )}
      <div style={{ textAlign: "center", maxWidth: 600 }}>
        <div style={{ fontSize: 64, marginBottom: 16, animation: "flicker 4s infinite" }}>🏰</div>
        <div style={{ fontSize: 11, color: "#7a5c2a", letterSpacing: 4, textTransform: "uppercase", marginBottom: 12, fontFamily: "'Cinzel', serif" }}>Une production Camelot Studios</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: 48, fontWeight: 900, color: "#D4A843", letterSpacing: -1, lineHeight: 1.05, marginBottom: 8, animation: "glow 3s infinite" }}>CAMELOT, C'EST NUL.</h1>
        <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 18, color: "#a89070", fontWeight: 400, letterSpacing: 2, marginBottom: 32 }}>Le RPG</h2>
        <p style={{ color: "#7a5c2a", fontSize: 14, lineHeight: 1.8, marginBottom: 8, fontStyle: "italic" }}>
          "Vous allez partir à la quête du Graal.<br />
          Non pas parce que vous êtes les meilleurs.<br />
          Mais parce que les meilleurs ont tous décliné."
        </p>
        <p style={{ color: "#4a2a10", fontSize: 12, marginBottom: 40 }}>— Arthur, Roi de Bretagne, à bout de nerfs</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setPhase("select")} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "16px 48px", borderRadius: 4, fontSize: 16, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
            Nouvelle Quête
          </button>
          {localStorage.getItem("camelot_save") && (
            <button onClick={() => {
              const s = JSON.parse(localStorage.getItem("camelot_save"));
              setPhase(s.phase); setSelectedClass(s.selectedClass); setStats(s.stats);
              setPvMax(s.pvMax || 20); setInventaire(s.inventaire || []);
              setSceneId(s.sceneId); setHistory(s.history || []); setJournal(s.journal || []);
              setTextIdx(0); setShowChoices(false);
            }} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "16px 32px", borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Cinzel', serif" }}>
              Continuer
            </button>
          )}
        </div>
        <div style={{ marginTop: 20 }}>
          <button onClick={() => setShowAchievements(true)} style={{ background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "#7a5c2a", padding: "8px 20px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
            🎖️ Galerie des Succès ({loadUnlockedAchievements().length}/{ACHIEVEMENTS.length})
          </button>
        </div>
        <div style={{ marginTop: 16, fontSize: 11, color: "#2a1808" }}>↑ ↑ ↓ ↓ ← → ← → B A</div>
      </div>
      {showAchievements && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 16, padding: "28px", maxWidth: 500, width: "100%", maxHeight: "80vh", overflow: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18 }}>🎖️ Galerie des Succès</div>
              <button onClick={() => setShowAchievements(false)} style={{ background: "none", border: "none", color: "#7a5c2a", fontSize: 22, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {ACHIEVEMENTS.map(a => {
                const unlocked = loadUnlockedAchievements().includes(a.id);
                return (
                  <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: unlocked ? "rgba(212,168,67,0.08)" : "rgba(255,255,255,0.02)", border: `1px solid ${unlocked ? "rgba(212,168,67,0.25)" : "rgba(255,255,255,0.05)"}`, borderRadius: 8, opacity: unlocked ? 1 : 0.5 }}>
                    <span style={{ fontSize: 24, filter: unlocked ? "none" : "grayscale(1)" }}>{unlocked ? a.emoji : "🔒"}</span>
                    <div>
                      <div style={{ fontSize: 13, color: unlocked ? "#D4A843" : "#5a3a1a", fontWeight: 700, fontFamily: "'Cinzel', serif" }}>{a.nom}</div>
                      <div style={{ fontSize: 11, color: "#7a5c2a" }}>{a.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (phase === "select") return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", padding: "40px 20px", fontFamily: "serif" }}>
      <style>{css}</style>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 28, textAlign: "center", marginBottom: 6 }}>Choisissez votre personnage</h2>
        <p style={{ color: "#7a5c2a", textAlign: "center", fontSize: 13, marginBottom: 40, fontStyle: "italic" }}>Aucun de ces choix n'est vraiment bon. C'est le principe.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 20 }}>
          {CLASSES.map(cls => (
            <div key={cls.id} onClick={() => startGame(cls)}
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 10, padding: "24px 20px", cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}
              onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(212,168,67,0.6)"; e.currentTarget.style.background = "rgba(212,168,67,0.05)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(212,168,67,0.2)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 40, marginBottom: 10 }}>{cls.emoji}</div>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 13, fontWeight: 700, marginBottom: 8 }}>{cls.nom}</div>
              <div style={{ color: "#7a5c2a", fontSize: 12, lineHeight: 1.6, marginBottom: 14, fontStyle: "italic" }}>{cls.description}</div>
              <div style={{ borderTop: "1px solid rgba(212,168,67,0.1)", paddingTop: 12 }}>
                {Object.entries(cls.stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#5a3a1a", marginBottom: 3 }}>
                    <span>{STAT_LABELS[k]?.emoji} {STAT_LABELS[k]?.label}</span>
                    <span style={{ color: STAT_LABELS[k]?.color }}>{v}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#5a3a1a", marginTop: 3 }}>
                  <span>❤️ PV</span>
                  <span style={{ color: "#C0392B" }}>{cls.stats.pv}</span>
                </div>
              </div>
              <div style={{ marginTop: 14, fontSize: 11, color: "#4a2a10", fontStyle: "italic", lineHeight: 1.5 }}>{cls.citation}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Calcul de la fin selon les stats et la classe
  const getFin = () => {
    const totalStats = Object.values(stats).filter((_, i) => i < 5).reduce((a, b) => a + b, 0);
    const hasCarte = inventaire.some(i => i.includes("Guenièvre") || i.includes("Léodagan"));
    const hasChroniques = inventaire.some(i => i.includes("Blaise"));
    
    // Fins de classe spéciales
    if (selectedClass?.id === "cuisinier" && stats.charisme > 10) return { type: "cuisinier_star", titre: "Le Chef Légendaire", desc: "Vous avez résolu la quête du Graal avec de la nourriture. Arthur ne comprend pas vraiment comment. Bohort veut documenter votre 'méthode culinaire de la quête spirituelle'. Une école de cuisine ouvre à Camelot. Vous en êtes le directeur.", emoji: "👨‍🍳" };
    if (selectedClass?.id === "barde" && stats.charisme > 12) return { type: "barde_star", titre: "La Légende du Barde", desc: "Vos chansons ont ouvert plus de portes que n'importe quelle épée. Le Père Blaise écrit une ballade sur vous. Elle est très longue. Personne l'écoute en entier mais tout le monde prétend l'avoir écoutée.", emoji: "🎵" };
    if (selectedClass?.id === "mage" && stats.intelligence > 10) return { type: "mage_star", titre: "L'Accident Heureux", desc: "Vous avez raté chaque sort mais les conséquences ont été étrangement utiles. Merlin vous étudie comme un phénomène naturel. — C'est fascinant, dit-il. Vous faites des choses impossibles sans savoir comment. — Merci. — C'était pas un compliment.", emoji: "🔮" };
    
    // Fins générales
    if (stats.lachete > 13) return { type: "lachete", titre: "Le Grand Fuyeur", desc: "L'École Royale de Couardise vous propose une chaire d'honneur. Arthur reçoit votre lettre de démission calligraphiée avec soin. Vous ouvrez une boulangerie. Ça marche bien.", emoji: "🏃" };
    if (stats.incomprehension > 14) return { type: "incomprehension", titre: "Le Mystique Involontaire", desc: "Personne n'a compris ce que vous avez fait ni comment vous avez trouvé le Graal. Vous non plus. Un druide pense que vous êtes un sage. Vous le laissez croire. C'est plus simple.", emoji: "❓" };
    if (stats.charisme > 13) return { type: "charisme", titre: "L'Ensorceleur de Bretagne", desc: "Vous avez tout résolu avec le sourire. Lancelot est jaloux. La Dame du Lac vous envoie un mot. L'ermite descend de son rocher pour vous serrer la main. C'est la plus belle victoire.", emoji: "✨" };
    if (stats.courage > 14) return { type: "courage", titre: "Le Téméraire", desc: "Vous avez foncé dans chaque obstacle. La moitié du temps ça a marché. L'autre moitié aussi mais pour de mauvaises raisons. Arthur est impressionné et légèrement inquiet.", emoji: "⚔️" };
    if (stats.intelligence > 14 || hasCarte || hasChroniques) return { type: "intelligence", titre: "Le Stratège", desc: "Vous avez consulté tout le monde — Guenièvre, le Père Blaise, l'ermite, la Dame du Lac. Bohort veut écrire un livre sur votre méthode. Le Père Blaise veut annoter ce livre.", emoji: "🧠" };
    if (inventaire.length >= 7) return { type: "collectionneur", titre: "Le Collectionneur Compulsif", desc: "Vous avez ramassé absolument tout. Arthur vous regarde arriver avec le Graal ET une cuillère, des biscuits, du vin de Léodagan, un tract syndical et des notes de Bohort. — Vous avez tout pris ? — Presque.", emoji: "🎒" };
    if (history.length >= 20) return { type: "explorateur", titre: "Le Grand Explorateur", desc: "Vous avez visité chaque recoin de Bretagne. Léodagan, le village hanté, le spectre, le tournoi, la montagne. Arthur attendait. Il s'était fait du souci. Un peu. Très peu. Mais quand même.", emoji: "🗺️" };
    return { type: "normal", titre: "Le Chevalier Ordinaire", desc: "Une quête honnête. Ni héroïque ni catastrophique. Exactement ce que Camelot méritait. Arthur repose le Graal. La Table Ronde continue. C'est déjà ça.", emoji: "🏆" };
  };
  const fin = getFin();

  // Compilation des stats finales pour les succès
  const finalGameStats = {
    ...gameStats,
    graalTrouve: inventaire.some(i => i.includes("GRAAL")),
    bossVaincu: history.includes("graal_final") || sceneId === "graal_final" || inventaire.some(i => i.includes("VRAI SAINT GRAAL")),
    finIvre: sceneId === "trop_bourre",
    objetsMax: Math.max(gameStats.objetsMax || 0, inventaire.length),
    scenesVisitees: history.length,
    lacheteMax: stats.lachete || 0,
    newGamePlus: newGamePlus,
  };

  if (phase === "fin") return <EndCard stats={stats} inventaire={inventaire} selectedClass={selectedClass} history={history} onRestart={restart} fin={fin} gameStats={finalGameStats} newGamePlus={newGamePlus} onNewGamePlus={startNewGamePlus} />;

  const currentTexts = (scene?.texteMemoire && memories[scene.texteMemoire.cle])
    ? scene.texteMemoire.texte
    : (scene?.texte || []);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", fontFamily: "serif" }}>
      <style>{css}</style>
      <AmbientMusic phase={phase} sceneId={sceneId} inCombat={showCombat} />

      {/* RANDOM EVENT MODAL */}
      {showRandomEvent && randomEvent && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 16, padding: "32px", maxWidth: 440, textAlign: "center", animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🎲</div>
            <div style={{ fontSize: 11, color: "#7a5c2a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, fontFamily: "'Cinzel', serif" }}>Événement inattendu</div>
            <p style={{ color: "#c8a87a", lineHeight: 1.8, fontSize: 15, fontStyle: "italic", marginBottom: 24 }}>{randomEvent.texte}</p>
            {randomEvent.effet && (
              <div style={{ fontSize: 12, color: "#D4A843", marginBottom: 20 }}>
                {Object.entries(randomEvent.effet).map(([k, v]) => `${v > 0 ? "+" : ""}${v} ${STAT_LABELS[k]?.label || k}`).join(" · ")}
              </div>
            )}
            <button onClick={handleRandomEventDone} style={{ background: "rgba(212,168,67,0.15)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "10px 28px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontFamily: "'Cinzel', serif" }}>
              Continuer →
            </button>
          </div>
        </div>
      )}

      {/* JOURNAL */}
      {showJournal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 16, padding: "28px", maxWidth: 500, width: "90%", maxHeight: "70vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 16 }}>📖 Journal de Quête</div>
              <button onClick={() => setShowJournal(false)} style={{ background: "none", border: "none", color: "#7a5c2a", fontSize: 20, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              {journal.map((entry, i) => (
                <div key={i} style={{ fontSize: 12, color: "#a89070", marginBottom: 10, lineHeight: 1.6, paddingBottom: 10, borderBottom: i < journal.length - 1 ? "1px solid rgba(212,168,67,0.05)" : "none" }}>{entry}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .game-layout { grid-template-columns: 1fr !important; grid-template-rows: auto 1fr; }
          .game-sidebar {
            position: relative !important; height: auto !important;
            padding: 10px 12px !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(212,168,67,0.15) !important;
            display: flex !important; flex-direction: row !important; flex-wrap: wrap !important; gap: 8px !important; align-items: center;
          }
          .game-sidebar > div { margin-bottom: 0 !important; }
          .sidebar-char-block { display: flex !important; align-items: center !important; gap: 6px !important; border-bottom: none !important; margin-bottom: 0 !important; padding-bottom: 0 !important; }
          .sidebar-char-block > div:first-child { font-size: 18px !important; margin-bottom: 0 !important; }
          .sidebar-hp { min-width: 120px; flex: 1; }
          .sidebar-stats-block { display: flex !important; flex-wrap: wrap !important; gap: 4px !important; flex: 2; min-width: 200px; }
          .sidebar-stat-row { margin-bottom: 2px !important; }
          .sidebar-stat-bar { display: none !important; }
          .sidebar-inventory { display: none !important; }
          .sidebar-journal { min-width: 80px; }
          .sidebar-scenes { display: none !important; }
          .game-main { padding: 16px 14px 80px !important; max-width: 100% !important; }
          .game-main p { font-size: 15px !important; line-height: 1.75 !important; }
          .choices-grid button { font-size: 13px !important; padding: 12px 10px !important; }
          .scene-image { height: 130px !important; }
        }
      `}</style>
      <div className="game-layout" style={{ display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "100vh" }}>
        {/* SIDEBAR */}
        <div className="game-sidebar" style={{ background: "rgba(0,0,0,0.5)", borderRight: "1px solid rgba(212,168,67,0.08)", padding: "20px 16px", position: "sticky", top: 0, height: "100vh", overflow: "auto" }}>
          <div style={{ textAlign: "center", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(212,168,67,0.08)" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{selectedClass?.emoji}</div>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 11, fontWeight: 700 }}>{selectedClass?.nom}</div>
          </div>

          <HPBar pv={stats.pv || pvMax} pvMax={pvMax} />

          {cervoiseCount > 0 && (
            <div style={{ marginBottom: 12, padding: "6px 10px", background: cervoiseCount >= 3 ? "rgba(192,57,43,0.15)" : "rgba(212,168,67,0.08)", border: `1px solid ${cervoiseCount >= 3 ? "rgba(192,57,43,0.4)" : "rgba(212,168,67,0.2)"}`, borderRadius: 6 }}>
              <div style={{ fontSize: 11, color: cervoiseCount >= 3 ? "#C0392B" : "#D4A843", fontWeight: 700 }}>
                {"🍺".repeat(cervoiseCount)} {cervoiseCount}/4
              </div>
              {cervoiseCount >= 3 && <div style={{ fontSize: 9, color: "#C0392B", marginTop: 2 }}>Attention, ça tangue...</div>}
            </div>
          )}

          <div style={{ marginBottom: 20 }}>
            {Object.entries(stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
              <StatBar key={k} stat={k} value={v} flash={flashStats[k]} />
            ))}
          </div>

          {inventaire.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 9, color: "#5a3a1a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Inventaire</div>
              {inventaire.map((item, i) => (
                <div key={i} style={{ fontSize: 10, color: "#a89070", marginBottom: 5, padding: "5px 8px", background: "rgba(212,168,67,0.04)", borderRadius: 4, border: "1px solid rgba(212,168,67,0.08)" }}>{item}</div>
              ))}
            </div>
          )}

          <div style={{ borderTop: "1px solid rgba(212,168,67,0.08)", paddingTop: 12 }}>
            <button onClick={() => setShowJournal(true)} style={{ width: "100%", background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.15)", color: "#7a5c2a", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif" }}>
              📖 Journal ({journal.length})
            </button>
            <div style={{ fontSize: 9, color: "#2a1808", textAlign: "center", marginTop: 10 }}>{history.length} scènes · Sauvegarde auto</div>
          </div>
        </div>

        {/* MAIN */}
        <div className="game-main" style={{ padding: "36px 48px 60px", maxWidth: 800 }}>
          {/* LIEU */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, transparent, rgba(212,168,67,0.2))" }} />
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 11, color: "#7a5c2a", letterSpacing: 3, textTransform: "uppercase" }}>📍 {scene?.lieu}</div>
            <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, rgba(212,168,67,0.2), transparent)" }} />
          </div>
          {/* IMAGE DE SCENE */}
          {!showCombat && getSceneImage(sceneId) && (
            <div className="scene-image" style={{ borderRadius: 12, overflow: "hidden", marginBottom: 24, height: 180, position: "relative" }}>
              <img src={getSceneImage(sceneId)} alt={scene?.lieu} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55) sepia(0.4)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, #0d0a06 100%)" }} />
            </div>
          )}

          {/* COMBAT */}
          {showCombat && combatId && (
            <div style={{ marginBottom: 32, animation: "fadeIn 0.3s ease" }}>
              <CombatPokemon enemyId={combatId} stats={stats} selectedClass={selectedClass} inventaire={inventaire} newGamePlus={newGamePlus} onVictoire={handleCombatVictoire} onDefaite={handleCombatDefaite} onFuite={handleCombatFuite} onUseItem={(item) => setInventaire(prev => prev.filter(i => i !== item))} />
            </div>
          )}

          {/* TEXTE */}
          {!showCombat && (
            <div style={{ marginBottom: 36, minHeight: 180 }}>
              {currentTexts.slice(0, textIdx + 1).map((t, i) => (
                <div key={`${sceneId}-${i}`} style={{ marginBottom: 14, animation: "slideIn 0.3s ease" }}>
                  <p style={{ color: t.startsWith("—") ? "#D4A843" : "#c8a87a", fontSize: 16, lineHeight: 1.9, fontStyle: t.startsWith("—") ? "italic" : "normal" }}>
                    {i === textIdx && i === currentTexts.length - 1 ? (
                      <TypewriterText text={t} onDone={() => {
                        setShowChoices(true);
                        if (scene?.fin) {
                          setJournal(prev => [...prev, `🏁 Fin atteinte : ${scene.lieu}`]);
                        }
                      }} />
                    ) : i === textIdx ? (
                      <TypewriterText text={t} onDone={() => setTextIdx(idx => idx + 1)} />
                    ) : t}
                  </p>
                </div>
              ))}
              {textIdx < currentTexts.length - 1 && (
                <button onClick={() => setTextIdx(idx => idx + 1)} style={{ background: "none", border: "none", color: "#3a2810", fontSize: 12, cursor: "pointer", marginTop: 4 }}>
                  [Passer →]
                </button>
              )}
            </div>
          )}

          {/* STAT FLASH */}
          {statFlash && (
            <div style={{ position: "fixed", top: 24, right: 24, background: "rgba(212,168,67,0.95)", color: "#0d0a06", padding: "8px 18px", borderRadius: 100, fontSize: 13, fontWeight: 800, animation: "statFlash 2s ease forwards", zIndex: 300, fontFamily: "'Cinzel', serif" }}>
              {statFlash}
            </div>
          )}

          {/* REPLIQUE */}
          {showRep && lastRep && (
            <div style={{ background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 8, padding: "12px 20px", marginBottom: 20, fontStyle: "italic", color: "#D4A843", fontSize: 15, animation: "fadeIn 0.3s ease" }}>
              {lastRep}
            </div>
          )}

          {/* CHOIX */}
          {showChoices && !showCombat && scene?.choix && (
            <div style={{ animation: "fadeIn 0.4s ease" }}>
              <div style={{ height: 1, background: "rgba(212,168,67,0.08)", marginBottom: 20 }} />
              <div style={{ fontSize: 10, color: "#5a3a1a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14, fontFamily: "'Cinzel', serif" }}>Que faites-vous ?</div>
              <div className="choices-grid" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {scene.choix.filter(choix => !choix.classeRequise || choix.classeRequise === selectedClass?.id).map((choix, i) => (
                  <button key={i} onClick={() => applyChoix(choix)}
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 6, padding: "13px 18px", textAlign: "left", color: "#c8a87a", fontSize: 14, cursor: "pointer", lineHeight: 1.5, fontFamily: "serif", transition: "all 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,168,67,0.07)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.4)"; e.currentTarget.style.color = "#D4A843"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.15)"; e.currentTarget.style.color = "#c8a87a"; }}
                  >
                    <span style={{ color: "#5a3a1a", marginRight: 10, fontFamily: "'Cinzel', serif", fontSize: 12 }}>{String.fromCharCode(65 + i)}.</span>
                    {choix.texte}
                    {choix.combat && <span style={{ marginLeft: 8, fontSize: 11, color: "#C0392B" }}>⚔️ Combat</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {scene?.fin && scene?.finType !== "bonne" && showChoices && !showCombat && (
            <div style={{ marginTop: 16, padding: "14px", background: `rgba(${scene.finType === "neutre" ? "212,168,67" : "192,57,43"},0.06)`, border: `1px solid rgba(${scene.finType === "neutre" ? "212,168,67" : "192,57,43"},0.2)`, borderRadius: 8 }}>
              <div style={{ fontSize: 11, color: scene.finType === "neutre" ? "#D4A843" : "#C0392B", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
                {scene.finType === "neutre" ? "🥩 FIN ALTERNATIVE" : "💀 GAME OVER"}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
