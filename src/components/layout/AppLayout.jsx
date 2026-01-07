import { Outlet, useNavigation } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

export default function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  console.log("NAV", navigation);

  return (
    <div>
      <Header />
      {isLoading && <div> Loading...</div>}
      <Outlet />
      <Footer />
    </div>
  );
}
