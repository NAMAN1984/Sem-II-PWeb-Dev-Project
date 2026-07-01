import { useState } from "react";
import "./App.css";
import royalGold from "./assets/royal-gold.jpg";
import midnightBlack from "./assets/midnight-black.jpg";
import silverClassic from "./assets/silver-classic.jpg";
import oldClassyWatch from "./assets/old-classy-watch.jpg";
import fusionSmart from "./assets/fusion-smart.jpg";
import blackLeather from "./assets/black-leather.jpg";
import classySilver from "./assets/classy-silver.jpg";
import smartFusion from "./assets/smart-fusion.jpg";

function App() {
  const [cartCount, setCartCount] = useState(0);
  return (
    <>
      <header>
  <div className="logo">
    <span className="store-name">LuxWatch</span>
  </div>

  <input
    type="text"
    placeholder="Search watches..."
    className="search-bar"
  />

  <nav>
    <a href="#home">Home</a>
    <a href="#product">Product</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>

    <span className="cart-display">
      Cart ({cartCount})
    </span>
  </nav>
  </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Timeless Luxury</h1>
          <p>Crafted for those who value elegance !!</p>

          <a href="#product" className="btn">
            Shop Now
          </a>
        </div>
      </section>
      <section id="product" className="container">
        <div className="grid">

  <div className="card">
    <img src={royalGold} alt="Royal Gold" />
    <h4>Royal Gold</h4>
    <p className="detail">Water proof | Stainless Steel | 1 Year Warranty</p>
    <p className="price">$299</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img src={midnightBlack} alt="Midnight Black" />
    <h4>Midnight Black</h4>
    <p className="detail">Water proof | Stainless Steel | 1 Year Warranty</p>
    <p className="price">$549</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img
  src={silverClassic}
  alt="Silver Classic"
  className="contain-img"
/>
    <h4>Silver Classic</h4>
    <p className="detail">Water proof | Stainless Steel | 1 Year Warranty</p>
    <p className="price">$279</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img src={oldClassyWatch} alt="Old Classy Watch" />
    <h4>Old Classy Watch</h4>
    <p className="detail">Water proof | Stainless Steel | 2 Year Warranty</p>
    <p className="price">$299</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img src={fusionSmart} alt="Fusion Smart Watch" />
    <h4>Fusion Smart Watch</h4>
    <p className="detail">Water proof | Stainless Steel | 2 Year Warranty</p>
    <p className="price">$449</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img src={blackLeather} alt="Black Leather Watch" />
    <h4>Black Leather Watch</h4>
    <p className="detail">Water proof | Stainless Steel | 2 Year Warranty</p>
    <p className="price">$279</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img src={classySilver} alt="Classy Silver Watch" />
    <h4>Classy Silver Watch</h4>
    <p className="detail">Water proof | Stainless Steel | 2 Year Warranty</p>
    <p className="price">$149</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

  <div className="card">
    <img
  src={smartFusion}
  alt="Fusion Sport Watch"
  className="contain-img"
/>
    <h4>Fusion Sport Watch</h4>
    <p className="detail">Water proof | Stainless Steel | 2 Year Warranty</p>
    <p className="price">$349</p>
    <button className="cart-btn" onClick={() => setCartCount(cartCount + 1)}>
      Add To Cart
    </button>
  </div>

</div>

  
</section>
<section id="about" className="container">
  <h4 className="section-title">About Us</h4>

  <p className="aboutme">
    LuxWatch is a premium watch store dedicated to timeless design,
    precision engineering and elegant craftsmanship.

    We curate high-quality watches that blend modern innovation
    with classic style, offering timepieces for every moment.

    Our mission is to deliver authenticity, luxury and exceptional
    service — making every second count.
  </p>
</section>
<section id="contact" className="container">
  <h4 className="section-title">Contact Us</h4>

  <form>
    <input
      type="text"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      placeholder="Your Email"
      required
    />

    <textarea
      rows="5"
      placeholder="Your Message"
      required
    ></textarea>

    <button className="btn" type="submit">
      Send Message
    </button>
  </form>
</section>
<footer>
  <p>© 2026 LuxWatch. All rights reserved.</p>
</footer>
    </>
  );
}

export default App;