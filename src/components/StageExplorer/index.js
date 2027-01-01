import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import ShareLinks from '@site/src/components/ShareLinks';
import StepList from '@site/src/components/StepList';
import {ROLES, STAGES, stagePath} from '@site/src/data/stages';
import styles from './styles.module.css';

// Home page: six stage cards. Clicking a card opens one large card with that stage's steps.
export default function StageExplorer() {
  const [sel, setSel] = useState(null);
  const panel = useRef(null);
  const s = sel === null ? null : STAGES[sel];
  useEffect(() => {
    if (sel !== null && panel.current) panel.current.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  }, [sel]);
  return (
    <section id="joining" className={styles.explorer}>
      <p className={styles.hint}>Six stages, in order. Select a stage to see its steps, who owns each one and the email to use.</p>
      <div className={styles.track}>
        {STAGES.map((st, i) => (
          <button key={st.id} type="button" aria-expanded={sel === i} aria-controls="stage-panel"
            className={clsx(styles.stage, sel === i && styles.stageOn)}
            style={{'--stage': `var(--stage-${Math.min(i + 1, 5)})`}}
            onClick={() => setSel(sel === i ? null : i)}>
            <span className={styles.stageNum}>Stage {i + 1}</span>
            <span className={styles.stageTitle}>{st.title}</span>
            <span className={styles.stageGoal}>{st.goal}</span>
            <span className={styles.stageLead}>
              {st.lead.map((r) => <span key={r} className={`role role--${r}`}>{ROLES[r].label}</span>)}
              <span className={styles.count}>{st.steps.length} steps</span>
              <span className={styles.open}>{sel === i ? 'Close' : 'Show steps'}</span>
            </span>
          </button>
        ))}
      </div>
      {s && (
        <div id="stage-panel" ref={panel} className={styles.panel} style={{'--stage': `var(--stage-${Math.min(sel + 1, 5)})`}}>
          <div className={styles.panelHead}>
            <div>
              <h2>Stage {sel + 1}: {s.title}</h2>
              <p>{s.goal}</p>
            </div>
            <button type="button" className={styles.close} aria-label="Close" onClick={() => setSel(null)}>×</button>
          </div>
          <div className={styles.facts}>
            <span><strong>When:</strong> {s.when}</span>
            <span><strong>Done when:</strong> {s.doneWhen}</span>
          </div>
          <StepList steps={s.steps} />
          <ShareLinks items={s.share} />
          <div className={styles.panelFoot}>
            <span className={styles.key}><span className="cctag">cc</span> copied for awareness; the step belongs to the role shown.</span>
            <Link className="button button--primary button--sm" to={stagePath(s.id)}>More detail on Stage {sel + 1} →</Link>
          </div>
        </div>
      )}
    </section>
  );
}
