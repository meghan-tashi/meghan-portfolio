import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <main className="mx-auto flex min-h-screen max-w-[77rem] flex-col items-start justify-center px-5 md:px-10">
      <p className="text-amber [overflow-wrap:anywhere]">cd: no such file or directory: {location.pathname}</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-phosphor">There’s no page at this address</h1>
      <Link to="/" className="link mt-6">
        Go to the portfolio
      </Link>
    </main>
  );
};

export default NotFound;
