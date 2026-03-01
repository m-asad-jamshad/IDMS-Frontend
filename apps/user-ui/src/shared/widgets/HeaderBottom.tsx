"use client";
import CartIcon from "@/assets/svgs/cart-icon";
import WishlistHeartIcon from "@/assets/svgs/heart-icon";
import ProfileIcon from "@/assets/svgs/profile-icon";
import { navItems } from "@/config/constant";
import { AlignLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const HeaderBottom = () => {
  const [show, setShow] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className={`w-full transition-all duration-300 ${isSticky ? "fixed top-0 left-0 z-[100] bg-white shadow-lg" : "relative"}`}
    >
      <div
        className={`w-[80%] relative m-auto flex items-center justify-between ${isSticky ? "pt-3" : "py-0"}`}
      >
        <div
          className={`w-[200px] ${isSticky && "-mb-2"} cursor-pointer flex items-center justify-between px-5 h-[50px] bg-[#3489ff]`}
          onClick={() => setShow(!show)}
        >
          <div className="flex items-center gap-2">
            <AlignLeft color="white" />
            <span className="text-white font-medium">All Departments</span>
          </div>
          {show ? <ChevronUp color="white" /> : <ChevronDown color="white" />}
        </div>

        {/* Dropdown menu  */}
        {show && (
          <div
            className={`absolute left-0 ${isSticky ? "top-[70px]" : "top-[50px]"} w-[200px] h-[400px] bg-[#f5f5f5] `}
          >
            {" "}
          </div>
        )}

        {/* Navigation Links  */}

        <div className="flex items-center">
          {navItems.map((items, index) => {
            return (
              <>
                <Link
                  className="px-5 font-medium text-lg"
                  href={items.href}
                  key={items.id}
                />
                {items.title}
              </>
            );
          })}
        </div>
        <div className="">
          {isSticky && (
            <div className="w-[80%] py-5 m-auto flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Link
                    href={"/login"}
                    className="border-2 w-[50px] h-[50px] flex items-center justify-center rounded-full border-[#010f1c1a]"
                  >
                    <ProfileIcon />
                  </Link>

                  <Link href={"/login"}>
                    <span className="block font-medium">Hello,</span>
                    <span>Sign In</span>
                  </Link>
                </div>
                <div className="flex items-center gap-5 ">
                  <Link href={"/wishlist"} className="relative">
                    <WishlistHeartIcon />
                    <div className="w-6 h-6 border-2 border-white bg-red-500 rounded-full flex items-center justify-center absolute top-[-10px] right-[-10px]">
                      <span className="text-white font-medium text-sm">0</span>
                    </div>
                  </Link>
                  <Link href={"/cart"} className="relative">
                    <CartIcon />
                    <div className="w-6 h-6 border-2 border-white bg-red-500 rounded-full flex items-center justify-center absolute top-[-10px] right-[-10px]">
                      <span className="text-white font-medium text-sm">0</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeaderBottom;
