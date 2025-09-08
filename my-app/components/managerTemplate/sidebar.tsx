"use client";

import { ReactNode, useState, useEffect } from "react";
import Image from "next/image";
import MenuItem from "./menuItem";
import Logo from "../../public/image/logo.jpg";
import { getCookie, removeCookie } from "@/lib/client-cookies";
import { useRouter } from "next/navigation";
import { BASE_IMAGE_PROFILE } from "@/global";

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
  menuList: MenuType[];
};

const Sidebar = ({ children, id, title, menuList }: ManagerProp) => {
  const [isShow, setIsShow] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const profilePicture = getCookie("profile_picture"); // Mengambil gambar profil dari cookie
  const userName = getCookie("name");

  console.log("Profile_Image:", profilePicture);

  // Handle scroll animation for the header
  const handleScroll = () => {
    if (window.scrollY > 20) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Function to handle sidebar toggle visibility
  const toggleSidebar = () => {
    setIsShow((prevState) => !prevState); // Toggle the state
  };

  const handleLogout = () => {
    removeCookie("token");
    removeCookie("id");
    removeCookie("name");
    removeCookie("role");
    router.replace("/login");
  };

  return (
    <div className="w-full min-h-dvh bg-gray-50">
      {/* Header section */}
      <header className="flex justify-between items-center p-4 mb-0 bg-black shadow-lg">
        <div className="flex gap-3 ml-7">
          <button onClick={() => setIsShow(true)} className="hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="white" className="w-6 h-6">
              <path d="M350.5 129.3c-22.5 0-49.6-15-64.8-15-16.6 0-41.4 14.6-69.2 14.6-28.5 0-55.3-14.2-72.8-14.2-30 0-59.5 17.4-78.6 47.4-27.2 42.6-22.5 122.5 21.4 193.1 15.9 25.7 37.1 54.6 63.9 55.5 24.4 1 31.4-15.6 63.2-15.8 31.5-.3 38 15.7 62.7 15.6 26.3-.1 43.3-27.5 59.1-53.2 20.6-32.5 29-63.9 29.3-65.6-.6-.3-56-21.4-56.5-84.6-.4-52.7 43-77.7 45-79zm-45-59.8c12-14.4 20-34.4 17.7-54.5-17.1.7-37.8 11.4-50.1 25.7-11 13-20.6 33.6-18 53.3 19.1 1.5 38.5-9.7 50.4-24.5z" />
            </svg>
          </button>
          <h1 className="font-bold text-xl text-white">{title}</h1>
        </div>

        <div className="relative">
          <a href="#" className="flex items-center text-gray-100 px-4 py-2 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>
            <button className="font-bold" onClick={handleLogout}>
              Logout
            </button>
          </a>
        </div>
      </header>
      {/* End header section */}

      {/* Content section */}
      <div className="p-4">{children}</div>
      {/* End content section */}

      {/* Sidebar section */}
      <div className={`flex flex-col w-2/3 md:w-1/2 lg:w-1/4 h-full fixed top-0 right-full transition-transform z-50
           bg-white border-r border-gray-200 shadow-xl ${isShow ? `translate-x-full` : ``}`}>
        {/* Close button */}
        <div className="ml-auto p-3">
          <button onClick={() => setIsShow(false)} className="hover:bg-gray-100 p-1 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="black" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Logo */}
        <div className="mb-6 w-full flex justify-center">
          <div className="flex flex-col items-center space-y-2">
            <div className="p-2 bg-black rounded-lg">
              <Image src={Logo} alt="Logo" width={48} height={48} className="rounded object-cover" />
            </div>
            <h1 className="text-2xl font-bold text-black">Upple</h1>
          </div>
        </div>

        {/* User info */}
        <div className="w-full px-4 mb-6">
          <div className="bg-gray-100 rounded-xl p-4 flex gap-3 items-center">
            <div className="bg-black p-1 rounded-full">
              {/* Gunakan profilePicture untuk mengganti Profile yang undefined */}
              <Image
                src={"/image/profile.jpg"}
                alt="Profile"
                width={40}
                height={40}
                className="rounded-full border-2 border-white"
              />
            </div>
            <div>
              <div className="text-xs font-medium text-gray-500">Welcome back,</div>
              <div className="text-sm font-bold text-black">{userName || "Manager"}</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full px-6 mb-4">
          <div className="border-b border-gray-200"></div>
        </div>

        {/* Menu */}
        <div className="w-full p-2 overflow-y-auto">
          <div className="px-3 text-gray-700">
            {menuList.map((menu: MenuType, index: number) => (
              <MenuItem
                icon={menu.icon}
                label={menu.label}
                path={menu.path}
                active={menu.id === id}
                key={`keyMenu${index}`}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto p-4 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-1 text-xs text-gray-500">
            <span>© 2025</span>
            <span>•</span>
            <span>Upple Inc.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
