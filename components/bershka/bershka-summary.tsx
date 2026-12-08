import { ArrowDown, Globe, Shirt } from 'lucide-react';
import { SectionHead } from '@/components/site/section';

const changes = [
  { title: 'Start at the tray.', visual: (
    <div className="art" aria-hidden="true"><div className="tray-opening"></div><span className="down"><ArrowDown /></span></div>
  ) },
  { title: 'Review items first.', visual: (
    <div className="art" aria-hidden="true"><div className="item-strip"><span className="swatch"><Shirt /></span><b>1 item</b></div></div>
  ) },
  { title: 'Get a paper receipt.', visual: (
    <div className="art" aria-hidden="true"><div className="receipt-slot"></div><div className="slip"><span></span><em></em></div></div>
  ) },
  { title: 'Add a bag in place.', visual: (
    <div className="art" aria-hidden="true"><div className="bag"><span></span><b>+</b></div></div>
  ) },
  { title: 'Tax-free help on demand.', visual: (
    <div className="art" aria-hidden="true"><div className="passport"><Globe /></div><span className="help-mark">?</span></div>
  ) },
  { title: 'Take your items.', visual: (
    <div className="art" aria-hidden="true"><div className="finish-screen"><span>Finish</span></div></div>
  ) },
];

export function BershkaSummary({ bare = false }: { bare?: boolean } = {}) {
  const tiles = <div className="tiles">
          {changes.map(({ title, visual }) => (
            <article key={title}>
              {visual}
              <h3>{title}</h3>
            </article>
          ))}
        </div>;
  if (bare) return <div className="bs-summary" id="checkout-recap">{tiles}</div>;
  return (
    <section className="section section--band bs-summary" id="checkout-recap" tabIndex={-1} aria-labelledby="bershka-summary-title">
      <div className="container">
        <SectionHead id="bershka-summary-title" title="What changed in the checkout."
          lede="Six changes, from the first moment at the tray to leaving with the clothes."/>
        {tiles}
      </div>
    </section>
  );
}
