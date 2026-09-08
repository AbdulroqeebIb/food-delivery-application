import React from "react";
import "./App.css";

// Reuse the same header/status-bar/location assets as your Home page:
import logoImg from "./assets/LOGO 1.png";
import menuIconImg from "./assets/Menu.png";
import avatarImg from "./assets/Ellipse 9.png";
import cartIconImg from "./assets/Shopping Basket.png";
import locationIconImg from "./assets/Location.png";

// Hero photo (confirmed present in your assets folder):
import restaurantHeroImg from "./assets/YellowBackground.png";

// Real icons you have:
import clockIconImg from "./assets/Clock.png";
import checklistIconImg from "./assets/OrderCompleted.png";
import bikeIconImg from "./assets/Motocross.png";

// Star and Search icons not found yet — using emoji placeholders below.

export default function RestaurantPage() {
  return (
    <div className="mobile-container">
      {/* 1. TOP HEADER ROW (same as Home) */}
      <header className="header-top">
        <img src={logoImg} alt="Order UK Logo" className="logo-img" />
        <div className="menu-icon">
          <img src={menuIconImg} alt="Menu Icon" className="nav-menu-img" />
        </div>
      </header>

      {/* 2. ORANGE & GREEN STATUS BAR (same as Home) */}
      <div className="status-bar">
        <div className="profile-section">
          <img src={avatarImg} alt="Avatar" className="avatar" />
          <span className="username">Aycan</span>
        </div>
        <div className="cart-section">
          <img src={cartIconImg} alt="Cart Icon" className="cart-icon" />
          <span className="cart-price">GBP 79.89</span>
        </div>
      </div>

      {/* 3. LOCATION TEXT (same as Home) */}
      <div className="location-bar">
        <img
          src={locationIconImg}
          alt="Location Icon"
          className="location-icon"
        />
        <span> Lution Street, N4G-00...</span>
      </div>

      <div className="restaurant-body">
        {/* 4. RESTAURANT HERO IMAGE + OVERLAY BADGE */}
        <section className="restaurant-hero">
          <div className="restaurant-hero-frame">
            <img
              src={restaurantHeroImg}
              alt="Tandoori Pizza London"
              className="restaurant-hero-img"
            />

            {/* Overlapping Badge */}
            <div className="rating-badge">
              <span className="rating-score">3.4</span>
              <div className="rating-stars">
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star half">★</span>
                <span className="star empty">★</span>
              </div>
              <span className="rating-count">1,360 reviews</span>
            </div>
          </div>
        </section>

        {/* 5. OPEN UNTIL BANNER */}
        <div className="open-banner">
          <img
            src={clockIconImg}
            alt="Clock Icon"
            className="open-banner-icon"
          />
          <span>Open until 3:00 AM</span>
        </div>

        {/* 6. RESTAURANT INFO */}
        <section className="restaurant-info">
          <p className="restaurant-subtitle">
            Desi Flavours with a blend of Italian aesthetics!
          </p>
          <h1 className="restaurant-title">Tandoori Pizza London</h1>
        </section>

        {/* 7. INFO PILLS */}
        <section className="restaurant-meta">
          <div className="meta-pill">
            <img src={checklistIconImg} alt="" className="meta-pill-icon" />
            <span>Minimum Order: 12 GBP</span>
          </div>
          <div className="meta-pill">
            <img src={bikeIconImg} alt="" className="meta-pill-icon" />
            <span>Delivery in 20-25 Minutes</span>
          </div>
        </section>

        {/* 8. MENU SEARCH */}
        <section className="menu-search">
          <div className="menu-search-box">
            <span className="menu-search-icon">🔍</span>
            <input type="text" placeholder="Search from menu..." />
          </div>
        </section>

        {/* 9. MENU LIST HEADING (menu items go below this) */}
        <section className="menu-list-section">
          <h3 className="section-title">Order from Tandoori Pizza London</h3>
          {/* Menu item cards go here */}
        </section>
      </div>
    </div>
  );
}
