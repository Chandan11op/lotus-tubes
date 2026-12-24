import React from 'react';

const DISCIPLINES = [
  {
    slug: 'sanitary-pipes',
    title: 'Sanitary\nPipes & Tubes',
    desc: 'SS 304 and SS 316L welded and seamless tubing with electro-polished (EP) and mechanically polished (MP) finishes.',
    icon: (
      <svg viewBox="0 0 38 38" aria-hidden="true">
        <rect x="4" y="12" width="30" height="14" rx="2" />
        <path d="M10 12v14M28 12v14M15 19h8" />
      </svg>
    ),
  },
  {
    slug: 'sanitary-fittings',
    title: 'Sanitary\nPipe Fittings',
    desc: 'Hygienic 90° and 45° bends, equal and reducing tees, concentric and eccentric reducers with smooth internal radii.',
    icon: (
      <svg viewBox="0 0 38 38" aria-hidden="true">
        <path d="M7 31V18a11 11 0 0 1 11-11h13M14 31V18a4 4 0 0 1 4-4h13" />
        <path d="M5 31h11M31 5v11" />
      </svg>
    ),
  },
  {
    slug: 'tri-clamp',
    title: 'Tri-Clamp\n& Unions',
    desc: 'Ferrules, single/double pin clamps, SMS 1145 and DIN 11851 unions engineered for rapid CIP/SIP disassembly.',
    icon: (
      <svg viewBox="0 0 38 38" aria-hidden="true">
        <circle cx="19" cy="19" r="11" />
        <circle cx="19" cy="19" r="5" />
        <path d="M19 4v4M19 30v4M4 19h4M30 19h4" />
      </svg>
    ),
  },
  {
    slug: 'gaskets',
    title: 'Hygienic\nGaskets',
    desc: 'Silicone, EPDM, PTFE, and FKM/Viton Tri-Clamp sealing rings compatible with high-purity thermal cycling.',
    icon: (
      <svg viewBox="0 0 38 38" aria-hidden="true">
        <circle cx="19" cy="19" r="13" />
        <circle cx="19" cy="19" r="7" />
      </svg>
    ),
  },
  {
    slug: 'manual-valves',
    title: 'Manual &\nActuated Valves',
    desc: 'Sanitary butterfly, diaphragm, 3-piece TC ball, sampling, and pneumatic valves configured per line requirement.',
    icon: (
      <svg viewBox="0 0 38 38" aria-hidden="true">
        <path d="M19 6v10M12 6h14M6 21h26v10H6z" />
        <circle cx="19" cy="26" r="3" />
      </svg>
    ),
  },
  {
    slug: 'tank-cleaning',
    title: 'Tank &\nCIP Systems',
    desc: 'Static and 360° rotary spray balls, pressure manholes, and borosilicate sight glasses for hygienic vessels.',
    icon: (
      <svg viewBox="0 0 38 38" aria-hidden="true">
        <path d="M19 4v7M14 11h10" />
        <circle cx="19" cy="18" r="5" />
        <path d="M10 25l-4 5M19 26v7M28 25l4 5" />
      </svg>
    ),
  },
];

export const ScrollScrubTrack = ({
  trackRef,
  sceneRef,
  videoRef,
  giantRef,
  stripRef,
  kmhRef,
  onNavigate,
}) => {
  return (
    <section className="le-track" id="services" ref={trackRef} aria-label="Sanitary Flow Disciplines">
      <div className="le-scene" ref={sceneRef}>
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/assets/images/company/lotus-sanitary-flow-poster.jpg"
          src="/assets/videos/heroes/lotus-sanitary-flow.mp4"
        />
        <div className="le-giant" ref={giantRef} aria-hidden="true">
          Sanitary flow
        </div>
        <div className="le-speed" aria-live="off">
          <span ref={kmhRef}>00</span> FLOW/S
        </div>
        <div className="le-band">
          <div className="le-strip" ref={stripRef}>
            <div className="le-lead">
              <h2>
                Everything your
                <br />
                process needs.
                <br />
                <b>Under one roof.</b>
              </h2>
              <div className="cols">
                <p>
                  From clean-bore sanitary tubing and orbital-weld fittings to Tri-Clamp assemblies and automated valves,
                  Lotus Tubes coordinates every component in SS 304 and SS 316L.
                </p>
                <p>
                  One Mumbai supply desk, heat-number traceability, and documentation confirmed against each enquiry.
                </p>
              </div>
            </div>

            <div className="le-cards">
              {DISCIPLINES.map((item) => (
                <a
                  key={item.slug}
                  href={`/category/${item.slug}`}
                  className="le-card"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(`/category/${item.slug}`);
                    }
                  }}
                >
                  {item.icon}
                  <h3>
                    {item.title.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {i > 0 && <br />}
                        {line}
                      </React.Fragment>
                    ))}
                  </h3>
                  <p>{item.desc}</p>
                </a>
              ))}
            </div>
          </div>

          <a
            className="le-spill"
            href="#catalogue"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore product lines ↓
          </a>
        </div>
      </div>
    </section>
  );
};

export default ScrollScrubTrack;
