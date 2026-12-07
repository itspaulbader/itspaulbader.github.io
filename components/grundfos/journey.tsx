const routes = [
  { name: 'Home', detail: 'Today’s events', steps: ['Event details', 'Location & map'] },
  { name: 'Week', detail: 'Monday–Friday', steps: ['Choose a day', 'Full day’s agenda'] },
  { name: 'Colleagues', detail: 'Participant directory', steps: ['Find a person', 'Photo, role & biography'] },
  { name: 'Log out', detail: 'Sign-out confirmation', steps: ['Confirm', 'Signed out'] },
];

/** From invitation to the four main routes of the guide. */
export function GrundfosJourney() {
  return <figure className="journey" aria-label="App journey from invitation to the four main navigation routes">
    <div className="journey__entry"><span>Email invitation</span><span>Scan a QR code</span></div>
    <div className="journey__stem" aria-hidden="true"/>
    <div className="journey__login"><span>Sign in</span><strong>Company Microsoft account</strong></div>
    <div className="journey__stem" aria-hidden="true"/>
    <div className="journey__hub">Home<span>See today’s events</span></div>
    <div className="journey__routes">
      {routes.map(route => <div className="journey__route" key={route.name}>
        <h3>{route.name}</h3>
        <p>{route.detail}</p>
        <ol>{route.steps.map(step => <li key={step}>{step}</li>)}</ol>
      </div>)}
    </div>
    <figcaption className="figcaption">From invitation to the information people need during the summit.</figcaption>
  </figure>;
}
