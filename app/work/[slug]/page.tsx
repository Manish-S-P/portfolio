import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/Icons";
import ProjectLinks from "@/components/ProjectLinks";
import SequenceDiagram from "@/components/SequenceDiagram";
import { CASES } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.id === slug);
  return c ? { title: `${c.name} case study · Manish S P`, description: c.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = CASES.findIndex((x) => x.id === slug);
  if (i < 0) notFound();
  const c = CASES[i], nx = CASES[(i + 1) % CASES.length];

  return (
    <div className="csx page">
      <div className="csx-bar"><b>Case study</b><Link className="csx-close" href="/#work">Back to projects</Link></div>
      <main className="csx-in">
        <header className={c.light ? "band lightink" : "band"} style={{ background: c.bg }}>
          <div className="wrap">
            <span className={c.tag === "Live" ? "ctag live" : "ctag"}>{c.tag === "Live" && <i />}{c.tag}</span>
            <h1>{c.name}</h1>
            <p className="sum">{c.summary}</p>
            <ProjectLinks id={c.id} />
            <dl className="meta">{c.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </header>

        <div className="wrap" style={{ "--acc": c.acc } as React.CSSProperties}>
          {c.video && (
            <section>
              <p className="kick">Product video</p><h2>See it in action.</h2>
              <figure className="demo">
                <video controls playsInline preload="metadata" poster={c.video.poster} aria-label={c.video.label}>
                  <source src={c.video.src} type="video/mp4" />
                </video>
              </figure>
            </section>
          )}

          {c.wip ? (
            <section>
              <p className="kick">Overview</p>
              <div className="cgrid"><div><h3>The problem</h3><p>{c.problem}</p></div></div>
              <div className="wipnote" role="note"><span className="wipdot" aria-hidden="true" /><div><b>Work in progress</b><p>{c.wip}</p></div></div>
            </section>
          ) : (
            <>
              <section>
                <p className="kick">Overview</p>
                <div className="cgrid">
                  <div><h3>The problem</h3><p>{c.problem}</p></div>
                  <div><h3>The approach</h3><p>{c.approach}</p></div>
                  <div><h3>My role</h3><p>{c.role}</p></div>
                </div>
                <ul className="chips">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </section>
              <section>
                <p className="kick">Architecture</p><h2>How it works.</h2>
                <SequenceDiagram lanes={c.lanes} steps={c.steps} caption={c.cap} />
              </section>
              <section>
                <p className="kick">Takeaways</p><h2>{c.learnTitle ?? "Decisions and lessons."}</h2>
                <ul className="learn">{c.learn.map((l) => <li key={l}>{l}</li>)}</ul>
              </section>
            </>
          )}

          <Link className="next" href={`/work/${nx.id}`} style={{ "--nbg": nx.bg } as React.CSSProperties} aria-label={`Next case study: ${nx.name}`}>
            <span className="nx-bg" aria-hidden="true" />
            <span className="nx-txt"><span>Next case study</span><b>{nx.name}</b><em>{nx.summary}</em></span>
            <span className="nx-arrow" aria-hidden="true"><ArrowIcon /></span>
          </Link>
          <p className="cfoot">Manish S P, case studies</p>
        </div>
      </main>
    </div>
  );
}
