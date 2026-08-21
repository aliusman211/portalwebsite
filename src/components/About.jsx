

import React from "react";
import { FiArrowRight } from "react-icons/fi";

import Background from "../assets/AboutBG.png";

// Feature Icons
import Astrology from "../assets/Image3.png";
import Tarot from "../assets/Image4.png";
import Wisdom from "../assets/Image5.png";
import Ritual from "../assets/Image6.png";
import Community from "../assets/Image7.png";
import AI from "../assets/Image8.png";
import Planner from "../assets/Image9.png";
import Energy from "../assets/Image10.png";
import Direction from "../assets/Image11.png";

// Phone Images
import feature1 from "../assets/feature1.png";
import feature2 from "../assets/feature2.png";
import feature3 from "../assets/feature3.png";

const services = [
  {
    img: Astrology,
    title: "Astrology",
    desc: "Discover the wisdom written in your stars. Get personalized daily horoscopes, moon insights, and deep astrological guidance.",
  },
  {
    img: Tarot,
    title: "Tarot Reading",
    desc: "Let's cards reveal what words cannot. Receive intuitive guidance for love, growth, and life decisions through powerful tarot readings.",
  },
  {
    img: Wisdom,
    title: "Cauris Reading",
    desc: "Ancient cowrie shell divination (Búzios). Connect with traditional spiritual wisdom.",
  },
  {
    img: Ritual,
    title: "AI Oracle",
    desc: "Ask anything. Receive intuitive guidance from our AI-powered oracle.",
  },
  {
    img: Community,
    title: "Daily Wisdom Card",
    desc: "Receive one inspiring card every day designed to spark reflection.",
  },
  {
    img: AI,
    title: "Ritual Tip",
    desc: "Small spiritual actions. Powerful energy shifts every day.",
  },
  {
    img: Planner,
    title: "Energy Check",
    desc: "Understand the energy surrounding you with beautiful insights.",
  },
  {
    img: Energy,
    title: "Library",
    desc: "Save your favorite readings and rituals in one place.",
  },
  {
    img: Direction,
    title: "Community",
    desc: "Join spiritual communities and grow together.",
  },
];

const appFeatures = [
  {
    id: 1,
    image: feature1,
    reverse: false,
    title: "Designed for Your\n Inner Journey",
    description:
      "Daily spiritual inspiration to keep you grounded. Multiple\n guidance tools in one simple app. A calm, mystical interface\n made for reflection. Private, safe, and personal spiritual\n experience.",
    points: [
      "Daily spiritual inspiration to keep you grounded.",
      "Multiple guidance tools in one simple app.",
      "A calm, mystical interface made for reflection.",
      "Private, safe, and personal spiritual experience.",
      "Community spaces for sharing and connection.",
    ],
  },
  {
    id: 2,
    image: feature2,
    reverse: true,
    title: "A Safe Space for\n Spiritual Connection",
    description:
      "Create or join public and private communities. Connect with others walking a similar path. Follow users, share posts, and grow together safely.",
    points: [
      "Create your own community",
      "Set communities as public or private",
      "Post and reply in community feeds",
      "Follow other users",
      "Block or report users for safety",
    ],
  },
  {
    id: 3,
    image: feature3,
    reverse: false,
    title: "Your Journey\n Stays Personal",
    description:
      "Portal Paraíso is designed with privacy in mind. Your personal readings, birth details, and sensitive information are never shown publicly on your profile.",
    points: [
      "Private personal data",
      "Safe community controls",
      "Block and report options",
      "Public/private community settings",
      "No sensitive reading history shown on profile",
    ],
  },
];

const About = () => {
  return (
    <>
      {/* ===================== FEATURES GRID ===================== */}

      <section id="Features"
        className="relative py-24 bg-cover bg-center"
        style={{
          backgroundImage: `url(${Background})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F0A2D]/95 via-[#5B3A6B]/90 to-[#1F0A2D]/95"></div>

        <div className="relative max-w-7xl mx-auto px-6">

          <h2 className="text-center text-white text-4xl font-bold">
            Everything You Need for
            <span className="text-yellow-400">
              {" "}
              Spiritual Clarity
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-20">

            {services.map((item, index) => (
              <div
                key={index}
                className="relative text-center px-8 py-12"
              >

                <img
                  src={item.img}
                  alt={item.title}
                  className="mx-auto w-20 h-20"
                />

                <h3 className="mt-6 text-2xl font-semibold text-yellow-300">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-200 leading-7">
                  {item.desc}
                </p>

                {(index + 1) % 3 !== 0 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-[75%] w-px bg-white/30"></div>
                )}

              </div>
            ))}

          </div>

        </div>
      </section>
            {/* ===================== APP FEATURES ===================== */}

      <section className="bg-[#5C008D1A] py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-32">

        {appFeatures.map((item) => (
 <div
  key={item.id}
  className="grid lg:grid-cols-2 gap-14 items-center"
>

    {/* TEXT */}
  <div
  className={`flex flex-col p-7 justify-center ${
    item.reverse
      ? "lg:order-2 "
      : "lg:order-1 "
  }`}
>
  <h2 className="text-[#12122E] text-4xl lg:text-5xl font-extralight leading-tight whitespace-pre-line">
    {item.title}
  </h2>

  <p className="text-[#565656] mt-6 text-[18px] leading-7 whitespace-pre-line">
    {item.description}
  </p>

  <div className="mt-8 space-y-2">
    {item.points.map((point, index) => (
      <div key={index} className="flex items-center gap-3">
        <div className="w-4 h-4 rounded-full bg-[#1E1E40]"></div>
        <span className="text-[#1E1E40] text-[16px]">{point}</span>
      </div>
    ))}
  </div>

  <button className="mt-8 inline-flex w-fit items-center gap-3 bg-gradient-to-r from-[#A855F7] to-[#6C5CE7] px-6 py-3 rounded-full text-white">
    Download Now
    <FiArrowRight className="bg-white h-[25px] w-[40px] p-1 rounded-full text-[#A855F7]" />
  </button>
</div>

    {/* IMAGE */}
<div className={item.reverse ? "lg:order-1" : "lg:order-2"}>
      <div className="rounded-[40px] p-6 flex justify-center">
        <img
          src={item.image}
          alt={item.title}
          className="w-[370px] lg:w-[470px]"
        />
      </div>
    </div>

  </div>
))}

        </div>
      </section>
      </>
  );
};
export default About;
