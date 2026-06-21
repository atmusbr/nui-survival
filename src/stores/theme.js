import { ref } from "vue";

/**
 * Estado de tema derivado do `registerTheme`. `ref({})` é deep-reactive, então
 * mutar `theme.value.grayscale` (ou qualquer variável declarada via `variable`
 * na config) dispara render. Substitui o antigo store Pinia: display/title/etc
 * agora são refs locais do App; aqui fica só o que o tema produz.
 */
export const theme = ref({ grayscale: false });
