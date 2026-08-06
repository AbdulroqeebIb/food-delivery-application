import React from "react";
import "./App.css";

// Import your actual images here:
import logoImg from "./assets/LOGO 1.png";
import logoImgg from "./assets/LOGO 2.png";
import menuIconImg from "./assets/Menu.png";
import avatarImg from "./assets/Ellipse 9.png";
import cartIconImg from "./assets/Shopping Basket.png";
import locationIconImg from "./assets/Location.png";
import nextIconImg from "./assets/Next page@2x.png";
import downIconImg from "./assets/Next page.png";
import food1Img from "./assets/Group 8.png";
import food2Img from "./assets/Group 8.png";
import burgerCategoryImg from "./assets/Rectangle 13.png";
import saladCategoryImg from "./assets/Rectangle 15.png";
import pastaCategoryImg from "./assets/Rectangle 17.png";
import pizzaCategoryImg from "./assets/Rectangle 19.png";
import breakfastCategoryImg from "./assets/Rectangle 21.png";
import soupCategoryImg from "./assets/Rectangle 23.png";
import mcdonaldsImg from "./assets/Rectangle 13 (1).png";
import papajohnsImg from "./assets/Rectangle 13 (2).png";
import kfcImg from "./assets/Rectangle 13 (3).png";
import appBadgesImg from "./assets/app-store-badges-en 1.png";
import promoPeopleImg from "./assets/friends-laughing-using-mobiles 2.png";
import chefImg from "./assets/Group 8 (2).png";
import riderCardImg from "./assets/Group 8 (1).png";
import placeOrderImg from "./assets/order-food 2.png";
import trackProgressImg from "./assets/food 2.png";
import getOrderImg from "./assets/order 2.png";
export default function App() {
  return (
    <div className="mobile-container">
      {/* 1. TOP HEADER ROW */}
      <header className="header-top">
        {/* Your crisp logo image */}
        <img src={logoImg} alt="Order UK Logo" className="logo-img" />

        {/* Your professional navigation bar icon */}
        <div className="menu-icon">
          <img src={menuIconImg} alt="Menu Icon" className="nav-menu-img" />
        </div>
      </header>

      {/* 2. ORANGE & GREEN STATUS BAR */}
      <div className="status-bar">
        <div className="profile-section">
          <img src={avatarImg} alt="Avatar" className="avatar" />
          <span className="username">Aycon</span>
        </div>
        <div className="cart-section">
          <img src={cartIconImg} alt="Cart Icon" className="cart-icon" />
          <span className="cart-price">GBP 79.89</span>
        </div>
      </div>

      {/* 3. LOCATION TEXT */}
      <div className="location-bar">
        <img
          src={locationIconImg}
          alt="Location Icon"
          className="location-icon"
        />
        <span> Lution Street, N4G-00...</span>
      </div>

      {/* 4. HERO SECTION */}
      <section className="hero">
        <p className="hero-sub">
          Order restaurant food, takeaway and groceries.
        </p>
        <h2 className="hero-title">
          Feast Your Senses,
          <br />
          <span>Fast and Fresh</span>
        </h2>
        <p className="hero-instruction">
          Enter a postcode to see what we deliver
        </p>

        <div className="search-box">
          <input type="text" placeholder="e.g. EC4R 3TE" />
          <button className="search-btn">
            <img src={nextIconImg} alt="Next Icon" />
          </button>
        </div>
      </section>

      {/* 5. DISCOUNT OFFERS TITLE */}
      <section className="offers-section">
        <div className="offers-header">
          <h3>Up to -40% Discount Offers 🙌</h3>
          <button className="filter-btn">
            <img src={downIconImg} alt="Down Icon" className="button-icon" />
            Pizza & Fast Food
          </button>
        </div>

        {/* DISCOUNT CARDS CONTAINER */}
        <div className="discount-cards-container">
          {/* Card 1 */}
          <div className="discount-card">
            <span className="badge">-17%</span>
            <img
              src={food1Img}
              alt="Butterbrot Cafe"
              className="card-food-img"
            />
            <div className="card-info">
              <p className="restaurant-tag">Restaurant</p>
              <h4>Butterbrot Caf'e London</h4>
            </div>
          </div>

          {/* Card 2 */}
          <div className="discount-card">
            <span className="badge">-17%</span>
            <img src={food2Img} alt="Grand Caf'e" className="card-food-img" />
            <div className="card-info">
              <p className="restaurant-tag">Restaurant</p>
              <h4>Grand Caf'e</h4>
            </div>
          </div>
        </div>
      </section>

      {/* 6. POPULAR CATEGORIES */}
      <section className="categories-section">
        <h3 className="section-title">Order.uk's Popular Categories</h3>

        <div className="categories-grid">
          {/* Category 1 */}
          <div className="category-item">
            <img
              src={burgerCategoryImg}
              alt="Burgers"
              className="category-img"
            />
            <div className="category-text">
              <h5>Burgers & Fast food</h5>
              <p>21 Restaurants</p>
            </div>
          </div>

          {/* Category 2 */}
          <div className="category-item">
            <img src={saladCategoryImg} alt="Salads" className="category-img" />
            <div className="category-text">
              <h5>Salads</h5>
              <p>32 Restaurants</p>
            </div>
          </div>

          {/* Category 3 */}
          <div className="category-item">
            <img src={pastaCategoryImg} alt="Pasta" className="category-img" />
            <div className="category-text">
              <h5>Pasta & Casuals</h5>
              <p>4 Restaurants</p>
            </div>
          </div>

          {/* Category 4 */}
          <div className="category-item">
            <img src={pizzaCategoryImg} alt="Pizza" className="category-img" />
            <div className="category-text">
              <h5>Pizza</h5>
              <p>30 Restaurants</p>
            </div>
          </div>
          {/* Category 5 */}
          <div className="category-item">
            <img
              src={breakfastCategoryImg}
              alt="Breakfast"
              className="category-img"
            />
            <div className="category-text">
              <h5>Breakfast</h5>
              <p>25 Restaurants</p>
            </div>
          </div>
          {/* Category 6 */}
          <div className="category-item">
            <img src={soupCategoryImg} alt="Soup" className="category-img" />
            <div className="category-text">
              <h5>Soup</h5>
              <p>15 Restaurants</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. POPULAR RESTAURANTS */}
      <section className="restaurants-section">
        <h3 className="section-title">Popular Restaurants</h3>

        <div className="restaurants-grid">
          {/* Restaurant 1 */}
          <div className="restaurant-card-logo bg-orange">
            <img src={mcdonaldsImg} alt="McDonald's London" />
            <span>McDonald's London</span>
          </div>

          {/* Restaurant 2 */}
          <div className="restaurant-card-logo bg-green">
            <img src={papajohnsImg} alt="Papa Johns" />
            <span>Papa Johns</span>
          </div>

          {/* Restaurant 3 */}
          <div className="restaurant-card-logo bg-red">
            <img src={kfcImg} alt="KFC West London" />
            <span>KFC West London</span>
          </div>
        </div>
      </section>

      {/* 8. DOWNLOAD APP BANNER */}
      <section className="download-banner">
        <div className="banner-content">
          <h2>
            Order<span className="uk-badge">.UK</span>ing is more
          </h2>
          <h3 className="highlight-text">
            <span className="orange-underline">Personalised</span>
            <span>& Instant</span>
          </h3>

          <p>Download the Order.uk app for faster ordering</p>

          <div className="app-badges">
            {/* Using your single all-in-one badges image */}
            <img
              src={appBadgesImg}
              alt="Download on the App Store and Google Play"
              className="badges-combined-img"
            />
          </div>
        </div>

        <div className="banner-image-container">
          <img
            src={promoPeopleImg}
            alt="People ordering food"
            className="promo-people-img"
          />
        </div>
      </section>

      <section className="partner-banner">
        {/* Top White Pill Badge */}
        <div className="partner-top-badge">Earn more with lower fees</div>

        {/* Text & Button Overlay */}
        <div className="partner-overlay-content">
          <span className="partner-tag">Signup as a business</span>
          <h2 className="partner-title">Partner with us</h2>
          <button className="partner-btn">Get Started</button>
        </div>

        {/* Background Image Container */}
        <div className="partner-image-container">
          <img
            src={chefImg}
            alt="Chef holding a rolling pin"
            className="partner-chef-img"
          />
        </div>
      </section>

      {/* 10. RIDE WITH US BANNER */}
      <section className="rider-banner">
        {/* Top White Pill Badge */}
        <div className="rider-top-badge">Avail exclusive perks</div>

        {/* Text & Button Overlay */}
        <div className="rider-overlay-content">
          <span className="rider-tag">Signup as a rider</span>
          <h2 className="rider-title">Ride with us</h2>
          <button className="rider-btn">Get Started</button>
        </div>

        {/* Background Image Container */}
        <div className="rider-image-container">
          <img
            src={riderCardImg}
            alt="Ride with us - Signup as a rider"
            className="rider-img"
          />
        </div>
      </section>

      {/* 11. FAQ ACCORDION SECTION */}
      <section className="faq-section">
        <h3 className="faq-title">Know more about us!</h3>

        <div className="faq-accordion">
          {/* Active / First Tab */}
          <div className="faq-item active-faq">
            <button className="faq-question-btn">
              How does Order.UK work?
            </button>
          </div>

          {/* Question 2 */}
          <div className="faq-item">
            <p className="faq-question-text">
              What payment methods are accepted?
            </p>
          </div>

          {/* Question 3 */}
          <div className="faq-item">
            <p className="faq-question-text">
              Can I track my order in real-time?
            </p>
          </div>

          {/* Question 4 */}
          <div className="faq-item">
            <p className="faq-question-text">
              Are there any special discounts or promotions available?
            </p>
          </div>

          {/* Question 5 */}
          <div className="faq-item">
            <p className="faq-question-text">
              Is Order.UK available in my area?
            </p>
          </div>
        </div>
      </section>

      {/* 12. HOW IT WORKS & OVERVIEW SECTION */}
      <section className="how-it-works-section">
        {/* Card 1: Place an Order */}
        <div className="work-step-card">
          <h3>Place an Order!</h3>
          <div className="step-image-wrapper">
            <img
              src={placeOrderImg}
              alt="Place an Order illustration"
              className="step-illustration"
            />
          </div>
          <p>Place order through our website or Mobile app</p>
        </div>

        {/* Card 2: Track Progress */}
        <div className="work-step-card">
          <h3>Track Progress</h3>
          <div className="step-image-wrapper">
            <img
              src={trackProgressImg}
              alt="Track Progress illustration"
              className="step-illustration"
            />
          </div>
          <p>Your can track your order status with delivery time</p>
        </div>

        {/* Card 3: Get your Order */}
        <div className="work-step-card">
          <h3>Get your Order!</h3>
          <div className="step-image-wrapper">
            <img
              src={getOrderImg}
              alt="Get your Order illustration"
              className="step-illustration"
            />
          </div>
          <p>Receive your order at a lighting fast speed!</p>
        </div>

        {/* Overview Text Block Inside Navy Container */}
        <div className="overview-text-container">
          <p>
            Order.UK simplifies the food ordering process. Browse through our
            diverse menu, select your favorite dishes, and proceed to checkout.
            Your delicious meal will be on its way to your doorstep in no time!
          </p>
        </div>
      </section>

      {/* 13. STATS SECTION */}
      <section className="overview-stats-section">
        <div className="stats-orange-box">
          {/* Stat 1 */}
          <div className="stat-item">
            <h2>546+</h2>
            <p>Registered Riders</p>
          </div>

          <hr className="stat-divider" />

          {/* Stat 2 */}
          <div className="stat-item">
            <h2>789,900+</h2>
            <p>Orders Delivered</p>
          </div>

          <hr className="stat-divider" />

          {/* Stat 3 */}
          <div className="stat-item">
            <h2>690+</h2>
            <p>Restaurants Partnered</p>
          </div>

          <hr className="stat-divider" />

          {/* Stat 4 */}
          <div className="stat-item">
            <h2>17,457+</h2>
            <p>Food items</p>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="main-footer">
        {/* 1. Logo & Badges */}
        <div className="footer-brand-section">
          <img
            src={logoImgg} /* or "./src/assets/logo.png" */
            alt="Order.uk Logo"
            className="footer-logo-img"
          />
          <div className="footer-badges">
            <img
              src={appBadgesImg}
              alt="Download on App Store and Google Play"
              className="footer-badges-img"
            />
          </div>
          <p className="company-info">
            Company # 490039-445, Registered with House of companies.
          </p>
        </div>

        {/* 2. Newsletter Signup */}
        <div className="footer-newsletter">
          <h3>Get Exclusive Deals in your Inbox</h3>
          <div className="subscribe-form">
            <input
              type="email"
              placeholder="youremail@gmail.com"
              className="email-input"
            />
            <button type="submit" className="subscribe-btn">
              Subscribe
            </button>
          </div>
          <p className="spam-notice">
            we wont spam, read our <a href="#policy">email policy</a>
          </p>
        </div>

        {/* 3. Social Media Icons (Using standard names from your assets tree) */}
        <div className="footer-socials">
          <a href="#facebook">
            <img src="./src/assets/Facebook.png" alt="Facebook" />
          </a>
          <a href="#instagram">
            <img src="./src/assets/Instagram.png" alt="Instagram" />
          </a>
          <a href="#snapchat">
            <img src="./src/assets/Snapchat.png" alt="Snapchat" />
          </a>
          <a href="#tiktok">
            <img src="./src/assets/TikTok.png" alt="TikTok" />
          </a>
        </div>

        {/* 4. Legal Pages Links */}
        <div className="footer-links">
          <h4>Legal Pages</h4>
          <ul>
            <li>
              <a href="#terms">Terms and conditions</a>
            </li>
            <li>
              <a href="#privacy">Privacy</a>
            </li>
            <li>
              <a href="#cookies">Cookies</a>
            </li>
            <li>
              <a href="#statement">Modern Slavery Statement</a>
            </li>
          </ul>
        </div>
        {/* 5. Important Links */}
        <div className="footer-links">
          <h4>Important Links</h4>
          <ul>
            <li>
              <a href="#help">Get help</a>
            </li>
            <li>
              <a href="#add-restaurant">Add your restaurant</a>
            </li>
            <li>
              <a href="#signup-deliver">Sign up to deliver</a>
            </li>
            <li>
              <a href="#business-account">Create a business account</a>
            </li>
          </ul>
        </div>

        {/* 6. Copyright Bottom Bar */}
        <div className="footer-copyright">
          <p>Order.uk Copyright 2024, All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
