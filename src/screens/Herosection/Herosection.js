import React from "react"; 
import { cosmic } from "../../assets/MediaCall";

const Herosection = () => {
    const menuItems = [
        "Man",
        "Woman",
        "New In",
        "Clothing",
        "Shoes",
        "Bags",
        "Watches",
        "Designers",
        "Custom Request",
        "Personal Shopper",
    ];

    return (
        <>
            {/* Hero Nav Section */}
            <div>
                <nav className="container mx-auto">
                    <ul className="flex flex-wrap justify-center gap-4 py-4 text-sm sm:text-base">
                        {menuItems.map((item, index) => (
                            <li
                                key={index}
                                className="relative group cursor-pointer text-gray-700 hover:text-orange-500"
                            >
                                {item}
                                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
                            </li>
                        ))}
                    </ul>
                    <div className="border-t-2 border-zinc-400 w-full"></div>
                </nav>

                {/* Hero Images */}
                <div className="p-5 w-full">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <li>
                            <img className="w-full h-[300px] sm:h-[400px] lg:h-[600px] object-cover rounded-md" src={cosmic.image1} alt="image1" />
                        </li>
                        <li>
                            <img className="w-full h-[300px] sm:h-[400px] lg:h-[600px] object-cover rounded-md" src={cosmic.image2} alt="image2" />
                        </li>
                        <li>
                            <img className="w-full h-[300px] sm:h-[400px] lg:h-[600px] object-cover rounded-md" src={cosmic.image3} alt="image3" />
                        </li>
                    </ul>
                </div>
            </div>
            {/* Hero Nav Section end here */}

            {/* Hero Nav Section 2 */}
            <div className="p-5">
                <div className="text-center flex flex-col gap-3">
                    <h3 className="font-bold text-xl sm:text-2xl font-serif">A STYLE THAT FITS EVERYONE</h3>
                    <h5 className="font-medium text-sm sm:text-base">Inspired by sleek shapes, fresh colors and expressive prints</h5>
                    <h2 className="cursor-pointer underline">Shop collection</h2>
                </div>
                <br />
                <div className="bg-gray-200 flex flex-col lg:flex-row justify-between">
                    {/* Left Text */}
                    <div className="text-center p-5 lg:w-1/3">
                        <h1 className="mt-2 font-semibold text-xl sm:text-2xl">New in</h1>
                        <p className="text-sm mt-2">Shop the latest fashion trends from top luxury designers</p>
                        <button className="mt-2 py-2 px-4 bg-black text-white rounded-md">Shop Now</button>
                    </div>
                    {/* Product Grid */}
                    <div className="p-5 lg:w-2/3">
                        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            <li>
                                <img className="w-full aspect-square object-cover rounded-md" src={cosmic.image5} alt="" />
                                <p className="text-center text-sm">Fashion Brand</p>
                            </li>
                            <li>
                                <img className="w-full aspect-square object-cover rounded-md" src={cosmic.image6} alt="" />
                                <p className="text-center text-sm">Fashion Brand</p>
                            </li>
                            <li>
                                <img className="w-full aspect-square object-cover rounded-md" src={cosmic.image7} alt="" />
                                <p className="text-center text-sm">Fashion Brand</p>
                            </li>
                            <li>
                                <img className="w-full aspect-square object-cover rounded-md" src={cosmic.image8} alt="" />
                                <p className="text-center text-sm">Fashion Brand</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            {/* Hero Nav Section 2 end here */}

            {/* Hero Nav Section 3 */}
            <div className="p-5">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 cursor-pointer">
                    <li>
                        <img className="w-full object-cover rounded-md" src={cosmic.image8} alt="" />
                        <ul className="mt-2">
                            <li className="font-serif text-gray-800">Designer bags</li>
                            <li className="text-sm text-gray-800">Elevate your style with these designer bags</li>
                            <li className="underline text-gray-500">Shop bags</li>
                        </ul>
                    </li>
                    <li>
                        <img className="w-full object-cover rounded-md" src={cosmic.image9} alt="" />
                        <ul className="mt-2">
                            <li className="font-serif text-gray-800">Designer bags</li>
                            <li className="text-sm text-gray-800">Elevate your style with these designer bags</li>
                            <li className="underline text-gray-500">Shop bags</li>
                        </ul>
                    </li>
                </ul>
            </div>
            {/* Hero Nav Section 3 end here */}
        </>
    );
};

export default Herosection;
