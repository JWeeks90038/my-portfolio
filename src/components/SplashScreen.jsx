export default function SplashScreen({ phase, reducedMotion }) {
  return (
    <div
      className={`splash-screen splash-screen--${phase}${reducedMotion ? ' splash-screen--reduced' : ''}`}
      aria-hidden="true"
    >
      <div className="splash-screen__veil"></div>
      <div className="splash-screen__center">
        <div className="splash-screen__orbit" aria-hidden="true">
          <span className="splash-ring splash-ring--outer"></span>
          <span className="splash-ring splash-ring--inner"></span>
        </div>
        <p className="splash-screen__name">Jonas Weeks</p>
      </div>
    </div>
  );
}