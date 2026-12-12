import { db } from "@/lib/supabase";
import { approve, remove, clearReports } from "../actions";
import AddCommissariat from "@/components/AddCommissariat";

export const dynamic = "force-dynamic";

export default async function Admin() {
  const { data } = await db()
    .from("agents")
    .select("id,nom,grade,telephone,statut,signalements,created_at,commissariats(nom,commune)")
    .order("created_at");
  const agents = data || [];
  const pending = agents.filter((a) => a.statut === "en_attente");
  const flagged = agents.filter((a) => a.signalements > 0);
  const valid = agents.filter((a) => a.statut === "valide").sort((a, b) => a.nom.localeCompare(b.nom, "fr"));

  const Info = ({ a }) => (
    <div>
      <b>{a.nom}</b>
      <span className="mu">{a.grade} · {a.telephone}<br />{a.commissariats?.nom} ({a.commissariats?.commune})</span>
    </div>
  );

  return (
    <>
      <h3>Inscriptions en attente ({pending.length})</h3>
      {pending.length === 0 && <p className="mu">Aucune demande en attente.</p>}
      {pending.map((a) => (
        <div className="c" key={a.id}>
          <Info a={a} />
          <div className="acts" style={{ marginTop: 10 }}>
            <form action={approve.bind(null, a.id)}><button>✔ Valider</button></form>
            <form action={remove.bind(null, a.id)}><button className="r">✖ Refuser</button></form>
          </div>
        </div>
      ))}

      <h3>Numéros signalés ({flagged.length})</h3>
      {flagged.length === 0 && <p className="mu">Aucun signalement.</p>}
      {flagged.map((a) => (
        <div className="c" key={a.id}>
          <Info a={a} />
          <p className="mu">{a.signalements} signalement(s)</p>
          <div className="acts">
            <form action={remove.bind(null, a.id)}><button className="r">Retirer le profil</button></form>
            <form action={clearReports.bind(null, a.id)}><button className="s">Ignorer</button></form>
          </div>
        </div>
      ))}

      <AddCommissariat />

      <h3>Agents validés ({valid.length})</h3>
      {valid.map((a) => (
        <div className="c" key={a.id}>
          <Info a={a} />
          <form action={remove.bind(null, a.id)} style={{ marginTop: 10 }}><button className="r">Retirer</button></form>
        </div>
      ))}
    </>
  );
}
