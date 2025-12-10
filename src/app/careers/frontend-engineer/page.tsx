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
          <h1>Frontend Engineer</h1>
          <p> Hybrid or Remote</p>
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
            Biuda&apos;s digital platforms are the gateways to our learning ecosystem — and we&apos;re looking for a Frontend Engineer who can make them fast, intuitive, and beautiful. You&apos;ll build responsive interfaces that enhance the experience of our learners, parents, and partners.
            </p>
          </section>

          {/* Key Responsibilities */}
          <section>
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Develop and maintain Biuda&apos;s mobile and web applications using modern frameworks.</li>
              <li>Collaborate with designers and backend developers to create seamless user experiences.</li>
              <li>Participate in code reviews and continuous improvement.</li>
              <li>Optimize applications for performance and accessibility.</li>
        
            </ul>
          </section>

          {/* Requirements */}
          <section>
            <h2>Requirements</h2>
            <ul>
              <li>Proficiency in React.js, Next.js, Flutter, etc.</li>
              <li>Strong understanding of HTML, CSS, JavaScript, and REST APIs</li>
              <li>Experience with version control (Git).</li>
              <li>Eye for detail and clean UI design.</li>
              {/* <li>Bonus: Knowledge of AI, design tools is a plus.</li> */}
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
