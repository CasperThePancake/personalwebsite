import { type PageId } from "./navigation";
import { headerColors } from "./assets/colors";
import { useNavigateTo } from "./navigation";

interface Props {
  activePage: PageId;
}

export const Header = ({ activePage }: Props) => {
  const navigateTo = useNavigateTo();

  return (
    <div
      className="w-full flex flex-row items-center justify-center gap-3 border-b-2 h-6"
      style={{
        backgroundColor: headerColors.header,
        borderColor: headerColors.headerBorder,
      }}
    >
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          navigateTo("home");
        }}
        className={activePage === "home" ? "font-bold" : "hover:font-medium"}
        style={{ opacity: 1, textDecoration: "none" }}
      >
        Home
      </a>

      <span aria-hidden="true" className="select-none opacity-60">
        ·
      </span>

      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          navigateTo("worldmap");
        }}
        className={
          activePage === "worldmap" ? "font-bold" : "hover:font-medium"
        }
        style={{ opacity: 1, textDecoration: "none" }}
      >
        World map
      </a>

      <span aria-hidden="true" className="select-none opacity-60">
        ·
      </span>

      <a
        href="/contact"
        onClick={(e) => {
          e.preventDefault();
          navigateTo("contact");
        }}
        className={activePage === "contact" ? "font-bold" : "hover:font-medium"}
        style={{ opacity: 1, textDecoration: "none" }}
      >
        Contact
      </a>

      <span aria-hidden="true" className="select-none opacity-60">
        ·
      </span>

      <a
        href="/games"
        onClick={(e) => {
          e.preventDefault();
          navigateTo("games");
        }}
        className={activePage === "games" ? "font-bold" : "hover:font-medium"}
        style={{ opacity: 1, textDecoration: "none" }}
      >
        Games
      </a>
    </div>
  );
};
