import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ZoomIn } from "lucide-react";
import Image from "next/image";
import { studies } from "../../content";
import { Architecture } from "../../architecture";
import { Actions } from "../../actions";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}
async function project({ params }: Props) {
  const { slug } = await params;
  return studies.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  const title = p.name + " — Case study | Vaishnav Yewale";
  const url = "/projects/" + p.slug;
  return {
    title,
    alternates: { canonical: url },
    description: p.summary,
    openGraph: { url, title, description: p.summary, images: [p.shots[0].src] },
  };
}
export default async function CaseStudy(props: Props) {
  const p = await project(props);
  return (
    <main id="main" className="wrap study">
      <Link className="text" href="/#projects">
        <ArrowLeft />
        All projects
      </Link>
      <section>
        <div className="label">
          Case study · {p.version} · {p.status}
        </div>
        <h1>{p.name}</h1>
        <p>{p.summary}</p>
        <Actions project={p} detail />
        <p className="note">{p.limits}</p>
      </section>
      <section className="pair">
        <div>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </div>
        <div>
          <h2>My approach</h2>
          <p>{p.solution}</p>
        </div>
      </section>
      <section>
        <h2>Product walkthrough</h2>
        <ul>
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="pair">
          {p.shots.map((s) => (
            <figure key={s.src}>
              <a href={s.src}>
                <Image
                  src={s.src}
                  width={1360}
                  height={940}
                  sizes="(max-width:760px) 94vw, 510px"
                  alt={s.alt}
                />
                <span>
                  <ZoomIn />
                  Open full image
                </span>
              </a>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section>
        <h2>System architecture</h2>
        <p>
          Local Docker deployment with optional monitoring. Follow the arrows
          from client to service, or from queue to worker. Select a component to
          see its role.
        </p>
        <Architecture data={p.architecture} />
      </section>
      <section>
        <h2>Machine learning workflow</h2>
        <ol>
          {p.workflow.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ol>
      </section>
      <section>
        <h2>Engineering challenges and decisions</h2>
        {p.decisions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <section>
        <h2>Release verification</h2>
        <p>
          Owner-reported results at {p.version} ·{" "}
          <a href={p.source + "/commit/" + p.commit}>{p.commit}</a>. Coverage
          measures backend code exercised by tests.
        </p>
        <dl>
          {p.metrics.map(([n, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Limitations</h2>
        <p>{p.limits}</p>
        <p>
          Readiness checks can miss leakage introduced before upload. Repeatedly
          checking test scores while choosing a model can bias the result.
        </p>
        <Actions project={p} detail />
      </section>
    </main>
  );
}
