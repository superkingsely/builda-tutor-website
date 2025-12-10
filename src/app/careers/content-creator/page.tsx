"use client";

import styles from "../page.module.css";

export default function TechInstructorPage() {
  return (
    <div className={styles.container}>
 
      <div
        className={styles.hero}
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=1200&q=80')",
        }}
      >
        <div className={styles.heroContent}>
          <h1>Content Creator</h1>
          <p> Physical (Ilorin)</p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScSDF098RgYXEwC7V6EUL_9PeVQRmD3PqS9vKmyKf95pT6ZlA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.applyBtn}
          >
            Apply Now
          </a>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Main Section */}
        <div className={styles.main}>
          {/* About Biuda */}
          <section>
            <h2>About Biuda</h2>
            <p>
              Biuda is an EdTech startup on a mission to equip children aged 5 - 16
              with the digital skills they need to thrive in the future of work.
              From coding and design to artificial intelligence and problem-solving,
              our courses are fun, practical, and designed with children in mind.
              We&apos;re building a generation of creators, not just consumers of
              technology.
            </p>
          </section>

          {/* Role Overview */}
          <section>
            <h2>Role Overview</h2>
            <p>
              Do you have a knack for storytelling and visuals that speak volumes? As Biuda&apos;s Content Creator, you&apos;ll craft engaging content that highlights our mission, programs, and community. From social media to blog posts, you&apos;ll create content that inspires parents, educators, and young innovators.
            </p>
          </section>

          {/* Key Responsibilities */}
          <section>
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Create compelling social media posts, blog articles, and short videos.</li>
              <li>Collaborate with the design and marketing teams on campaigns.</li>
              <li>Capture and edit photos/videos from events or classes.</li>
              <li>Develop creative content ideas aligned with Biuda&apos;s vision.</li>
              <li>Track engagement metrics and suggest improvements.</li>
            </ul>
          </section>

          {/* Requirements */}
          <section>
            <h2>Requirements</h2>
            <ul>
              <li>1 - 3 years of experience in content creation or digital marketing.</li>
              <li>Experience teaching kids/teens (formal or informal).</li>
              <li>Excellent writing and visual storytelling skills.</li>
              <li>Familiarity with Canva, Adobe tools, or similar.</li>
              <li>Creative thinker with attention to detail and brand voice.</li>
            </ul>
          </section>

          {/* Bonus */}
          
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScSDF098RgYXEwC7V6EUL_9PeVQRmD3PqS9vKmyKf95pT6ZlA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.applyBtn}
          >
            Apply Now
          </a>
        </div>

        {/* Sidebar */}
        {/* <aside className={styles.sidebar}>
          <div className={styles.sidebarBox}>
            <h3>Available Roles</h3>
            <ul>
              <li>
                <strong>Curriculum Content Developer</strong>
                <p>Full Time</p>
              </li>
              <li>
                <strong>UI/UX & Product Designer</strong>
                <p>Full Time</p>
              </li>
              <li>
                <strong>Customer Support</strong>
                <p>Remote</p>
              </li>
              <li>
                <strong>Onboarding Specialist</strong>
                <p>Remote</p>
              </li>
            </ul>
          </div>
        </aside> */}
      </div>
    </div>
  );
}
