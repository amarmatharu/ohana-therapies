import React from 'react';
import '../assets/css/style.css';
import '../assets/css/bootstrap.min.css';
import '../assets/css/responsive.css';
import services_1 from '../assets/images/services_1.png';
import service_icon from '../assets/images/icon.svg';
import service_image from '../assets/images/services_2.png';
import { SERVICE_AREA_AND, SERVICE_AREA_SHORT, areaServedSchema } from '../constants/business';

const Services = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "ABA Therapy Services",
    "description": `Comprehensive Applied Behavior Analysis therapy services for children and families in ${SERVICE_AREA_AND}, CA.`,
    "provider": {
      "@type": "Organization",
      "name": "Ohana Therapies",
      "sameAs": "https://www.ohanatherapies.com"
    },
    "serviceType": "Applied Behavior Analysis (ABA) Therapy",
    "areaServed": areaServedSchema,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "ABA Therapy Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "In-Home ABA Therapy",
            "description": `Personalized ABA therapy sessions conducted in the comfort of your home in ${SERVICE_AREA_SHORT}`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Autism Therapy Services",
            "description": "Expert autism spectrum disorder therapy and behavioral support"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Family Training & Support",
            "description": "Comprehensive training for families to support their child's development"
          }
        }
      ]
    }
  };

  return (
    <section className="page-section" id="service_sec">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="container">
        <div className="cm_sec_ttile">
          <div className="sec_ttile">
            <h2 className="sec_titel_text">Services</h2>
          </div>
        </div>
        <div className="row mt_top_30">
          <div className="col-md-6 col-12 order-md-2 p_rr">
            <div className="service_img">
              <img 
                src={services_1} 
                alt="In-home ABA therapy session with a child" 
                width="600" 
                height="400"
                loading="lazy"
              />
            </div>
            <div className="service_icon">
              <img src={service_icon} alt="" />
            </div>
          </div>
          <div className="col-md-6 col-12 order-md-1">
            <div className="service_content">
              <h3 className="service_title">Where are the services provided:</h3>
              <h4 className="service_sub">We come to you in {SERVICE_AREA_SHORT}</h4>
              <p className="service_text">
                Your Ohana Therapist meets you where you are throughout {SERVICE_AREA_AND} —
                usually in your home, and when appropriate in a typically attended setting such as a preschool or daycare.
                We work around your busy schedule and provide in-home ABA therapy where your child feels most comfortable.
              </p>
              <p className="service_text">
                Ohana Therapies is fully home-based: there is no public clinic or office visit. Serving families in {SERVICE_AREA_AND}.
              </p>
            </div>
          </div>
        </div>
        <div className="row mt_top_77">
          <div className="col-md-6 col-12">
            <div className="service_img">
              <img 
                src={service_image} 
                alt="Personalized play-based ABA therapy at home" 
                width="600"
                height="400"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-md-6 col-12">
            <div className="service_content">
              <h3 className="service_title">Our Approach:</h3>
              <h4 className="service_sub">Personalized ABA therapy</h4>
              <p className="service_text">At Ohana Therapies, we believe in personalized care that is
                grounded in play with the very best therapist.</p>
              <p className="service_text">Ohana Therapies provides personalized weekly ABA therapy,
                consultations with caregivers or other professionals who are working with the
                individual, and parent training.</p>
              <p className="service_text">
                We make sure that families are truly listened to and are kept at the heart of all
                decision-making; how a service is provided and organized. We focus on skills and
                behaviors that are socially
                significant for the child and their families.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
