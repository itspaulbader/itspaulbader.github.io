import { MediaImage } from '@/components/media-image';
import { projects, type CaseId } from '@/content/projects';

/** The project covers on the homepage, and the "More work" pair at the end of each case. */
export function ProjectCards({ exclude }: { exclude?: CaseId }) {
  const list = projects.filter(project => project.id !== exclude);
  return <div className={`work-covers${exclude ? ' work-covers--pair' : ''}`}>
    {list.map(({ id, company, logo, title, description, image, mobileImage, comingSoon }) =>
      <article className={`work-cover work-cover-${id}`} id={exclude ? undefined : `project-${id}`} key={id}>
        <picture aria-hidden="true">
          {mobileImage && <source media="(max-width: 700px)" srcSet={mobileImage}/>}
          <MediaImage src={image} alt="" loading="lazy" decoding="async"/>
        </picture>
        <div className="work-cover-copy">
          <span className="work-cover-company"><MediaImage src={logo} width={28} height={28} alt=""/>{company}</span>
          <h3>{title}</h3>
          <p>{description}</p>
          {comingSoon
            ? <span className="work-cover-soon">Case study coming soon</span>
            : <a className="btn btn--light work-cover-link" href={`/work/${id}`} aria-label={`Explore the ${company} case`}>Explore the case</a>}
        </div>
      </article>)}
  </div>;
}
