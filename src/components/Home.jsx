

import React from "react";
import { FaHeart } from "react-icons/fa";

import Image1 from "../assets/Image1.png";
import Image2 from "../assets/Image2.png";
import ellipse1 from "../assets/Ellipse 1.png";
import ellipse2 from "../assets/Ellipse 2.png";
import ellipse3 from "../assets/Ellipse 3.png";
import ellipse4 from "../assets/Ellipse 4.png";
import phone1 from "../assets/phone1.png";

const steps = [
  {
    number: "1",
    title: "Choose Your Guidance",
    desc: "Select astrology, tarot, cauris,daily \nwisdom, ritual tips, or energy check.",
  },
  {
    number: "2",
    title: "Receive Personalized Insight",
    desc: "Get spiritual guidance based on your\n intention, question, or daily energy.",
  },
  {
    number: "3",
    title: "Save & Reflect",
    desc: "Keep important readings, rituals, and\n wisdom inside your personal library.",
  },
  {
    number: "4",
    title: "Connect With Community",
    desc: "Share your journey, join spiritual groups,\n and discover guidance from others.",
  },
];

function Home() {
  return (
<>
      {/* HERO */}
     <section id="home"
      className="relative min-h-screen flex items-center bg-no-repeat justify-center py-55 bg-cover bg-center brightness-250"
      style={{
        backgroundImage: `url(${Image1})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center px-6">
        <h1 className="text-[#FFFFFF] font-serif text-2xl  md:text-4xl leading-tight">
          Your Personal Gateway to
          <br />
          Divine Wisdom
        </h1>

        <p className="mt-8 text-gray-100 font-light md:text-[24px] leading-9 max-w-3xl mx-auto">
          Explore astrology, tarot, cauris readings, daily wisdom, rituals, and <br/>  AI-powered spiritual insights - all in one elegant app designed to  illuminate your inner journey.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-10">
          <button className="bg-[#510396]  text-[#FFFFFF] text-sm px-10 py-3 rounded-xl">
            Download App
          </button>

          <button className="shadow-[0_0_1px_rgba(255,255,255,1)] text-white text-sm px-10 py-3 rounded-xl">
            Explore Features
          </button>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="flex items-center  border border-[#7C5CFC] rounded-full  px-3 py-1">
            <div className="flex -space-x-4 brightness-50 contrast-110">
  <img
    src={ellipse1}
    alt=""
    className="w-10 h-10 rounded-full "
  />

  <img
    src={ellipse2}
    alt=""
    className="w-10 h-10 rounded-full "
  />

  <img
    src={ellipse3}
    alt=""
    className="w-10 h-10 rounded-full "
  />

  <img
    src={ellipse4}
    alt=""
    className="w-10 h-10 rounded-full "
  />
</div>

            <div className="flex items-center gap-2 ml-6">
              <FaHeart className="text-pink-700 text-lg" />
              <span className="text-yellow-300  text-lg">
                10K+
              </span>
            </div>
          </div>
        </div>
      </div>
     </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#5C008D1A] py-24">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-40 items-center">

       <div
  className="flex justify-center  text-[#8B7CF8] items-center bg-center ml-[-32px] bg-cover brightness-150 bg-no-repeat  "
  style={{
    backgroundImage: `url(${Image2})`,
  }}
>
          <img
            src={phone1}
            alt="Phone"
            className="w-[380px] md:w-[440px]"
     
      />
        </div>

          <div>

            <h2 className="text-4xl font-serif text-[#000000] mb-12 ">
              How Portal Paraiso Works
            </h2>

            <div className="space-y-8">

              {steps.map((step) => (
                <div
                  key={step.number}
                  className="flex gap-7"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-700 flex items-center justify-center text-white text-xl font-lato">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="text-2xl font-normal text-[#000000]">
                      {step.title}
                    </h3>

                    <p className="text-[#0D0D1E] mt-2 leading-6 text-lg whitespace-pre-line">
                      {step.desc}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Home;