'use client'
import Link from "next/link";
// import '../custom.styles.css'



export default function Careers() {
  return (
    <div>
      <section className="relative py-20 bg-white">
      <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center mb-16">
      <span className="text-lg primary font-semibold">Join Our Team</span>
      <h2 className="text-4xl font-bold mt-4 mb-4">Careers at Our Company</h2>    
      <p className="text-gray-600">We are always looking for talented individuals to join our team. Explore our current job openings and find the perfect fit for you.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Tech Instructor */}
      <div className="border border-gray-200 primary_bg rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
        <h3 className="text-2xl font-semibold mb-2">Tech Instructor</h3>
        <p className="text-gray-600 mb-4">Location: Remote or Physical (in any state)</p>
        <p className="text-gray-700 mb-4">We are looking for skilled and passionate tech instructors.</p>
        <Link href="/careers/tech-instructor" className="primary font-semibold hover:underline">Apply Now</Link>
     
      </div>
            {/* Operation manager */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg primary_bg transition-shadow duration-300">
        <h3 className="text-2xl font-semibold mb-2">Operation Officer</h3>
        <p className="text-gray-600 mb-4">Physical (Ilorin)</p>
        <p className="text-gray-700 mb-4">We are looking for an experienced operation officer to grow our operation.</p>
        <Link href="/careers/operation-officer" className="primary font-semibold hover:underline ">Apply Now</Link>
     
      </div>
            {/* STEM Instructors */}
        <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg primary_bg transition-shadow duration-300">
        <h3 className="text-2xl font-semibold mb-2">STEM Instructors</h3>
        <p className="text-gray-600 mb-4">Online and Physical (Ilorin)</p>
        <p className="text-gray-700 mb-4">We&apos;re searching for passionate STEM Instructors.</p>
        <Link href="/careers/stem-instructor" className="primary font-semibold hover:underline ">Apply Now</Link>
     
      </div>
            {/* Content Creator */}
      <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg primary_bg transition-shadow duration-300">
        <h3 className="text-2xl font-semibold mb-2">Content Creator</h3>
        <p className="text-gray-600 mb-4"> Physical (Ilorin)</p>
        <p className="text-gray-700 mb-4">Do you have a knack for storytelling and visuals that speak volumes?</p>
        <Link href="/careers/content-creator" className="primary font-semibold hover:underline ">Apply Now</Link>
     
      </div>

                  {/* Social Media Managers */}
                  <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg primary_bg transition-shadow duration-300">
        <h3 className="text-2xl font-semibold mb-2">Social Media Manager</h3>
        <p className="text-gray-600 mb-4"> Physical (Ilorin)</p>
        <p className="text-gray-700 mb-4">We need a storyteller who understands the pulse of youth and education.</p>
        <Link href="/careers/social-media-manager" className="primary font-semibold hover:underline ">Apply Now</Link>
     
      </div>
                        {/* Social Media Managers */}
        <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg primary_bg transition-shadow duration-300">
        <h3 className="text-2xl font-semibold mb-2">Frontend Engineer</h3>
        <p className="text-gray-600 mb-4"> Online or Physical (Ilorin)</p>
        <p className="text-gray-700 mb-4">Join our team to build responsive interfaces that enhances learning experience.</p>
        <Link href="/careers/frontend-engineer" className="primary font-semibold hover:underline ">Apply Now</Link>
     
      </div>
      </div> 
      </div>     
      </section>
     
    </div>
  );
}