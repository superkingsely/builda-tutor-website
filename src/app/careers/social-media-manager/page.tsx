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
          <h1>Social Media Manager</h1>
          <p> Physical (Ilorin)/Hybrid</p>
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
          Biuda&apos;s digital voice needs a storyteller who understands the pulse of youth and education. As our Social Media Manager, you&apos;ll craft online narratives that reflect our impact, connect with our audience, and grow our online community.
            </p>
          </section>

          {/* Key Responsibilities */}
          <section>
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Develop and execute Biuda&apos;s social media strategy.</li>
              <li>Manage social media accounts (Instagram, LinkedIn, X, Facebook, TikTok).</li>
              <li>Create engaging posts, captions, and campaigns.</li>
              <li>Track analytics and optimize performance.</li>
              <li>Collaborate with the Content and Design teams.</li>
           
            </ul>
          </section>

          {/* Requirements */}
          <section>
            <h2>Requirements</h2>
            <ul>
              <li>2+ years in social media or digital marketing.</li>
              <li>Strong understanding of platform trends and analytics.</li>
              <li>Excellent writing, design sense, and creativity.</li>
              <li>Experience using tools like Buffer, Meta Suite, or Hootsuite.</li>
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
