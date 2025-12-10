
// Components
import AboutIntroSectionComponent from "@/components/About/intro.section.component";
import MissionSectionComponent from "@/components/About/mission.section.component";
import ChooseUsSectionComponent from "@/components/About/choose-us.section.component";
import ContactSectionComponent from "@/components/About/contact-us.section.component";
import DiscoverNew from "@/components/Biudakidsvideo/DiscoverNew";
// import FounderList from "@/components/founders/FounderList";

export default function About() {

    return (
        <div>
            <AboutIntroSectionComponent />
            <MissionSectionComponent />
            <DiscoverNew/>
            <ChooseUsSectionComponent />

            {/* <FounderList /> */}
            <ContactSectionComponent />
        </div>
    )
}
