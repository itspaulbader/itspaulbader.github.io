'use client';
import { CircleHelp, ListOrdered, UserRoundX, PackageCheck, ScanLine, Printer, ReceiptText, Timer, Tags, Check } from 'lucide-react';

const issues = [
  {icon:CircleHelp,title:'Unclear starting action',copy:'Shoppers weren’t sure how to begin.'},
  {icon:ListOrdered,title:'Account before purchase',copy:'A membership decision interrupts item review.'},
  {icon:UserRoundX,title:'Guest still asks for details',copy:'Contact fields undermine the guest choice.'},
];
const solutions = [
  {icon:ScanLine,title:'Clear first action',copy:'The screen tells shoppers to place their clothes in the tray.'},
  {icon:PackageCheck,title:'Purchase first',copy:'Shoppers check their items before choosing an account.'},
];
const finishNotices = {
  issue: [
    {icon: Timer, title: 'Unclear payment status', copy: 'The processing screen gives shoppers little feedback on what is happening.'},
    {icon: Printer, title: 'Receipt prints too early', copy: 'Printing begins while the tax-free choice is still ahead.'},
    {icon: ReceiptText, title: 'Tax-free help comes late', copy: 'Shoppers are asked about a VAT refund after they have paid.'},
    {icon: CircleHelp, title: 'Unclear when to collect', copy: 'The thank-you screen leaves shoppers guessing when they can take their items.'},
  ],
  solution: [
    {icon: Tags, title: 'Alarm removal is visible', copy: 'Item-by-item progress shows why the clothes need to stay in the tray.'},
    {icon: Check, title: 'Clear to collect', copy: 'The final screen tells shoppers when they can take their items and leave.'},
  ],
};

export function BershkaNotices({chapter,kind,step,branch=0}:{chapter:'begin'|'finish';kind:'issue'|'solution';step:number;branch?:number}) {
  const openingIndex = kind === 'issue' ? (step === 0 ? 0 : step >= 2 && branch === 0 ? 2 : 1) : (step === 0 ? 0 : 1);
  const notice = chapter === 'finish'
    ? finishNotices[kind][step] ?? finishNotices[kind][0]
    : (kind === 'issue' ? issues : solutions)[openingIndex];
  const Icon=notice.icon;
  return <div className="bj-notices bj-diagnosis" data-kind={kind} aria-live="polite" aria-atomic="true">
    <article className="bj-notice" data-kind={kind}>
      <div className="bj-diagnosis-icon"><Icon aria-hidden="true" size={28} strokeWidth={1.7}/></div>
      <span className="bj-notice-label">{kind==='issue'?'Issue':'Solution'}</span>
      <h3>{notice.title}</h3><p>{notice.copy}</p>
    </article>
  </div>;
}
