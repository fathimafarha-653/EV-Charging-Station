import React from "react";
import style from "./Dashboard.module.css";
import { Link } from "react-router";

const Dashboard = () => {
  const features = [
    {
      icon: "⚡",
      title: "Fast Charging Access",
      desc: "Find nearby EV charging stations and charge your vehicle quickly and safely.",
    },
    {
      icon: "🛠️",
      title: "Spare Parts Shops",
      desc: "Explore trusted EV spare part shops for accessories, repairs, and replacements.",
    },
    {
      icon: "📍",
      title: "Easy Location Search",
      desc: "Search stations and service points by district and place with a smooth booking flow.",
    },
  ];

  const steps = [
    "Create your account in a few seconds",
    "Search charging stations or EV service shops",
    "Book services quickly and manage everything online",
  ];

  return (
    <div className={style.page}>
      <section className={style.hero}>
        <div className={style.overlay}></div>

        <div className={style.heroContent}>
          <span className={style.badge}>Welcome to PLUG-ON</span>

          <h1 className={style.title}>
            Smarter EV Charging <br /> and Service Booking
          </h1>

          <p className={style.subtitle}>
            Discover charging stations, explore EV spare part shops, and manage
            your electric vehicle needs from one smart platform.
          </p>

          <div className={style.actionGroup}>
            <Link to="/login" className={style.primaryBtn}>
              Login
            </Link>

            <Link to="/userregistration" className={style.secondaryBtn}>
              Register
            </Link>
          </div>
        </div>
      </section>

      <section className={style.section}>
        <div className={style.sectionHeader}>
          <span className={style.smallBadge}>Why Choose PLUG-ON</span>
          <h2>Everything EV users need in one place</h2>
          <p>
            Built to make electric vehicle charging, booking, and support easy,
            fast, and reliable.
          </p>
        </div>

        <div className={style.cardGrid}>
          {features.map((item, index) => (
            <div className={style.featureCard} key={index}>
              <div className={style.iconBox}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={style.infoSection}>
        <div className={style.infoCard}>
          <div className={style.infoText}>
            <span className={style.smallBadge}>How It Works</span>
            <h2>Start your EV journey with just a few steps</h2>

            <div className={style.steps}>
              {steps.map((step, index) => (
                <div className={style.stepItem} key={index}>
                  <div className={style.stepNumber}>{index + 1}</div>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={style.highlightBox}>
            <h3>Power your ride with confidence</h3>
            <p>
              Plug-On connects users with reliable charging stations and EV
              support services in a simple, user-friendly way.
            </p>
            <Link to="/login" className={style.highlightBtn}>
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;