import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center bg-[#F4F6FA] dark:bg-[#05060B]">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-sky-500">
        Error 404
      </span>
      <h1 className="mt-4 font-display text-7xl sm:text-9xl font-extrabold text-gradient-editorial">
        404
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-600 dark:text-slate-400">
        The requested route does not exist in this portfolio space.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/20"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}

export default NotFound;
