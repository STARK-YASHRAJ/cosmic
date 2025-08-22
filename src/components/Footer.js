import React from 'react'
import { IoLogoPaypal } from "react-icons/io5";
import { SiApplepay, SiMastercard } from "react-icons/si";

const Footer = () => {
  return (
    <>
      <div className="container mx-auto px-4">
        {/* Grid system use kiya */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-8">
          
          {/* CUSTOMER CARE */}
          <div className="flex flex-col gap-5">
            <h2 className="font-bold">CUSTOMER CARE</h2>
            <ul className="text-gray-700 cursor-pointer space-y-2">
              <li className="hover:underline">Contact Us</li>
              <li className="hover:underline">Track an Order</li>
              <li className="hover:underline">Create a Return</li>
              <li className="hover:underline">Exchange & Returns</li>
              <li className="hover:underline">Delivery</li>
              <li className="hover:underline">Payments</li>
              <li className="hover:underline">Terms & Conditions</li>
              <li className="hover:underline">Privacy</li>
              <li className="hover:underline">FAQs</li>
            </ul>
          </div>

          {/* ABOUT US */}
          <div className="flex flex-col gap-5">
            <h2 className="font-bold">ABOUT US</h2>
            <ul className="text-gray-700 cursor-pointer space-y-2">
              <li className="hover:underline">About Cosmic Fashion</li>
              <li className="hover:underline">Advertising</li>
              <li className="hover:underline">People</li>
              <li className="hover:underline">Careers</li>
              <li className="hover:underline">Exchange an Return</li>
              <li className="hover:underline">Delivery</li>
              <li className="hover:underline">Payments</li>
              <li className="hover:underline">Terms & Conditions</li>
              <li className="hover:underline">Privacy</li>
            </ul>
          </div>

          {/* AFFILIATE BRANDS */}
          <div className="flex flex-col gap-5">
            <h2 className="font-bold">AFFILIATE BRANDS</h2>
            <ul className="text-gray-700 cursor-pointer space-y-2">
              <li className="hover:underline">Gucci</li>
              <li className="hover:underline">Balenciaga</li>
              <li className="hover:underline">Off-White</li>
              <li className="hover:underline">Loewe</li>
              <li className="hover:underline">SAINT LAURENT</li>
              <li className="hover:underline">Dolce & Gabbana</li>
              <li className="hover:underline">Prada</li>
              <li className="hover:underline">Versace</li>
              <li className="hover:underline">Balmain</li>
            </ul>
          </div>

          {/* SOCIALS */}
          <div className="flex flex-col gap-5">
            <h2 className="font-bold">SOCIALS</h2>
            <ul className="text-gray-700 cursor-pointer space-y-2">
              <li className="hover:underline">Instagram</li>
              <li className="hover:underline">Twitter</li>
              <li className="hover:underline">You Tube</li>
              <li className="hover:underline">Snapchat</li>
              <li className="hover:underline">Pinterest</li>
            </ul>
            <h1 className="text-gray-700 font-semibold">
              COSMIC FASHION ACCEPTS
            </h1>
            <ul className="flex gap-6 text-4xl cursor-pointer">
              <li><IoLogoPaypal /></li>
              <li><SiApplepay /></li>
              <li><SiMastercard /></li>
            </ul>
          </div>
        </div>

        {/* Bottom text */}
        <p className="text-center font-semibold text-gray-700 py-4 border-t">
          © 2025 This website is developed by <span className="text-black">YASHRAJ STARK</span>
        </p>
      </div>
    </>
  );
};

export default Footer;
