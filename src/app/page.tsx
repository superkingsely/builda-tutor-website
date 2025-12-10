


import IntroSectionComponent from '../components/LandingPage/intro-section.component';
import DiscoverSectionComponent from '../components/LandingPage/discover.section.component';
import LearningTrackSectionComponent from '../components/LandingPage/learning-track.section.component';
import MissionSectionComponent from '../components/LandingPage/mission.section.component';
import TestimonialsSectionComponent from '../components/LandingPage/testimonials.section.component'
import OurFeatureSectionComponent from '@/components/LandingPage/our-feature.section.component';
import PartnersSectionComponent from '@/components/LandingPage/partners.section.component';
import OurCourseSectionComponent from '@/components/LandingPage/our-course.section.component';
import OurTestimonialSectionComponent from '@/components/LandingPage/our-testimonial.section.component';
// import Faq from '@/components/Summer/Faq';
import DiscoverNew from '@/components/Biudakidsvideo/DiscoverNew';

export default function Home() {
  return (
    <div>
      <IntroSectionComponent screen="user" />
      <OurFeatureSectionComponent />
     
      <PartnersSectionComponent />
      <OurTestimonialSectionComponent/>


      <OurCourseSectionComponent />
      <DiscoverNew />
      <DiscoverSectionComponent />

      <MissionSectionComponent />
        <LearningTrackSectionComponent />
         {/* <Faq/> */}
      <TestimonialsSectionComponent />

    </div>
  );
}






// import { Login } from "@/components"

// const page = () => {
//   return (<Login />
//   )
// }

// export default page
