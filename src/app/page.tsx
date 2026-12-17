import { MediaSlot } from "@/components/media-slot";
import { BotIcon } from "@/components/pixel-icons";
import { XLink } from "@/components/x-link";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        {site.skipLinkLabel}
      </a>

      <header className="topbar">
        <div className="wrap">
          <a
            className="brand cta"
            href={site.headerCta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{site.headerCta.label}</span>
            <BotIcon />
          </a>
          <XLink label={site.xHandle} />
        </div>
      </header>

      <main id="top">
        <section className="hero wrap" aria-labelledby="hero-name">
          <h1 id="hero-name">{site.heroTitle}</h1>
          <p className="lede">{site.heroLede.text}</p>
        </section>

        <section className="wrap" id="main" aria-labelledby="projects-title">
          <h2 className="projects-title" id="projects-title">
            {site.projectsLabel}
          </h2>

          {projects.map((project, i) => {
            const landscape = project.orientation === "landscape";
            const titleId = `p${i + 1}-title`;
            return (
              <article className="project" aria-labelledby={titleId} key={project.slug}>
                <div className="project-intro">
                  <p className="eyebrow">{project.eyebrow}</p>
                  <h3 id={titleId}>{project.name}</h3>
                  <p className="project-desc">{project.description.text}</p>
                </div>

                <div className={landscape ? "stage landscape" : "stage"}>
                  <div className={landscape ? "phone-landscape" : "phone"}>
                    <div className="phone-screen">
                      <MediaSlot media={project.demo} play />
                    </div>
                  </div>
                </div>

                <div className={landscape ? "shots shots-landscape" : "shots shots-portrait"}>
                  <ul className="shots-row">
                    {project.shots.map((shot, j) => (
                      <li className="shot" key={j}>
                        <div className="shot-media">
                          <MediaSlot
                            media={shot.media}
                            sizes={landscape ? "(max-width: 767px) 272px, 33vw" : "(max-width: 767px) 150px, 220px"}
                          />
                        </div>
                        {shot.tag && <span className="tag">{shot.tag}</span>}
                      </li>
                    ))}
                  </ul>
                  {project.shotsCaption && (
                  <p className="shots-caption">{project.shotsCaption.text}</p>
                )}
                </div>

                {project.links && (
                  <p className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                )}
              </article>
            );
          })}
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <a
            className="footer-link"
            href={site.footerGithub.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.footerGithub.label}
          </a>
          <XLink label={site.footerXLabel} />
        </div>
      </footer>
    </>
  );
}
