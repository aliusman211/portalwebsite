import React from "react";
import TestimonialImg from "../assets/Testimonial.png";

const Pricing = () => {
  return (
        <>
    <section id="Pricing" className="bg-[#FFFFFF] py-24 p-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-[#0D0D1E99] text-5xl lg:text-6xl font-serif leading-">
          Stories Worth Sharing, &
          <br />
         <span className="text-[#0D0D1E] text-5xl"> Wisdom Worth Trusting.</span>
        </h2>

        {/* Content */}
        <div className="grid lg:grid-cols-2 items-center  mt-24">

          {/* Left */}
          <div>

            {/* Quote */}
            <h1 className="text-[110px] leading-none font-bold text-white opacity-10">
              "
            </h1>

            <h3 className="text-3xl lg:text-6xl font-crushed text-[#0D0D1E] -mt-6">
              HELLO,
            </h3>

            <p className="text-[#565656] text-xl leading-8 mt-6 max-w-xl">
              Every reading feels deeply personal. Whether it's
              astrology, tarot, or daily wisdom, I always walk
              away with renewed <br /> clarity and confidence.
            </p>

       <h4 className="mt-6 text-[#1E1E40] text-2xl font-crushed uppercase tracking-wide">
  Alex Chubbex
</h4>

          </div>

          {/* Right */}
          <div className="flex justify-center  lg:justify-end">

            <div className="relative">

              {/* Image */}
              <div className=" rounded-[45px] overflow-hidden">
                <img
                  src={TestimonialImg}
                  alt="testimonial"
                  className="w-[400px]  object-cover"
                />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>

  <footer className="bg-gradient-to-b from-[#1C002B] to-[#020203] text-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6 lg:px-20 pt-24">

    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

      {/* Left Side */}
      <div className="lg:col-span-2">
        <h2 className="text-5xl font-serif">
          Portal Paraiso
        </h2>

        <p className="mt-6 max-w-md text-lg leading-8">
          Portal Paraiso guidance for understanding
          yourself and your life's journey. It offers
          awareness of cosmic influences.
        </p>
      </div>

      {/* Menu */}
      <div>
        <h3 className="text-xl font-semibold mb-5">
          Home
        </h3>

        <ul className="space-y-5 text-lg">
          <li className="cursor-pointer hover:text-gray-300">
            About
          </li>
          <li className="cursor-pointer hover:text-gray-300">
            Features
          </li>
          <li className="cursor-pointer hover:text-gray-300">
            Pricing
          </li>
        </ul>
      </div>

      {/* Pricing */}
      <div>
        <h3 className="text-xl font-semibold mb-5">
          Pricing
        </h3>

        <ul className="space-y-5 text-lg">
          <li className="cursor-pointer hover:text-gray-300">
            Contact Us
          </li>
          <li className="cursor-pointer hover:text-gray-300">
            Privacy Policy
          </li>
          <li className="cursor-pointer hover:text-gray-300 whitespace-nowrap">
            Terms & Conditions
          </li>
        </ul>
      </div>

      {/* Follow Us */}
      <div>
        <h3 className="text-xl font-semibold mb-5">
          Follow Us
        </h3>

        <ul className="space-y-5 text-lg">
          <li className="cursor-pointer hover:text-gray-300">
            X
          </li>
          <li className="cursor-pointer hover:text-gray-300">
            Facebook
          </li>
          <li className="cursor-pointer hover:text-gray-300">
            Instagram
          </li>
        </ul>
      </div>

    </div>

    {/* Bottom Title */}
    <div className="mt-20 flex justify-center">
      <h1 className="font-serif font-semibold text-[50px] md:text-[80px] lg:text-[120px] leading-none whitespace-nowrap">
        Portal Paraiso
      </h1>
    </div>

  </div>
</footer>
    </>
  );
};

export default Pricing;