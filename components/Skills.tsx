import { SKILLS } from "@/lib/content";

export default function Skills() {
  return (
    <section id="skills" className="gutter border-t-3 border-ink py-20 sm:py-[130px]">
      <div className="mx-auto max-w-[1160px]">
        <p className="label text-yellow">05 · Skills</p>
        <h2 className="section-title mt-[18px] text-yellow">What I bring aboard</h2>
        <div className="mt-10 grid gap-7 sm:mt-[52px]">
          {SKILLS.map((g) => (
            <div key={g.k} className="grid items-start gap-3 sm:grid-cols-[minmax(0,150px)_minmax(0,1fr)] sm:gap-[18px]">
              <span className="label tracking-[.14em] text-yellow sm:pt-3">{g.k}</span>
              <ul className="flex flex-wrap gap-2.5">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border-3 border-ink bg-cream px-[18px] py-2.5 text-base font-bold text-ink shadow-h4 transition-[rotate,scale,background-color] duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] hover:-rotate-6 hover:scale-[1.08] hover:bg-yellow"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
