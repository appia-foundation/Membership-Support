import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import StepList from '@site/src/components/StepList';
import {ROLES, STAGES, stagePath} from '@site/src/data/stages';
import styles from './styles.module.css';

const COLS = ['ed', 'pm', 'pmo'];

// Process overview: one row per stage, one column per role.
// Read across to see a stage, down to see a role. "Steps" opens the full list for a stage.
export default function StageMatrix() {
  const [open, setOpen] = useState(null);
  const [role, setRole] = useState(null);
  return (
    <div className={styles.wrap}>
      <table className={styles.matrix}>
        <thead>
          <tr>
            <th>Stage</th>
            {COLS.map((r) => (
              <th key={r} className={clsx(role && role !== r && styles.dim)}>
                <button type="button" className={clsx('role', `role--${r}`, styles.roleBtn)} aria-pressed={role === r}
                  title={`Highlight the ${ROLES[r].label} column`} onClick={() => setRole(role === r ? null : r)}>{ROLES[r].label}</button>
              </th>
            ))}
            <th>Others</th>
            <th>Done when</th>
          </tr>
        </thead>
        <tbody>
          {STAGES.map((s, i) => {
            const others = ['chair', 'org', 'marketing'].filter((r) => s.summary[r]);
            return (
              <React.Fragment key={s.id}>
                <tr style={{'--stage': `var(--stage-${Math.min(i + 1, 5)})`}}>
                  <th scope="row" className={styles.stage}>
                    <span className={styles.num}>Stage {i + 1}</span>
                    <Link to={stagePath(s.id)} className={styles.title}>{s.title}</Link>
                    <span className={styles.links}>
                      <button type="button" className={styles.toggle} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                        {open === i ? 'Hide steps' : `Show ${s.steps.length} steps`}
                      </button>
                      <a href={s.memberGuide.to} target="_blank" rel="noopener noreferrer">Member guide: {s.memberGuide.label} ↗</a>
                    </span>
                  </th>
                  {COLS.map((r) => (
                    <td key={r} className={clsx(role && role !== r && styles.dim, s.lead.includes(r) && styles.lead)}>
                      {s.summary[r] || <span className={styles.none}>–</span>}
                      {s.lead.includes(r) && <span className={styles.leadTag}>Owner</span>}
                    </td>
                  ))}
                  <td className={clsx(role && styles.dim)}>
                    {others.length === 0 && <span className={styles.none}>–</span>}
                    {others.map((r) => (
                      <div key={r}><span className={`role role--${r}`}>{ROLES[r].label}</span> {s.summary[r]}</div>
                    ))}
                  </td>
                  <td className={styles.done}>{s.doneWhen}</td>
                </tr>
                {open === i && (
                  <tr className={styles.stepsRow}>
                    <td colSpan={COLS.length + 3}><StepList steps={s.steps} filter={role || 'all'} /></td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
