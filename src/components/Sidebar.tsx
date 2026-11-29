"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/i18n/config";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function Sidebar({ dict, locale }: Props) {
  const navItems = dict.nav.items;
  const [active, setActive] = useState<string>(navItems[0]?.id ?? "about");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navItems]);

  const name = dict.identity.name;

  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            {name.slice(0, 1)}
          </div>
          <div>
            <p className="brand-name">{name}</p>
            <p className="brand-role">{dict.brand.role}</p>
          </div>
        </div>

        <LanguageSwitcher current={locale} switchTo={dict.language.switchTo} />

        <nav aria-label={dict.nav.label} className="toc">
          <p className="toc-label">{dict.nav.toc}</p>
          <ul>
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`toc-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <span className="toc-index">{item.index}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-meta">
          <p>{dict.brand.location}</p>
          <a href={`mailto:${dict.identity.email}`}>{dict.identity.email}</a>
        </div>
      </div>
    </aside>
  );
}
