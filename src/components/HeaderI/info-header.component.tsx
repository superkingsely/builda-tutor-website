
// Navigation
import Link from "next/link";
// import "../../..app/patrick.styling.css";
// import { useRouter } from "next/navigation";

interface Props {
    active: string
}

const InfoHeaderComponent: React.FC<Props> = ( ) => {

    // const router = useRouter();

    // const activeStyle = "py-2.5 px-6 bg-[#FF6D00] font-semibold rounded-md text-white";
    // const inActiveStyle = "py-2.5 px-6 orange_txt font-semibold";

    return (
        <div className="announcement-container  lg:flex additional_info_bg">
            <p 
                className="md:text-sm lg:text-base text-white font-medium py-1 text-center announcement" 
                style={{ fontSize: "16px"}}
            >
               Enrol your child 
               <span className="font-semibold"> for a life changing</span>  experience.
                <Link href="/#enrol" className="orange_txt ml-2 cursor-pointer">Register Now!</Link>
            </p>

            {/* <div className="bg-[#FFF0E5] px-2 py-1">
                <button
                    className={` ${ active === "school" ? inActiveStyle: activeStyle } `}
                    style={{ fontSize: "14px" }}
                    onClick={ () => router.push("/") }
                >
                    Parent/Students
                </button>
                <button
                    className={` ${ active === "school" ? activeStyle : inActiveStyle } `}
                    style={{ fontSize: "14px" }}
                    onClick={ () => router.push("/school") }
                >
                    Biuda Schools
                </button>
            </div> */}
        </div>
    )
}

export default InfoHeaderComponent;
