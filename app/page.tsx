import Image from "next/image";
import NavBar from "./components/NavBar";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900/90 to-black">
      <NavBar />

      <div
        className="flex flex-col items-center justify-center pt-24 pb-12 text-center 
                   text-white mx-40 my-10 w-300 
                   
                   rounded-3xl "
      >
        <div className="max-w-3xl px-3 space-y-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Student Prep Kit
            </span>
            <br />
            <span className="text-gray-200">Excel in Scaler NSET</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Get access to comprehensive study materials, exam schedules, and
            previous cutoffs all in one place.
          </p>
          <Link href="/practice" passHref legacyBehavior>
  <button
    className="mt-6 px-8 py-3 text-base font-semibold rounded-lg
      bg-white text-black
      shadow-[0_6px_16px_rgba(255,255,255,0.1)]
      hover:bg-gray-200 hover:shadow-[0_8px_20px_rgba(255,255,255,0.2)]
      hover:scale-105 transition-all duration-300"
  >
    Get Started
  </button>
</Link>
        </div>
      </div>
    </div>
  );
}
