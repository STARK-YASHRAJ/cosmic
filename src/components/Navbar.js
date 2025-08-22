import React, { useState } from 'react'
import { cosmic } from '../assets/MediaCall'
import { MdKeyboardArrowDown } from "react-icons/md";
import { RiSearchLine } from "react-icons/ri";
import { IoPersonCircleSharp } from "react-icons/io5";
import { FcLike } from "react-icons/fc";
import { RiShoppingBagFill } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="container mx-auto items-center">
        <div className="flex justify-between py-5 px-4">

          {/* Left Section - Flag */}
          <div className="items-center">
            <ul className="flex space-x-2 items-center">
              <li>
                <img
                  className="w-6 h-6 object-cover rounded-md"
                  src={cosmic.image}
                  alt="flag"
                />
              </li>
              <li className="hidden sm:block">
                <MdKeyboardArrowDown />
              </li>
            </ul>
          </div>

          {/* Middle Section - Logo */}
          <div>
            <ul className="flex gap-5 items-center">
              <li className="hidden md:block border-l border-gray-600 h-10"></li>
              <li className="hidden md:block tracking-widest font-mono font-medium text-gray-800">
                COSMIC FASHION
              </li>
            </ul>
          </div>

          {/* Right Section - Icons */}
          <div>
            <ul className="flex gap-6 text-xl">
              {/* Desktop/Tablet Icons */}
              <li className="hidden md:block"><RiSearchLine /></li>
              <li className="hidden md:block"><IoPersonCircleSharp /></li>
              <li className="hidden lg:block"><FcLike /></li>
              <li className="hidden md:block"><RiShoppingBagFill /></li> {/* <- Cart hidden on mobile */}

              {/* Hamburger (only on mobile) */}
              <li className="md:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <IoMdClose /> : <GiHamburgerMenu />}
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden  p-5 shadow-md">
            <ul className="flex flex-col gap-4 text-lg">
              <li className="flex items-center gap-2"><RiSearchLine /> Search</li>
              <li className="flex items-center gap-2"><IoPersonCircleSharp /> Profile</li>
              <li className="flex items-center gap-2"><FcLike /> Wishlist</li>
              <li className="flex items-center gap-2"><RiShoppingBagFill /> Cart</li>
            </ul>
          </div>
        )}
      </div>
    </>
  )
}

export default Navbar
