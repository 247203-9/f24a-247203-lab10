import Link from "next/link";
import { routes } from "../routes";

export default function RoutesPage() {
  return (
    <section className="panel">
      <p className="eyebrow">DAILY TIMETABLE</p>
      <h1>Bus Routes</h1>
      <p>Choose a route to see its departure details and seat price.</p>
      <ul className="route-list">
        {routes.map((route) => (
          <li key={route.id}>
            <Link className="route-link" href={`/routes/${route.id}`}>
              <span>
                <span className="route-name">Route {route.id}: {route.city}</span><br />
                <span className="route-meta">{route.time} · Rs. {route.price}</span>
              </span>
              <span className="route-arrow" aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
<p className="eyebrow">3 AVAILABLE ROUTES</p>

