/* Drawn visuals for the Sheer onboarding case. Styles live in styles/sheer.css.
   The creator below is illustrative; real screens replace the slots once they arrive. */

const channels = [
  { platform: 'Instagram', handle: '@alexmakes', tint: 'ig' },
  { platform: 'TikTok', handle: '@alexmakes', tint: 'tt' },
  { platform: 'Instagram', handle: '@alex.studio', tint: 'ig' },
];

function Avatar({ small = false }: { small?: boolean }) {
  return <span className={`sh-avatar${small ? ' sh-avatar--sm' : ''}`} aria-hidden="true">AR</span>;
}

/** How the product showed one creator: a separate profile for every connected channel. */
export function FragmentedModel() {
  return <figure className="sh-model sh-model--split">
    <div className="sh-model__person"><Avatar/><b>Alex Rivera</b><span>One creator</span></div>
    <ul className="sh-model__profiles" aria-label="Separate profiles">
      {channels.map((c, i) => <li key={c.handle + c.platform} className="sh-card">
        <Avatar small/>
        <p><b>{c.handle}</b><span>{c.platform}</span></p>
        <em>Profile {i + 1}</em>
      </li>)}
    </ul>
    <figcaption>Today: one person, three separate profiles. Illustrative.</figcaption>
  </figure>;
}

/** The explored Entity System: one identity with its channels inside it. */
export function UnifiedModel() {
  return <figure className="sh-model sh-model--unified">
    <div className="sh-card sh-card--identity">
      <div className="sh-identity__head"><Avatar/><p><b>Alex Rivera</b><span>Creator · 3 connected channels</span></p></div>
      <ul aria-label="Connected channels">
        {channels.map(c => <li key={c.handle + c.platform}><i className={`sh-dot sh-dot--${c.tint}`} aria-hidden="true"/><b>{c.handle}</b><span>{c.platform}</span></li>)}
      </ul>
      <p className="sh-identity__foot"><span>Workspace</span><b>Studio Rivera</b></p>
    </div>
    <figcaption>Explored: one identity, channels inside it. Illustrative.</figcaption>
  </figure>;
}

/** A browser-window frame that holds a real screen once Paul sends it. */
export function ScreenSlot({ label, note, wide = false }: { label: string; note: string; wide?: boolean }) {
  return <figure className={`sh-slot${wide ? ' sh-slot--wide' : ''}`}>
    <div className="sh-slot__frame">
      <div className="sh-slot__bar" aria-hidden="true"><i/><i/><i/></div>
      <div className="sh-slot__body"><b>{label}</b><span>{note}</span></div>
    </div>
  </figure>;
}
