import image1 from "@/assets/images/auth-bg.png";
import image2 from "@/assets/images/overlay-bg.png";

export default function Page({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${image1.src})`,
        }}
      ></div>

      {/* Overlay Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage: `url(${image2.src})`,
        }}
      ></div>

      {/* Orange Tint Overlay */}
      <div
        className="absolute inset-0 bg-[#FFB27D] opacity-70"
      ></div>

      {/* Page Content */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
