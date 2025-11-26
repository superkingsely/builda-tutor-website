import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Video } from "lucide-react"

const sessions = [
  {
    id: 1,
    title: "Live Class",
    subtitle: "Today 3:00pm",
    color: "#FEBA3D80",
  },
  {
    id: 2,
    title: "Live Class",
    subtitle: "Today 5:30pm",
    color: "#F0586D80",
  },
  {
    id: 3,
    title: "Live Class",
    subtitle: "Tomorrow 2:00pm",
    color: "#FF6D0080",
  },
]

export function UpcomingSessions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col h-full space-y-4 ${className}`}>
      <h3 className="text-lg font-semibold text-foreground">Upcoming Session</h3>

      <div className="space-y-3">
        {sessions.map((session) => (
          <Card key={session.id} className={`p-2 lg:p-4 border-0 mx-auto`}
            style={{ backgroundColor: session.color }}>
            <div className="flex items-center justify-between ">
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-white/80 flex items-center justify-center flex-shrink-0">
                  <Video className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{session.title}</h4>
                  <p className="text-xs lg:text-sm text-foreground/70">{session.subtitle}</p>
                </div>
              </div>
              <Button size="sm" className="bg-foreground text-background 
               flex justify-center hover:bg-foreground/90 flex-shrink-0">
                Join Now
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
