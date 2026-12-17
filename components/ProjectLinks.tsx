import Link from "next/link";
import { LINKS } from "@/lib/content";
import { GitHubIcon } from "./Icons";

/** Case study, live site and GitHub buttons. Missing links are simply not rendered. */
export default function ProjectLinks({ id, caseStudy }: { id: string; caseStudy?: boolean }) {
  const l = LINKS[id] ?? { live: "", github: "" };
  return (
    <div className="cbtns">
      {caseStudy && <Link className="cb" href={`/work/${id}`}>Read case study</Link>}
      {l.live && <a className={caseStudy ? "cb ghost" : "cb"} href={l.live} target="_blank" rel="noopener">Visit website</a>}
      {l.github && <a className="cb gh" href={l.github} target="_blank" rel="noopener" aria-label="GitHub repository"><GitHubIcon />GitHub</a>}
    </div>
  );
}
