"use client";
import { useFormState } from "react-dom";
import { addCommissariat } from "@/app/actions";

const DEPTS = ["Alibori","Atacora","Atlantique","Borgou","Collines","Couffo","Donga","Littoral","Mono","Ouémé","Plateau","Zou"];

export default function AddCommissariat() {
  const [state, action] = useFormState(addCommissariat, {});
  return (
    <form action={action} className="c">
      <h3>Ajouter un commissariat</h3>
      <label htmlFor="n">Nom</label>
      <input id="n" name="nom" placeholder="Commissariat de l’arrondissement de …" required />
      <div className="row">
        <div><label htmlFor="d">Département</label>
          <select id="d" name="departement">{DEPTS.map((d) => <option key={d}>{d}</option>)}</select></div>
        <div><label htmlFor="m">Commune</label><input id="m" name="commune" required /></div>
      </div>
      <label htmlFor="t">Téléphone du standard (facultatif)</label>
      <input id="t" name="telephone" type="tel" />
      <div style={{ marginTop: 12 }}><button>Ajouter</button></div>
      {state?.error && <div className="err">{state.error}</div>}
      {state?.ok && <div className="ok">{state.ok}</div>}
    </form>
  );
    }
