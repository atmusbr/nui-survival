/** Conversões de cor usadas por registerTheme (hex→rgb, rgb→hsl, hsl→rgb,
 *  escurecer/clarear). */
export default {
  hexToRgb(hex) {
    if ("#" === hex[0]) hex = hex.substring(1, hex.length);
    if (hex.length > 6) hex = hex.substring(0, 6);
    if (3 === hex.length)
      hex = ""
        .concat(hex[0])
        .concat(hex[0])
        .concat(hex[1])
        .concat(hex[1])
        .concat(hex[2])
        .concat(hex[2]);
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return m
      ? {
          r: parseInt(m[1], 16),
          g: parseInt(m[2], 16),
          b: parseInt(m[3], 16),
        }
      : null;
  },

  rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const min = Math.min(r, g, b),
      max = Math.max(r, g, b),
      delta = max - min;
    let h = 0,
      l = 0;
    h =
      0 == delta
        ? 0
        : max == r
          ? ((g - b) / delta) % 6
          : max == g
            ? (b - r) / delta + 2
            : (r - g) / delta + 4;
    (h *= 60) < 0 && (h += 360);
    l = (max + min) / 2;
    return {
      h,
      s: 100 * +(0 == delta ? 0 : delta / (1 - Math.abs(2 * l - 1))),
      l: (l = 100 * +l),
    };
  },

  hslToRgb(h, s, l) {
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s,
      x = c * (1 - Math.abs(((h / 60) % 2) - 1)),
      m = l - c / 2;
    let r = 0,
      g = 0,
      b = 0;
    0 <= h && h < 60
      ? ((r = c), (g = x), (b = 0))
      : 60 <= h && h < 120
        ? ((r = x), (g = c), (b = 0))
        : 120 <= h && h < 180
          ? ((r = 0), (g = c), (b = x))
          : 180 <= h && h < 240
            ? ((r = 0), (g = x), (b = c))
            : 240 <= h && h < 300
              ? ((r = x), (g = 0), (b = c))
              : 300 <= h && h < 360 && ((r = c), (g = 0), (b = x));
    return {
      r: Math.round(255 * (r + m)),
      g: Math.round(255 * (g + m)),
      b: Math.round(255 * (b + m)),
    };
  },

  /** Escurece (factor% mais escuro). */
  darken(r, g, b, percent) {
    const o = 1 - percent / 100;
    const clamp = (v) => Math.max(0, Math.min(255, Math.floor(v * o)));
    return { r: clamp(r), g: clamp(g), b: clamp(b) };
  },

  /** Clareia (factor% em direção ao branco). */
  lighten(r, g, b, percent) {
    const o = percent / 100;
    const clamp = (v) =>
      Math.max(0, Math.min(255, Math.floor(v + (255 - v) * o)));
    return { r: clamp(r), g: clamp(g), b: clamp(b) };
  },
};
