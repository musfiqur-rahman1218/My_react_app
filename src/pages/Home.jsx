import React from 'react';
import myPhoto from '../assets/musfiqur.jpg'; // your image in src/assets/

function Home() {
  return (
    <div className="text-center">
      {/* Profile photo */}
      <img
        src={myPhoto}
        alt="Md. Musfiqur Rahman"
        className="rounded-circle shadow mb-4"
        style={{
          width: '180px',
          height: '180px',
          objectFit: 'cover',
          border: '3px solid #fff'
        }}
      />

      {/* Name and title */}
      <h1 className="fw-bold mb-3">Md. Musfiqur Rahman</h1>
      <h5 className="text-secondary mb-4">MSc in Computing & Data Analytics, Saint Mary’s University</h5>

      {/* About paragraph */}
      <p className="mx-auto text-light" style={{ maxWidth: '700px', lineHeight: '1.8' }}>
        I am a passionate computing and data analytics student at Saint Mary’s University in Halifax, Nova Scotia.
        My interests lie in software development, data-driven problem solving, and building impactful solutions 
        that connect technology with real-world needs. I enjoy creating clean, efficient, and user-focused 
        web applications while continuously exploring new tools and innovations in data analytics and modern computing.
      </p>

      {/* Links */}
      <div className="mt-5">
        <a
          href="https://www.linkedin.com/in/md-musfiqur-rahman-24a558206/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-light mx-2"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/musfiqur-rahman1218"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-light mx-2"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}

export default Home;
