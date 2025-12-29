import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Discover Rare <br />
          Collections Of <br />
          Art & NFT’s
        </h1>

        <p>Create, Explore, & Collect Digital Art NFTs</p>

        <button className="explore-btn">EXPLORE</button>
      </div>

      <div className="hero-right">
        <div className="nft-card">
          <img src="/images/nft-main.png" alt="NFT artwork" />
        </div>
      </div>
    </section>
  );
}
