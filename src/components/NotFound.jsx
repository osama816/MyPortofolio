import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] px-6 text-center text-[#1E221B]">
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2E6B1E]">
        Page not found
      </span>
      <h1 className="mt-3 font-display text-7xl sm:text-9xl font-black text-[#6D0F24]">
        404
      </h1>
      <p className="mt-3 font-hand text-3xl text-[#5D5346]">
        looks like this meadow trail doesn&apos;t exist yet
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#274E13] px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white hover:bg-[#1D3B0E] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to the meadow</span>
      </Link>
    </div>
  );
}

export default NotFound;
