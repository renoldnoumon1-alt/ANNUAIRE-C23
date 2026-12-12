"use client";
import { useFormState } from "react-dom";
import { enter } from "../actions";

export default function Acces() {
  const [state, action] = useFormState(enter, {});
  return (
    <form action={action} className="c" style={{ marginTop: 16 }}>
      <h3>Accès réservé à la promotion C23</h3>
      <p className="mu">Entrez le code d’accès communiqué par l’administrateur.</p>
      <label htmlFor="code">Code d’accès</label>
      <input id="code" name="code" type="password" autoComplete="off" required />
      <div style={{ marginTop: 12 }}><button>Entrer</button></div>
      {state?.error && <div className="err">{state.error}</div>}
    </form>
  );
  }
