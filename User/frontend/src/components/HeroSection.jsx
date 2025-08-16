import React, { useContext } from "react";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

import slide1 from "../assets/image/slide1.jpg";
import slide2 from "../assets/image/slide2.jpg";
import slide3 from "../assets/image/slide3.jpg";
import card1 from "../assets/image/card1.jpg";
import card2 from "../assets/image/card2.jpg";
import card3 from "../assets/image/card3.jpeg";

const HeroSection = () => {
  const { user } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleClick = () => {
    if (user) {
      
      navigate("/filter");
    } else {
      
      navigate("/login");
    }
  };

  return (
    <>
      <div className="container-fluid w-50 justify-content-center">
        <div
          id="carouselExampleIndicators"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={slide1} className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src={slide2} className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src={slide3} className="d-block w-100" alt="..." />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <div className="container my-4">
        <div className="row">
          <div className="col-md-4">
            <div className="card shadow p-3 mb-5 bg-body rounded">
              <img src={card1} className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">Upcoming Events</h5>
                <p className="card-text">Bored with the monotony? Then check these out!</p>
                <a href="/filter" className="btn btn-primary">
                  Go Now
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow p-3 mb-5 bg-body rounded">
              <img src={card2} className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">Private Occasions</h5>
                <p className="card-text">
                  Plan your most precious moments with us and enjoy all we have to offer. Put in a request now!
                </p>
                <a href="#" className="btn btn-primary">
                  Plan Now?
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow p-3 mb-5 bg-body rounded">
              <img src={card3} className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">Tickets</h5>
                <p className="card-text">Don't miss the chance to let loose and have fun!!</p>
                <button className="btn btn-primary" onClick={handleClick}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
