"use client";

import React from "react";

export default function Page() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#4b0082",
          color: "white",
          padding: "15px",
          position: "sticky",
          top: 0,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <strong style={{ marginRight: "auto" }}>My Blog</strong>

        <a
          href="#home"
          style={{
            margin: "0 10px",
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.textDecoration = "underline";
            (e.target as HTMLElement).style.backgroundColor = "#6a0dad";
            (e.target as HTMLElement).style.borderRadius = "4px";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.textDecoration = "none";
            (e.target as HTMLElement).style.backgroundColor = "transparent";
          }}
        >
          Home
        </a>

        <a
          href="#about"
          style={{
            margin: "0 10px",
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.textDecoration = "underline";
            (e.target as HTMLElement).style.backgroundColor = "#6a0dad";
            (e.target as HTMLElement).style.borderRadius = "4px";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.textDecoration = "none";
            (e.target as HTMLElement).style.backgroundColor = "transparent";
          }}
        >
          About
        </a>

        <a
          href="#blog"
          style={{
            margin: "0 10px",
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.textDecoration = "underline";
            (e.target as HTMLElement).style.backgroundColor = "#6a0dad";
            (e.target as HTMLElement).style.borderRadius = "4px";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.textDecoration = "none";
            (e.target as HTMLElement).style.backgroundColor = "transparent";
          }}
        >
          Blog
        </a>

        <a
          href="#contact"
          style={{
            margin: "0 10px",
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.textDecoration = "underline";
            (e.target as HTMLElement).style.backgroundColor = "#6a0dad";
            (e.target as HTMLElement).style.borderRadius = "4px";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.textDecoration = "none";
            (e.target as HTMLElement).style.backgroundColor = "transparent";
          }}
        >
          Contact
        </a>
      </nav>

      {/* Banner */}
      <section id="home" style={{ height: "60vh", background: "linear-gradient(to right, purple, pink)", color: "white", textAlign: "center", paddingTop: "100px" }}>
        <div style={{ fontSize: "50px", background: "white", borderRadius: "50%", width: "100px", height: "100px", margin: "0 auto 20px auto", display: "flex", alignItems: "center", justifyContent: "center" }}>😊</div>
        <h1 style={{ fontSize: "40px", fontWeight: "bold" }}>Welcome to My Blog</h1>
        <p>Sharing thoughts, stories, and ideas with the world.</p>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", color: "purple" }}>About Me</h2>
        <p>I am a passionate writer who loves to share experiences and knowledge.</p>
      </section>

      {/* Blog */}
      <section id="blog" style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", color: "purple" }}>Latest Post</h2>
        <p style={{ fontWeight: "bold", fontSize: "18px", marginTop: "10px" }}>
          ✨ *The Journey Beyond The Stars* ✨
        </p>
        <p style={{ marginTop: "5px", color: "#555" }}>
          A story about dreams, courage, and exploring the unknown.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", color: "purple" }}>Contact Me</h2>
        <form style={{ display: "inline-block", textAlign: "left", border: "2px solid blue", borderRadius: "8px", padding: "20px" }}>
          <input type="text" placeholder="Your Name" style={{ display: "block", margin: "10px 0", padding: "10px", width: "300px", border: "1px solid blue" }} />
          <input type="email" placeholder="Your Email" style={{ display: "block", margin: "10px 0", padding: "10px", width: "300px", border: "1px solid blue" }} />
          <textarea placeholder="Your Message" rows={4} style={{ display: "block", margin: "10px 0", padding: "10px", width: "300px", border: "1px solid blue" }}></textarea>
          <button type="submit" style={{ background: "purple", color: "white", padding: "10px 20px", border: "none", cursor: "pointer" }}>Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#4b0082", color: "white", textAlign: "center", padding: "15px" }}>
        © 2025 My Blog. All Rights Reserved.
      </footer>

      {/* Floating Icons */}
      <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
        <a href="https://facebook.com" target="_blank" style={{ display: "block", margin: "5px", fontSize: "24px" }}>📘</a>
        <a href="https://twitter.com" target="_blank" style={{ display: "block", margin: "5px", fontSize: "24px" }}>🐦</a>
        <a href="https://instagram.com" target="_blank" style={{ display: "block", margin: "5px", fontSize: "24px" }}>📸</a>
      </div>
    </div>
  );
}
