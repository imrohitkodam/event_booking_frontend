import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DestinationCard from "../components/DestinationCard";
import destiDataEvent from "../data/destiDataEvent";
import { useNavigate } from "react-router-dom";
import bannerImg from "../assets/nature1.jpg";
import { Link } from "react-router-dom";

const EventsPage = () => {
  const navigate = useNavigate();

  const handleCardClick = (id) => {
    navigate(`/destination/${id}`);
  };

  return (
    <>
      <Navbar />

      {/* Banner */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="hero-overlay">
          <div className="hero-content text-center">
            <h1 className="bannertitle">Events</h1>
            <p className="video-label">
              <span style={{ color: "#fff" }}>
                <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
                  Home
                </Link>{" "}
                &lt;&lt; <span style={{ color: "#ffffffb3" }}>Events</span>
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Events Section copied from Home */}
      <div className="container my-5" id="events">
        <div className="event-header text-center mb-4">
          <h2>
            <span className="bold-blue">
              LATEST <span className="bold-pink">EVENTS</span>
            </span>
          </h2>
        </div>
        <div className="cards-container destination-card row justify-content-center">
          {destiDataEvent.map((dest) => (
            <div className="cards-col col-md-4 mb-4" key={dest.id}>
              <div
                onClick={() => handleCardClick(dest.id)}
                style={{ cursor: "pointer" }}
              >
                <DestinationCard img={dest.img} name={dest.name} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default EventsPage;
