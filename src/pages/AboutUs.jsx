import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container text-center fade-up">
          <h1 className="heading-1 text-white mb-6">From a Mother's Kitchen to Yours</h1>
          <p className="text-lead text-white mx-auto" style={{maxWidth: '700px'}}>
            We understand the worry of what to feed your baby. That's why we created Kiwi & Co. — to help thousands of moms feed confidently with 100% natural, homemade-style nutrition.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="story-grid">
            <div className="story-image-col fade-up">
              <img src="/images/hero_mother_feeding_baby_1777655285744.png" alt="Mother feeding baby" className="story-image" />
            </div>
            <div className="story-content-col fade-up" style={{animationDelay: '0.2s'}}>
              <h2 className="heading-2 mb-6">Our Story</h2>
              <p className="text-lead mb-4">
                When I had my first baby, I spent hours scanning supermarket aisles, reading complex labels, and wondering: "Is this really safe for my child?" 
              </p>
              <p className="text-lead mb-4">
                Like many mothers, I turned to my grandmother's traditional recipes. Sprouted ragi, roasted millets, and sun-dried ingredients became my baby's first foods. The results were beautiful — a happy, healthy baby and a relieved mother.
              </p>
              <p className="text-lead">
                I started sharing these mixes with friends, and soon, word spread. Kiwi & Co. was born from this exact need: to provide the trust of homemade food with the convenience modern mothers need. Every product we make is tested in labs, but more importantly, it's tested in our own homes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{background: 'var(--color-white)'}}>
        <div className="container">
          <div className="text-center mb-8 fade-up">
            <h2 className="heading-2">Our Promise to You</h2>
          </div>
          <div className="promise-grid">
            <div className="promise-card fade-up">
              <div className="promise-icon">🌾</div>
              <h3>100% Natural</h3>
              <p>No preservatives, no artificial colors, no refined sugar. Just nature's goodness.</p>
            </div>
            <div className="promise-card fade-up" style={{animationDelay: '0.1s'}}>
              <div className="promise-icon">👩‍🍳</div>
              <h3>Homemade Roots</h3>
              <p>Prepared in small batches to retain maximum nutritional value and authentic taste.</p>
            </div>
            <div className="promise-card fade-up" style={{animationDelay: '0.2s'}}>
              <div className="promise-icon">🔬</div>
              <h3>Lab Tested</h3>
              <p>Rigorously tested for safety, ensuring your baby gets only the purest nutrition.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
