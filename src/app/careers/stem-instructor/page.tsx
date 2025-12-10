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
          <h1>STeM Instructor</h1>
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
            We&apos;re searching for passionate STEM Instructors who can bring science, technology, engineering, and mathematics to life for young minds. You&apos;ll teach online classes to children and teenagers across Africa, helping them understand complex concepts through creativity and hands-on learning.
            </p>
          </section>

          {/* Key Responsibilities */}
          <section>
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Deliver engaging online lessons in STEM-related subjects.</li>
              <li>Develop and adapt curriculum materials for virtual learning.</li>
              <li>Assess student performance and provide personalized feedback.</li>
              <li>Inspire curiosity, critical thinking, and innovation in learners.</li>
              <li>Collaborate with the Biuda Academic team to enhance learning outcomes.</li>
            
            </ul>
          </section>

          {/* Requirements */}
          <section>
            <h2>Requirements</h2>
            <ul>
              <li>Bachelor&apos;s degree in STEM field or Education.</li>
              <li>Strong communication and online teaching skills.</li>
              <li>Experience with tools like Google Classroom, Zoom, or LMS platforms.</li>
              <li>A creative and student-centered teaching approach.</li>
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
