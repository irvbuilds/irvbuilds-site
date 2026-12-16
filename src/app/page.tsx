import Image from "next/image";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header>
        <h1>{site.name}</h1>
        <p>{site.tagline}</p>
        <p>{site.aboutPlaceholder}</p>
      </header>

      <main id="main">
        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.slug}>
                <article aria-labelledby={`project-${project.slug}`}>
                  {project.media.kind === "image" ? (
                    <Image
                      src={project.media.src}
                      alt={project.media.alt}
                      width={project.media.width}
                      height={project.media.height}
                    />
                  ) : (
                    <div
                      className="media-placeholder"
                      role="img"
                      aria-label={`${project.name} media placeholder`}
                    >
                      Media coming soon
                    </div>
                  )}
                  <h3 id={`project-${project.slug}`}>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.links?.map((link) => (
                    <p key={link.href}>
                      <a href={link.href} rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </p>
                  ))}
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p>
          Find me on X:{" "}
          <a href={site.xUrl} rel="me noopener noreferrer">
            {site.xHandle}
          </a>
        </p>
      </footer>
    </>
  );
}
