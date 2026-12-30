import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ROLES} from '@site/src/data/stages';

// One numbered list of steps with owner badges. Shared by every view.
export default function StepList({steps, filter = 'all', compact = false, showEmails = true}) {
  return (
    <ol className={clsx('steplist', compact && 'steplist--compact')}>
      {steps.map((s, i) => (
        <li key={s.text} className={clsx(filter !== 'all' && filter !== s.owner && 'steplist__dim')}>
          <span className="steplist__n">{i + 1}</span>
          <span className={`role role--${s.owner}`}>{ROLES[s.owner].label}</span>
          <span className="steplist__text">
            {s.text}
            {s.auto === 'yes' && <span className="autotag" title="Happens automatically today">⚙ Automated</span>}
            {s.auto === 'requested' && <span className="autotag autotag--req" title="Requested from the PMO. Not yet in place.">⚙ Requested</span>}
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
