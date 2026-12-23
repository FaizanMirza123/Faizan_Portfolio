import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center bg-ink">
      <div className="wrap">
        <h1 className="h2">This page does not exist</h1>
        <p className="lead">The address {location.pathname} is not part of this site.</p>
        <Link to="/" className="btn-primary mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
