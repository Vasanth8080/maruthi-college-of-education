/**
 * Headings used to mark one accent word with *asterisks*. This design sets every
 * heading in one voice, so the marks are dropped. Everything is escaped, so a
 * heading can never carry markup.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const accent = (t: string): string => esc(plain(t));

/** The same heading as plain text, for titles, labels and alt text. */
export const plain = (t: string): string => t.replace(/\*([^*]+)\*/g, '$1');
