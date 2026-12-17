import type { Lane, Step } from "@/lib/content";

/**
 * Lanes across the top, numbered steps down the page. Each lane spans two half-columns,
 * so a lane's centre is a grid line (lane j's centre = line 2j + 2) that arrows can start and end on.
 */
export default function SequenceDiagram({ lanes, steps, caption }: { lanes: Lane[]; steps: Step[]; caption: string }) {
  return (
    <figure className="seq">
      <figcaption>{caption}</figcaption>
      <div className="seqg" style={{ gridTemplateColumns: `repeat(${2 * lanes.length},minmax(0,1fr))` }}>
        {lanes.map(([name, detail], j) => [
          <div className="lane" key={`l${j}`} style={{ gridColumn: `${2 * j + 1}/${2 * j + 3}` }}>{name}<small>{detail}</small></div>,
          <div className="life" key={`v${j}`} style={{ gridColumn: `${2 * j + 1}/${2 * j + 3}`, gridRow: `2/${steps.length + 2}` }} />,
        ])}
        {steps.map(([a, b, label], k) =>
          a === b ? (
            <div className="self" key={k} style={{ gridRow: k + 2, gridColumn: `${2 * a + 1}/${2 * a + 3}` }}><b>{k + 1}</b>{label}</div>
          ) : (
            <div className={b < a ? "msg l" : "msg"} key={k} style={{ gridRow: k + 2, gridColumn: `${2 * Math.min(a, b) + 2}/${2 * Math.max(a, b) + 2}` }}>
              <span><b>{k + 1}</b>{label}</span><i />
            </div>
          ),
        )}
      </div>
    </figure>
  );
}
