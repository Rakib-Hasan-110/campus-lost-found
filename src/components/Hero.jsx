import { useState } from "react";
import { Search, MapPin, Calendar, Clock } from "lucide-react";
import { stats, floatingCards, trendingSearches } from "../data/mockData";
import "./Hero.css";

const statusStyles = {
  LOST: "card-tag--lost",
  FOUND: "card-tag--found",
  RETURNED: "card-tag--returned",
};

function FloatingCard({ card, className }) {
  const isReturned = card.status === "RETURNED";
  return (
    <article className={`floating-card ${className}`}>
      <span className={`card-tag ${statusStyles[card.status]}`}>{card.status}</span>
      <h3 className="floating-card__title">{card.title}</h3>
      <p className="floating-card__meta">
        <MapPin size={13} /> {card.location}
      </p>
      <p className="floating-card__meta">
        {isReturned ? <Clock size={13} /> : <Calendar size={13} />} {card.date}
      </p>
    </article>
  );
}

export default function Hero() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Any location");
  const [type, setType] = useState("Lost & Found");

  function handleSearch(e) {
    e.preventDefault();
    // Hooked up to real search once the board is backed by an API.
    console.log("Searching:", { query, location, type });
  }

  return (
    <section className="hero" id="home">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow">Northern University Bangladesh</span>
          <h1 className="hero__heading">
            Lost something on campus? <span className="hero__highlight">Find it faster.</span>
          </h1>
          <p className="hero__subtext">
            One shared board for students, faculty and staff — report it, search it, and reconnect
            with whoever found it. No accounts, no notice boards, no scrolling through Facebook
            groups.
          </p>
          <div className="hero__cta-row">
            <a className="btn btn--red" href="#report-lost">Report Lost Item</a>
            <a className="btn btn--green" href="#report-found">Report Found Item</a>
          </div>

          <div className="hero__stats">
            {stats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
                <span className="hero__stat-note">sample data</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <FloatingCard card={floatingCards[0]} className="floating-card--one" />
          <FloatingCard card={floatingCards[1]} className="floating-card--two" />
          <FloatingCard card={floatingCards[2]} className="floating-card--three" />
        </div>
      </div>

      <div className="container">
        <form className="search-bar" onSubmit={handleSearch} role="search">
          <label className="search-bar__field search-bar__field--query">
            <Search size={16} className="search-bar__icon" />
            <input
              type="text"
              placeholder="Search for your lost item… e.g. blue water bottle"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search for an item"
            />
          </label>

          <label className="search-bar__field">
            <MapPin size={16} className="search-bar__icon" />
            <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Filter by location">
              <option>Any location</option>
              <option>Library</option>
              <option>Cafeteria</option>
              <option>Auditorium</option>
              <option>Student Center</option>
            </select>
          </label>

          <label className="search-bar__field">
            <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by report type">
              <option>Lost &amp; Found</option>
              <option>Lost only</option>
              <option>Found only</option>
            </select>
          </label>

          <button type="submit" className="btn btn--outline search-bar__submit">
            Search
          </button>
        </form>

        <div className="trending">
          <span className="trending__label">Trending:</span>
          {trendingSearches.map((term) => (
            <button
              type="button"
              className="trending__tag"
              key={term}
              onClick={() => setQuery(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
