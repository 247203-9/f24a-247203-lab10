import Link from "next/link";
import { notFound } from "next/navigation";
import { routes } from "../../routes";

export default async function RoutePage({ params }) {
  const { id } = await params;
  const route = routes.find((item) => item.id === Number(id));

  if (!route) {
    notFound();
  }

  return (
    <section className="panel">
      <p className="eyebrow">ROUTE DETAILS</p>
      <p>Please arrive 15 minutes before departure.</p>
      <div className="detail-grid">
        <div className="detail-item"><span>Destination</span><strong>{route.city}</strong></div>
        <div className="detail-item"><span>Departure</span><strong>{route.time}</strong></div>
        <div className="detail-item"><span>Seat price</span><strong>Rs. {route.price}</strong></div>
      </div>
      <Link className="back-link" href="/routes">← Back to routes</Link>
    </section>
  );
}
