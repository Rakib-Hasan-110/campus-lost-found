import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <h2 className="cta__heading">Help build a more connected campus</h2>
        <p className="cta__subtext">
          Every report adds to a shared board the whole campus can search. It only takes a minute.
        </p>
        <div className="cta__actions">
          <a className="btn btn--red" href="#report-lost">Report an Item</a>
          <a className="btn btn--outline cta__outline" href="#latest-reports">Browse Items</a>
        </div>
      </div>
    </section>
  );
}
