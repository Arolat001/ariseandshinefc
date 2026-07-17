import "./hero.css";
import { useEffect } from "react";

export default function Hero() {
    useEffect(() => {
    const section = document.querySelector(".about");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            section.classList.add("show");
          } else {
            section.classList.remove("show");
          }
        });
      },
      { threshold: 0.4 }
    );

    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);


  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="overlay"></div>

        <div className="hero-content">
          <p className="welcome">WELCOME</p>

          <h1>
            ARISE & SHINE <br /> FOOTBALL CLUB
          </h1>

          <p className="subtext">
            Rising from Ikorodu Barracks since 2012
          </p>

          <button>View Team</button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="About" className="about">
        <div className="about-container">

          <div className="about-text">
            <h2>About The Club</h2>
            <p>
              We are more than a football club — we are a community driven by passion,
              excellence, and the love of the game. Our mission is to develop talent
              and inspire the next generation of champions.
            </p>
            <button>Learn More</button>
          </div>

          <div className="about-image">
            <img 
              src="/public/images/istockphoto-2216210268-1024x1024.jpg" 
              alt="player" 
            />
          </div>

        </div>

        {/* OWNER SECTION */}
        <div className="owner">
          <img src="/public/images/Logo.jpg" alt="Owner" />

          <div className="owner-info">
            <h3>Club Owner</h3>
            <p>
              John Doe is the visionary behind the club, committed to excellence,
              development, and building a legacy in football.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}