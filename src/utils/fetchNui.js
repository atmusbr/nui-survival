/**
 * Chamada NUI via `fetch`. Monta `https://<resource>/<method>` (POST JSON). O
 * resource é o argumento `resource` quando passado (ex.: "vrp" para Theme),
 * senão o resource pai do FiveM (`GetParentResourceName`) ou "nui-fallback".
 * Lança em status != 2xx; devolve o JSON da resposta.
 * @param {string} method
 * @param {object} [data]
 * @param {string} [resource]
 * @returns {Promise<any>}
 */
export default async function fetchNui(method, data = {}, resource) {
  const res =
    resource ??
    (typeof GetParentResourceName === "function"
      ? GetParentResourceName()
      : "nui-fallback");

  const response = await fetch(`https://${res}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data ?? {}),
  });

  if (!response.ok)
    throw new Error(`HTTP error on ${method}: ${response.status}`);

  return response.json();
}
