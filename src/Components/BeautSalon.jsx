import React from "react";
import "./BeautySalon.css";

export default function BeautySalon() {
  return (
    <div className="salon">

      {/* HERO */}
      <header className="hero">
        <h1>Salon Wissal Beauté</h1>
        <p>
          Prenez soin de vous avec nos services professionnels de beauté,
          coiffure et bien-être.
        </p>

        <button className="btn">Réserver Maintenant</button>
      </header>

      {/* SERVICES */}
      <section className="section">
        <h2>Nos Services</h2>

        <div className="cards">
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
              alt="Soin Visage"
            />
            <h3>Soin Visage</h3>
            <p>Des soins adaptés pour une peau éclatante.</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250"
              alt="Manucure"
            />
            <h3>Manucure</h3>
            <p>Ongles parfaits avec des designs modernes.</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388"
              alt="Coiffure"
            />
            <h3>Coiffure</h3>
            <p>Coupes, brushing et coiffures pour toutes occasions.</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section gallery">
        <h2>Notre Galerie</h2>

        <div className="gallery-images">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
            alt="Salon 1"
          />
          <img
            src="https://images.unsplash.com/photo-1526045478516-99145907023c"
            alt="Salon 2"
          />
          <img
            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702"
            alt="Salon 3"
          />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <h2>Avis Clients</h2>

        <div className="testimonials">
          <div className="testimonial">
            <p>"Service incroyable, j’adore mon nouveau look !"</p>
            <h4>– Sarah</h4>
          </div>

          <div className="testimonial">
            <p>"Le meilleur salon de la ville, très professionnel."</p>
            <h4>– Imane</h4>
          </div>

          <div className="testimonial">
            <p>"Manucure parfaite et accueil chaleureux."</p>
            <h4>– Khadija</h4>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact">
        <h2>Contactez-nous</h2>
        <p>Réservez votre rendez-vous dès maintenant via WhatsApp.</p>

        <a
          className="whatsapp-btn"
          href="https://wa.me/212600000000"
          target="_blank"
          rel="noreferrer"
        >
          📲 WhatsApp
        </a>
        <p>Téléphone: +212 600 000 000</p>
        <p>Casablanca, Maroc</p>
      </section>

      {/* FLOATING BUTTON */}
      <a
        className="floating-whatsapp"
        href="https://wa.me/212600000000"
        target="_blank"
        rel="noreferrer"
      >
        💬 WhatsApp
      </a>
    </div>
  );
}