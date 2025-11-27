import React from "react";
import "../../Stayle/Services.css";

import icon1 from "../../Assets/IMAGE (5).svg";
import icon2 from "../../Assets/IMAGE (6).svg";
import icon3 from "../../Assets/IMAGE (7).svg";

function Services() {
  return (
    <section className="services-section">

      <p className="services-tag">SERVICES</p>

      <h1 className="services-title">
        Design that solves problems, <br />
        <span>one product at a time.</span>
      </h1>

      <div className="services-cards">

        {/* CARD 1 */}
        <div className="service-card">
          <img src={icon1} className="service-icon" alt="icon" />

          <h3>What I can do for you</h3>
          <p className="service-desc">
            Faster, better products that your users love.
            Here’s all the services I provide:
            Every designer needs the right tools to do the perfect job. Thankfully, I'm multilingual.
          </p>

          <ul className="service-list">
            <li>Design Strategy</li>
            <li>Web and Mobile App Design</li>
            <li>Front-end Development</li>
          </ul>
        </div>

        {/* CARD 2 */}
        <div className="service-card">
          <img src={icon2} className="service-icon" alt="icon" />

          <h3>Applications I'm fluent in</h3>
          <p className="service-desc">
            Every designer needs the right tools to do the perfect job.
            Thankfully, I'm multilingual.
            Every designer needs the right tools to do the perfect job. Thankfully, I'm multilingual.
          </p>

          <ul className="service-list">
            <li>Sketch</li>
            <li>Webflow</li>
            <li>Figma</li>
          </ul>
        </div>

        {/* CARD 3 */}
        <div className="service-card">
          <img src={icon3} className="service-icon" alt="icon" />

          <h3>What you can expect</h3>
          <p className="service-desc">
            I design products that are more than pretty.
            I make them shippable and usable.
            \Every designer needs the right tools to do the perfect job. Thankfully, I'm multilingual.
          </p>

          <ul className="service-list">
            <li>Clean and functional</li>
            <li>Device and user friendly</li>
            <li>Efficient and maintainable</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Services;
