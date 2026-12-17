import Countdown from "./Countdown";

/** The illustrated app screen on the right of each project card. */
export default function ProjectVisual({ id }: { id: string }) {
  if (id === "stashit") return (
    <div className="vis"><div className="win"><div className="bar"><i /><i /><i /></div><div className="body">
      <div className="field"><span>Stash</span><b>weekend-photos</b></div>
      <div className="field"><span>Password</span><b>••••••••</b></div>
      <div className="file"><span>beach.jpg</span><span>4.2 MB</span></div>
      <div className="file"><span>trip-plan.pdf</span><span>860 KB</span></div>
      <div className="file"><span>clip.mp4</span><span>38.1 MB</span></div>
      <div className="timer"><span>Deletes in</span><Countdown /></div>
    </div></div></div>
  );

  if (id === "coastly") return (
    <div className="vis">
      <svg viewBox="0 0 400 300" style={{ width: "100%", borderRadius: 18, boxShadow: "0 30px 60px -20px #0008" }} aria-hidden="true">
        <rect width="400" height="300" fill="#0b4a6e" />
        <path d="M0 120 C80 90 120 160 200 130 S320 70 400 100 V300 H0Z" fill="#e8d6a8" />
        <path d="M0 150 C90 120 130 190 210 160 S330 100 400 130 V300 H0Z" fill="#2f7d4f" />
        <g fill="#1f6b3f"><circle cx="60" cy="170" r="16" /><circle cx="90" cy="162" r="12" /><circle cx="150" cy="180" r="18" /><circle cx="230" cy="160" r="14" /><circle cx="300" cy="138" r="17" /><circle cx="340" cy="150" r="12" /></g>
        <rect x="118" y="146" width="140" height="80" rx="8" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 6" />
        <g transform="translate(24 220)">
          <rect width="190" height="54" rx="12" fill="#fff" />
          <circle cx="26" cy="27" r="11" fill="#30d158" />
          <path d="M20 27 l4 4 8-8" stroke="#fff" strokeWidth="3" fill="none" />
          <text x="46" y="24" fontSize="13" fontWeight="700" fill="#1d1d1f" fontFamily="var(--font-archivo)">Restoration verified</text>
          <text x="46" y="41" fontSize="11" fill="#6e6e73" fontFamily="var(--font-archivo)">Credit minted on Polygon</text>
        </g>
      </svg>
    </div>
  );

  if (id === "nightcrew") return (
    <div className="vis list"><div className="win" style={{ background: "#141416", color: "#f5f5f7" }}><div className="bar" style={{ background: "#1d1d1f" }}><i /><i /><i /></div>
      <div className="body" style={{ fontFamily: "ui-monospace,Menlo,Consolas,monospace", fontSize: 13 }}>
        <div style={{ color: "#8e8e93", marginBottom: 10 }}>Morning report · 06:00</div>
        <div className="file"><span style={{ color: "#30d158" }}>● Fixed, PR opened</span><b>12</b></div>
        <div className="file"><span style={{ color: "#ff9f0a" }}>● Failed the check</span><b>3</b></div>
        <div className="file"><span style={{ color: "#8e8e93" }}>● Skipped, needs you</span><b>5</b></div>
        <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#ffffff0f", lineHeight: 1.5 }}>
          <span style={{ color: "#8e8e93" }}>02:14</span> Fixer → unused import in notes.service.js<br />
          <span style={{ color: "#8e8e93" }}>02:16</span> Gatekeeper → check passed, PR #48
        </div>
      </div>
    </div></div>
  );

  return null;
}
