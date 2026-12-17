import { STACK } from "@/lib/content";

export default function Stack() {
  return (
    <section className="stack" id="stack">
      <div className="wrap">
        <p className="kick">Stack</p><h2>What I build with.</h2>
        <div className="bento">
          <div className="cell lang"><h3>Languages</h3><ul>{STACK.languages.map((l) => <li key={l}>{l}{l === STACK.primary && <em>Primary</em>}</li>)}</ul></div>
          {STACK.groups.map((g) => (
            <div className="cell" key={g.title}><h3>{g.title}</h3><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
          ))}
          <div className="cell dark"><h3>Exploring now</h3><ul>{STACK.exploring.map((i) => <li key={i}>{i}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
