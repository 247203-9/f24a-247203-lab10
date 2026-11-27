import Link from "next/link";

export default function Home() {
  return (
    <section className="welcome">
      <p className="eyebrow">CITY STAND BUS OFFICE</p>
      <h1>Welcome to the City Stand Bus Office</h1>
      <p>Check today’s bus routes, departure times, and seat prices.</p>
      <Link className="button" href="/routes">Explore Available Bus Routes →</Link>
    </section>
  );
}
