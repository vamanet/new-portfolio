
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";


const links=[
  {
    name:"home",
    path:"/",
  },
  {
    name:"service",
    path:"/service",
  },
  {
    name:"resume",
    path:"/resume",
  },
  {
    name:"work",
    path:"/work",
  },
  {
    name:"contact",
    path:"/contact",
  },
 
];

const Nav=()=>{
  const pathname = usePathname();
  return (
  <nav className="flex gap-8">
    {links.map((link)=>{
      const isActive = link.path === pathname;

      return (
        <Link
          href={link.path}
          key={link.path}
          aria-current={isActive ? "page" : undefined}
          className={`capitalize font-medium transition-all hover:text-accent ${
            isActive ? "border-b-2 border-accent text-accent" : ""
          }`}
        >
          {link.name}
        </Link>
      );
    })}
  </nav>
  );
};

export default Nav