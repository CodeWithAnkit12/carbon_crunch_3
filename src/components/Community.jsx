import "../styles/sections.css";
export default function Community() {
  return (
    <section className="community">
      {/* LEFT IMAGE */}
      <div className="community-left">
        <img src="/images/community.png" alt="Community" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="community-right">
        <h2>
          Join The Community <br />
          And Get The Best NFT <br />
          Collection
        </h2>

        <button className="community-btn">
          JOIN COMMUNITY
        </button>
      </div>
    </section>
  );
}
