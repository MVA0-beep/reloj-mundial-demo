import WorldClock from "@/components/WorldClock";

export default function Home() {
  return (
    <main className="observatory">
      <header className="page-header">
        <h1>Reloj mundial</h1>
        <p>Hora actual en Nueva York, París y Seúl.</p>
      </header>
      <WorldClock />
      <noscript>Activa JavaScript para ver la hora actual de las tres ciudades.</noscript>
    </main>
  );
}
