// Seasonal greeting line at the very top of every page, and the band under each
// page's top header. Both are hidden by default in CSS and shown only under
// body[data-christmas] (December) or body[data-new-year] (1 to 7 January), which
// ChristmasTheme owns. No date check here.
export default function FestiveStrip() {
  return (
    <div className="festive-strip" role="note" aria-label="Season's greetings">
      <span className="festive-strip-group festive-strip-christmas">
        <span className="festive-strip-long">Merry Christmas from SatoshisAndRands. Enjoy the break, the tax calculators will still be here in January.</span>
        <span className="festive-strip-short" aria-hidden="true">Merry Christmas from SatoshisAndRands.</span>{' '}
        <em className="festive-strip-accent">Geseënde Kersfees</em>
      </span>
      <span className="festive-strip-group festive-strip-newyear">
        <span className="festive-strip-long">Happy New Year from SatoshisAndRands. The 2027/28 tax year starts on 1 March.</span>
        <span className="festive-strip-short" aria-hidden="true">Happy New Year from SatoshisAndRands.</span>{' '}
        <em className="festive-strip-accent">Gelukkige Nuwejaar</em>
      </span>
    </div>
  );
}

export function FestiveLights() {
  return <div className="festive-lights" aria-hidden="true" />;
}
