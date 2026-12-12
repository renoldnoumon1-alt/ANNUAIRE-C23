"use client";
import { useState } from "react";
import { report } from "@/app/actions";

export default function Directory({ items }) {
  const [q, setQ] = useState("");
  const [dep, setDep] = useState("");
  const deps = [...new Set(items.map((c) => c.departement))].sort((a, b) => a.localeCompare(b, "fr"));
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const list = items.filter(
    (c) => (!dep || c.departement === dep) && (!q || norm(c.nom + " " + c.commune).includes(norm(q)))
  );

  let last = "";
  return (
    <>
      <label htmlFor="q">Commissariat ou commune</label>
      <input id="q" type="search" placeholder="Ex. Parakou, Cotonou…" value={q} onChange={(e) => setQ(e.target.value)} />
      <label htmlFor="d">Département</label>
      <select id="d" value={dep} onChange={(e) => setDep(e.target.value)}>
        <option value="">Tous les départements</option>
        {deps.map((d) => <option key={d}>{d}</option>)}
      </select>
      <p className="mu">{list.length} commissariat(s), classés par ordre alphabétique.</p>

      {list.map((c) => {
        const letter = c.commune[0].toUpperCase();
        const head = letter !== last ? <div className="letter">{letter}</div> : null;
        last = letter;
        return (
          <div key={c.id}>
            {head}
            <div className="c">
              <h3>{c.nom}</h3>
              <div className="mu">{c.commune} · {c.departement}</div>
              {c.telephone && <div style={{ marginTop: 8 }}><a href={`tel:${c.telephone}`}>Standard : {c.telephone}</a></div>}
              {c.agents.length ? c.agents.map((a) => (
                <div className="ag" key={a.id}>
                  <div><b>{a.nom}</b><span className="mu">{a.grade}</span></div>
                  <div className="acts">
                    <a className="b" style={{ padding: "7px 10px", fontSize: ".85rem" }} href={`tel:${a.telephone}`}>📞 {a.telephone}</a>
                    <form action={report.bind(null, a.id)}><button className="r">Signaler</button></form>
                  </div>
                </div>
              )) : <div className="mu" style={{ marginTop: 8 }}>Aucun agent validé pour le moment.</div>}
            </div>
          </div>
        );
      })}
    </>
  );
}
