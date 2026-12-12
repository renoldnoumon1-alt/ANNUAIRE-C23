"use client";
import { useState } from "react";
import { useFormState } from "react-dom";
import { register } from "@/app/actions";

export default function RegisterForm({ items }) {
  const [state, action] = useFormState(register, {});
  const deps = [...new Set(items.map((c) => c.departement))].sort((a, b) => a.localeCompare(b, "fr"));
  const [dep, setDep] = useState(deps[0] || "");
  const opts = items.filter((c) => c.departement === dep);

  return (
    <form action={action} className="c">
      <label htmlFor="nom">Nom et prénoms</label>
      <input id="nom" name="nom" required />
      <label htmlFor="grade">Grade</label>
      <input id="grade" name="grade" placeholder="Ex. Inspecteur, Brigadier…" required />
      <label htmlFor="tel">Numéro de téléphone (professionnel de préférence)</label>
      <input id="tel" name="telephone" type="tel" inputMode="tel" placeholder="01 XX XX XX XX" required />
      <label htmlFor="dep">Département</label>
      <select id="dep" value={dep} onChange={(e) => setDep(e.target.value)}>
        {deps.map((d) => <option key={d}>{d}</option>)}
      </select>
      <label htmlFor="cid">Commissariat</label>
      <select id="cid" name="commissariat_id" required>
        {opts.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
      </select>
      <div className="chk">
        <input type="checkbox" id="consent" name="consent" />
        <label htmlFor="consent" style={{ margin: 0 }}>
          Je consens à ce que mon nom et mon numéro soient visibles par les membres de la promotion C23 sur cet annuaire.
        </label>
      </div>
      <div style={{ marginTop: 14 }}><button>Envoyer ma demande</button></div>
      {state?.error && <div className="err">{state.error}</div>}
      {state?.ok && <div className="ok">{state.ok}</div>}
      <p className="mu">Votre profil n’apparaît qu’après validation par l’administrateur.</p>
    </form>
  );
    }
