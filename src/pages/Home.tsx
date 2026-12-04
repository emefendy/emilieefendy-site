import type { CSSProperties } from 'react';
import { BIO, EMAIL, HIGHLIGHTS, SOCIALS } from '../content';
import { Rich } from '../components/Rich';
import { asset, Link } from '../router';

export function Home() {
  return (
    <div className="home">
      <div className="home-photo enter">
        <img src={asset('img/avatar.jpg')} alt="Emilie Efendy" width={480} height={480} />
      </div>
      <div className="home-box enter" style={{ '--d': '120ms' } as CSSProperties}>
        {BIO.map((parts, i) => (
          <p key={i} className="bio">
            <Rich parts={parts} />
          </p>
        ))}

        <div className="worked">
          <p>Things I’ve worked on:</p>
          <ul>
            {HIGHLIGHTS.map((h) => (
              <li key={h.to}>
                <Link className="u" to={h.to}>
                  {h.label}
                </Link>
                : {h.note}
              </li>
            ))}
          </ul>
        </div>

        <p className="contact">
          <a className="u" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <span aria-hidden="true">/</span>
          <a className="u" href={SOCIALS.github} target="_blank" rel="noopener">
            github
          </a>
          <span aria-hidden="true">/</span>
          <a className="u" href={SOCIALS.linkedin} target="_blank" rel="noopener">
            linkedin
          </a>
        </p>
      </div>
    </div>
  );
}
