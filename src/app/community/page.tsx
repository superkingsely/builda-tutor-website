
// Components
import IntroSectionComponent from "@/components/Mentor/intro.section.component";
import { CollaborateSectionComponent, JoinCommunitySectionComponent } from "@/components/Community";

export default function Community() {

    return (
        <div>
            <IntroSectionComponent 
                section="Community"
                title={(<>Connect,<br />Collaborate,<br />Create.</>)}
                subtitle="Join a vibrant community where young tech enthusiasts collaborate, share ideas, and create impactful projects together."
                btnTxt="Join Us Today"
            />
            <CollaborateSectionComponent />
            <JoinCommunitySectionComponent />
        </div>
    )
}
