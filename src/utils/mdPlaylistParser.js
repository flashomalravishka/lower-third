// Parses a .md file into an ordered playlist of lower-third entries
export function parseMarkdownPlaylist(markdownText, fallbackDefaults = {}) {
  if (!markdownText || typeof markdownText !== 'string') return [];

  const lines = markdownText.split(/\r?\n/);
  const items = [];

  for (let rawLine of lines) {
    let line = rawLine.trim();
    if (!line) continue;

    // Skip markdown horizontal rules or code fences
    if (/^(-{3,}|\*{3,}|_{3,}|```.*)$/.test(line)) continue;

    // Strip leading markdown headings (#, ##, ###) or list markers (-, *, +, 1.)
    line = line.replace(/^(#{1,6}\s+|[-*+]\s+|\d+[.)]\s+)/, '').trim();
    if (!line) continue;

    // Optional bold/italic wrappers around whole line
    line = line.replace(/^\*\*(.*)\*\*$/, '$1').replace(/^__(.*)__$/, '$1').trim();

    // Format: Main Title | Subtitle | Year | Event Name
    const parts = line.split('|').map((part) => part.trim());

    const mainTitle = parts[0] || '';
    if (!mainTitle) continue;

    const subTitle = parts[1] !== undefined ? parts[1] : '';
    const yearText =
      parts[2] && parts[2].length > 0
        ? parts[2]
        : fallbackDefaults.yearText || '2026';
    const eventText =
      parts[3] && parts[3].length > 0
        ? parts[3]
        : fallbackDefaults.eventText || 'Mahinda College Prize Distribution';

    items.push({
      mainTitle,
      subTitle,
      yearText,
      eventText,
    });
  }

  return items;
}