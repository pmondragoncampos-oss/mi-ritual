import { useState, useEffect } from "react";

// helpers localStorage
const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {} };
const load = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch(e) { return fallback; } };

const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const FULL_DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const MEAL_SLOTS = ["Desayuno", "Snack AM", "Comida", "Snack PM", "Cena"];
const SUPPLEMENT_OPTIONS = ["Proteína", "Vitamina D", "Omega 3", "Magnesio", "Colágeno", "Zinc", "B12", "Hierro", "Multivitamínico", "Creatina"];
const WORKOUT_TYPES = ["Fuerza", "Cardio", "HIIT", "Pilates", "Yoga", "Caminata", "Natación", "Bicicleta", "Funcional", "Otro"];

const MEAL_PLAN = {
  1: {
    label: "Semana 1 — Arrancamos sin dramas",
    focus: "Ordenar los tiempos de comida. Sin contar nada todavía, solo no saltarte comidas.",
    tip: "No te estreses contando calorías desde el día 1. Toma mínimo 2L de agua y no te saltes el desayuno.",
    days: [
      { desayuno: "Huevos revueltos con espinaca + 1 tostada de centeno", snackAM: "Puño de nueces o almendras", comida: "Lo que haga mamá — porción normal, evita tortillas de más", snackPM: "Yogur griego natural sin azúcar", cena: "Pechuga de pollo a la plancha + ensalada con aceite de oliva" },
      { desayuno: "Omelette de 2 huevos con champiñones y jitomate", snackAM: "Pepino con limón y sal", comida: "Lo que haga mamá — intenta comer más verdura que carbohidrato", snackPM: "Queso panela", cena: "Atún en agua con aguacate + 2 tostadas horneadas" },
      { desayuno: "Avena con leche de almendra + canela (sin azúcar)", snackAM: "Jícama con limón", comida: "Lo que haga mamá — si hay arroz, toma la mitad de tu porción habitual", snackPM: "Puño de pistaches", cena: "Sopa de verduras con pollo deshebrado" },
      { desayuno: "Huevos estrellados + nopales a la plancha", snackAM: "Pepino con limón", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Sardinas en jitomate + ensalada verde" },
      { desayuno: "Licuado de proteína con leche de almendra y avena", snackAM: "Nueces", comida: "Lo que haga mamá", snackPM: "Queso panela", cena: "Pollo al horno con brócoli y zanahoria" },
      { desayuno: "Chilaquiles verdes con pollo (sin crema, sin queso) — te los mereces", snackAM: "Jícama", comida: "Lo que haga mamá — sábado libre, disfruta sin exagerar", snackPM: "Almendras", cena: "Ensalada grande con huevo duro, aguacate y atún" },
      { desayuno: "Molletes de frijol con jitomate (2 mitades de bolillo)", snackAM: "Pepino", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Caldo de pollo con verduras — ligero para cerrar la semana" },
    ],
  },
  2: {
    label: "Semana 2 — Subimos proteína",
    focus: "Más proteína en desayuno y cena. La comida con mamá sigue igual, solo elige mejor.",
    tip: "En cada comida que puedas controlar, incluye huevo, pollo, atún o queso cottage. La proteína es tu aliada para definir.",
    days: [
      { desayuno: "3 claras + 1 huevo entero revuelto con espinaca y champiñones", snackAM: "Queso cottage con pepino", comida: "Lo que haga mamá — si hay carne, es tu proteína del día", snackPM: "Puño de nueces", cena: "Filete de tilapia al limón + ejotes salteados" },
      { desayuno: "Omelette de 3 huevos con queso panela y espinaca", snackAM: "Jícama con chile", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Pollo deshebrado en salsa verde + calabacitas" },
      { desayuno: "Avena proteica: avena + proteína en polvo + leche de almendra", snackAM: "Pepino", comida: "Lo que haga mamá — pide menos tortillas, más guarnición de verdura", snackPM: "Almendras", cena: "Atún sellado con limón + ensalada de lechuga y jitomate" },
      { desayuno: "Huevos a la mexicana (jitomate, cebolla, chile) + nopales", snackAM: "Queso panela", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Milanesa de pollo al horno + puré de coliflor" },
      { desayuno: "Licuado proteico con leche de almendra, avena y proteína", snackAM: "Nueces", comida: "Lo que haga mamá", snackPM: "Pepino con limón", cena: "Caldo tlalpeño (pollo + chipotles + verduras)" },
      { desayuno: "Enfrijoladas con pollo (2 tortillas, sin crema) — sábado 🎉", snackAM: "Jícama", comida: "Lo que haga mamá — sábado, come lo que haya sin culpa", snackPM: "Almendras", cena: "Ensalada Caesar con pollo (sin crutones)" },
      { desayuno: "Hotcakes de avena y huevo (sin harina blanca) con miel", snackAM: "Queso cottage", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Pollo a la plancha + verduras al vapor — reset dominical" },
    ],
  },
  3: {
    label: "Semana 3 — Controlamos carbos",
    focus: "Reducir harinas y azúcar procesada. Más verdura, más fibra. Ya vas a la mitad.",
    tip: "La semana más difícil porque el cambio se nota menos. Mantente con los carbos y la diferencia la verás al final.",
    days: [
      { desayuno: "Huevo pochado + aguacate + tostada de centeno", snackAM: "Pepino con hummus", comida: "Lo que haga mamá — si hay pasta o arroz, la mitad o nada, llénate con proteína", snackPM: "Nueces", cena: "Salmón al horno con espárragos y limón" },
      { desayuno: "Bowl de huevo revuelto, frijoles negros y aguacate (sin tortilla)", snackAM: "Jícama", comida: "Lo que haga mamá", snackPM: "Yogur griego con chía", cena: "Pollo al chipotle con ensalada de col" },
      { desayuno: "Avena con proteína + semillas de chía + canela", snackAM: "Pepino", comida: "Lo que haga mamá — ojo con las porciones de pan o tortilla", snackPM: "Almendras", cena: "Calabacitas rellenas de carne molida con jitomate" },
      { desayuno: "Tazón de yogur griego con granola sin azúcar y semillas", snackAM: "Queso panela con pepino", comida: "Lo que haga mamá", snackPM: "Nueces", cena: "Ensalada de atún con aguacate, jitomate y aceite de oliva" },
      { desayuno: "Licuado verde: espinaca, pepino, apio, limón + proteína", snackAM: "Jícama", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Filete de res a la plancha + ejotes y brócoli al vapor" },
      { desayuno: "Tacos de canasta de frijol x2 — sábado permitido", snackAM: "Almendras", comida: "Lo que haga mamá — sábado libre con conciencia", snackPM: "Pepino", cena: "Pizza casera en tortilla de maíz con pollo y verduras" },
      { desayuno: "Chilaquiles de tomatillo con pollo (sin crema, sin queso)", snackAM: "Nueces", comida: "Lo que haga mamá", snackPM: "Queso cottage", cena: "Sopa de verduras + pollo deshebrado — cierre limpio" },
    ],
  },
  4: {
    label: "Semana 4 — Consolidamos el hábito",
    focus: "Ya llevas 3 semanas. Esta es la que se queda. Come rico y sin ansiedad.",
    tip: "¡Ya llevas un mes! El objetivo ahora es que esto no se sienta como dieta sino como tu manera normal de comer.",
    days: [
      { desayuno: "Omelette de espinaca, champiñones y queso panela + tostada de centeno", snackAM: "Pepino con limón", comida: "Lo que haga mamá — ya sabes elegir, confía en ti", snackPM: "Yogur griego con chía", cena: "Tilapia al horno con salsa de jitomate + brócoli" },
      { desayuno: "Bowl proteico: huevo duro + aguacate + jitomate + frijoles", snackAM: "Nueces", comida: "Lo que haga mamá", snackPM: "Jícama con chile", cena: "Pollo deshebrado con nopales y salsa verde" },
      { desayuno: "Avena proteica + leche de almendra + canela + chía", snackAM: "Queso panela", comida: "Lo que haga mamá — ya tienes el ojo para elegir bien", snackPM: "Almendras", cena: "Ensalada grande con atún, aguacate, pepino y aceite de oliva" },
      { desayuno: "Licuado verde proteico: espinaca + pepino + proteína + leche de almendra", snackAM: "Pepino", comida: "Lo que haga mamá", snackPM: "Yogur griego", cena: "Milanesa de pollo al horno + ensalada de col morada" },
      { desayuno: "Huevos revueltos con nopales, espinaca y jitomate", snackAM: "Nueces", comida: "Lo que haga mamá", snackPM: "Queso cottage", cena: "Salmón con limón y hierbas + calabacitas salteadas" },
      { desayuno: "Desayuno libre — elige algo que disfrutes de verdad 🎉", snackAM: "Lo que quieras", comida: "Lo que haga mamá — celebra 4 semanas completadas", snackPM: "Lo que tengas", cena: "Pollo o res a la plancha + lo que tengas en casa" },
      { desayuno: "Hotcakes de avena y huevo con miel y nueces", snackAM: "Yogur griego", comida: "Lo que haga mamá", snackPM: "Pepino", cena: "Caldo de pollo con verduras — el clásico de domingo para cerrar el mes 🙌" },
    ],
  },
};

const initialDayData = () => ({
  meals: MEAL_SLOTS.map(slot => ({ slot, food: "", calories: "", protein: "", carbs: "", fat: "" })),
  supplements: [],
  workout: { type: "", duration: "", intensity: "" },
  notes: ""
});

const emptyWeek = () => FULL_DAYS.reduce((acc, day) => ({ ...acc, [day]: initialDayData() }), {});

export default function HabitTracker() {
  const [activeDay, setActiveDay] = useState(() => load("mr_activeDay", 0));
  const [activeTab, setActiveTab] = useState("alimentacion");
  const [weekData, setWeekData] = useState(() => {
    const saved = load("mr_weekData", null);
    if (!saved) return emptyWeek();
    const fresh = emptyWeek();
    return Object.fromEntries(FULL_DAYS.map(d => [d, { ...fresh[d], ...(saved[d] || {}) }]));
  });
  const [newSupp, setNewSupp] = useState({ name: "", time: "" });
  const [view, setView] = useState("daily");
  const [planWeek, setPlanWeek] = useState(() => load("mr_planWeek", 1));
  const [planDay, setPlanDay] = useState(() => load("mr_planDay", 0));

  useEffect(() => { save("mr_weekData", weekData); }, [weekData]);
  useEffect(() => { save("mr_activeDay", activeDay); }, [activeDay]);
  useEffect(() => { save("mr_planWeek", planWeek); }, [planWeek]);
  useEffect(() => { save("mr_planDay", planDay); }, [planDay]);

  const day = FULL_DAYS[activeDay];
  const data = weekData[day];

  const updateDay = (updates) => setWeekData(prev => ({ ...prev, [day]: { ...prev[day], ...updates } }));
  const updateMeal = (idx, field, value) => { const meals = [...data.meals]; meals[idx] = { ...meals[idx], [field]: value }; updateDay({ meals }); };
  const addSupplement = (name) => { if (!name) return; updateDay({ supplements: [...data.supplements, { name, time: newSupp.time || "08:00" }] }); setNewSupp({ name: "", time: "" }); };
  const removeSupp = (idx) => updateDay({ supplements: data.supplements.filter((_, i) => i !== idx) });
  const updateWorkout = (field, value) => updateDay({ workout: { ...data.workout, [field]: value } });
  const getTotalMacro = (field) => data.meals.reduce((sum, m) => sum + (parseFloat(m[field]) || 0), 0);

  const weekSummary = FULL_DAYS.map((d, i) => {
    const dd = weekData[d];
    const calories = dd.meals.reduce((s, m) => s + (parseFloat(m.calories) || 0), 0);
    return { day: DAYS[i], calories, hasWorkout: !!dd.workout.type, suppCount: dd.supplements.length, full: d };
  });

  const currentPlan = MEAL_PLAN[planWeek];
  const currentPlanDay = currentPlan.days[planDay];

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d0d", color: "#f0ece4", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #1a1a1a; } ::-webkit-scrollbar-thumb { background: #3d3d3d; border-radius: 2px; }
        input, select, textarea { background: #1c1c1c; border: 1px solid #2a2a2a; color: #f0ece4; border-radius: 8px; padding: 8px 12px; font-family: inherit; font-size: 13px; outline: none; width: 100%; transition: border-color 0.2s; }
        input:focus, select:focus, textarea:focus { border-color: #c9a96e; }
        input::placeholder, textarea::placeholder { color: #4a4a4a; }
        select option { background: #1c1c1c; }
        button { cursor: pointer; font-family: inherit; }
        .fade-in { animation: fadeIn 0.25s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        .pill-btn { background: #1c1c1c; border: 1px solid #2a2a2a; color: #888; padding: 6px 14px; border-radius: 20px; font-size: 12px; transition: all 0.2s; }
        .pill-btn:hover { border-color: #c9a96e; color: #c9a96e; }
        .pill-btn.active { background: #c9a96e; border-color: #c9a96e; color: #0d0d0d; font-weight: 600; }
        .tab-btn { background: none; border: none; color: #555; font-size: 12px; font-weight: 500; padding: 10px 14px; border-bottom: 2px solid transparent; transition: all 0.2s; white-space: nowrap; }
        .tab-btn.active { color: #c9a96e; border-bottom-color: #c9a96e; }
        .tab-btn:hover { color: #f0ece4; }
        .macro-chip { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 8px; padding: 10px 8px; text-align: center; flex: 1; }
        .icon-btn { background: none; border: none; color: #555; font-size: 15px; padding: 4px 8px; border-radius: 6px; transition: all 0.2s; }
        .icon-btn:hover { color: #c9a96e; background: #1a1a1a; }
        .plan-day-btn { background: #141414; border: 1px solid #222; color: #666; padding: 6px 11px; border-radius: 8px; font-size: 12px; transition: all 0.2s; white-space: nowrap; }
        .plan-day-btn:hover { border-color: #3a3a3a; color: #f0ece4; }
        .plan-day-btn.active { background: #191510; border-color: #c9a96e; color: #c9a96e; font-weight: 600; }
        .meal-card { background: #111; border: 1px solid #1e1e1e; border-radius: 12px; padding: 14px 16px; margin-bottom: 10px; }
        .mama-badge { display: inline-flex; align-items: center; gap: 4px; background: #1a1510; border: 1px solid #3a2a15; color: #c9a96e; font-size: 10px; padding: 2px 8px; border-radius: 10px; margin-left: 8px; }
        .week-num-btn { background: #141414; border: 1px solid #222; color: #666; padding: 8px 16px; border-radius: 10px; font-size: 13px; transition: all 0.2s; }
        .week-num-btn:hover { border-color: #3a3a3a; color: #f0ece4; }
        .week-num-btn.active { background: #191510; border-color: #c9a96e; color: #c9a96e; font-weight: 600; }
      `}</style>

      {/* HEADER */}
      <div style={{ padding: "24px 20px 0", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "18px" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, letterSpacing: "-0.5px" }}>mi ritual</div>
            <div style={{ fontSize: "11px", color: "#444", marginTop: "2px", letterSpacing: "0.5px" }}>tracker de hábitos</div>
          </div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end" }}>
            {[["daily", "📋 Día"], ["weekly", "📊 Semana"], ["plan", "🗓 Plan"]].map(([v, l]) => (
              <button key={v} className={`pill-btn ${view === v ? "active" : ""}`} onClick={() => setView(v)} style={{ fontSize: "11px", padding: "5px 10px" }}>{l}</button>
            ))}
          </div>
        </div>
        {view !== "plan" && (
          <div style={{ display: "flex", gap: "2px", overflowX: "auto" }}>
            {DAYS.map((d, i) => (
              <button key={d} onClick={() => { setActiveDay(i); setView("daily"); }}
                style={{ background: activeDay === i ? "#c9a96e" : "none", border: "none", color: activeDay === i ? "#0d0d0d" : "#555", fontWeight: activeDay === i ? 600 : 400, fontSize: "13px", padding: "8px 13px", borderRadius: "8px 8px 0 0", transition: "all 0.2s", whiteSpace: "nowrap" }}>
                {d}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── PLAN DE 4 SEMANAS ── */}
      {view === "plan" && (
        <div className="fade-in" style={{ padding: "20px 20px 40px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", marginBottom: "16px" }}>Plan de comidas · 4 semanas</div>

          {/* Week tabs */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
            {[1, 2, 3, 4].map(w => (
              <button key={w} className={`week-num-btn ${planWeek === w ? "active" : ""}`} onClick={() => { setPlanWeek(w); setPlanDay(0); }}>
                Sem {w}
              </button>
            ))}
          </div>

          {/* Week header card */}
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "14px 16px", marginBottom: "14px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", marginBottom: "6px", color: "#c9a96e" }}>{currentPlan.label}</div>
            <div style={{ fontSize: "12px", color: "#777", lineHeight: 1.6 }}>{currentPlan.focus}</div>
          </div>

          {/* Day selector */}
          <div style={{ display: "flex", gap: "6px", overflowX: "auto", marginBottom: "16px", paddingBottom: "2px" }}>
            {DAYS.map((d, i) => (
              <button key={d} className={`plan-day-btn ${planDay === i ? "active" : ""}`} onClick={() => setPlanDay(i)}>{d}</button>
            ))}
          </div>

          {/* Meals */}
          <div className="fade-in">
            {[
              ["🌅", "Desayuno", currentPlanDay.desayuno, false],
              ["🍎", "Snack AM", currentPlanDay.snackAM, false],
              ["🍽️", "Comida", currentPlanDay.comida, true],
              ["🥜", "Snack PM", currentPlanDay.snackPM, false],
              ["🌙", "Cena", currentPlanDay.cena, false],
            ].map(([icon, label, text, isMama]) => (
              <div key={label} className="meal-card">
                <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "14px", marginRight: "6px" }}>{icon}</span>
                  <span style={{ fontSize: "11px", color: "#666", textTransform: "uppercase", letterSpacing: "0.7px", fontWeight: 600 }}>{label}</span>
                  {isMama && <span className="mama-badge">👩‍🍳 mamá cocina</span>}
                </div>
                <div style={{ fontSize: "13px", color: "#ccc8c0", lineHeight: 1.6 }}>{text}</div>
              </div>
            ))}

            {/* Tip de la semana */}
            <div style={{ background: "#0e1510", border: "1px solid #1c2e1c", borderRadius: "10px", padding: "13px 15px", marginTop: "6px" }}>
              <div style={{ fontSize: "10px", color: "#4a7a4a", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.6px", fontWeight: 600 }}>💡 Tip semana {planWeek}</div>
              <div style={{ fontSize: "12px", color: "#6a9a6a", lineHeight: 1.7 }}>{currentPlan.tip}</div>
            </div>
          </div>
        </div>
      )}

      {/* ── RESUMEN SEMANAL ── */}
      {view === "weekly" && (
        <div className="fade-in" style={{ padding: "20px 20px 40px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", marginBottom: "18px" }}>Resumen semanal</div>

          {/* Bar chart */}
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "14px", padding: "18px", marginBottom: "14px" }}>
            <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.5px", marginBottom: "14px", textTransform: "uppercase" }}>Calorías por día</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "72px" }}>
              {weekSummary.map(({ day: d, calories }, i) => {
                const max = Math.max(...weekSummary.map(s => s.calories), 1);
                const h = calories > 0 ? Math.max((calories / max) * 62, 4) : 0;
                return (
                  <div key={d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
                    <div style={{ fontSize: "9px", color: "#444" }}>{calories > 0 ? calories : ""}</div>
                    <div style={{ width: "100%", height: `${h}px`, background: i === activeDay ? "#c9a96e" : "#252525", borderRadius: "3px 3px 0 0", transition: "height 0.3s" }} />
                    <div style={{ fontSize: "10px", color: i === activeDay ? "#c9a96e" : "#444" }}>{d}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Day cards */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {weekSummary.map(({ day: d, calories, hasWorkout, suppCount, full }, i) => (
              <div key={d} onClick={() => { setActiveDay(i); setView("daily"); }}
                style={{ width: "calc(50% - 4px)", background: "#141414", border: `1px solid ${i === activeDay ? "#c9a96e" : "#222"}`, borderRadius: "12px", padding: "13px", cursor: "pointer", transition: "all 0.2s", background: i === activeDay ? "#191510" : "#141414" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "9px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: i === activeDay ? "#c9a96e" : "#f0ece4" }}>{DAYS[i]}</div>
                  {hasWorkout && <span style={{ fontSize: "13px" }}>🏋️</span>}
                </div>
                {[["Calorías", calories > 0 ? `${calories} kcal` : "—"], ["Suplementos", suppCount > 0 ? suppCount : "—"], ["Ejercicio", hasWorkout ? weekData[full].workout.type : "—"]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#555", marginBottom: "3px" }}>
                    <span>{k}</span><span style={{ color: v !== "—" ? "#ccc" : "#2a2a2a" }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── VISTA DIARIA ── */}
      {view === "daily" && (
        <div className="fade-in" style={{ paddingBottom: "40px" }}>
          <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a", paddingLeft: "12px", overflowX: "auto" }}>
            {[["alimentacion", "🥗 Alimentos"], ["suplementos", "💊 Suplementos"], ["ejercicio", "🏃 Ejercicio"]].map(([id, label]) => (
              <button key={id} className={`tab-btn ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)}>{label}</button>
            ))}
          </div>

          <div style={{ padding: "18px 20px" }}>

            {/* ALIMENTACIÓN */}
            {activeTab === "alimentacion" && (
              <div className="fade-in">
                <div style={{ display: "flex", gap: "6px", marginBottom: "18px" }}>
                  {[["Calorías", getTotalMacro("calories")], ["Proteína", getTotalMacro("protein")], ["Carbos", getTotalMacro("carbs")], ["Grasa", getTotalMacro("fat")]].map(([label, val]) => (
                    <div key={label} className="macro-chip">
                      <div style={{ fontSize: "17px", fontWeight: 600, color: val > 0 ? "#c9a96e" : "#252525" }}>{val > 0 ? val.toFixed(0) : "—"}</div>
                      <div style={{ fontSize: "10px", color: "#555", marginTop: "2px" }}>{label}</div>
                    </div>
                  ))}
                </div>
                {data.meals.map((meal, idx) => (
                  <div key={meal.slot} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "13px 15px", marginBottom: "10px" }}>
                    <div style={{ fontSize: "10px", color: "#666", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "9px" }}>{meal.slot}</div>
                    <input placeholder="¿Qué comiste?" value={meal.food} onChange={e => updateMeal(idx, "food", e.target.value)} style={{ marginBottom: "7px" }} />
                    <div style={{ display: "flex", gap: "5px" }}>
                      {[["calories", "kcal"], ["protein", "prot"], ["carbs", "carbs"], ["fat", "grasa"]].map(([field, ph]) => (
                        <input key={field} type="number" placeholder={ph} value={meal[field]} onChange={e => updateMeal(idx, field, e.target.value)} style={{ textAlign: "center", fontSize: "12px", padding: "6px 3px" }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SUPLEMENTOS */}
            {activeTab === "suplementos" && (
              <div className="fade-in">
                {data.supplements.length === 0 && <div style={{ textAlign: "center", padding: "28px 0", color: "#2a2a2a", fontSize: "13px" }}>Sin suplementos hoy</div>}
                <div style={{ display: "flex", flexDirection: "column", gap: "7px", marginBottom: "14px" }}>
                  {data.supplements.map((s, idx) => (
                    <div key={idx} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "10px", padding: "11px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 500 }}>{s.name}</div>
                        <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>⏰ {s.time}</div>
                      </div>
                      <button className="icon-btn" onClick={() => removeSupp(idx)}>✕</button>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "13px 15px" }}>
                  <div style={{ fontSize: "11px", color: "#666", marginBottom: "9px" }}>Agregar suplemento</div>
                  <div style={{ display: "flex", gap: "7px", marginBottom: "9px" }}>
                    <input type="time" value={newSupp.time} onChange={e => setNewSupp(p => ({ ...p, time: e.target.value }))} style={{ width: "110px", flex: "none" }} />
                    <input placeholder="Nombre..." value={newSupp.name} onChange={e => setNewSupp(p => ({ ...p, name: e.target.value }))} onKeyDown={e => e.key === "Enter" && addSupplement(newSupp.name)} />
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                    {SUPPLEMENT_OPTIONS.map(s => <button key={s} className="pill-btn" onClick={() => addSupplement(s)} style={{ fontSize: "11px", padding: "4px 9px" }}>{s}</button>)}
                  </div>
                </div>
              </div>
            )}

            {/* EJERCICIO */}
            {activeTab === "ejercicio" && (
              <div className="fade-in">
                <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "14px", marginBottom: "10px" }}>
                  <div style={{ fontSize: "10px", color: "#666", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "11px" }}>Tipo de entrenamiento</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {WORKOUT_TYPES.map(type => (
                      <button key={type} className={`pill-btn ${data.workout.type === type ? "active" : ""}`}
                        onClick={() => updateWorkout("type", data.workout.type === type ? "" : type)} style={{ fontSize: "12px" }}>{type}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                  {[["Duración", <input type="number" placeholder="mins" value={data.workout.duration} onChange={e => updateWorkout("duration", e.target.value)} />],
                    ["Intensidad", <select value={data.workout.intensity} onChange={e => updateWorkout("intensity", e.target.value)}><option value="">—</option><option value="Baja">🟢 Baja</option><option value="Media">🟡 Media</option><option value="Alta">🔴 Alta</option></select>]
                  ].map(([label, input]) => (
                    <div key={label} style={{ flex: 1, background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "12px 14px" }}>
                      <div style={{ fontSize: "10px", color: "#666", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "7px" }}>{label}</div>
                      {input}
                    </div>
                  ))}
                </div>
                {data.workout.type && (
                  <div style={{ background: "#191510", border: "1px solid #2a2015", borderRadius: "10px", padding: "12px 14px", display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "10px" }}>
                    {[["Tipo", data.workout.type], ["Duración", data.workout.duration ? `${data.workout.duration} min` : ""], ["Intensidad", data.workout.intensity]].filter(([, v]) => v).map(([k, v]) => (
                      <div key={k}><span style={{ color: "#555", fontSize: "11px" }}>{k} </span><span style={{ color: "#c9a96e", fontWeight: 600, fontSize: "13px" }}>{v}</span></div>
                    ))}
                  </div>
                )}
                <textarea placeholder="Notas del entreno (ejercicios, sets, cómo te sentiste...)" value={data.notes} onChange={e => updateDay({ notes: e.target.value })} rows={3} style={{ resize: "vertical" }} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
