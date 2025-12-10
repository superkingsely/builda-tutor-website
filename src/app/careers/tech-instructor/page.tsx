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
          <h1>Tech Instructor</h1>
          <p> Physical (in any state) /or Remote</p>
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
              We are looking for a passionate <strong>Tech Instructor</strong> who
              can teach coding and digital skills to kids and teens in an engaging,
              relatable, and project-based way. You&apos;ll be working with our curriculum
              team to deliver classes on either Scratch, Python, Web Development, and other
              beginner-friendly technologies. Your role goes beyond teaching - it&apos;s
              about inspiring confidence, creativity, and curiosity in young learners.
            </p>
          </section>

          {/* Key Responsibilities */}
          <section>
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Deliver engaging tech lessons (Scratch, Python, Web Dev, or AI).</li>
              <li>Break down complex concepts into simple, fun, and relatable examples.</li>
              <li>Guide students through project-based learning and coding challenges.</li>
              <li>Provide personalized support to ensure no child is left behind.</li>
              <li>Collaborate with the curriculum team to improve lesson content.</li>
              <li>Encourage creativity, problem-solving, and teamwork in every class.</li>
              <li>Give feedback on students&apos; projects and celebrate their achievements.</li>
            </ul>
          </section>

          {/* Requirements */}
          <section>
            <h2>Requirements</h2>
            <ul>
              <li>Strong knowledge of any of the following technologies: Scratch, Python, and Web Development basics.</li>
              <li>Experience teaching kids/teens (formal or informal).</li>
              <li>Excellent communication and storytelling skills.</li>
              <li>Patience, creativity, and ability to engage children of different ages.</li>
              <li>Comfortable teaching either in-person or online.</li>
              {/* <li>Bonus: Knowledge of AI, design tools is a plus.</li> */}
            </ul>
          </section>

          {/* Bonus */}
          <section>
            <h2>Bonus</h2>
            <ul>
              <li>Experience running coding clubs, hackathons, or bootcamps for kids.</li>
              <li>Ability to create fun coding challenges and mini-games.</li>
              <li>Background in EdTech or child-centered learning environments.</li>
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
