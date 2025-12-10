// import { AboutSectionComponent, HeroSectionComponent  } from "@/Components/Switch";


// import Link from "next/link";
'use client'
import image from "@/assets/switch/image.png";
import Image from "next/image";
import check from "@/assets/switch/check-circle.svg";
import v1 from "@/assets/switch/v1.png";
import v2 from "@/assets/switch/v2.png";
import v3 from "@/assets/switch/v3.png";
import v4 from "@/assets/switch/v4.png";
import talent from "@/assets/switch/enoch.jpg";
import speaker from "@/assets/switch/isaac.jpg";

// speakers 
const speakersData = [
  {
    id: 1,
    name: 'Bamidele Isaac Itunuoluwa',
    portfolio: 'Founder, Giddy2School',
    image: speaker,
    type: 'Keynote Speaker',

    bio: `"Bamidele Isaac Itunuoluwa is a visionary education leader, an international development strategist, and a social impact innovator. With over eight years of experience leading grassroots and systemic interventions, he founded Giddy2School, (nonprofit). His work has impacted hundreds of thousands of learners, teachers, and stakeholders across over 3,000 schools, communities, and systems through strategic partnerships, including government bodies and international organizations".
`,
  },
  {
    id: 2,
    name: 'Enoch Bayode',
    portfolio: 'Machine Learning Engineer',
    image: talent, 
    type: 'Talent spotlight',

    bio: `"Enoch Bayode is a Machine Learning Engineer with 4+ years of experience creating real-world AI solutions. From multi-tenant RAG chatbots to AI note-taking systems and telehealth assistants, he builds scalable, user-focused products powered by GPT, Pinecone, and FASTAPI. Passionate about LLMs, AI automation, and cross-modal systems, Enoch blends engineering, research, and product thinking to deliver AI that works in the real world."`,
  },
];

export default function Switch() {
  return (
    <div>
      {/* <AboutSectionComponent />
      <HeroSectionComponent/> */}
      <section className="hero min-height-80vh text-white flex flex-col justify-center items-center px-6">
        <h2 className=" hero_title ">The People-Policy War:
        </h2>
        <p className=" hero_p">Why Education&apos;s Promises Don&apos;t Match Its Reality</p>
                <p className=" hero_p">This isn&apos;t just a classroom issue; it&apos;s a societal challenge. And it&apos;s time we had the conversation.</p>

        <a  className="switchBtn px-4 py-2 mt-6 hover:text-black rounded-md" href="https://forms.gle/LYdZ81Wc6UsjNr2e8" target="_blank" >Register Now</a>
      </section>
      <section className="switch_about min-height-80vh flex flex-col md:flex-row justify-center items-center p-6">
        <Image src={image} className=" md:h-vh" alt="image" />
        <div className="w-full md:w-1/2 md:pl-6 flex flex-col gap-2 md:gap-4 justify-between items-left">
          <h3 className="text-2xl font-extrabold pt-6">Education promises opportunity, growth, and transformation. But for many, the reality doesn&apos;t align. Why is there a growing disconnect between what education systems promise and what students actually experience?</h3>
          <h2 className="about_title text-3xl font-bold">Why This Webinar Matters.</h2>
          <p className="about_p">Across Nigeria and beyond, education policies are created with noble intentions. Yet, teachers, students, and even employers often see a different reality:
          </p>

    
          <ul className="about_list my-6  font-semibold text-base">
            <li className="flex gap-1 "> <Image src={check} alt="check icon"/> <p>Policies that don&apos;t reflect ground realities.</p></li>
            <li className="flex gap-1 "> <Image src={check} alt="check icon"/> <p>Students leaving school unprepared for real opportunities.</p></li>
            <li className="flex gap-1 "> <Image src={check} alt="check icon"/> <p>A system that sometimes values certificates over competence.</p></li>
          </ul>
          <a className="switchBtn text-white px-4  py-3 mt-6 hover:text-black rounded-md" href="https://forms.gle/LYdZ81Wc6UsjNr2e8" target="_blank">Register Now</a>
        </div>
      </section>
      <section className="why_attend min-height-80vh flex flex-col justify-center gap-6 items-center p-6">
        <h2 className="text-3x font-black ">What You&apos;ll Learn</h2>
        <div className="flex flex-col md:flex-row gap-4 p-3 md:p-12 justify-center items-center">
          {/* first */}
        <div className="flex flex-col gap-2 justify-center items-left w-full md:w-1/4 bg-white p-2">
          <div className="switch_why self-end">          <Image src={v1} className="why_icons size-[70px]" alt="Bulb icon" />
          
</div>
<h3 className="text-2x font-bold">Future-Ready Insights </h3>
<p className="text-base">Understand why education policies often fall short of people&apos;s needs.

</p>
        </div>

        {/* second */}
        <div className="flex flex-col gap-2 justify-center items-left w-full md:w-1/4 bg-white p-2">
          <div className="switch_why self-end">          <Image src={v2} className="why_icons size-[70px]" alt="Bulb icon" />
          
</div>
<h3 className="text-2x font-bold">Practical Strategies</h3>
<p className="text-base">Learn from experts about bridging the gap between policy and practice.</p>
        </div>

        
        {/* three */}
        <div className="flex flex-col gap-2 justify-center items-left w-full md:w-1/4 bg-white p-2">
          <div className="switch_why self-end">          <Image src={v3} className="why_icons size-[70px]" alt="Bulb icon" />
          
</div>
<h3 className="text-2x font-bold">Real Stories, Real Impact </h3>
<p className="text-base">Hear inspiring insights from young talent breaking barriers with tech skills.</p>
        </div>


        {/* Four */}
        <div className="flex flex-col gap-2 justify-center items-left w-full md:w-1/4 bg-white p-2">
          <div className="switch_why self-end">          <Image src={v4} className="why_icons size-[70px]" alt="Bulb icon" />
          
</div>
<h3 className="text-2x font-bold"> Clarity and Direction</h3>
<p className="text-base">Gain clarity on how individuals, communities, and institutions can make education more impactful.
    </p>
        </div>
        </div>

      </section>

      <section className="speakers bg-white min-height-80vh flex flex-col justify-center gap-6 items-center p-6">
      <h2 className="text-3x font-black ">Meet Our Speakers</h2>

      <div className="speakers-container">
      {speakersData.map((speaker) => (
        <div className="speaker-card" key={speaker.id}>
          <div className="speaker-inner">
            <div className="speaker-front">
              <Image src={speaker.image} alt={speaker.name}   width={300} 
  height={200} className="speaker-img" />
              <h3 className="speaker-name">{speaker.name}</h3>
              <p className="speaker-portfolio">{speaker.portfolio}</p>
              <h3 className="speaker-type">{speaker.type}</h3>

            </div>
            <div className="speaker-back">
              <p className="speaker-bio">{speaker.bio}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
      </section>
    </div>
  );
}