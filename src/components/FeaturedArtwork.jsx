import "../styles/sections.css";
export default function FeaturedArtwork() {
  return (
    <section className="featured">
      {/* LEFT IMAGE */}
      <div className="featured-image">
        <img src="/images/bitcoin-art.png" alt="Bitcoin Artwork" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="featured-content">
        <h2>Bitcoin<br />Art Work</h2>

        <p className="creator">
          Created by <span>Jonathan Borba</span>
        </p>

        <div className="bid-info">
          <div>
            <p className="label">Current Bid</p>
            <h3>1.09 ETH</h3>
            <span className="usd">$1,835</span>
          </div>

          <div className="divider"></div>

          <div>
            <p className="label">Auction Ends In</p>
            <div className="time">
              <span>18</span> <small>Hours</small>
              <span>57</span> <small>Minutes</small>
              <span>14</span> <small>Seconds</small>
            </div>
          </div>
        </div>

        <button className="view-btn">
          View Art Work →
        </button>
      </div>
    </section>
  );
}
