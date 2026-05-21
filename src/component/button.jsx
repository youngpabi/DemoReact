import React, { useEffect, useRef, useState } from 'react';
import {
  FaGithub, FaEnvelope, FaDatabase, FaJava, FaReact,
  FaJs, FaHtml5, FaCss3, FaBootstrap, FaNodeJs
} from 'react-icons/fa';

const iconList = [
  FaGithub, FaEnvelope, FaDatabase, FaJava, FaReact,
  FaJs, FaHtml5, FaCss3, FaBootstrap, FaNodeJs
];

// Generates a vector that orbits around a center
const generateFloatingVector = (index, total, radius = 160) => {
  const angle = (index / total) * 2 * Math.PI;
  const speed = 0.002 + index * 0.0002; // 

  return {
    angle,
    radius,
    speed,
    update(centerX, centerY) {
      this.angle += this.speed;
      const x = centerX + Math.cos(this.angle) * this.radius;
      const y = centerY + Math.sin(this.angle) * this.radius;
      return { x, y };
    }
  };
};

const HomePage = () => {
  const [positions, setPositions] = useState([]);
  const profileRef = useRef(null);
  const vectorsRef = useRef([]);

  // Initialize orbit vectors
  useEffect(() => {
    vectorsRef.current = iconList.map((_, i) =>
      generateFloatingVector(i, iconList.length)
    );
  }, []);

  useEffect(() => {
    const update = () => {
      const rect = profileRef.current?.getBoundingClientRect();
      if (!rect) return;

      // Get the center of the profile image
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const newPositions = vectorsRef.current.map(vector =>
        vector.update(centerX, centerY)
      );

      setPositions(newPositions);
      requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }, []);

  return (
    <div className="home-container" style={{ position: 'relative'}}>
      <div className="intro-section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
        boxShadow:'0px 4px 4px rgba(0, 0, 0, 0.198),0px -2px 4px rgba(0, 0, 0, 0.098)',paddingTop:'5rem',padding:'2rem' }}>
        <div
          className="profile-wrapper"
          style={{ position: 'relative', width: 200,top: 20, height: 200 }}
        >
          {/* Profile image */}
          <img
            ref={profileRef}
            src="/ygpabi.jpeg"
            alt="Profile"
            className="profile-image"
            style={{
              width: 200,
              height: 200,
              borderRadius: '50%',
              zIndex: 2,
              position: 'relative'
            }}
          />

          {/* Orbiting Icons */}
          {iconList.map((Icon, index) => {
            const pos = positions[index];
            return (
              <div
                key={index}
                className="floating-icon"
                style={{
                  position: 'fixed',
                  top: pos ? pos.y : 0,
                  left: pos ? pos.x : 0,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  zIndex: 1
                }}
              >
                <Icon size={26} color="#1e90ff" />
              </div>
            );
          })}
        </div>

        {/* Text Content */}
        <div className="text-section" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h1 className="name">Andrew Pabi</h1>
          <p className="title">Full Stack Developer | UI/UX Designer</p>
          <p className="bio">
            I craft modern web applications with thoughtful user experiences.
            Currently open to freelance and remote opportunities.
          </p>

          <div className="buttons" style={{ marginTop: 20 }}>
            <a href="/about" className="link-button">About Me</a>
            <a href="/projects" className="link-button">View Projects</a>
            <a href="/contact" className="link-button">Get in Touch</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
