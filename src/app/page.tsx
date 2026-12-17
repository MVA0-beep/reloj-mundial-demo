import WorldClock from "@/components/WorldClock";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-12 px-6 py-16">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Reloj mundial</h1>
        <p className="mt-3 opacity-60">New York · París · Seúl</p>
      </header>
      <WorldClock />
    </main>
  );
}
