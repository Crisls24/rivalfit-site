// Mismos nombres, mínimos y colores que lib/features/home/presentation/rank_tiers.dart en la app.
const DIR = "/assets/retaly/rangos";

export const MUSCLE_RANKS = [
  { id: "bronce", name: "Bronce", min: "1 repetición", accent: "#FFA45C", glow: "#4A2410" },
  { id: "plata", name: "Plata", min: "50 repeticiones", accent: "#DCEBFA", glow: "#2E3640" },
  { id: "oro", name: "Oro", min: "200 repeticiones", accent: "#FFD84A", glow: "#553800" },
  { id: "platino", name: "Platino", min: "500 repeticiones", accent: "#9FFFEA", glow: "#1B4B48" },
  { id: "diamante", name: "Diamante", min: "1,200 repeticiones", accent: "#8FE3FF", glow: "#123F73" },
  { id: "obsidiana", name: "Obsidiana", min: "2,500 repeticiones", accent: "#B45CFF", glow: "#351A5C" },
  { id: "plasma", name: "Plasma", min: "5,000 repeticiones", accent: "#FF7AE5", glow: "#5C0F52" },
  { id: "supernova", name: "Supernova", min: "10,000 repeticiones", accent: "#FFD04A", glow: "#6E2209" },
  { id: "cosmico", name: "Cósmico", min: "20,000 repeticiones", accent: "#37F5E1", glow: "#1F1A7A" },
  { id: "divino", name: "Divino", min: "40,000 repeticiones", accent: "#FFF3B0", glow: "#5A451A" },
] as const;

export const GLOBAL_RANKS = [
  { id: "novato", name: "Novato" },
  { id: "principiante", name: "Principiante" },
  { id: "retador", name: "Retador" },
  { id: "intermedio", name: "Intermedio" },
  { id: "aguerrido", name: "Aguerrido" },
  { id: "avanzado", name: "Avanzado" },
  { id: "elite", name: "Élite" },
  { id: "maestro", name: "Maestro" },
  { id: "gran_maestro", name: "Gran maestro" },
  { id: "titan", name: "Titán" },
  { id: "inmortal", name: "Inmortal" },
  { id: "leyenda", name: "Leyenda" },
] as const;

export type Figure = "hombre" | "mujer";

export const bodySrc = (id: string, figure: Figure = "hombre") =>
  `${DIR}/cuerpo_${figure === "mujer" ? "mujer_" : ""}${id}.webp`;
export const muscleBadgeSrc = (id: string) => `${DIR}/musculo_${id}.webp`;
export const globalBadgeSrc = (id: string) => `${DIR}/global_${id}.webp`;
