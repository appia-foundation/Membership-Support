import React from 'react';

// Pages on the membership and governance site to send the organisation at this stage.
export default function ShareLinks({items}) {
  if (!items || items.length === 0) return null;
  return (
    <div className="sharelinks">
      <strong>Send the organisation</strong>
      {items.map((x) => (
        <a key={x.to} className="sharelinks__pill" href={x.to} target="_blank" rel="noopener noreferrer">{x.label} ↗</a>
      ))}
    </div>
  );
}
