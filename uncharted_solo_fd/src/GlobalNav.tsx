import './GlobalNav.css'

function GlobalNav(){
 return (
 <>
 <div className="hero"></div>
 
{/* <!-- ── Global Navigation ─────────────────────── --> */}
<nav>
  <a href="#" className="logo">
    <span className="logo-main">Uncharted Solo</span>
  </a>
  
  {/* <!-- Desktop links --> */}
  <ul className="nav-links">
    <li><a href="#">Destinations</a></li>
    <li><a href="#" className="active">Stories</a></li>
    <li><a href="#">Explore India</a></li>
    <li><a href="#">About</a></li>
  </ul>
 
  {/* <!-- Hamburger (mobile) --> */}
  <button className="hamburger" id="hamburger" aria-label="Toggle menu">
    <span></span><span></span><span></span>
  </button>
</nav>
 
{/* <!-- Mobile drawer --> */}
<div className="mobile-menu" id="mobileMenu">
  <ul>
    <li><a href="#">Destinations</a></li>
    <li><a href="#">Stories</a></li>
    <li><a href="#">Explore India</a></li>
    <li><a href="#">About</a></li>
  </ul>
</div>
 </>);
}
export default GlobalNav;