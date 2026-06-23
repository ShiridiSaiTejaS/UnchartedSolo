import StoriesSction from './StoriesSection.tsx'
import './Stories.css';
function StoriesHome(){
    return (
        <>
  <section id="hero">
  <div className="bg-base"></div>
  <div className="stars" id="stars"></div>
 
  <div className="blob blob-1"></div>
  <div className="blob blob-2"></div>
  <div className="blob blob-3"></div>
 
  {/* <!-- Architecture silhouette --> */}
  <svg className="silhouette" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="archGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1a1008" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#0c0c10" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <path d="M0,400 L0,280 L60,280 L60,240 L80,240 L80,260 L100,260 L100,240 L120,240 L120,280
             L180,280 L180,200 L200,200 L200,180 L210,180 L210,200 L230,200 L230,160 L240,140
             L250,160 L250,200 L300,200 L300,220 L340,220 L340,180 L360,150 L380,180 L380,220
             L420,220 L420,260 L460,260 L460,200 L480,180 L490,160 L500,180 L510,200 L510,260
             L560,260 L560,240 L580,220 L600,200 L620,180 L640,200 L660,220 L680,240 L700,260
             L720,260 L720,240 L740,220 L760,200 L790,180 L810,200 L840,240 L860,260
             L900,260 L900,280 L940,280 L940,260 L960,240 L980,220 L1000,240 L1020,260
             L1060,260 L1060,220 L1080,200 L1100,180 L1120,200 L1140,220 L1160,260
             L1200,260 L1200,280 L1260,280 L1260,260 L1280,240 L1300,260 L1320,280
             L1380,280 L1380,300 L1440,300 L1440,400 Z"
          fill="url(#archGrad)" opacity="0.9"/>
    <rect x="230" y="80" width="20" height="80" fill="#1a1008" opacity="0.7"/>
    <polygon points="240,60 228,80 252,80" fill="#1a1008" opacity="0.7"/>
    <rect x="360" y="100" width="18" height="60" fill="#1a1008" opacity="0.6"/>
    <polygon points="369,82 357,100 381,100" fill="#1a1008" opacity="0.6"/>
    <rect x="490" y="90" width="22" height="70" fill="#1a1008" opacity="0.75"/>
    <polygon points="501,70 487,90 515,90" fill="#1a1008" opacity="0.75"/>
    <rect x="790" y="110" width="16" height="70" fill="#1a1008" opacity="0.5"/>
    <polygon points="798,94 786,110 810,110" fill="#1a1008" opacity="0.5"/>
    <rect x="1100" y="100" width="20" height="80" fill="#1a1008" opacity="0.65"/>
    <polygon points="1110,82 1098,100 1122,100" fill="#1a1008" opacity="0.65"/>
    <line x1="240" y1="90" x2="240" y2="140" stroke="rgba(200,91,26,0.12)" stroke-width="1"/>
    <line x1="501" y1="100" x2="501" y2="155" stroke="rgba(200,91,26,0.1)" stroke-width="1"/>
    <line x1="1110" y1="110" x2="1110" y2="170" stroke="rgba(200,91,26,0.1)" stroke-width="1"/>
    <ellipse cx="720" cy="390" rx="500" ry="55" fill="rgba(180,80,15,0.05)"/>
  </svg>
 
  {/* <!-- Hero content --> */}
  <div className="hero-content">
    <div>
      <span className="display-uncharted">UNCHARTED</span>
      <span className="display-solo">SOLO</span>
    </div>
 
    <p className="hero-subtitle">Stories &nbsp;·&nbsp; Beyond &nbsp;·&nbsp; Maps</p>
 
    <div className="rule-row">
      <div className="rule-dot"></div>
      <div className="rule-line"></div>
    </div>
 
    <p className="hero-copy">
      A solo traveler's portal to discover hidden destinations,<br />
      ancient histories, and untold stories from across the world.
    </p>
 
    <div className="cta-row">
      <a href="#stories" className="btn-primary">Begin Journey →</a>
      <a href="#" className="btn-secondary">
        <span className="play-icon"></span>
        Watch Stories
      </a>
    </div>
 
    {/* <!-- Stats (desktop: absolute; mobile: static via media query) --> */}
    <div className="stats-row">
      <div className="stat">
        <span className="stat-value">12K+</span>
        <span className="stat-label">Destinations</span>
      </div>
      <div className="stat-div"></div>
      <div className="stat">
        <span className="stat-value">340+</span>
        <span className="stat-label">Stories</span>
      </div>
      <div className="stat-div"></div>
      <div className="stat">
        <span className="stat-value">50K+</span>
        <span className="stat-label">Explorers</span>
      </div>
    </div>
  </div>
 
  {/* <!-- Scroll cue --> */}
  <a href="#stories" className="scroll-indicator">
    <span className="scroll-text">scroll to explore</span>
    <div className="scroll-dot"></div>
  </a>
</section>
 <StoriesSction />
 
 
        </>
    );
}

export default StoriesHome