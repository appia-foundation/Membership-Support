import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import StepList, {RoleFilter} from '@site/src/components/StepList';
import {ROLES, STAGES, stagePath} from '@site/src/data/stages';
import styles from './styles.module.css';

// Home page: pick a stage, see who does what, open the stage page.
export default function StageExplorer() {
  const [sel, setSel] = useState(0);
  const [filter, setFilter] = useState('all');
  const s = STAGES[sel];
  const count = (st) => st.steps.filter((x) => x.owner === filter).length;
  return (
    <section id="joining" className={styles.explorer}>
      <div className={styles.head}>
        <h2>How an organisation joins</h2>
        <RoleFilter filter={filter} setFilter={setFilter} />
      </div>
      <div className={styles.track} role="tablist" aria-label="Stages">
        {STAGES.map((st, i) => (
          <button key={st.id} type="button" role="tab" aria-selected={sel === i}
            className={clsx(styles.stage, sel === i && styles.stageOn, filter !== 'all' && count(st) === 0 && styles.stageDim)}
            style={{'--stage': `var(--stage-${Math.min(i + 1, 5)})`}}
            onClick={() => setSel(i)}>
            <span className={styles.stageNum}>Stage {i + 1}</span>
            <span className={styles.stageTitle}>{st.title}</span>
            <span className={styles.stageLead}>
              <span className={`role role--${st.lead}`}>{ROLES[st.lead].label}</span>
              {filter !== 'all' && <span className={styles.count}>{count(st)} for {ROLES[filter].label}</span>}
            </span>
          </button>
        ))}
      </div>
      <div className={styles.panel} role="tabpanel" style={{'--stage': `var(--stage-${Math.min(sel + 1, 5)})`}}>
        <div className={styles.panelHead}>
          <div>
            <h3>Stage {sel + 1}: {s.title}</h3>
            <p>{s.goal}</p>
          </div>
          <Link className="button button--primary button--sm" to={stagePath(s.id)}>Open Stage {sel + 1} →</Link>
        </div>
        <div className={styles.facts}>
          <span><strong>When:</strong> {s.when}</span>
          <span><strong>Done when:</strong> {s.doneWhen}</span>
        </div>
        <StepList steps={s.steps} filter={filter} />
      </div>
    </section>
  );
}
