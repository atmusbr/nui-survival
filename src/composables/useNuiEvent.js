import { getCurrentInstance, onMounted, onUnmounted } from "vue";

/**
 * Registra handlers para mensagens NUI `{ Action, Payload }` (SendNUIMessage).
 * Vários handlers por Action (Set); um único listener global é anexado quando o
 * primeiro handler entra e removido quando o último sai. Dentro de um componente
 * o registro acontece no onMounted e a limpeza no onUnmounted; fora (sem
 * instância) registra na hora. Retorna a função de unregister.
 */
const handlers = new Map();
let listening = false;
let onMessage = null;

export function useNuiEvent(action, callback) {
  const instance = getCurrentInstance();

  const register = () => {
    if (!listening) {
      onMessage = (event) => {
        const { Action, Payload } = event.data ?? {};
        const list = handlers.get(Action);
        if (list?.size) list.forEach((cb) => cb(Payload));
      };
      window.addEventListener("message", onMessage);
      listening = true;
    }
    if (!handlers.has(action)) handlers.set(action, new Set());
    handlers.get(action).add(callback);
  };

  const unregister = () => {
    const list = handlers.get(action);
    if (list) {
      list.delete(callback);
      if (list.size === 0) handlers.delete(action);
    }
    if (listening && handlers.size === 0 && onMessage) {
      window.removeEventListener("message", onMessage);
      listening = false;
      onMessage = null;
    }
  };

  if (instance) {
    onMounted(register);
    onUnmounted(unregister);
  } else {
    register();
  }

  return unregister;
}
