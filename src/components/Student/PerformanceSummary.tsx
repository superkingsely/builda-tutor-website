"use client"


import bgImg from "@/assets/images/performance-sum-img.png"
import starImg from "@/assets/images/Star.png"

export function PerformanceSummary({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden text-white p-8 flex flex-col items-center justify-center ${className}`} style={{
        backgroundImage: `url(${bgImg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <div className="absolute inset-0 bg-gradient-to-b from-[#FF6347] to-[#D39D00] opacity-90"></div>


      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center">
          <img src={starImg.src} alt="stars" />

        </div>
        <h2 className="text-white text-base lg:text-xl font-semibold mb-2">Performance Summary</h2>
        <h3 className="text-lg lg:text-[32px] font-bold mb-4 opacity-90 text-white">Academic Year 2024 Progress Summary</h3>

        {/* Description */}
        <p className="text-white text-base font-normal leading-relaxed opacity-95 max-w-2xl mx-auto">
          The academic year 2024–2025 has been an extraordinary period of growth and development for John in the field
          of design. This report offers a detailed overview of his progress across various areas, including foundational
          skills in visual design, advanced techniques in UI/UX design, and proficiency with industry-standard tools.
          Through dedication and hard work, John has demonstrated a consistent ability to meet deadlines, produce
          high-quality work, and collaborate effectively with his peers. His achievements this year set a strong
          foundation for future success in the ever-evolving world of design.
        </p>
      </div>
    </div>
  )
}
