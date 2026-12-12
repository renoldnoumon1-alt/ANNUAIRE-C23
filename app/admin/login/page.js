"use client";
import { useFormState } from "react-dom";
import { adminLogin } from "../../actions";

export default function AdminLogin() {
  const [state, action] = useFormState(adminLogin, {});
  return (
    <form action={action} className="c">
      <h3>Espace administrateur</h3>
      <label htmlFor="pw">Mot de passe</label>
      <input id="pw" name="password" type="password" required />
      <div style={{ marginTop: 12 }}><button>Se connecter</button></div>
      {state?.error && <div className="err">{state.error}</div>}
    </form>
  );
}
