import Link from "next/link";

export default function NotFound() {
  return (
    <section className="panel">
      <p className="eyebrow">ROUTE NOT AVAILABLE</p>
      <h1>Route not found</h1>
      <p>
        The route you requested does not exist.
        Please choose an available bus route.
      </p>
      <Link className="button" href="/routes">
        View available routes
      </Link>
    </section>
  );
}