const API_BASE = "http://127.0.0.1:5000";

  export async function apiGet(path) {
  const res = await fetch(API_BASE + path);

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status} ${res.statusText} on 
${path}${text ? " - " + text : ""}`);
  }

  return res.json();
}

// --- SCORES ---
export async function fetchScores() {
  return apiGet("/api/scores");
}
export async function getScores() {
  return fetchScores();
}

// --- TRANSFERTS ---
export async function fetchTransferts() {
  return apiGet("/api/transferts");
}
export async function getTransferts() {
  return fetchTransferts();
}

// --- ACTUS ---
export async function getActus() {
  return apiGet("/api/actus");
}
