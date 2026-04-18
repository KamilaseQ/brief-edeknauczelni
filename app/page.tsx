const benefits = [
  'zrozumieć praktyczny potencjał humanoidów zanim staną się standardem rynkowym',
  'dotrzeć do młodych, ambitnych i przedsiębiorczych odbiorców na jednej z najlepszych uczelni',
  'wziąć udział w rozmowie o przyszłości interakcji człowieka z maszyną',
  'pojawić się w przestrzeni łączącej technologię, media, edukację i biznes',
  'porozmawiać bezpośrednio z twórcami jednego z najbardziej viralowych projektów w Polsce',
  'zobaczyć na żywo robota humanoidalnego z globalną rozpoznawalnością',
  'nawiązać kontakty z innymi osobami i organizacjami zainteresowanymi innowacjami',
  'być przy temacie humanoidów zanim stanie się oczywisty dla większości rynku',
];

const topics = [
  'relacja człowieka z robotem humanoidalnym',
  'potencjał humanoidów jako kierunku, którym warto interesować się już dziś',
  'jak takie projekty przyciągają uwagę rynku, mediów i biznesu',
  'rola odwagi, zaangażowania i działania poza standardowym schematem',
];

const schedule = [
  'Przywitanie uczestników',
  'Wystąpienia zaproszonych ekspertów',
  'Część studencka — projekt i znaczenie aktywnego działania',
  'Spotkanie z Edwardem Warchockim na żywo',
  'Rozmowa o projekcie, jego znaczeniu i potencjale',
  'Sesja Q&A',
];

const organizers = [
  {
    initials: 'KT',
    name: 'Kamil Tański',
    role: 'Student WEiTI PW',
    phone: '+48 501 747 490',
    linkedin: 'https://www.linkedin.com/in/kamil-ta%C5%84ski-05141736a/',
    instagram: 'https://www.instagram.com/',
  },
  {
    initials: 'LB',
    name: 'Leon Bednarski',
    role: 'Student WAiNS PW',
    phone: '+48 728 561 373',
    linkedin: 'https://www.linkedin.com/in/leon-bednarski-96089b402/',
    instagram: 'https://www.instagram.com/',
  },
];

/* ─── Icons ──────────────────────────────────────────────────── */

function IgIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LiIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.94a8.26 8.26 0 0 0 4.83 1.54V7.02a4.85 4.85 0 0 1-1.06-.33z" />
    </svg>
  );
}

function GlobeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */

export default function Page() {
  return (
    <main>

      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="hero">
        <span className="heroOrb heroOrbBlue" aria-hidden="true" />
        <span className="heroOrb heroOrbCyan"  aria-hidden="true" />

        <div className="shell heroGrid">
          <div className="heroIn">
            <p className="eyebrow light">Brief wydarzenia</p>
            <h1>Człowieku!<br />Edek na uczelni</h1>
            <div className="heroMeta">
              <span>29 KWIETNIA</span>
              <span>14:00 – 16:00</span>
              <span>MAŁA AULA · PW</span>
              <span>PATRONAT: WAiNS PW</span>
            </div>
            <div className="heroOrgPills">
              <a href="tel:+48501747490" className="heroOrgPill">
                <PhoneIcon /> Kamil Tański &nbsp;·&nbsp; +48 501 747 490
              </a>
              <a href="tel:+48728561373" className="heroOrgPill">
                <PhoneIcon /> Leon Bednarski &nbsp;·&nbsp; +48 728 561 373
              </a>
            </div>
            <a
              href="https://edeknauczelni.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="heroSiteLink"
            >
              <GlobeIcon size={15} /> edeknauczelni.pl
            </a>
          </div>

          <div className="heroImgWrap heroInDelay">
            <img src="/baner.png" alt="Człowieku! Edek na uczelni" className="heroImg" />
          </div>
        </div>
      </section>

      {/* ══ 01 / O WYDARZENIU ═════════════════════════════════ */}
      <section className="section">
        <div className="shell twoColNarrow">
          <div data-reveal>
            <span className="secNum">01 / O WYDARZENIU</span>
            <p className="eyebrow blue">Co to za wydarzenie</p>
            <h2 style={{ marginTop: 6, marginBottom: 12 }}>29 kwietnia, Politechnika Warszawska</h2>
            <p>
              Spotkanie z udziałem Edwarda Warchockiego — projektu, który w krótkim czasie
              przyciągnął setki milionów odbiorców i stał się jednym z najmocniej rozpoznawalnych
              symboli nowej fali technologii w Polsce i na świecie.
            </p>
            <p>
              Wydarzenie połączy obecność robota na żywo, rozmowę o przyszłości interakcji
              człowieka z maszyną oraz perspektywę humanoidów jako kierunku, który może
              zrewolucjonizować rynek i wpłynąć na nowe modele biznesowe.
            </p>
          </div>

          <div data-reveal data-delay="2">
            <div className="infoPanel">
              <div className="infoGrid">
                <div className="infoCard accent">
                  <span>Data</span>
                  <strong>29 kwietnia</strong>
                </div>
                <div className="infoCard">
                  <span>Godzina</span>
                  <strong>14:00 – 16:00</strong>
                </div>
                <div className="infoCard wide">
                  <span>Miejsce</span>
                  <strong>Mała Aula, Politechnika Warszawska</strong>
                </div>
                <div className="infoCard">
                  <span>Patronat</span>
                  <strong>WAiNS PW</strong>
                </div>
                <div className="infoCard">
                  <span>Wstęp</span>
                  <strong>Otwarty</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 02–03 / KONTEKST + KORZYŚCI ══════════════════════ */}
      <section className="section mutedSection">
        <div className="shell">
          <div data-reveal className="callout">
            <span className="secNum">02 / KONTEKST</span>
            <p>
              Humanoidy stają się zarówno dla funkcjonujących firm, jak i dla młodych ludzi
              wchodzących dopiero na rynek, sygnałem nadchodzących zmian i nowych możliwości
              biznesowych. To szansa, by wejść w trendujący kierunek zanim stanie się oczywisty
              dla większości — i zbudować przewagę, która procentuje z czasem. Niezależnie od tego,
              czy reprezentujesz organizację, markę, czy dopiero szukasz swojego miejsca
              w innowacyjnym biznesie.
            </p>
          </div>

          <div>
            <div data-reveal>
              <span className="secNum">03 / KORZYŚCI</span>
              <p className="eyebrow blue">Dla uczestników i partnerów</p>
              <h2 style={{ marginTop: 6 }}>Dzięki temu wydarzeniu możesz:</h2>
            </div>
            <div className="benefitsGrid" style={{ marginTop: 14 }}>
              {benefits.map((item, i) => (
                <div
                  className="benefitCard"
                  key={item}
                  data-reveal
                  data-delay={String((i % 2) + 1)}
                >
                  <span className="dot" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 04 / PROGRAM ══════════════════════════════════════ */}
      <section className="section">
        <div className="shell twoColNarrow">
          <div data-reveal>
            <span className="secNum">04 / PROGRAM</span>
            <p className="eyebrow blue">Tematyka spotkania</p>
            <h2 style={{ marginTop: 6 }}>Jakie tematy będą poruszane</h2>
            <div className="topicList" style={{ marginTop: 14 }}>
              {topics.map((item) => (
                <div className="topicRow" key={item}>
                  <span />
                  <p style={{ color: 'var(--text)' }}>{item}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 16 }}>
              Twórcy projektu dają uczestnikom rzadką okazję do bezpośredniej rozmowy
              z osobami, które realnie go budują od środka.
            </p>
          </div>

          <div data-reveal data-delay="2">
            <div className="scheduleCard">
              <span className="secNum">Przebieg</span>
              <p className="eyebrow blue">Ramowy plan spotkania</p>
              <div className="scheduleList" style={{ marginTop: 12 }}>
                {schedule.map((item, index) => (
                  <div key={item}>
                    {index === 3 && (
                      <div className="scheduleBreak">
                        <span>Część z Edwardem</span>
                      </div>
                    )}
                    <div
                      className="scheduleRow"
                      data-reveal
                      data-delay={String(Math.min(index + 1, 5))}
                    >
                      <div className="num">{String(index + 1).padStart(2, '0')}</div>
                      <div className="scheduleText">{item}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 05 / O EDWARDZIE ══════════════════════════════════ */}
      <section className="section darkBand">
        <div className="shell twoCol">
          <div data-reveal>
            <span className="secNumDark">05 / O PROJEKCIE</span>
            <p className="eyebrow light">Gość specjalny</p>
            <h2 style={{ marginTop: 6, marginBottom: 12 }}>
              Edward Warchocki
            </h2>
            <p>
              Robot humanoidalny z globalną rozpoznawalnością. Projekt, który udowodnił,
              że humanoidy mogą generować realne zasięgi, przyciągać uwagę mediów i otwierać
              rozmowy o potencjale biznesowym — i to wszystko jednocześnie.
            </p>

            <div className="edwardLinks" data-reveal data-delay="1">
              <span className="secNumDark" style={{ marginBottom: 8 }}>Śledź projekt</span>
              <div className="edwardLinkRow">
                <a href="https://www.tiktok.com/@edwardwarchocki" target="_blank" rel="noopener noreferrer" className="edwardLinkBtn">
                  <TikTokIcon size={15} /> TikTok
                </a>
                <a href="https://www.instagram.com/edwardwarchocki/?hl=en" target="_blank" rel="noopener noreferrer" className="edwardLinkBtn">
                  <IgIcon size={15} /> Instagram
                </a>
                <a href="https://www.warchocki.pl" target="_blank" rel="noopener noreferrer" className="edwardLinkBtn">
                  <GlobeIcon size={15} /> Strona
                </a>
              </div>
            </div>

            <div className="statsGrid" style={{ marginTop: 20 }}>
              <div className="statCard" data-reveal data-delay="1">
                <strong>500+ mln</strong>
                <span>wyświetleń</span>
              </div>
              <div className="statCard" data-reveal data-delay="2">
                <strong>#1</strong>
                <span>robot influencer PL</span>
              </div>
              <div className="statCard" data-reveal data-delay="3">
                <strong>global</strong>
                <span>zainteresowanie mediów</span>
              </div>
            </div>
          </div>

          <div className="edwardImgWrap" data-reveal data-delay="2">
            <img src="/edward.jpg" alt="Edward Warchocki" className="edwardImg" />
          </div>
        </div>
      </section>

      {/* ══ 06 / PODSUMOWANIE ═════════════════════════════════ */}
      <section className="section finalSection">
        <div className="shell finalCard" data-reveal>
          <span className="secNum">06 / PODSUMOWANIE</span>
          <p className="eyebrow blue">Podsumowanie</p>
          <h2 style={{ marginTop: 6, marginBottom: 10 }}>
            Wydarzenie dla tych, którzy chcą być blisko technologii wcześniej niż inni
          </h2>
          <p>
            Człowieku! Edek na uczelni to spotkanie dla osób i organizacji rozumiejących,
            że największe szanse pojawiają się wtedy, gdy większość dopiero zaczyna
            dostrzegać kierunek zmian.
          </p>
          <div className="finalMeta">
            <span>29 KWIETNIA</span>
            <span>14:00 – 16:00</span>
            <span>MAŁA AULA · POLITECHNIKA WARSZAWSKA</span>
          </div>
        </div>
      </section>

      {/* ══ 07 / KONTAKT ══════════════════════════════════════ */}
      <section className="section organizersSection">
        <div className="shell">
          <div data-reveal>
            <span className="secNum">07 / KONTAKT</span>
            <p className="eyebrow blue">Organizatorzy i linki</p>
            <h2 style={{ marginTop: 6 }}>Skontaktuj się lub dowiedz się więcej</h2>
          </div>

          {/* Linki do wydarzenia — 3-kolumnowy grid */}
          <div className="eventLinksGrid" data-reveal data-delay="1">
            <a href="https://edeknauczelni.pl" target="_blank" rel="noopener noreferrer" className="eventLinkCard eventLinkCardMain">
              <GlobeIcon size={20} />
              <div>
                <span className="eventLinkLabel">Strona konferencji</span>
                <span className="eventLinkValue">edeknauczelni.pl</span>
              </div>
            </a>
            <a href="https://www.instagram.com/kamil_i_leon/" target="_blank" rel="noopener noreferrer" className="eventLinkCard">
              <IgIcon size={20} />
              <div>
                <span className="eventLinkLabel">Instagram</span>
                <span className="eventLinkValue">@kamil_i_leon</span>
              </div>
            </a>
            <a href="https://www.tiktok.com/@kamilileon" target="_blank" rel="noopener noreferrer" className="eventLinkCard">
              <TikTokIcon size={18} />
              <div>
                <span className="eventLinkLabel">TikTok</span>
                <span className="eventLinkValue">@kamilileon</span>
              </div>
            </a>
          </div>

          {/* Karty organizatorów */}
          <div className="organizersGrid">
            {organizers.map((org, i) => (
              <div
                className="organizerCard"
                key={org.phone}
                data-reveal
                data-delay={String(i + 2)}
              >
                <div className="organizerAvatar">{org.initials}</div>
                <div className="organizerBody">
                  <div className="organizerInfo">
                    <strong>{org.name}</strong>
                    <span>{org.role}</span>
                  </div>
                  <div className="organizerActions">
                    <a href={`tel:${org.phone.replace(/\s/g, '')}`} className="phoneBtn">
                      <PhoneIcon /> {org.phone}
                    </a>
                    <a
                      href={org.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="socialIconBtn"
                      aria-label="LinkedIn"
                    >
                      <LiIcon size={14} />
                    </a>
                    <a
                      href={org.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="socialIconBtn"
                      aria-label="Instagram"
                    >
                      <IgIcon size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FOOTER ════════════════════════════════════════════ */}
      <footer className="siteFooter">
        <div className="shell footerInner">
          <span>Człowieku! Edek na uczelni · 29 KWIETNIA · POLITECHNIKA WARSZAWSKA</span>
          <a
            href="https://edeknauczelni.pl"
            target="_blank"
            rel="noopener noreferrer"
            className="footerWebsiteLink"
          >
            <GlobeIcon size={13} /> edeknauczelni.pl
          </a>
        </div>
      </footer>

    </main>
  );
}
