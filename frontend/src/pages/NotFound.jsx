import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Seo title="Page Not Found | Azzunique" noindex />
      <h1 className="text-7xl font-bold">404</h1>

      <h2 className="text-2xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="mt-2 text-gray-500">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;
