import type { CSSProperties } from 'react';
import { BIO, EMAIL, SOCIALS } from '../content';
import { Rich } from '../components/Rich';
import { asset } from '../router';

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
