import React from 'react';
import Link from '@docusaurus/Link';
import ShareLinks from '@site/src/components/ShareLinks';
import StepList from '@site/src/components/StepList';
import {ROLES, STAGES, stageIndex, stagePath} from '@site/src/data/stages';
import styles from './styles.module.css';

// The panel at the top of a stage page. Usage: <QuickGuide stage="enquiry" />
export default function QuickGuide({stage}) {
  const i = stageIndex(stage);
  const s = STAGES[i];
  const next = STAGES[i + 1];
  return (
    <div className={styles.guide} style={{'--stage': `var(--stage-${Math.min(i + 1, 5)})`}}>
      <div className={styles.meta}>
        <div><span className={styles.k}>Owners</span><span className={styles.v}>{s.lead.map((r) => <span key={r} className={`role role--${r}`} style={{marginRight: '0.3rem'}}>{ROLES[r].label}</span>)}</span></div>
        <div><span className={styles.k}>When</span><span className={styles.v}>{s.when}</span></div>
        <div><span className={styles.k}>Goal</span><span className={styles.v}>{s.goal}</span></div>
        <div><span className={styles.k}>Done when</span><span className={styles.v}>{s.doneWhen}</span></div>
      </div>
      <div className={styles.body}><StepList steps={s.steps} /></div>
      <ShareLinks items={s.share} />
      {s.trouble.length > 0 && (
        <div className={styles.trouble}>
          <strong>Watch for</strong>
          <ul>{s.trouble.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
      {next ? (
        <Link className={styles.next} to={stagePath(next.id)}>Next: Stage {i + 2}, {next.title} →</Link>
      ) : (
        <Link className={styles.next} to="/docs/process/overview">Back to the process overview →</Link>
      )}
    </div>
  );
}
