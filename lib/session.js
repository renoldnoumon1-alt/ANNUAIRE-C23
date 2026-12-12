const enc = new TextEncoder();

async function hmac(payload) {
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(process.env.SESSION_SECRET || ""),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const buf = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sign(role) {
  const exp = Date.now() + 30 * 24 * 3600 * 1000;
  const p = `${role}.${exp}`;
  return `${p}.${await hmac(p)}`;
}

export async function verify(token) {
  if (!token || !process.env.SESSION_SECRET) return null;
  const [role, exp, sig] = token.split(".");
  if (!role || !exp || !sig || Date.now() > Number(exp)) return null;
  const good = await hmac(`${role}.${exp}`);
  if (good.length !== sig.length) return null;
  let diff = 0;
  for (let i = 0; i < good.length; i++) diff |= good.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0 ? role : null;
    }
