import "../styles/sections.css";
export default function PopularArtists() {
  return (
    <section className="artists">
      {/* HEADER */}
      <div className="artists-header">
        <h2>Popular Artists</h2>
        <button className="artists-btn">
          View all Artists →
        </button>
      </div>

      {/* ARTISTS ROW */}
      <div className="artists-row">
        <div className="artist">
          <img src="/images/artist-1.jpg" alt="Ferhat Deniz" />
          <p>Ferhat Deniz</p>
        </div>

        <div className="artist">
          <img src="/images/artist-2.jpg    " alt="Sebastian" />
          <p>Sebastian</p>
        </div>

        <div className="artist">
          <img src="/images/artist-3.jpg" alt="Javier Miranda" />
          <p>Javier Miranda</p>
        </div>

        <div className="artist">
          <img src="/images/artist-4.jpg    " alt="Erick Butler" />
          <p>Erick Butler</p>
        </div>
      </div>
    </section>
  );
}
