import NavBar from "../components/blocks/Nav.jsx";
/*import Footer from "../components/blocks/footer/Footer.jsx";*/
import { Outlet } from "react-router-dom";

function RootLayout() {
  return (
    <div className="flex flex-col gap-stack px-page pt-10 pb-5">
      <NavBar />
      <main className="flex flex-col gap-section">
        <Outlet />
      </main>
      {/*<Footer />*/}
    </div>
  );
}

export default RootLayout;
