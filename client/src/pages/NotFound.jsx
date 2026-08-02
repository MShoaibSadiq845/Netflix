import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
      <h1 className="text-8xl font-black text-red-600">404</h1>
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-slate-400 text-sm max-w-md">
        The page or streaming content you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-bold text-sm transition">
        Return to Home
      </Link>
    </div>
  );
};