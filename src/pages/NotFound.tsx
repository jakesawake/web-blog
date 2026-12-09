import { Link } from "react-router";

export default function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for doesn't exist.</p>
      <Link to="/">Click here to go back home</Link>
    </div>
  );
}
