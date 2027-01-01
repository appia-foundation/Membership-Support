// Shared by the email pages and the email dashboard.

export function toPlain(node) {
  if (node.tagName === 'UL' || node.tagName === 'OL') {
    return Array.from(node.children).map((li) => `- ${toPlain(li)}`).join('\n');
  }
  const clone = node.cloneNode(true);
  clone.querySelectorAll('a').forEach((a) => {
    const text = a.textContent.trim();
    const href = a.getAttribute('href') || '';
    a.replaceWith(/^https?:/.test(href) && text !== href ? `${text} (${href})` : text);
  });
  return clone.textContent.trim();
}

export async function copy(html, text, button) {
  const original = button.dataset.label;
  try {
    if (html && navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], {type: 'text/html'}),
          'text/plain': new Blob([text], {type: 'text/plain'}),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(text);
    }
    button.textContent = 'Copied ✓';
  } catch (e) {
    button.textContent = 'Copy failed. Select the text instead.';
  }
  setTimeout(() => { button.textContent = original; }, 2000);
}
