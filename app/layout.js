import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "City Stand Bus Office",
  description: "Bus routes, departure times, and seat prices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/">City Stand Bus Office</Link>
            <Link className="header-link" href="/routes">Bus routes</Link>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">Roll Number: 247203</footer>
      </body>
    </html>
  );
}
