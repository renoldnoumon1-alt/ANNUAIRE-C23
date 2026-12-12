import { db } from "@/lib/supabase";
import RegisterForm from "@/components/RegisterForm";

export const dynamic = "force-dynamic";

export default async function Inscription() {
  const { data } = await db().from("commissariats").select("id,nom,departement,commune");
  const items = (data || []).sort(
    (a, b) => a.commune.localeCompare(b.commune, "fr") || a.nom.localeCompare(b.nom, "fr", { numeric: true })
  );
  return <RegisterForm items={items} />;
}
