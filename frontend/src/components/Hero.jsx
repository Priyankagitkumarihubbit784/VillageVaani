import Button from "./Button";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto min-h-[90vh] px-8 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

        {/* Left Section */}
        <div className="lg:w-1/2">

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
            🌾 AI Powered Smart Village Platform
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mt-6 leading-tight">
            Empowering Villages Through
            <span className="text-green-600"> AI & Smart Governance</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            VillageVaani is an intelligent platform that helps citizens report
            local issues, assists farmers with AI-powered recommendations, and
            enables authorities to manage village resources efficiently.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">
            <Button text="Citizen Portal" />
            <Button text="Farmer Portal" primary={false} />
          </div>

        </div>

        {/* Right Section */}
        <div className="lg:w-1/2 flex justify-center">

          <img
            src={heroImage}
            alt="VillageVaani"
            className="w-full max-w-xl drop-shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;