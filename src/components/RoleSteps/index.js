import React from 'react';
import Link from '@docusaurus/Link';
import {STAGES, stagePath} from '@site/src/data/stages';
import {involves} from '@site/src/components/StepList';

// Every step a role owns, drawn from the shared process data. Usage: <RoleSteps role="ed" />
export default function RoleSteps({role}) {
  const rows = STAGES.flatMap((s, i) => s.steps.filter((x) => involves(x, role)).map((x) => ({...x, stage: s, n: i + 1})));
  return (
    <table>
      <thead><tr><th>Stage</th><th>Step</th><th>Email</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.stage.id + r.text}>
            <td style={{whiteSpace: "nowrap"}}><Link to={stagePath(r.stage.id)} target="_blank" rel="noopener noreferrer">{r.n}. {r.stage.title}</Link></td>
            <td>
              {r.text}
              {r.auto === 'yes' && <span className="autotag">⚙ Automated</span>}
              {r.auto === 'requested' && <span className="autotag autotag--req">⚙ Requested</span>}
            </td>
            <td style={{whiteSpace: 'nowrap'}}>
              {r.email && <Link to={r.email.to} target="_blank" rel="noopener noreferrer">{r.email.label}</Link>}
              {r.link && <Link to={r.link.to} target="_blank" rel="noopener noreferrer">{r.link.label}</Link>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
