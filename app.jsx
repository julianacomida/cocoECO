import React, { useState, useEffect } from "react";
import { RefreshCw, Save, Share2 } from "lucide-react";

const initialCourses = [
  // PRIMER AÑO
  { id: "matematica", name: "Matemática", year: 1, type: "anual", reqC: [], reqF: [] },
  { id: "quimica-general", name: "Química General", year: 1, type: "anual", reqC: [], reqF: [] },
  { id: "botanica-intro", name: "Intro. a la Botánica", year: 1, type: "anual", reqC: [], reqF: [] },
  { id: "zoologia-general", name: "Zoología General", year: 1, type: "anual", reqC: [], reqF: [] },
  { id: "geologia", name: "Geología", year: 1, type: "anual", reqC: [], reqF: [] },

  // SEGUNDO AÑO
  { id: "estadistica", name: "Estadística", year: 2, type: "anual", reqC: ["matematica"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "morfologia-vegetal", name: "Morfología Vegetal", year: 2, type: "anual", reqC: ["botanica-intro"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "taxonomia-intro", name: "Intro. a la Taxonomía", year: 2, type: "cuatri1", reqC: ["zoologia-general","botanica-intro"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "fisica-general", name: "Física General", year: 2, type: "anual", reqC: [], reqF: ["zoologia-general","botanica-intro"] },
  { id: "quimica-organica", name: "Química Orgánica", year: 2, type: "cuatri2", reqC: ["quimica-general"], reqF: ["zoologia-general","botanica-intro"] },

  // TERCER AÑO
  { id: "ecologia-general", name: "Ecología General", year: 3, type: "anual", reqC: ["zoologia-general","botanica-intro","geologia"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "botanica-sist1", name: "Botánica Sistemática I", year: 3, type: "anual", reqC: ["taxonomia-intro"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "histologia", name: "Histología y Embriología Animal", year: 3, type: "anual", reqC: ["zoologia-general"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "zoologia1", name: "Zoología I (Invertebrados)", year: 3, type: "anual", reqC: ["taxonomia-intro"], reqF: ["zoologia-general"] },
  { id: "genetica", name: "Genética", year: 3, type: "anual", reqC: ["quimica-organica","estadistica"], reqF: ["matematica","quimica-general","zoologia-general","botanica-intro"] },
  { id: "idioma", name: "Idioma", year: 3, type: "anual", reqC: ["matematica","quimica-general","zoologia-general","botanica-intro","geologia","quimica-organica","estadistica","taxonomia-intro","fisica-general","morfologia-vegetal"], reqF: [] },

  // CUARTO AÑO
  { id: "zoologia2", name: "Zoología II (Invertebrados)", year: 4, type: "anual", reqC: ["zoologia1"], reqF: ["taxonomia-intro"] },
  { id: "zoologia3", name: "Zoología III (Vertebrados)", year: 4, type: "anual", reqC: ["taxonomia-intro"], reqF: ["zoologia-general"] },
  { id: "botanica-sist2", name: "Botánica Sistemática II", year: 4, type: "anual", reqC: ["taxonomia-intro"], reqF: ["zoologia-general","botanica-intro"] },
  { id: "fisiologia-vegetal", name: "Fisiología Vegetal", year: 4, type: "anual", reqC: ["quimica-organica","fisica-general","morfologia-vegetal"], reqF: ["quimica-general","botanica-intro"] },
  { id: "ecologia-poblaciones", name: "Ecología de Poblaciones", year: 4, type: "anual", reqC: ["ecologia-general","genetica"], reqF: ["zoologia-general","botanica-intro","geologia","quimica-organica","estadistica"] },

  // QUINTO AÑO
  { id: "biogeografia", name: "Biogeografía", year: 5, type: "cuatri1", reqC: ["ecologia-general"], reqF: ["zoologia-general","botanica-intro","geologia"] },
  { id: "proteccion", name: "Protección y Conservación de la Naturaleza", year: 5, type: "anual", reqC: ["ecologia-general","zoologia3","botanica-sist2"], reqF: ["geologia","taxonomia-intro"] },
  { id: "ecologia-comunidades", name: "Ecología de Comunidades y Sistemas", year: 5, type: "anual", reqC: ["estadistica","fisica-general","ecologia-general"], reqF: ["matematica","zoologia-general","botanica-intro","geologia"] },
  { id: "fisiologia-animal", name: "Fisiología Animal", year: 5, type: "anual", reqC: ["quimica-organica","fisica-general","ecologia-general"], reqF: ["quimica-general","zoologia-general"] },
  { id: "optativa1", name: "Optativa N°1", year: 5, type: "cuatri", reqC: ["matematica","quimica-general","zoologia-general","botanica-intro","geologia","quimica-organica","estadistica","taxonomia-intro","fisica-general","morfologia-vegetal"], reqF: [] },
  { id: "optativa2", name: "Optativa N°2", year: 5, type: "cuatri", reqC: ["matematica","quimica-general","zoologia-general","botanica-intro","geologia","quimica-organica","estadistica","taxonomia-intro","fisica-general","morfologia-vegetal"], reqF: [] },
];

// Componente de materia
function Course({ course, completed, toggle }) {
  const borderStyle = course.type.includes("cuatri") ? "border-dashed" : "border-solid";
  return (
    <div
      className={`cursor-pointer border-2 ${borderStyle} rounded p-2 mb-2 text-sm ${
        completed ? "bg-green-200 line-through" : "bg-white"
      }`}
      onClick={() => toggle(course.id)}
    >
      {course.name}
    </div>
  );
}

export default function App() {
  const [completed, setCompleted] = useState({});
  
  useEffect(() => {
    const saved = localStorage.getItem("malla-ecologia");
    if (saved) setCompleted(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("malla-ecologia", JSON.stringify(completed));
  }, [completed]);

  const toggle = (id) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => setCompleted({});
  const share = () => {
    const encoded = btoa(JSON.stringify(completed));
    const url = `${window.location.origin}?data=${encoded}`;
    navigator.clipboard.writeText(url);
    alert("Enlace copiado al portapapeles ✅");
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const data = params.get("data");
    if (data) {
      try {
        const decoded = JSON.parse(atob(data));
        setCompleted(decoded);
      } catch {}
    }
  }, []);

  const years = [1, 2, 3, 4, 5];

  return (
    <div className="flex min-h-screen">
      {/* Panel lateral */}
      <div className="w-48 bg-gray-100 p-4 border-r">
        <h2 className="text-lg font-bold mb-4">Opciones</h2>
        <button onClick={reset} className="flex items-center gap-2 mb-2 bg-red-200 px-2 py-1 rounded">
          <RefreshCw size={16}/> Resetear
        </button>
        <button onClick={() => alert("El progreso se guarda automáticamente ✅")} className="flex items-center gap-2 mb-2 bg-blue-200 px-2 py-1 rounded">
          <Save size={16}/> Guardar
        </button>
        <button onClick={share} className="flex items-center gap-2 bg-green-200 px-2 py-1 rounded">
          <Share2 size={16}/> Compartir
        </button>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-center">Ecología</h1>
        <h2 className="text-xl text-center mb-6">Para la más hermosa</h2>
        <div className="grid grid-cols-5 gap-4">
          {years.map((year) => (
            <div key={year} className="border p-2 rounded bg-gray-50">
              <h3 className="font-semibold text-center mb-2">Año {year}</h3>
              {initialCourses
                .filter((c) => c.year === year)
                .map((c) => (
                  <Course key={c.id} course={c} completed={!!completed[c.id]} toggle={toggle}/>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
