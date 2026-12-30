import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import StepList, {RoleFilter} from '@site/src/components/StepList';
import {ROLES, STAGES, stagePath} from '@site/src/data/stages';
import styles from './styles.module.css';

// Process overview: every stage and step on one screen.
export default function JourneyBoard() {
  const [filter, setFilter] = useState('all');
  return (
    <div className={styles.board}>
      <div className={styles.bar}>
        <RoleFilter filter={filter} setFilter={setFilter} />
        <span className={styles.key}><span className="autotag">⚙ Automated</span> in place <span className="autotag autotag--req">⚙ Requested</span> not yet in place</span>
      </div>
      <div className={styles.grid}>
        {STAGES.map((s, i) => (
          <div key={s.id} className={styles.card} style={{'--stage': `var(--stage-${Math.min(i + 1, 5)})`}}>
            <Link className={styles.cardHead} to={stagePath(s.id)}>
              <span className={styles.num}>Stage {i + 1}</span>
              <span className={styles.title}>{s.title}</span>
              <span className={`role role--${s.lead}`}>{ROLES[s.lead].label}</span>
              <span className={styles.open}>Open →</span>
            </Link>
            <StepList steps={s.steps} filter={filter} compact showEmails={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
