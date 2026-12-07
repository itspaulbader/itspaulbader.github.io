import styles from './bershka-version-label.module.css';

export function BershkaVersionLabel({ view }: { view: 'before' | 'after' }) {
  return <span className={styles.label} data-view={view}>
    {view === 'before' ? 'Before' : 'After'}
  </span>;
}
