import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Network,
  Database,
  Layers,
  Server,
  BrainCircuit,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import { expertise, owner, projects, studies } from "./content";
import { Actions } from "./actions";
import { HeroArt } from "./hero-art";
export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", type: "website" },
};
const icons = [Workflow, Server, Database, Layers, BrainCircuit, Network];
export default function Home() {
  return (
    <main id="main">
      <link
        rel="preload"
        as="image"
        href="/network-small.webp"
        media="(max-width: 720px)"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: owner.name,
            sameAs: [owner.github, owner.linkedin],
            description:
              "Computer Engineering student interested in applied AI and machine learning.",
          }),
        }}
      />
      <section id="home" className="wrap hero">
        <div className="intro">
          <div className="label">Applied AI &amp; Machine Learning</div>
          <h1>
            Engineering Intelligence.
            <br />
            <em>Building Systems.</em>
          </h1>
          <p>
            I’m <strong>{owner.name}</strong>, a Computer Engineering student
            building practical machine learning applications, AI tools and
            reliable software systems.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore Projects
              <ArrowDown />
            </a>
            <a className="btn" href={owner.github}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56v-2.2c-3.35.74-4.05-1.4-4.05-1.4-.55-1.4-1.33-1.77-1.33-1.77-1.1-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.08 1.84 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.19 0 0 1.01-.32 3.31 1.23a11.5 11.5 0 0 1 6.02 0c2.3-1.55 3.31-1.23 3.31-1.23.66 1.66.24 2.88.12 3.19.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.44.38.82 1.11.82 2.24v3.25c0 .31.22.67.83.56A11.7 11.7 0 0 0 12 .6" />
              </svg>
              View GitHub
            </a>
          </div>
        </div>
        <HeroArt />
      </section>
      <section id="projects" className="band">
        <div className="wrap block">
          <h2>Selected projects</h2>
          {studies.map((p) => (
            <article className="feature" key={p.slug}>
              <div>
                <div className="label">Flagship project</div>
                <h3>{p.name}</h3>
                <span className="status">
                  {p.version} · {p.status}
                </span>
                <p>{p.summary}</p>
                <small>{p.limits}</small>
                <ul>
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <Actions project={p} />
              </div>
              <Link className="preview" href={"/projects/" + p.slug}>
                <Image
                  src={p.shots[0].src}
                  alt={p.name + " case study — " + p.shots[0].alt}
                  width={1440}
                  height={990}
                  sizes="(max-width:900px) 90vw, 540px"
                />
              </Link>
            </article>
          ))}
          {projects.map((p) => (
            <article className="row" key={p.name}>
              <h3>{p.name}</h3>
              <div>
                <p>{p.summary}</p>
                <small>{p.stack.join(" · ")}</small>
              </div>
              <span className="status">{p.status}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap block" id="expertise">
        <h2>Technical expertise</h2>
        <div className="skills">
          {expertise.map(([name, desc], i) => {
            const Icon = icons[i];
            return (
              <div key={name}>
                <Icon />
                <h3>{name}</h3>
                <p>{desc}</p>
                {i < 4 ? (
                  <Link href="/projects/ml-data-doctor">
                    ML Data Doctor <ArrowUpRight />
                  </Link>
                ) : (
                  <span>Currently learning</span>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <section id="about" className="band">
        <div className="wrap block split">
          <h2>About me</h2>
          <div>
            <p>
              I’m Vaishnav, a Computer Engineering student interested in applied
              AI and machine learning. I like starting with a practical
              question. With ML Data Doctor, it was how to tell whether cleaning
              a dataset actually helps a model.
            </p>
            <p>
              Building the app led me into backend development and DevOps, from
              moving slow jobs into a queue to monitoring them in Docker. I’m
              now exploring generative AI and retrieval-augmented generation
              (RAG).
            </p>
          </div>
        </div>
      </section>
      <section id="contact" className="wrap block split">
        <h2>Get in touch</h2>
        <div>
          <p>
            I’m looking for AI and machine learning internship opportunities. If
            you’d like to discuss a role or ask about a project, email me.
          </p>
          <a className="email" href={"mailto:" + owner.email}>
            <Mail />
            {owner.email}
          </a>
          <div className="actions">
            <a href={owner.github}>
              GitHub <ArrowUpRight />
            </a>
            <a href={owner.linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
