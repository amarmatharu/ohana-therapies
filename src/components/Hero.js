import React from 'react';
import SEO from './SEO';
import '../assets/css/style.css';
import social1 from '../assets/images/social-1.svg';
import social2 from '../assets/images/social-4.svg';
import hero1 from '../assets/images/hero-img-1.png';
import hero2 from '../assets/images/hero-img-2.png';
import hero3 from '../assets/images/hero-img-3.png';
import hero4 from '../assets/images/hero-img-4.png';
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE_E164,
  BUSINESS_URL,
  INSURANCE_PLANS_SHORT,
  SERVICE_AREA_AND,
  SERVICE_AREA_DOT,
  SERVICE_AREA_SHORT,
  areaServedSchema,
} from '../constants/business';

const Hero = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": `In-Home ABA Therapy in ${SERVICE_AREA_SHORT} | Ohana Therapies`,
    "description": `In-home ABA therapy for children with autism in ${SERVICE_AREA_AND}, California.`,
    "url": BUSINESS_URL,
    "mainEntity": {
      "@type": "Organization",
      "name": "Ohana Therapies",
      "description": `Family-centered in-home ABA therapy serving ${SERVICE_AREA_AND}`,
      "url": BUSINESS_URL,
      "logo": `${BUSINESS_URL}/logo.png`,
      "sameAs": [
        "https://www.facebook.com/ohanatherapies/",
        "https://www.linkedin.com/company/ohana-therapies"
      ],
      "areaServed": areaServedSchema,
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "telephone": BUSINESS_PHONE_E164,
        "email": BUSINESS_EMAIL,
        "areaServed": SERVICE_AREA_AND,
        "availableLanguage": "English"
      }
    }
  };

  return (
    <section id="hero_sec">
      <SEO
        title={`In-Home ABA Therapy ${SERVICE_AREA_SHORT}`}
        description={`In-home ABA therapy for children with autism in ${SERVICE_AREA_SHORT}. Family-centered care; ${INSURANCE_PLANS_SHORT} accepted. Join the waitlist.`}
        structuredData={structuredData}
        image={`${BUSINESS_URL}/logo512.png`}
        breadcrumbs={[
          { name: 'Home', url: BUSINESS_URL }
        ]}
      />
      <div className="container">
        <div className="cm_row">
          <div className="hero_content_wrap">
            {/* Trust Badge */}
            <div className="hero_badge">
              <span className="badge_dot"></span>
              <span className="badge_text">In-home ABA therapy · {SERVICE_AREA_SHORT}</span>
            </div>
            
            <h1 className="hero_title">In-home ABA therapy for children with <span>autism</span></h1>
            
            <p className="hero_detail">
              Ohana Therapies brings play-based, individualized ABA therapy to your home in {SERVICE_AREA_AND}.
              We coach caregivers, handle insurance paperwork, and build programs around your child’s needs —
              no clinic visit required.
            </p>

            <p className="hero_area_row" aria-label="Cities we serve">
              {SERVICE_AREA_DOT} — our therapists come to your home
            </p>
            
            {/* Trust Badges */}
            <div className="hero_trust_badges">
              <div className="trust_badge">
                <div className="trust_badge_icon">✓</div>
                <div className="trust_badge_content">
                  <div className="trust_badge_title">Insurance Accepted</div>
                  <div className="trust_badge_subtitle">{INSURANCE_PLANS_SHORT}</div>
                </div>
              </div>
              <div className="trust_badge">
                <div className="trust_badge_icon" aria-hidden="true">⌂</div>
                <div className="trust_badge_content">
                  <div className="trust_badge_title">Fully In-Home</div>
                  <div className="trust_badge_subtitle">Therapists come to you</div>
                </div>
              </div>
              <div className="trust_badge">
                <div className="trust_badge_icon" aria-hidden="true">♡</div>
                <div className="trust_badge_content">
                  <div className="trust_badge_title">Family-Centered</div>
                  <div className="trust_badge_subtitle">Personalized care plans</div>
                </div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="hero_cta_group">
              <a href="/waitlist" className="cm_btn cm_btn_primary" aria-label="Join our waitlist">
                Join the Waitlist
              </a>
              <a href="#service_sec" className="cm_btn cm_btn_secondary scrollTo" aria-label="Learn more about our services">
                Learn More
              </a>
            </div>
            
            {/* Trust signals without unsourced ratings or unverified counts */}
            <div className="hero_social_proof">
              <div className="social_proof_item">
                <span className="social_proof_number">In-home</span>
                <span className="social_proof_label">No clinic visits</span>
              </div>
              <div className="social_proof_divider"></div>
              <div className="social_proof_item">
                <span className="social_proof_number">4 cities</span>
                <span className="social_proof_label">{SERVICE_AREA_SHORT}</span>
              </div>
              <div className="social_proof_divider"></div>
              <div className="social_proof_item">
                <span className="social_proof_number">Insurance</span>
                <span className="social_proof_label">SCFHP, Cigna, Anthem</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="hero_social">
              <span className="hero_social_label">Follow us:</span>
              <a href="https://www.facebook.com/ohanatherapies/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="social_link">
                <img src={social1} alt="Facebook" loading="lazy" />
              </a>
              <a href="https://www.linkedin.com/company/ohana-therapies" target="_blank" rel="noopener noreferrer" aria-label="Follow us on LinkedIn" className="social_link">
                <img src={social2} alt="LinkedIn" loading="lazy" />
              </a>
            </div>
          </div>
          <div className="hero_img_wrap">
            <div className="hero_pro_wrap">
              <div className="row">
                <div className="hero_pro_box hero_pro_box_one">
                  <div className="cm_img_wrap">
                    <img src={hero1} alt="Therapist supporting a child during an in-home ABA session" loading="eager" />
                  </div>
                  <div className="cm_img_wrap">
                    <img src={hero2} alt="Play-based ABA therapy activity at home" loading="eager" />
                  </div>
                </div>
                <div className="hero_pro_box hero_pro_box_two">
                  <div className="cm_img_wrap">
                    <img src={hero3} alt="Child engaging in a learning activity during therapy" loading="lazy" />
                  </div>
                  <div className="cm_img_wrap">
                    <img src={hero4} alt="Caregiver and therapist collaborating during a home visit" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
