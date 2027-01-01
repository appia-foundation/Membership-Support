import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ROLES} from '@site/src/data/stages';

// True when a role owns or shares a step.
export const involves = (step, role) => step.owner === role || (step.also || []).includes(role);

// One numbered list of steps with owner badges. Shared by every view.
export default function StepList({steps, filter = 'all', compact = false, showEmails = true}) {
  return (
    <ol className={clsx('steplist', compact && 'steplist--compact')}>
      {steps.map((s, i) => (
        <li key={s.text} className={clsx(filter !== 'all' && !involves(s, filter) && 'steplist__dim')}>
          <span className="steplist__n">{i + 1}</span>
          <span className="steplist__owners">
            {[s.owner, ...(s.also || [])].map((o) => <span key={o} className={`role role--${o}`}>{ROLES[o].label}</span>)}
          </span>
          <span className="steplist__text">
            {s.text}
            {s.auto === 'yes' && <span className="autotag" title="Happens automatically today">⚙ Automated</span>}
            {s.auto === 'requested' && <span className="autotag autotag--req" title="Requested from the PMO. Not yet in place.">⚙ Requested</span>}
            {[].concat(s.cc || []).map((c) => <span key={c} className={`cctag cctag--${c}`} title={`${ROLES[c].long} is copied for awareness`}>cc {ROLES[c].label}</span>)}
            {showEmails && s.link && (
              <Link className="emailpill" to={s.link.to} target="_blank" rel="noopener noreferrer">{s.link.label} ↗</Link>
            )}
            {showEmails && s.email && (
              <Link className="emailpill" to={s.email.to} target="_blank" rel="noopener noreferrer">✉ {s.email.label}</Link>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function RoleFilter({filter, setFilter}) {
  return (
    <div className="rolefilter" role="group" aria-label="Filter by role">
      <button type="button" className={clsx('rolefilter__chip', filter === 'all' && 'rolefilter__chip--on')} onClick={() => setFilter('all')}>Everyone</button>
      {Object.entries(ROLES).map(([k, r]) => (
        <button key={k} type="button" aria-pressed={filter === k} title={r.long}
          className={clsx('rolefilter__chip', filter === k && 'rolefilter__chip--on')}
          onClick={() => setFilter(filter === k ? 'all' : k)}>
          <span className={`rolefilter__dot role--${k}`} />{r.label}
        </button>
      ))}
    </div>
  );
}
