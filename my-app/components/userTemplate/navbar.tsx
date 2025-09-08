"use client";

import { ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCookie, removeCookie } from "@/lib/client-cookies";

type MenuType = {
  id: string;
  icon: ReactNode;
  path: string;
  label: string;
};

type ManagerProp = {
  children: ReactNode;
  id: string;
  title: string;
  userList: MenuType[];
};

const Navbar = ({ children, userList, title }: ManagerProp) => {
  const [isShow, setIsShow] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const router = useRouter();

  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    setScrollY(currentScrollY);
    setIsScrolled(currentScrollY > 20);

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setIsScrollingDown(true);
    } else {
      setIsScrollingDown(false);
    }

    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleLogout = () => {
    removeCookie("token");
    removeCookie("id");
    removeCookie("name");
    removeCookie("role");
    router.replace("/login");
  };

  const getNavbarTransform = () => {
    if (isScrollingDown && scrollY > 100) {
      return "translateY(-100%)";
    }
    return "translateY(0)";
  };

  const getNavbarScale = () => (isScrolled ? "scale(0.95)" : "scale(1)");

  const getNavbarOpacity = () => (isScrollingDown && scrollY > 100 ? "0.9" : "1");

  return (
    <div className="w-full min-h-dvh bg-white">
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 backdrop-blur-md shadow-lg border-b border-gray-300 transition-all duration-500 ease-in-out ${
          isScrolled ? "py-3 shadow-2xl" : "py-5 shadow-md"
        }`}
        style={{
          transform: `${getNavbarTransform()} ${getNavbarScale()}`,
          opacity: getNavbarOpacity(),
          transformOrigin: "top center",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
        }}
      >
        <div className="flex items-center gap-4 relative z-10">
          <button
            onClick={() => setIsShow(true)}
            className="p-2 rounded-lg hover:bg-black/10 transition-all duration-300 transform hover:scale-110 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              fill="black"
              className={`transition-all duration-300 ${
                isScrolled ? "w-5 h-5" : "w-6 h-6"
              }`}
            >
              <path d="M350.5 129.3c-22.5 0-49.6-15-64.8-15-16.6 0-41.4 14.6-69.2 14.6-28.5 0-55.3-14.2-72.8-14.2-30 0-59.5 17.4-78.6 47.4-27.2 42.6-22.5 122.5 21.4 193.1 15.9 25.7 37.1 54.6 63.9 55.5 24.4 1 31.4-15.6 63.2-15.8 31.5-.3 38 15.7 62.7 15.6 26.3-.1 43.3-27.5 59.1-53.2 20.6-32.5 29-63.9 29.3-65.6-.6-.3-56-21.4-56.5-84.6-.4-52.7 43-77.7 45-79zm-45-59.8c12-14.4 20-34.4 17.7-54.5-17.1.7-37.8 11.4-50.1 25.7-11 13-20.6 33.6-18 53.3 19.1 1.5 38.5-9.7 50.4-24.5z" />
            </svg>
          </button>

          <h1
            className={`font-bold text-black transition-all duration-300 ${
              isScrolled ? "text-xl" : "text-2xl"
            }`}
          >
            {title}
          </h1>

          <div
            className={`absolute bottom-0 left-14 h-0.5 bg-gradient-to-r from-black to-gray-500 transition-all duration-500 ${
              isScrolled ? "w-0" : "w-16"
            }`}
          ></div>
        </div>

        <nav
          className={`hidden md:flex gap-8 items-center text-black font-medium transition-all duration-300 ${
            isScrolled ? "text-sm" : "text-base"
          }`}
        >
          {[{ href: "/user/macbook", label: "MacBook" }, { href: "/user/hp", label: "HP" }, { href: "/user/mcbook-laptop", label: "Mac Laptop" }, { href: "/user/accessories", label: "Accessories" }].map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="relative group px-3 py-2 rounded-lg hover:bg-black/5 transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10">{item.label}</span>
              <div className="absolute inset-0 bg-black/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></div>
            </a>
          ))}
        </nav>

        <div
          className={`flex gap-6 items-center text-black font-medium transition-all duration-300 ${
            isScrolled ? "text-sm" : "text-base"
          }`}
        >
          {[{ href: "/user/profile", label: "Profile", icon: "👤" }, { href: "/user/setting", label: "Settings", icon: "⚙️" }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative group px-3 py-2 rounded-lg hover:bg-black/5 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <span className="text-xs">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}

          <button
            onClick={handleLogout}
            className="relative group px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition-all duration-300 transform hover:scale-105 active:scale-95 font-bold flex items-center gap-2 text-red-600"
          >
            <span className="text-xs">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className={`transition-all duration-300 ${isScrolled ? "h-16" : "h-20"}`}></div>

      <main className="relative z-10">{children}</main>

      <div className="fixed bottom-8 right-8 z-40">
        <div
          className={`w-12 h-12 rounded-full bg-white shadow-lg border border-gray-300 flex items-center justify-center transition-all duration-500 ${
            scrollY > 300 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-50"
          }`}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-black hover:scale-110 transition-transform duration-200"
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
