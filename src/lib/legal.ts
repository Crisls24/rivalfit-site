/** Datos personales: solo van en legal_details.json, que Git ignora porque el repositorio es público. */
const FILE = "/legal_details.json";
const details = import.meta.glob<Record<string, string>>("/legal_details.json", {
  eager: true,
  import: "default",
})[FILE];

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Llena los {{DATOS}} de un texto de src/legal. Si falta alguno, el sitio no compila. */
export function fillLegal(html: string): string {
  return html.replace(/\{\{(.*?)\}\}/g, (_, key: string) => {
    const value = details?.[key]?.trim();
    if (!value) throw new Error(`Falta ${key} en legal_details.json (ver legal_details.example.json).`);
    return escape(value);
  });
}
