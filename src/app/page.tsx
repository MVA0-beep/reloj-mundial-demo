import WorldClock from "@/components/WorldClock";

export default function Home() {
  return (
    <main className="observatory">
      <header className="page-header">
        <h1>Reloj mundial</h1>
        <p>Tres ciudades. Un mismo instante.</p>
      </header>
      <WorldClock />
      <footer className="page-footer">
        <span className="footer-star" aria-hidden="true">✦</span>
        <p>La hora se actualiza cada segundo</p>
        <span className="footer-note">Un pequeño observatorio del tiempo.</span>
      </footer>
      <noscript>Activa JavaScript para ver la hora actual de las tres ciudades.</noscript>
    </main>
  );
}
