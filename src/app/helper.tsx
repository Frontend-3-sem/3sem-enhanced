import { usePathname } from "next/navigation";

export type NavigationItem = {
  href: string;
  name: string;
};

export const navigation: NavigationItem[] = [
  { href: "/", name: "Home" },
  { href: "/events", name: "Events" },
  { href: "/booking", name: "Book Table" },
  { href: "/contact", name: "Contact us" },
];

// AI-hjælp til TypeScript: foreslog returtypen (path: string) => boolean,
export function useActivePath(): (path: string) => boolean {
  const pathname = usePathname();

  const isActivePath = (path: string) => {
    if (path === "/") return pathname === "/";
    if (path === "/events") return pathname.startsWith("/event");
    return pathname.startsWith(path);
  };

  return isActivePath;
}
