import fetchNui from "@utils/fetchNui";
import colors from "@utils/colors";
import { theme as themeState } from "@stores/theme";

/**
 * Busca o tema ("Theme" no resource "vrp") e aplica variáveis CSS no elemento
 * raiz, dirigido por uma config por chave:
 *   { main: { rgb, fromTo, hover, grayscaleCheck, variable, default }, ... }
 * Cada entry traz seu `default`, usado quando o fetch falha ou a chave não vem
 * no tema. Deriva --from/--to do matiz da cor principal, --mainHover (escurecido
 * 20%) e marca grayscale quando a saturação é 0. Cores específicas do script
 * (scripts[resource]) têm prioridade.
 */
export default async function registerTheme(config) {
  let theme;
  try {
    theme = await fetchNui("Theme", {}, "vrp");
  } catch {
    theme = null;
  }

  if (!theme) {
    theme = {
      main: "#5865f2",
      mainText: "#ffffff",
      ...Object.fromEntries(
        Object.entries(config).map(([key, entry]) => [key, entry.default]),
      ),
    };
  }

  const baseTo = colors.rgbToHsl(31, 6, 3);
  const baseFrom = colors.rgbToHsl(18, 4, 2);

  const resource =
    typeof GetParentResourceName === "function"
      ? GetParentResourceName()
      : "nui-fallback";

  const getValue = (obj, path) =>
    path.reduce(
      (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
      obj,
    );

  const setVar = (name, { r, g, b }) =>
    document.documentElement.style.setProperty(name, `${r} ${g} ${b}`);

  for (const key in config) {
    const entry = config[key];
    if (!entry) continue;

    const path = key.split("-");
    let value = getValue(theme, path);

    if (entry.rgb && path[0] && theme.scripts?.[resource]?.[path[0]]) {
      const scoped = getValue(theme.scripts[resource], path);
      if (typeof scoped === "string") value = scoped;
    }

    if (value == null || value === "") value = entry.default;
    if (entry.variable) themeState.value[entry.variable] = value;
    if (typeof value !== "string") continue;

    const rgb = colors.hexToRgb(value);
    if (!rgb) continue;
    const hsl = colors.rgbToHsl(rgb.r, rgb.g, rgb.b);

    if (entry.rgb) setVar(`--${key}`, rgb);

    if (entry.fromTo) {
      const from = colors.hslToRgb(
        hsl.h,
        hsl.s === 0 ? hsl.s : baseFrom.s,
        baseFrom.l,
      );
      const to = colors.hslToRgb(
        hsl.h,
        hsl.s === 0 ? hsl.s : baseTo.s,
        baseTo.l,
      );
      setVar("--from", from);
      setVar("--to", to);
    }

    if (entry.grayscaleCheck && hsl.s === 0) themeState.value.grayscale = true;

    if (entry.hover) {
      const hover = colors.darken(rgb.r, rgb.g, rgb.b, 20);
      if (hover) setVar(`--${key}Hover`, hover);
    }
  }
}
