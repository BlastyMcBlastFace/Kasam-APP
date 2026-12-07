// Frontend MVP integration snippet.
// Configure AI_ENDPOINT to the deployed Cloudflare Worker URL.
// Never put the OpenAI API key in this file.
const AI_ENDPOINT = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev";

async function requestKasamReflection({ note, scores, style }) {
  const res = await fetch(AI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ note, scores, style })
  });
  if (!res.ok) {
    let msg = "AI-stödet kunde inte svara. Försök igen senare.";
    try { const e = await res.json(); msg = e.error || msg; } catch {}
    throw new Error(msg);
  }
  return await res.json();
}

// Usage:
// const result = await requestKasamReflection({
//   note: document.querySelector("#daily-note").value,
//   scores: { meaningfulness: 4, comprehensibility: 5, manageability: 3 },
//   style: "balanced"
// });
// Render result.interpretation, result.perspectives, result.actions and result.closing_question.
// Send note only after explicit user action/consent.
