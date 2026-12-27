import { Fragment } from 'react';

/**
 * Renders inline *italic* terms using Newsreader italic in restrained Merdeka crimson.
 */
export function renderEditorialText(text: string) {
  const parts = text.split(/(\*[^*\n]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="font-serif italic text-[1.06em] text-[#B91C1C]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}
