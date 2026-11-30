import Menu from "../ui/Menu.jsx";
import Logo from "../../assets/images/logo.svg?react";

function NavBar() {
  return (
    <nav
      className="flex justify-between items-center p-3 mb-5 bg-surface rounded-control"
      aria-label="Main navigation"
    >
      <Logo />
      <Menu />
    </nav>
  );
}

export default NavBar;
