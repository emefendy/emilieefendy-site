import type { Rich as RichText } from '../content';
import { Link } from '../router';

/** Renders text with links in it (see `Rich` in content/types.ts). */
export function Rich({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === 'string') return part;
        if ('to' in part)
          return (
            <Link key={i} className="u" to={part.to}>
              {part.text}
            </Link>
          );
        return (
          <a key={i} className="u" href={part.href} target="_blank" rel="noopener">
            {part.text}
          </a>
        );
      })}
    </>
  );
}
