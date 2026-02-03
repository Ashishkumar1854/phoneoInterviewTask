import React from "react";
import "./Services.css";

function Services() {
  const services = [
    {
      id: 1,
      name: "Social Media Management",
      description:
        "Avoid Negativity and Don't Give up on your brand ,Be honest.",
      price: "$500/month",
    },
    {
      id: 2,
      name: "Content Creation",
      description:
        "Avoid Negativity and Don't Give up on your brand ,Be honest.",
      price: "$800/month",
    },
    {
      id: 3,
      name: "Influencer Marketing",
      description:
        "Avoid Negativity and Don't Give up on your brand ,Be honest.",
      price: "$1500/month",
    },
    {
      id: 4,
      name: "Analytics & Reporting",
      description:
        "Avoid Negativity and Don't Give up on your brand ,Be honest.",
      price: "$300/month",
    },
    {
      id: 5,
      name: "Ad Management",
      description:
        "Avoid Negativity and Don't Give up on your brand ,Be honest.",
      price: "$600/month",
    },
    {
      id: 6,
      name: "Community Management",
      description:
        "Avoid Negativity and Don't Give up on your brand ,Be honest.",
      price: "$400/month",
    },
  ];

  return (
    <div className="services">
      <h1>Our Services</h1>
      <p className="intro">Explore our company of social media services</p>

      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <div className="service-footer">
              <span className="price">{service.price}</span>
              <button className="book-button">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
