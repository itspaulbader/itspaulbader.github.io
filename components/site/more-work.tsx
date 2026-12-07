import { Section, SectionHead } from './section';
import { ProjectCards } from './project-cards';
import type { CaseId } from '@/content/projects';

export function MoreWork({ current }: { current: CaseId }) {
  return <Section className="more-work" labelledBy="more-work-title">
    <div className="container">
      <SectionHead id="more-work-title" title="More work."/>
      <ProjectCards exclude={current}/>
    </div>
  </Section>;
}
