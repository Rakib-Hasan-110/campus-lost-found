import { MapPin, Calendar } from "lucide-react";
import { latestReports } from "../data/mockData";
import "./LatestReports.css";

export default function LatestReports() {
  return (
    <section className="section latest-reports" id="latest-reports">
      <div className="container">
        <span className="eyebrow">Latest reports</span>
        <h2 className="section-heading">Recently posted on the board</h2>
        <p className="section-subtext">
          A live look at what's just been reported. Click any card to see full details and contact
          the submitter.
        </p>

        <div className="report-grid">
          {latestReports.map((report) => (
            <article className="report-card" key={report.id} tabIndex={0}>
              <div className="report-card__top">
                <span className="report-card__emoji" aria-hidden="true">{report.emoji}</span>
                <span className={`report-card__status report-card__status--${report.status.toLowerCase()}`}>
                  {report.status}
                </span>
              </div>
              <h3 className="report-card__title">{report.title}</h3>
              <p className="report-card__meta">
                <MapPin size={13} /> {report.location}
              </p>
              <p className="report-card__meta">
                <Calendar size={13} /> {report.date}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
