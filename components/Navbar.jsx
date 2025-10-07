"use client";
import { Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { CiUser } from "react-icons/ci";
import { IoCartOutline, IoMenuSharp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { VscMenu } from "react-icons/vsc";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const Navbar = () => {
  return (
    <>
      <div className="flex h-[38px] w-full items-center justify-center bg-[#000000] text-[#ffffff]">
        <p className={`text-[14px] font-normal uppercase tracking-widest`}>
          Free Shipping on All Orders
        </p>
      </div>
      <div className="sticky top-0 z-50 xl:h-[70px] lg:h-[116px] h-[50px] box-sizing: border-box w-full flex items-center justify-center text-[#000000] bg-[#ffffff]">
        <div className="max-w-[1890px] lg:px-[60px] pl-[20px] pr-[20px] w-full h-full flex items-center">
          <div className="md:w-[340px] w-full left-class h-full flex items-center">
            <Link href="/" className="hidden lg:flex">
              <Image
                src="/images/logo/logo.png"
                alt="Logo"
                width={157}
                height={25}
              />
            </Link>
            <ul className="flex lg:hidden justify-start items-center w-full h-full gap-6 text-[15px] font-medium">
              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest flex items-center gap-1`}
                  href="/"
                >
                  <VscMenu size={28} />
                </Link>
              </li>
              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest flex items-center gap-1`}
                  href="/"
                >
                  <CiSearch className="text-[#0f0f0f] w-[22px] h-[22px]" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="w-[calc(100%-680px)] center-class h-full flex items-center justify-center">
            <Link href="/" className="flex lg:hidden">
              <div className="w-[157px] h-[25px]">
                <Image
                  src="/images/logo/logo.png"
                  alt="Logo"
                  width={157}
                  height={25}
                />
              </div>
            </Link>
            <ul className="hidden lg:flex justify-center items-center flex-wrap w-full gap-x-10 gap-y-[10px] text-[15px] font-medium">
              <li className="">
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  New Releases
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  mens
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  womens
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  Jewelery
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  accessories
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  blog
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  demo
                </Link>
              </li>

              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest`}
                  href="/"
                >
                  my theme
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:w-[410px] w-full right-class h-full">
            <ul className="flex justify-end items-center w-full h-full gap-6 text-[15px] font-medium">
              <li>
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest flex items-center gap-1`}
                  href="/"
                >
                  <span className="hidden lg:flex">account</span>
                  <CiUser size={22} />
                </Link>
              </li>
              <li className="relative">
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest flex items-center gap-1`}
                  href="/"
                >
                  <span className="hidden lg:flex">cart</span>{" "}
                  <IoCartOutline size={20} />
                  <span className="absolute top-[-10px] right-[-10px] flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#b20000] text-[#ffffff]">
                    0
                  </span>
                </Link>
              </li>
              <li className="hidden lg:flex w-[0.5px] h-[20px] border border-l-[#000] border-dotted"></li>
              <li className="hidden lg:flex ">
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest flex items-center gap-1`}
                  href="/"
                >
                  <CiSearch
                    className="text-[#0f0f0f] w-[18px] h-[17px]"
                    strokeWidth={2}
                  />
                </Link>
              </li>
              <li className="hidden lg:flex ">
                <Link
                  className={`${poppins.variable} ${poppins.className} font-medium uppercase text-[12px] text-[#0f0f0f] tracking-widest flex items-center gap-1`}
                  href="/"
                >
                  <VscMenu size={28} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
