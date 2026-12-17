import { PROJECTS } from "@/lib/content";
import Deck from "./Deck";
import ProjectLinks from "./ProjectLinks";
import ProjectVisual from "./ProjectVisual";

const tagStyle: Record<string, React.CSSProperties> = {
  "In progress": { background: "#ff9f0a", color: "#1d1d1f" },
};

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="work-head"><div><p className="kick">Selected work</p><h2>Things I&apos;ve shipped.</h2></div><p>Real problems I ran into, turned into software.</p></div>
        <Deck>
          {PROJECTS.map((p) => (
            <article className={`pc ${p.className}`} key={p.id}>
              <div className="txt">
                <span className={p.tag === "Live" ? "tag live" : "tag"} style={tagStyle[p.tag]}>{p.tag === "Live" && <i />}{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <ul>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <ProjectLinks id={p.id} caseStudy />
              </div>
              <ProjectVisual id={p.id} />
            </article>
          ))}
        </Deck>
        <p className="note">The screens inside the cards are illustrations of each app, not live data.</p>
      </div>
    </section>
  );
}
