import { db } from "@/lib/supabase";
import Directory from "@/components/Directory";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data, error } = await db()
    .from("commissariats")
    .select("id,nom,departement,commune,telephone,agents(id,nom,grade,telephone,statut)");
  if (error) return <p className="err">Erreur de chargement des données.</p>;

  const items = (data || [])
    .map((c) => ({
      ...c,
      agents: (c.agents || [])
        .filter((a) => a.statut === "valide")
        .sort((a, b) => a.nom.localeCompare(b.nom, "fr")),
    }))
    .sort(
      (a, b) =>
        a.commune.localeCompare(b.commune, "fr") ||
        a.nom.localeCompare(b.nom, "fr", { numeric: true })
    );
  return <Directory items={items} />;
}
