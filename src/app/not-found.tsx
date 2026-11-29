import Link from "next/link";
import { locales } from "@/i18n/config";

export default function NotFound() {
  return (
    <div className="not-found">
      <p className="section-kicker">404</p>
      <h1 className="section-title">Page not found</h1>
      <p className="section-desc">页面不存在 / The page you requested was not found.</p>
      <p>
        <Link className="work-link" href={`/${locales[0]}`}>
          ← Home
        </Link>
      </p>
    </div>
  );
}
