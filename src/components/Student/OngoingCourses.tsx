import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import courseImg from "@/assets/images/empty-card.png"

const courses = [
  {
    id: 1,
    title: "Basic Front-end Development",
    progress: 75,
    thumbnail: courseImg,
  },
  {
    id: 2,
    title: "Basic Front-end Development",
    progress: 45,
    thumbnail: courseImg,
  },
]

export function OngoingCourses({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col h-full space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Ongoing Courses</h3>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
          View all
        </Button>
      </div>

      <div className="space-y-4">
        {courses.map((course) => (
          <Card key={course.id} className="p-2 lg:p-4 hover:shadow-md transition-shadow">
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                <img
                  src={course.thumbnail.src || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 space-y-2">
                <h4 className="font-medium text-sm text-foreground leading-tight">{course.title}</h4>
                <div className="space-y-1">
                  <Progress value={course.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">{course.progress}% Complete</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
