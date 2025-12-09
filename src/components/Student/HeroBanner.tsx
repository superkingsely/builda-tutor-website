"use client"

import { Button } from "@/components/ui/button"
import twoFriendImg from "@/assets/images/children-discussion.png"
import rectanglePattern from "@/assets/images/rectangle.png"
// import { useRouter } from "next/navigation"

export function HeroBanner({ className = "" }: { className?: string }) {
  //const router = useRouter();

  // const handleQuizClick = () => {
  //   router.push("/students/quiz");
  // }

  return (
    <div className={`relative overflow-hidden rounded-2xl p-8 md:p-12 min-h-[300px] md:min-h-[350px] flex flex-col justify-between ${className}`}>
      {/* Background Pattern */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${rectanglePattern.src})` }}
      />

      {/* Soft glow accents */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-40 h-40 bg-white rounded-full blur-3xl" />
      </div>

      {/* Text Content */}
      <div className="relative z-10 space-y-6">
        <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-white leading-tight max-w-md">
          Discover Your <br /> Child's Hidden  <br />Talents
        </h2>

        <Button
          //onClick={handleQuizClick}
          size="lg" className="bg-white text-foreground hover:bg-white/90 shadow-lg">
          Take Survey
        </Button>
      </div>

      {/* Illustration Image */}
      <div className="absolute bottom-0 right-0 w-80 h-80 md:w-[400px] md:h-[400px] sm:block">
        <img
          src={twoFriendImg.src}
          alt="Children characters"
          className="absolute bottom-0 right-0 w-full h-full object-bottom object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  )
}
