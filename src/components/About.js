import React from 'react';
import '../assets/css/style.css';
import { SERVICE_AREA_AND } from '../constants/business';

const About = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Ohana Therapies",
    "description": `Learn about our mission to provide compassionate in-home ABA therapy to families in ${SERVICE_AREA_AND}, CA.`,
    "url": "https://www.ohanatherapies.com/#about_sec",
    "mainEntity": {
      "@type": "Organization",
      "name": "Ohana Therapies",
      "description": "A family-centered in-home ABA therapy provider",
      "mission": "To empower families through personalized Applied Behavior Analysis therapy",
      "areaServed": SERVICE_AREA_AND
    }
  };

  return (
    <section className="page-section" id="about_sec">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="container">
        <div className="cm_sec_ttile">
          <div className="sec_ttile">
            <h2 className="sec_titel_text">About <span>Ohana</span></h2>
          </div>
          <p className="dummy_text">
            "Ohana" is a Hawaiian term that means family, in all of its forms: blood-related, adoptive, and chosen.
            The company's name reflects our family-centered approach to care.
          </p>
        </div>
        <div className="row">
          <div className="col-lg-5 col-md-6 col-12">
            <div className="meraki_box">
              <p className="meraki_title">m e r a k i</p>
              <p className="meraki_sub">[may - rah - kee] + Greek</p>
              <p className="meraki_cuntent">(adj.) when you do something with soul, creativity, or love: putting a piece of yourself into what you do.</p>
            </div>
          </div>
          <div className="col-lg-7 col-md-6 col-12">
            <div className="about_content_wrap">
              <h3 className="about_content_title">Our Commitment to You</h3>
              <p className="about_dummy_content">
                Our philosophy is simple - <strong>You are important</strong> and we are invested in your <span>child's success.</span>
              </p>
              <p className="about_dummy_content">
                Ohana Therapies embraces the spirit of Meraki. We put <span>"something of ourselves"</span> into our work.
              </p>
              <p className="about_dummy_content">
                Each child we support becomes a part of our family. We work with <strong>passion and dedication</strong> to offer thoughtful, individualized care in your home.
              </p>
              <p className="about_dummy_content">
                We strive to be your partner. We are transparent in our programs, continuously <span>self-assess and improve</span>, and prioritize open communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
