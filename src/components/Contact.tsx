import { profile } from '../content/profile';

const icons = {
  email:
    'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2 6.4 5 6.4-5H5.6zM5 9.3V17h14V9.3l-7 5.5-7-5.5z',
  linkedin:
    'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2.3 7.2V18h2.4v-7.8H6.3zM7.5 6.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm3.2 4v7.8h2.4v-4.1c0-1.1.5-1.9 1.5-1.9s1.3.8 1.3 1.9V18h2.4v-4.6c0-2.2-1.1-3.4-2.9-3.4-1 0-1.7.5-2.1 1.1v-.9h-2.6z',
  download: 'M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 18h16v2H4v-2z',
};

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} fillRule="evenodd" />
    </svg>
  );
}

export function Contact() {
  return (
    <section className="sec band" id="contact" aria-labelledby="contact-title">
      <div className="w">
        <h2 id="contact-title">Get in touch</h2>
        <div className="row2">
          <img className="ph" src={profile.portrait} alt={`Portrait of ${profile.name}`} width={1254} height={1254} />
          <div className="rt">
            <div>
              <p>{profile.openTo}</p>
              <p className="mail">{profile.email}</p>
            </div>
            <div className="links">
              <a className="tile wide cv" href={profile.resume} download>
                <Icon path={icons.download} />
                Download resume (PDF)
              </a>
              <a className="tile" href={`mailto:${profile.email}`}>
                <Icon path={icons.email} />
                Email me
              </a>
              <a className="tile" href={profile.linkedin}>
                <Icon path={icons.linkedin} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
