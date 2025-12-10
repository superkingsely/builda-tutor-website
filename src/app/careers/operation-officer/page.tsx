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
          <h1>Operation Officer</h1>
          <p> Physical (in any state)</p>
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
              As our Operations Officer, you&apos;ll keep the Biuda engine running smoothly — ensuring programs, logistics, and daily activities operate like clockwork. You&apos;ll coordinate people and processes, manage resources, and ensure the physical workspace in Ilorin thrives with energy and efficiency.
            </p>
          </section>

          {/* Key Responsibilities */}
          <section>
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Oversee daily office and training operations.</li>
              <li>Coordinate logistics for classes, workshops, and mentorship sessions.</li>
              <li>Manage communication between departments.</li>
              <li>Track resources, supplies, and operational expenses.</li>
              <li>Support program implementation and event organization.</li>
              <li>Prepare operational reports and recommend process improvements.</li>
            </ul>
          </section>

          {/* Requirements */}
          <section>
            <h2>Requirements</h2>
            <ul>
              <li>Bachelor&apos;s degree in Business, Operations, or related field.</li>
              <li>1 to 3 years&apos; experience in operations or administration.</li>
              <li>Strong organizational and communication skills.</li>
              <li>Passionate about youth, education, and technology.</li>
            </ul>
          </section>

  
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
                <strong>Frontend Engineer</strong>
                <p>Full Time</p>
              </li>
              <li>
                <strong>UI/UX & Product Designer</strong>
                <p>Full Time</p>
              </li>
              <li>
                <strong>Social Media Manager</strong>
                <p>Remote</p>
              </li>
              <li>
                <strong>Content Creator</strong>
                <p>Full Time</p>
              </li>
            </ul>
          </div>
        </aside> */}
      </div>
    </div>
  );
}
