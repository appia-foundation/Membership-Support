import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import {toPlain, copy} from '@site/src/utils/emailCopy';
import styles from './styles.module.css';

// The email dashboard: pick a group, pick an email, copy it.
// The emails themselves stay in the three Markdown pages. Each page is rendered here, hidden,
// and read once the page has loaded, so there is one copy of every template.
function readEmails(root) {
  const out = [];
  Array.from(root.querySelectorAll('h2')).forEach((h) => {
    const m = h.textContent.trim().match(/^([PAO]\d+)\.\s*(.*)$/);
    if (!m) return;
    const meta = [];
    const notes = [];
    let details = null;
    for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) {
      if (n.tagName === 'DETAILS' && !details) details = n;
      else if (!details) meta.push(n);
      else notes.push(n);
    }
    if (!details) return;
    const holder = details.querySelector('[class*="collapsibleContent"]') || details;
    const nodes = Array.from(holder.children).filter((n) => n.tagName !== 'SUMMARY');
    const si = nodes.findIndex((n) => /^Subject:/.test(n.textContent.trim()));
    if (si < 0) return;
    const bodyNodes = nodes.slice(si + 1);
    const metaText = meta.map((n) => n.textContent).join(' ');
    const pick = (k) => ((metaText.match(new RegExp(`${k}:\\s*(.*?)\\s*(?=From:|To:|Cc:|When:|$)`)) || [])[1] || '').trim();
    out.push({
      id: h.id,
      code: m[1],
      title: m[2].replace(/\u200B/g, '').trim(),
      from: pick('From'), to: pick('To'), cc: pick('Cc'), when: pick('When'),
      subject: nodes[si].textContent.replace(/^Subject:\s*/, '').trim(),
      bodyHtml: bodyNodes.map((n) => n.outerHTML).join(''),
      bodyText: bodyNodes.map(toPlain).join('\n\n'),
      notesHtml: notes.map((n) => n.outerHTML).join(''),
    });
  });
  return out;
}

function CopyButton({label, primary, onCopy}) {
  return (
    <button type="button" data-label={label}
      className={clsx('email-copy-btn', primary && 'email-copy-primary')}
      onClick={(e) => onCopy(e.currentTarget)}>{label}</button>
  );
}

export default function EmailDashboard({groups}) {
  const refs = useRef({});
  const [emails, setEmails] = useState({});
  const [group, setGroup] = useState(null);
  const [sel, setSel] = useState(null);

  useEffect(() => {
    const all = {};
    groups.forEach((g) => { all[g.id] = refs.current[g.id] ? readEmails(refs.current[g.id]) : []; });
    setEmails(all);
    // A link such as /docs/emails#p0-introduction-to-the-pm opens that email.
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash) {
      groups.forEach((g) => {
        if (all[g.id].some((e) => e.id === hash)) { setGroup(g.id); setSel(hash); }
      });
    }
  }, []);

  const list = group ? emails[group] || [] : [];
  const email = list.find((e) => e.id === sel);

  return (
    <div className={styles.dash}>
      <div className={styles.groups}>
        {groups.map((g, i) => (
          <button key={g.id} type="button" aria-expanded={group === g.id}
            className={clsx(styles.group, group === g.id && styles.groupOn)}
            style={{'--stage': `var(--stage-${[1, 3, 5][i] || 3})`}}
            onClick={() => { setGroup(group === g.id ? null : g.id); setSel(null); }}>
            <span className={styles.groupNum}>{g.stages}</span>
            <span className={styles.groupTitle}>{g.label}</span>
            <span className={styles.groupBlurb}>{g.blurb}</span>
            <span className={styles.groupCount}>{(emails[g.id] || []).length} emails</span>
          </button>
        ))}
      </div>

      {!group && <p className={styles.hint}>Select a group to see its emails.</p>}

      {group && (
        <div className={styles.list}>
          {list.map((e) => (
            <button key={e.id} type="button" aria-expanded={sel === e.id}
              className={clsx(styles.item, sel === e.id && styles.itemOn)}
              onClick={() => setSel(sel === e.id ? null : e.id)}>
              <span className={styles.code}>{e.code}</span>
              <span className={styles.itemText}>
                <span className={styles.itemTitle}>{e.title}</span>
                <span className={styles.itemMeta}>{e.from} → {e.to}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {group && !email && <p className={styles.hint}>Select an email to open it.</p>}

      {email && (
        <div className={styles.email}>
          <div className={styles.emailHead}>
            <h3>{email.code}. {email.title}</h3>
            <button type="button" className={styles.close} aria-label="Close" onClick={() => setSel(null)}>×</button>
          </div>
          <dl className={styles.meta}>
            <dt>From</dt><dd>{email.from}</dd>
            <dt>To</dt><dd>{email.to}</dd>
            {email.cc && (<><dt>Cc</dt><dd>{email.cc}</dd></>)}
            {email.when && (<><dt>When</dt><dd>{email.when}</dd></>)}
            <dt>Subject</dt><dd><strong>{email.subject}</strong></dd>
          </dl>
          <div className="email-copy-bar">
            <CopyButton label="Copy email" primary onCopy={(b) => copy(email.bodyHtml, `Subject: ${email.subject}\n\n${email.bodyText}`, b)} />
            <CopyButton label="Copy subject" onCopy={(b) => copy(null, email.subject, b)} />
          </div>
          <div className={styles.body} dangerouslySetInnerHTML={{__html: email.bodyHtml}} />
          {email.notesHtml && <div className={styles.notes} dangerouslySetInnerHTML={{__html: email.notesHtml}} />}
        </div>
      )}

      {groups.map((g) => (
        <div key={g.id} hidden ref={(el) => { refs.current[g.id] = el; }}><g.Content /></div>
      ))}
    </div>
  );
}
