"use client";

import React, {useState} from "react";
import "./DiscoverNew.css";

export default function DiscoverNew() {
  const items = [
     {
      id: 1,
      title: "Sing & Search: “Google It” 🐝🎶",
      button: "Play Now",
      img: "/images/game.jpg",
      link: "https://youtu.be/qW-C_kOVQZk?si=HegOl2EZB1mJbXIA",
      size: "large",
    },
    {
      id: 2,
      title: "On & Off Fun! ",
      button: "Watch Now",
      img: "/images/show2.jpg",
      link: "https://youtu.be/uSUFiL5WpHY?si=lTQLEYknNXH7Sv1A",
      size: "large",
    },
    {
      id: 3,
      title: "How Computers Work!  ",
      button: "Watch Now",
      img: "/images/show2.jpg",
      link: "https://youtu.be/PLHmgHSm-p8?si=tWQ0bLECXHup1p3C",
      size: "small",
    },
    {
      id: 4,
      title: "What is Artificial Intelligence?",
      button: "Watch Now",
      img: "/images/album.jpg",
      link: "https://youtu.be/jv-WXQaPyDk?si=adP79-34-X8gyJ3R",
      size: "small",
    },
  
    {
      id: 5,
      title: "LEARN TECH WITH A SONG 💡",
      button: "Listen Now",
      img: "/images/playdate.jpg",
      link: "https://youtu.be/SFPj9HM_-A8?si=R1j9B3tG434Y_-k9",
      size: "small",
    },
  ];

  const getVideoId = (url) => {
    const regExp =
      /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[7].length === 11 ? match[7] : null;
  };

  const [playingId, setPlayingId] = useState(null);

  return (
    // <section className="discover-section">
    //   <h2 className="discover-title">Discover What's New</h2>
    //   <div className="discover-grid">
    //     {items.map((item) => (
    //       <div
    //         key={item.id}
    //         className={`discover-card ${item.size === "large" ? "large" : "small"}`}
    //       >
    //         <img src={item.img} alt={item.title} className="discover-image" />
    //         <div className="discover-content">
    //           <h3>{item.title}</h3>
    //           <a href={item.link} className="discover-btn">
    //             {item.button}
    //           </a>
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </section>

    <section className="discover-section">
      <h2 className="discover-title">Biuda Kids for pre-schoolers</h2>
      <div className="discover-grid">
        {items.map((item) => {
          const videoId = getVideoId(item.link);
          const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

          return (
            <div
              key={item.id}
              className={`discover-card ${item.size === "large" ? "large" : "small"}`}
            >
              {playingId === item.id ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title={item.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <>
                  <img
                    src={thumbnail}
                    alt={item.title}
                    className="discover-image"
                  />
                  <div className="discover-content">
                    <h3>{item.title}</h3>
                    <button
                      className="discover-btn"
                      onClick={() => setPlayingId(item.id)}
                    >
                      {item.button}
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
