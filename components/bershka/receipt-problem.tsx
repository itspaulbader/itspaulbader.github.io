



export function ReceiptProblem({ title, paragraphs }: { title:string; paragraphs:string[] }) {
  return <section className="rp-problem rp-static" id="overview" aria-labelledby="overview-title">
    <div className="rp-sticky"><div className="rp-printer">
      <div className="rp-slot" aria-hidden="true"/>
      <div className="rp-paper-window"><div className="rp-paper">
        <div className="rp-brand" aria-hidden="true">BERSHKA</div><div className="rp-rule"/>
        <h2 id="overview-title">{title}</h2>
        {paragraphs.map(p=><p key={p}>{p}</p>)}
        <div className="rp-rule"/><div className="rp-barcode" aria-hidden="true"/>
      </div></div>
    </div></div>
  </section>;
}
