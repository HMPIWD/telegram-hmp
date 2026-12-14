export interface HmpAiAuth {
  accessToken: string;
  supabaseUrl: string;
  supabaseKey: string;
}

declare global {
  interface Window {
    __HMP_AI_AUTH?: HmpAiAuth;
  }
}

let currentAuth: HmpAiAuth | undefined = typeof window !== 'undefined' ? window.__HMP_AI_AUTH : undefined;
const authListeners = new Set<() => void>();

function notifyAuthListeners() {
  authListeners.forEach((cb) => cb());
}

export function subscribeHmpAiAuth(cb: () => void): () => void {
  authListeners.add(cb);
  return () => authListeners.delete(cb);
}

if (typeof window !== 'undefined') {
  window.addEventListener('hmp-ai-auth', () => {
    if (window.__HMP_AI_AUTH) {
      currentAuth = window.__HMP_AI_AUTH.accessToken ? window.__HMP_AI_AUTH : undefined;
      notifyAuthListeners();
    }
  });

  window.addEventListener('message', (event) => {
    if (event.source !== window.parent) return;
    const data = event.data;
    if (data?.type === 'hmp-ai-auth' && typeof data.accessToken === 'string') {
      currentAuth = data.accessToken ? {
        accessToken: data.accessToken,
        supabaseUrl: data.supabaseUrl || 'https://rkjnztnepjfzmfwweeir.supabase.co',
        supabaseKey: data.supabaseKey || 'sb_publishable_6mExvA0fI3DsGLem9hyF8A_26Rt_Cc-',
      } : undefined;
      notifyAuthListeners();
    }
  });

  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: 'hmp-request-ai-auth' }, '*');
  }
}

export function getHmpAiAuth(): HmpAiAuth | undefined {
  if (typeof window !== 'undefined' && window.__HMP_AI_AUTH) {
    currentAuth = window.__HMP_AI_AUTH.accessToken ? window.__HMP_AI_AUTH : undefined;
  }
  return currentAuth?.accessToken ? currentAuth : undefined;
}