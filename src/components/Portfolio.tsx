// import { connection } from "next/server";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { Sidebar } from "@/components/Sidebar";
import CopyrightYear from "./CopyrightYear";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export async function Portfolio({ dict, locale }: Props) {
  // 开启 SSR：等待真实请求后再渲染页面主体
  // await connection();

  const name = dict.identity.name;

  return (
    <div className="page-shell">
      <Sidebar dict={dict} locale={locale} />

      <main className="content">
        <section id="about" className="section">
          <header className="section-header">
            <p className="section-kicker">{dict.hero.kicker}</p>
            <h1 className="hero-title">
              {dict.hero.greeting}
              <span className="accent">{name}</span>
            </h1>
            <p className="hero-subtitle">{dict.hero.subtitle}</p>
          </header>

          <div className="card intro-card">
            {dict.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 16)} className="body-text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="skill-grid">
            {dict.about.skills.map((group) => (
              <div key={group.category} className="card skill-card">
                <h3 className="card-title">{group.category}</h3>
                <ul className="chip-list">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="resume" className="section">
          <header className="section-header">
            <p className="section-kicker">{dict.resume.kicker}</p>
            <h2 className="section-title">{dict.resume.title}</h2>
          </header>

          <a
            className="work-link"
            href={dict.resume.url}
            download={dict.resume.name}
          >
            {dict.resume.tips}
          </a>
        </section>

        <section id="works" className="section">
          <header className="section-header">
            <p className="section-kicker">{dict.works.kicker}</p>
            <h2 className="section-title">{dict.works.title}</h2>
            <p className="section-desc">{dict.works.desc}</p>
          </header>

          <div className="works-grid">
            {dict.works.items.map((project) => (
              <article key={project.title} className="card work-card">
                <h3 className="work-title">{project.title}</h3>
                <p className="body-text">{project.description}</p>
                <ul className="chip-list">
                  {project.tech.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between">
                  {project.github && (
                    <a
                      className="work-link"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github
                      <span aria-hidden="true"> →</span>
                    </a>
                  )}

                  <a
                    className="work-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {dict.works.viewProject}
                    <span aria-hidden="true"> →</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <div>
            <p className="footer-title">{dict.footer.title}</p>
            <p className="muted">{dict.footer.desc}</p>
          </div>
          <ul className="contact-list">
            {dict.footer.contacts.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="contact-label">{item.label}</span>
                  <span>{item.value}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="footer-copy">
            © <CopyrightYear /> {name}. {dict.footer.copy}
          </p>
        </footer>
      </main>
    </div>
  );
}
