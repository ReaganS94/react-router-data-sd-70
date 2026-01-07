import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <Link to={"/cars"}>See cars</Link>
      <h1>Welcome to my homepage</h1>
      <p>This is the landing page</p>
    </>
  );
}
