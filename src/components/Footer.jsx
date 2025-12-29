import "../styles/footer.css";
export default function Footer() {
  return (
    <footer className="footer">
      {/* TOP ROW */}
      <div className="footer-top">
        <div className="footer-logo">NFTme</div>

        <nav className="footer-nav">
          <a href="#">Explore</a>
          <a href="#">Marketplace</a>
          <a href="#">Artists</a>
          <a href="#">Contact</a>
        </nav>

        <div className="footer-socials">
          <span>◎</span>
          <span>f</span>
          <span>𝕏</span>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="footer-bottom">
        <span>Privacy policy</span>
        <span>|</span>
        <span>Copyright © Kartik Bansal 2022. All Rights Reserved.</span>
        <span>|</span>
        <span>Terms of service</span>
      </div>
    </footer>
  );
}
