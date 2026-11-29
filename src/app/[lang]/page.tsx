import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { Portfolio } from "@/components/Portfolio";

function PortfolioFallback({ dict }: { dict: Dictionary }) {
  return (
    <div className="page-shell" aria-busy="true">
      <div className="sidebar">
        <div className="sidebar-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              ·
            </div>
            <div>
              <p className="brand-name">{dict.brand.loading}</p>
              <p className="brand-role">{dict.brand.loadingSub}</p>
            </div>
          </div>
        </div>
      </div>
      <main className="content">
        <div className="card loading-card">{dict.brand.loadingBody}</div>
      </main>
    </div>
  );
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <Suspense fallback={<PortfolioFallback dict={dict} />}>
      <Portfolio dict={dict} locale={locale} />
    </Suspense>
  );
}
