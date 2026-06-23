function StoriesSction(){
    return (
        <>
<section id="stories">
 
  <div className="section-header reveal">
    <div className="header-left">
      <span className="s-label">Field Dispatches</span>
      <h2 className="section-title">Stories <em>from the road</em></h2>
    </div>
    <a href="#" className="view-all">
      All Stories
      <svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6"/>
      </svg>
    </a>
  </div>
 
  <div className="filter-bar reveal reveal-d1">
    <button className="filter-btn active">All</button>
    <button className="filter-btn">India</button>
    <button className="filter-btn">Southeast Asia</button>
    <button className="filter-btn">Middle East</button>
    <button className="filter-btn">Europe</button>
    <button className="filter-btn">Americas</button>
    <button className="filter-btn">Africa</button>
  </div>
 
  {/* <!-- Featured --> */}
  <div className="featured-wrap reveal reveal-d1">
    <article className="featured-card">
      <div className="featured-img">
        <div className="img-bg"></div>
        <div className="pillars">
          <div className="pillar" style={{height:'160px'}}></div>
          <div className="pillar" style={{height:'220px'}}></div>
          <div className="pillar" style={{height:'140px',width:'20px'}}></div>
          <div className="pillar" style={{height:'180px'}}></div>
          <div className="pillar" style={{height:'100px'}}></div>
        </div>
        <div className="img-badge">Featured</div>
        <div className="img-number">01</div>
      </div>
      <div className="featured-content">
        <div>
          <div className="story-meta">
            <span className="story-category">Rajasthan · India</span>
            <div className="meta-dot"></div>
            <span className="story-read-time">9 min read</span>
          </div>
          <h3 className="featured-title">Beneath the Blue City:<br/>What Jodhpur Hides from Tourists</h3>
          <p className="featured-desc">The painted walls of Jodhpur's old city conceal lanes that no guidebook dares to mark — where potters still fire clay using methods older than the Mughal empire, and old women press marigolds into dye vats at 4 a.m. I spent eleven days losing myself in them.</p>
        </div>
        <div className="featured-footer">
          <div className="author-info">
            <div className="author-avatar">A</div>
            <div>
              <div className="author-name">Arjun Mehta</div>
              <div className="author-date">March 2025 · 11 days in Rajasthan</div>
            </div>
          </div>
          <a href="#" className="read-btn">
            Read Story
            <svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
          </a>
        </div>
      </div>
    </article>
  </div>
 
  {/* <!-- Grid --> */}
  <div className="grid-wrap">
    <div className="story-grid">
 
      <article className="story-card reveal reveal-d1">
        <div className="card-img">
          <div className="card-img-bg ci-1">
            <div className="img-orb" style={{width:'200px',height:'200px',background:'rgba(200,91,26,0.18)',top:'-40px',left:'-40px'}}></div>
          </div>
          <span className="card-badge badge-rust">Long Read</span>
          <div className="card-number">02</div>
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span className="card-category">Varanasi · India</span>
            <div className="meta-dot"></div>
            <span className="card-time">14 min</span>
          </div>
          <h3 className="card-title">The Ghats at <em>3 a.m.</em> — A City That Never Sleeps</h3>
          <p className="card-excerpt">Before the pilgrims arrive, before the smoke rises from Manikarnika — Varanasi has a silence that demands you listen.</p>
          <div className="card-footer">
            <div className="card-author">
              <div className="card-avatar av-1"></div>
              <span className="card-author-name">Priya Nair</span>
            </div>
            <div className="card-arrow">
              <svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </div>
          </div>
        </div>
      </article>
 
      <article className="story-card reveal reveal-d2">
        <div className="card-img">
          <div className="card-img-bg ci-2">
            <div className="img-orb" style={{width:'180px',height:'180px',background:'rgba(201,168,76,0.13)',bottom:'-40px',right:'-30px'}}></div>
          </div>
          <span className="card-badge badge-gold">Hidden Gem</span>
          <div className="card-number">03</div>
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span className="card-category">Oman · Middle East</span>
            <div className="meta-dot"></div>
            <span className="card-time">7 min</span>
          </div>
          <h3 className="card-title"><em>Empty Quarter</em> — Driving into Nothing</h3>
          <p className="card-excerpt">A rented 4×4, no cell signal, and 250,000 km² of the world's largest sand desert. The Rub' al Khali doesn't forgive the unprepared.</p>
          <div className="card-footer">
            <div className="card-author">
              <div className="card-avatar av-2"></div>
              <span className="card-author-name">Sena Yilmaz</span>
            </div>
            <div className="card-arrow">
              <svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </div>
          </div>
        </div>
      </article>
 
      <article className="story-card reveal reveal-d3">
        <div className="card-img">
          <div className="card-img-bg ci-3">
            <div className="img-orb" style={{width:'160px',height:'160px',background:'rgba(26,80,120,0.22)',top:'20px',right:'20px'}}></div>
          </div>
          <span className="card-badge badge-dim">Photo Essay</span>
          <div className="card-number">04</div>
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span className="card-category">Tbilisi · Georgia</span>
            <div className="meta-dot"></div>
            <span className="card-time">5 min</span>
          </div>
          <h3 className="card-title">Balconies, <em>Wine</em> & the Weight of an Old City</h3>
          <p className="card-excerpt">Tbilisi's old town is held together by painted wood and polyphonic song. A photo essay from the balconies of Abanotubani.</p>
          <div className="card-footer">
            <div className="card-author">
              <div className="card-avatar av-3"></div>
              <span className="card-author-name">Kiran Das</span>
            </div>
            <div className="card-arrow">
              <svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </div>
          </div>
        </div>
      </article>
 
    </div>
  </div>
 
  {/* <!-- Quick reads strip --> */}
  <div className="strip-wrap">
    <div className="strip-header reveal">
      <span className="strip-label">Quick Reads</span>
      <div className="strip-line"></div>
    </div>
    <div className="strip-list">
      <div className="strip-item reveal reveal-d1">
        <span className="strip-cat">Kerala · India</span>
        <p className="strip-title">Backwater <em>Silence</em> on a Budget Houseboat</p>
        <span className="strip-info">4 min · Arjun Mehta</span>
      </div>
      <div className="strip-item reveal reveal-d2">
        <span className="strip-cat">Istanbul · Turkey</span>
        <p className="strip-title">The Grand Bazaar After <em>Closing Time</em></p>
        <span className="strip-info">3 min · Sena Yilmaz</span>
      </div>
      <div className="strip-item reveal reveal-d3">
        <span className="strip-cat">Kyoto · Japan</span>
        <p className="strip-title">Solo in <em>Autumn</em>: A Walk Through Arashiyama</p>
        <span className="strip-info">5 min · Priya Nair</span>
      </div>
      <div className="strip-item reveal reveal-d4">
        <span className="strip-cat">Morocco · Africa</span>
        <p className="strip-title">Lost in the <em>Fes el-Bali</em> Medina (and Glad For It)</p>
        <span className="strip-info">6 min · Kiran Das</span>
      </div>
    </div>
  </div>
 
</section>
        </>
    );
}
export default StoriesSction        