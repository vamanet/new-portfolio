import Link from "next/link";
import Nav from "./Nav";
import { Button } from "./ui/button";

const Header = () => {
  return (
    <header className="py-8 xl:py-12 text-white">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-4">
        <Link href="/">
          <h1 className="text-4xl font-semibold">
            MaNet<span className="text-accent">.</span>
          </h1>
        </Link>
        {/*Desktop nav & hire me button */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <Link href="/contact">
            <Button className="text-white bg-accent-foreground">Hire Me</Button>
          </Link>
        </div>
        {/* Mobile nav */}
        <div className="xl:hidden">
            Mobile nav
        </div>
      </div>
    </header>
  );
};
export default Header;
