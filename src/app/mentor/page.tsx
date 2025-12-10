
// Components
import DiscoverSectionComponent from "@/components/LandingPage/discover.section.component";
import IntroSectionComponent from '@/components/Mentor/intro.section.component';
import MethodWorksSectionComponent from '@/components/Mentor/method-works.section.component';
// import MentorSectionComponent from '@/components/Mentor/mentor.section.component';

export default function Mentor() {

    return (
        <div>
            <IntroSectionComponent 
                section="MentorShip"
                title={(<>Guided by Experts, Built<br />for Success</>)}
                subtitle="At Biuda, we connect learners with experienced mentors who are passionate about tech education. 
                Our mentors bring industry expertise and hands-on teaching to guide every step of your journey, 
                ensuring you reach your full potential."
                btnTxt="Book A Session"
            />
            <MethodWorksSectionComponent />
            {/* <MentorSectionComponent /> */}
            <DiscoverSectionComponent />
        </div>
    )
}
