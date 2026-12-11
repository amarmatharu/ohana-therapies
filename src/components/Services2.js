import React from 'react';
import '../assets/css/style.css';
import services2Image from '../assets/images/services_2.png';
import { SERVICE_AREA_AND, areaServedSchema } from '../constants/business';

const Services2 = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "ABA Therapy Programs",
    "description": `Specialized ABA therapy programs focusing on social skills, communication, and behavior management for families in ${SERVICE_AREA_AND}.`,
    "provider": {
      "@type": "Organization",
      "name": "Ohana Therapies",
      "sameAs": "https://www.ohanatherapies.com"
    },
    "areaServed": areaServedSchema,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Specialized ABA Programs",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Social Skills Development",
            "description": "Programs designed to enhance social interaction and communication skills"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Behavior Management",
            "description": "Strategies and techniques for managing challenging behaviors"
          }
        }
      ]
    }
  };

  return (
    <section className="page-section" id="services2_sec">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="container">
        <div className="cm_sec_ttile">
          <div className="sec_ttile">
            <h2 className="sec_titel_text">Specialized Programs</h2>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 col-12">
            <div className="service_img">
              <img 
                src={services2Image} 
                alt="Child practicing social and communication skills during in-home ABA" 
                width="600" 
                height="400"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-md-6 col-12">
            <div className="service_content_wrap">
              <h3 className="service_content_title">What these programs focus on</h3>
              <p className="service_dummy_content">
                We offer targeted programs designed to address specific developmental needs and challenges.
              </p>
              <ul className="service_list">
                <li>Social Skills Development</li>
                <li>Communication Enhancement</li>
                <li>Behavior Management</li>
                <li>School Readiness</li>
                <li>Life Skills Training</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services2;