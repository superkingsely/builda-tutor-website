"use client"

export function MetricsGrid() {
  const metrics = [
    {
      percentage: "75%",
      title: "Pre-Course Assessment",
      description:
        "Demonstrated a solid foundation in fundamental design principles, including layout, typography, and color theory, at the start of the program",
    },
    {
      percentage: "85%",
      title: "Post-Course Assessment",
      description:
        "Showcased significant improvement in advanced skills like UI/UX prototyping, interaction design, and design systems, reflecting commitment and applied learning.",
    },
    {
      percentage: "90%",
      title: "On-Time Submissions",
      description:
        "Consistently met project deadlines, ensuring a proactive approach to design challenges and time management.",
    },
    {
      percentage: "High",
      title: "Quality of Work",
      description:
        "Produced high-quality deliverables incorporating industry-standard tools like Figma, Adobe Illustrator, and After Effects. Work exceeds expectations in creativity and functionality.",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-card border border-border rounded-xl p-6">
          <div className="text-primary text-lg lg:text-[32px] font-bold mb-2">{metric.percentage}</div>
          <h3 className="text-black text-base lg:text-xl font-semibold mb-2">{metric.title}</h3>
          <p className="text-black text-base font-normal leading-relaxed">{metric.description}</p>
        </div>
      ))}
    </div>
  )
}
