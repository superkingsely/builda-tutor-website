import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { StudentProgress } from "@/hooks";
import { getYouTubeThumbnail } from "@/lib/youtube";
import { useRouter } from "next/navigation";

interface OngoingCoursesProps {
  className?: string;
  coursesProgress: StudentProgress[];
  isLoading: boolean;
  isError: boolean;
}

export function OngoingCourses({
  className = "",
  coursesProgress,
  isLoading,
  isError,
}: OngoingCoursesProps) {
  const router = useRouter();

  const handleViewAll = () => {
    router.push("/students/progress-report");
  };

  const skeletons = Array.from({ length: 2 }).map((_, idx) => (
    <Card key={idx} className="p-2 lg:p-4 animate-pulse">
      <div className="flex gap-4">
        <div className="w-20 h-20 rounded-lg bg-gray-300 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-300 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2 mt-2" />
          <div className="h-2 bg-gray-200 rounded mt-1" />
        </div>
      </div>
    </Card>
  ));

  return (
    <div className={`flex flex-col h-full space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Ongoing Courses</h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-primary/80 cursor-pointer"
          onClick={handleViewAll}
        >
          View all
        </Button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          skeletons
        ) : isError ? (
          <p className="text-sm text-red-500">Failed to load courses.</p>
        ) : coursesProgress.length === 0 ? (
          <p className="text-sm text-muted-foreground">No ongoing courses</p>
        ) : (
          coursesProgress.slice(0, 2).map((course) => {
            const thumbnail = getYouTubeThumbnail(course.courseImgUrl, "hq");

            return (
              <Card
                key={course.courseId}
                className="p-2 lg:p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={course.courseTitle}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">No Thumbnail</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-2">
                    <h4 className="font-medium text-sm">{course.courseTitle}</h4>

                    <div className="space-y-1">
                      <Progress value={Number(course.percentage)} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        {course.percentage}% Complete
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
