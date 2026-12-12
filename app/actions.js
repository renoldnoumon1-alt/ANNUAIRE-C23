"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sign, verify } from "@/lib/session";
import { db } from "@/lib/supabase";

const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

async function role() {
  return verify(cookies().get("session")?.value);
}
async function needMember() {
  if (!(await role())) throw new Error("Non autorisé");
}
async function needAdmin() {
  if ((await role()) !== "admin") throw new Error("Non autorisé");
}
const clean = (v) => String(v || "").replace(/[<>]/g, "").trim();

/* ---------- Accès ---------- */
export async function enter(_, fd) {
  const code = String(fd.get("code") || "").trim();
  if (!process.env.C23_ACCESS_CODE || code !== process.env.C23_ACCESS_CODE) {
    return { error: "Code incorrect." };
  }
  cookies().set("session", await sign("member"), cookieOpts);
  redirect("/");
}

export async function adminLogin(_, fd) {
  const pw = String(fd.get("password") || "");
  if (!process.env.ADMIN_PASSWORD || pw !== process.env.ADMIN_PASSWORD) {
    return { error: "Mot de passe incorrect." };
  }
  cookies().set("session", await sign("admin"), cookieOpts);
  redirect("/admin");
}

export async function logout() {
  cookies().delete("session");
  redirect("/acces");
}

/* ---------- Inscription (membres C23) ---------- */
export async function register(_, fd) {
  await needMember();
  const nom = clean(fd.get("nom"));
  const grade = clean(fd.get("grade"));
  const tel = clean(fd.get("telephone"));
  const cid = Number(fd.get("commissariat_id"));
  const digits = tel.replace(/\D/g, "");

  if (!nom || !grade || !tel || !cid) return { error: "Veuillez remplir tous les champs." };
  if (digits.length < 8 || digits.length > 13) return { error: "Numéro de téléphone invalide." };
  if (fd.get("consent") !== "on") return { error: "Le consentement est obligatoire." };

  const { error } = await db()
    .from("agents")
    .insert({ nom, grade, telephone: tel, commissariat_id: cid });
  if (error) {
    return { error: error.code === "23505" ? "Ce numéro est déjà enregistré." : "Erreur, réessayez." };
  }
  revalidatePath("/admin");
  return { ok: "Demande envoyée. Elle apparaîtra après validation par l’administrateur." };
}

export async function report(id) {
  await needMember();
  const sb = db();
  const { data } = await sb.from("agents").select("signalements").eq("id", id).single();
  await sb.from("agents").update({ signalements: (data?.signalements || 0) + 1 }).eq("id", id);
  revalidatePath("/admin");
}

/* ---------- Administration (vous seul) ---------- */
export async function approve(id) {
  await needAdmin();
  await db().from("agents").update({ statut: "valide" }).eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function remove(id) {
  await needAdmin();
  await db().from("agents").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function clearReports(id) {
  await needAdmin();
  await db().from("agents").update({ signalements: 0 }).eq("id", id);
  revalidatePath("/admin");
}

export async function addCommissariat(_, fd) {
  await needAdmin();
  const nom = clean(fd.get("nom"));
  const departement = clean(fd.get("departement"));
  const commune = clean(fd.get("commune"));
  const telephone = clean(fd.get("telephone")) || null;
  if (!nom || !departement || !commune) return { error: "Nom, département et commune requis." };
  const { error } = await db().from("commissariats").insert({ nom, departement, commune, telephone });
  if (error) return { error: error.code === "23505" ? "Ce commissariat existe déjà." : "Erreur, réessayez." };
  revalidatePath("/");
  revalidatePath("/inscription");
  return { ok: "Commissariat ajouté." };
                }
