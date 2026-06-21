/**
 * `true` quando rodando num navegador comum (dev), `false` dentro do CEF do
 * FiveM — onde existe `window.invokeNative`. Usado para gatear o mock.
 * @returns {boolean}
 */
export default function isBrowser() {
  return typeof window !== "undefined" && !window.invokeNative;
}
