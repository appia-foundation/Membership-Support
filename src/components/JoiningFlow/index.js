import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ACTORS, STEPS} from './steps';
import styles from './styles.module.css';

// Desktop grid position of each step (snaking left-right, right-left, left-right).
const POS = [[1,1],[1,3],[1,5],[3,5],[3,3],[3,1],[5,1],[5,3],[5,5]];
const ARROWS = [
  {r:1,c:2,t:'→'},{r:1,c:4,t:'→'},{r:2,c:5,t:'↓'},
  {r:3,c:4,t:'←'},{r:3,c:2,t:'←'},{r:4,c:1,t:'↓'},
  {r:5,c:2,t:'→'},{r:5,c:4,t:'→'},
];

function Diagram({filter, onPick}) {
  return (
    <div id="joining-diagram" className={styles.diagram} role="group" aria-label="Joining process diagram">
      {STEPS.map((s, i) => {
        const dim = filter !== 'all' && filter !== s.actor;
        return (
          <button
            key={s.title}
            type="button"
            data-actor={s.actor}
            className={clsx(styles.dnode, dim && styles.dim)}
            style={{'--r': POS[i][0], '--c': POS[i][1]}}
            onClick={() => onPick(i)}>
            <span className={styles.dnum}>{i + 1}</span>
            <span className={styles.dtitle}>{s.title}</span>
            <span className={styles.dwho}>{ACTORS[s.actor].short}</span>
          </button>
        );
      })}
      {ARROWS.map((a) => (
        <span key={`${a.r}-${a.c}`} className={styles.darrow} style={{'--r': a.r, '--c': a.c}} aria-hidden="true">{a.t}</span>
      ))}
    </div>
  );
}

// Each of the nine boxes opens the stage page that covers it.
const STAGE_PAGE = ["enquiry", "enquiry", "application", "application", "agreement", "agreement", "countersignature", "onboarding", "onboarding"];

export default function JoiningFlow() {
  const [filter, setFilter] = useState('all');
  const history = useHistory();
  const base = useBaseUrl('/docs/process/');
  const pick = (i) => history.push(base + STAGE_PAGE[i]);

  return (
    <section id="how-joining-works" className={styles.flow}>
      <div className="container">
        <h2 className={styles.heading}>How joining works</h2>
        <p className={styles.lede}>
          Nine steps from first contact to an onboarded member. Colours show who owns each step.
          Select a step to open its stage page, or pick a role to see only the steps that need it.
        </p>

        <div className={styles.controls}>
          <div className={styles.chips} role="group" aria-label="Filter by role">
            <button
              type="button"
              className={clsx(styles.chip, filter === 'all' && styles.chipActive)}
              onClick={() => setFilter('all')}>
              Everyone
            </button>
            {Object.entries(ACTORS).map(([key, a]) => (
              <button
                key={key}
                type="button"
                data-actor={key}
                className={clsx(styles.chip, styles.actorChip, filter === key && styles.chipActive)}
                aria-pressed={filter === key}
                onClick={() => setFilter(filter === key ? 'all' : key)}>
                <span className={styles.dot} />
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <Diagram filter={filter} onPick={pick} />

        <p className={styles.footnote}>
          What to do at each step, and which email to send, is on the{' '}
          <Link to="/docs/process/overview">process overview</Link> and the stage pages.
        </p>
      </div>
    </section>
  );
}
