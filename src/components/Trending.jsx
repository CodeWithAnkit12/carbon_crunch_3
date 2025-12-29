import "../styles/sections.css";
export default function Trending() {
  return (
    <section className="trending">
      {/* LEFT TEXT */}
      <div className="trending-left">
        <h2>Trending This Week</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur dolore adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      {/* RIGHT CONTENT */}
      <div className="trending-right">
        {/* LEFT COLUMN */}
        <div className="trend-col">
          <div className="trend-card card-lg offset-1">
            <img src="/images/trend-1.png" />
            <div className="trend-info">
              <span>Sebastian</span>
              <span>2.3 ETH</span>
            </div>
          </div>

          <div className="trend-card card-md offset-2">
            <img src="/images/trend-4.png" />
            <div className="trend-info">
              <span>Javier Miranda</span>
              <span>2.3 ETH</span>
            </div>
          </div>

          <div className="trend-card card-sm offset-3">
            <img src="/images/trend-5.png" />
            <div className="trend-info">
              <span>Milad Fakurian</span>
              <span>2.3 ETH</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="trend-col">
          <div className="trend-card card-xl offset-4">
            <img src="/images/trend-2.png" />
            <div className="trend-info">
              <span>Ferhat Deniz</span>
              <span>2.3 ETH</span>
            </div>
          </div>

          <div className="trend-card card-md offset-5">
            <img src="/images/trend-3.png" />
            <div className="trend-info">
              <span>Polina Kondrashova</span>
              <span>2.3 ETH</span>
            </div>
          </div>

          <div className="trend-card card-sm offset-6">
            <img src="/images/trend-6.png" />
            <div className="trend-info">
              <span>Erick Butler</span>
              <span>2.3 ETH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


