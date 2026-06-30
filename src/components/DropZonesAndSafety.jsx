import { ShieldCheck } from "lucide-react";
import { dropZones, safetyRules } from "../data/mockData";
import "./DropZonesAndSafety.css";

export default function DropZonesAndSafety() {
  const maxPercent = Math.max(...dropZones.map((z) => z.percent));

  return (
    <section className="section drop-zones" id="drop-zones">
      <div className="container drop-zones__grid">
        <div className="drop-zones__chart-col">
          <span className="eyebrow">Where items go missing</span>
          <h2 className="section-heading">Most common drop zones on campus</h2>
          <p className="section-subtext">
            Based on illustrative sample data — once the platform is live, this updates from real
            reports.
          </p>

          <div className="bar-chart" role="img" aria-label="Bar chart of common drop zones on campus">
            {dropZones.map((zone) => (
              <div className="bar-row" key={zone.zone}>
                <span className="bar-row__label">{zone.zone}</span>
                <div className="bar-row__track">
                  <div
                    className="bar-row__fill"
                    style={{ width: `${(zone.percent / maxPercent) * 100}%` }}
                  />
                </div>
                <span className="bar-row__value">{zone.percent}%</span>
              </div>
            ))}
          </div>
          <p className="drop-zones__footnote">* Sample distribution for demo purposes.</p>
        </div>

        <div className="drop-zones__safety-col">
          <span className="eyebrow">Stay safe</span>
          <h2 className="section-heading">A few ground rules for handovers</h2>

          <ul className="safety-list">
            {safetyRules.map((rule) => (
              <li className="safety-item" key={rule.title}>
                <ShieldCheck size={18} className="safety-item__icon" />
                <div>
                  <h3 className="safety-item__title">{rule.title}</h3>
                  <p className="safety-item__description">{rule.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
