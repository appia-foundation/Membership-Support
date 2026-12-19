import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ACTORS, STEPS} from './steps';
import styles from './styles.module.css';

export default function JoiningFlow() {
  const [open, setOpen] = useState(new Set([0]));
  const [filter, setFilter] = useState('all');

  const toggle = (i) => {
    const next = new Set(open);
    next.has(i) ? next.delete(i) : next.add(i);
    setOpen(next);
  };
  const allOpen = open.size === STEPS.length;

  return (
    <section id="how-joining-works" className={styles.flow}>
      <div className="container">
        <h2 className={styles.heading}>How joining works</h2>
        <p className={styles.lede}>
          Nine steps from first contact to an onboarded member. Click a step to see what to do.
          Pick a role to see only the steps that need you.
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
                {a.person ? ` (${a.person})` : ''}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.expandAll}
            onClick={() => setOpen(allOpen ? new Set() : new Set(STEPS.map((_, i) => i)))}>
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <ol className={styles.steps}>
          {STEPS.map((s, i) => {
            const actor = ACTORS[s.actor];
            const isOpen = open.has(i);
            const dim = filter !== 'all' && filter !== s.actor;
            return (
              <li
                key={s.title}
                data-actor={s.actor}
                className={clsx(styles.step, dim && styles.dim, isOpen && styles.open)}>
                <div className={styles.node} aria-hidden="true">{i + 1}</div>
                <div className={styles.card}>
                  <button
                    type="button"
                    className={styles.cardHead}
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}>
                    <span className={styles.titleBlock}>
                      <span className={styles.stepTitle}>{s.title}</span>
                      <span className={styles.summary}>{s.summary}</span>
                    </span>
                    <span className={styles.badge}>
                      {actor.label}
                      {actor.person ? ` (${actor.person})` : ''}
                    </span>
                    <span className={clsx(styles.chev, isOpen && styles.chevOpen)} aria-hidden="true">▾</span>
                  </button>
                  {isOpen && (
                    <div className={styles.body}>
                      <p className={styles.todoLabel}>What to do</p>
                      <ul className={styles.todo}>
                        {s.todo.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <div className={styles.links}>
                        {s.links.map((l) => (
                          <Link key={l.to} className={styles.linkBtn} to={l.to}>
                            {l.label} →
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className={styles.footnote}>
          Every email to an organisation copies the Executive Director, the LF project lead and LF membership ops.
        </p>
      </div>
    </section>
  );
}
