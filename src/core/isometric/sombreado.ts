/* ───────────────────────────────────────────────────────── helpers ── */
/** Convierte #RRGGBB o #RGB en { r,g,b } 0-255. */
function hexToRgb(hex: string) {
    const clean = hex.replace("#", "");
    const len   = clean.length === 3 ? 1 : 2;
    const num   = (i: number) => parseInt(
      clean.substring(i * len, i * len + len).repeat(len === 1 ? 2 : 1), 16);
    return { r: num(0), g: num(1), b: num(2) };
  }
  
  /** Convierte { r,g,b } 0-255 en HSL (0-360, 0-1, 0-1). */
  function rgbToHsl({ r, g, b }: { r: number; g: number; b: number }) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const l   = (max + min) / 2;
    if (max === min) return { h: 0, s: 0, l };
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = (
      max === r ? (g - b) / d + (g < b ? 6 : 0) :
      max === g ? (b - r) / d + 2 :
                  (r - g) / d + 4
    ) * 60;
    return { h, s, l };
  }
  
  /** Convierte HSL (0-360, 0-1, 0-1) en #RRGGBB. */
  function hslToHex({ h, s, l }: { h: number; s: number; l: number }) {
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const a = s * Math.min(l, 1 - l);
      const c = l - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
      return Math.round(c * 255);
    };
    const rgb = [f(0), f(8), f(4)];
    return (
      "#" +
      rgb
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()
    );
  }
  
  /** Devuelve tonos aclarados/oscurecidos (Δl es –1…1). */
  export function tone(hex: string, deltaL: number) {
    const hsl = rgbToHsl(hexToRgb(hex));
    return hslToHex({ ...hsl, l: Math.min(1, Math.max(0, hsl.l + deltaL)) });
  }
  
  /* ────────────────────────────────── wrapper que calcula las sombras ── */
  type ShadeConfig = { top: number; left: number; right: number };