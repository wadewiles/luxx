const CONFIG = {
  appId: "33kakrqYqD3FzqivXmLbE",
};

// ============================================================
// ADD THESE HELPER FUNCTIONS FOR OAuth 2.0 PKCE
// ============================================================
function generateCodeVerifier() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return base64URLEncode(array);
}

function base64URLEncode(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

async function generateCodeChallenge(verifier) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return base64URLEncode(digest);
}

const pages = {
  dashboard: `
        <div class="relative w-full h-full bg-[#05070a] overflow-hidden">
            <div class="absolute top-0 left-0 w-full  bg-[#05070a] z-50"></div>
            
            <div style="position: absolute; top: -60px; left: 0; width: 100%; height: calc(100% - 30px);">
                <iframe 
                    src="https://dbot.deriv.com/#bot_builder" 
                    class="w-full h-full border-none shadow-2xl"
                    style="filter: contrast(1.1) brightness(0.9) saturate(0.8);">
                </iframe>
            </div>

            <div class="absolute bottom-6 right-6 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl z-50">
                <div class="text-[10px] text-slate-500 mb-2 uppercase tracking-widest">Bot Monitor</div>
                <div class="flex gap-4">
                    <div class="text-xs"><span class="text-slate-500">W:</span> <span class="text-green-500">0</span></div>
                    <div class="text-xs"><span class="text-slate-500">L:</span> <span class="text-red-500">0</span></div>
                </div>
            </div>
        </div>
    `,

  ai: `
        <div class="flex items-center justify-center h-full p-10">
            <div class="w-full max-w-2xl bg-[#0d1117] border border-white/5 rounded-3xl p-8 shadow-2xl">
                <div class="h-64 overflow-y-auto mb-6 space-y-4 font-mono text-sm" id="ai-chat">
                    <div class="text-green-500">[SYSTEM]: Initializing Lupez-AI Neural Link...</div>
                    <div class="text-slate-400">Welcome, Developer. I am scanning V75 and V100 index clusters. Ready for commands.</div>
                </div>
                <div class="relative">
                    <input type="text" placeholder="TYPE COMMAND..." class="w-full bg-black/50 border border-white/10 rounded-lg p-4 font-mono text-xs text-green-500 outline-none focus:border-green-500/50">
                </div>
            </div>
        </div>
    `,

  deposit: `<div class="flex items-center justify-center h-full"><h2 class="text-4xl font-black italic opacity-10 uppercase tracking-[1em]">Secure Vault</h2></div>`,

  login: `<div class="flex items-center justify-center h-full font-mono text-xs uppercase tracking-widest">Establishing Encrypted Handshake...</div>`
};

// ============================================================
// REPLACED: Correct OAuth 2.0 login function
// ============================================================
async function loginWithDeriv() {
  const clientId = "33kakrqYqD3FzqivXmLbE"; // Your App ID
  const redirectUri = "https://sandlot-fleshy-praying.ngrok-free.dev/callback.html"; // Fixed double https://

  // Generate PKCE values
  const codeVerifier = generateCodeVerifier();
  localStorage.setItem("code_verifier", codeVerifier);
  
  const codeChallenge = await generateCodeChallenge(codeVerifier);
  
  const state = generateCodeVerifier();
  localStorage.setItem("oauth_state", state);

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "trade",
    state: state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256"
  });

  const url = `https://oauth.deriv.com/oauth2/authorize?${params.toString()}`;
  window.location.href = url;
}

function showPage(pageId) {
  const container = document.getElementById('view-container');
  container.innerHTML = pages[pageId];
  
  document.querySelectorAll('.nav-item').forEach(link => {
    link.classList.remove('text-green-500', 'bg-white/5');
    if (link.getAttribute('onclick').includes(pageId)) {
      link.classList.add('text-green-500', 'bg-white/5');
    }
  });
}

window.onload = () => showPage('dashboard');