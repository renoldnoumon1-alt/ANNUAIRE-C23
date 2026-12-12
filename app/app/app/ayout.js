import "./globals.css";
import Link from "next/link";
import { cookies } from "next/headers";
import { verify } from "@/lib/session";
import { logout } from "./actions";

export const metadata = {
  title: "Annuaire des commissariats – Promotion C23",
  description: "Annuaire privé des contacts de la Police républicaine du Bénin, réservé à la promotion C23.",
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }) {
  const role = await verify(cookies().get("session")?.value);
  return (
    <html lang="fr">
      <body>
        <div className="w">
          <h1>🇧🇯 Annuaire des commissariats</h1>
          <p className="sub">Police républicaine du Bénin · Promotion C23 (accès privé)</p>
          <div className="urg">Urgence : appelez le <a href="tel:117">117</a></div>
          {role && (
            <nav>
              <Link href="/">Rechercher</Link>
              <Link href="/inscription">S’inscrire</Link>
              <Link href="/admin">Admin</Link>
              <form action={logout} style={{ flex: 1, display: "flex" }}>
                <button className="s" style={{ flex: 1 }}>Sortir</button>
              </form>
            </nav>
          )}
          {children}
        </div>
      </body>
    </html>
  );
    }
