import React from "react";
import { FiArrowRight } from "react-icons/fi";
import Image15 from "../assets/Image15.png";
import BG from "../assets/Group97.png";
import Astrology from "../assets/Image12.png";
import Cauris from "../assets/Image13.png";
import Tarot from "../assets/Image14.png";

const cards = [
  {
    id: 1,
    title: "Astrology",
    description:
      "Decode the stars by astrologers to understand your cosmic self.",
    image: Astrology,
  },
  {
    id: 2,
    title: "Cauris, Buzious",
    description:
      "Decode the stars by astrologers to understand your cosmic self.",
    image: Cauris,
  },
  {
    id: 3,
    title: "Tarot Reading",
    description:
      "Decode the stars by astrologers to understand your cosmic self.",
    image: Tarot,
  },
];
import PricingBG from "../assets/PricingBG.png";

const plans = [
  {
    title: "Starter",
    price: "$0",
    tag: "Free For All",
    color: "text-white",
  },
  {
    title: "Premium",
    price: "$6.79",
    tag: "Next level Purchase",
    color: "text-[#F7C948]",
  },
  {
    title: "Basic",
    price: "$6.79",
    tag: "Best Beginner level",
    color: "text-white",
  },
];

const features = [
  "Daily Horoscope Access (Yes/No)",
  "Weekly/Monthly Predictions (Yes/No)",
  "Personalized Birth Chart Report (included/\nnot included)",
  "Tarot Card Reading Sessions (e.g., 1 per month)",
];

import Phones from "../assets/HeroPhones.png";
import GooglePlay from "../assets/GooglePlay.png";
import AppStore from "../assets/AppStore.png";

const Features = () => {
  return (
        <>
    <section id="Features"
      className="relative py-24 bg-cover bg-center brightness-80"
      style={{
        backgroundImage: `url(${BG})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 "></div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}

        <h2 className="text-center text-[#FFFFFF] text-3xl md:text-4xl  leading-tight max-w-5xl mx-auto">
  Trusted by thousands for accurate insights and life <br /> changing guidance.
        </h2>

        {/* Cards */}

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
  {cards.map((card) => (
        
    <div
      key={card.id}
      className="relative   border border-white/20   bg-cover bg-[#43008126] rounded-[30px] overflow-hidden p-8  bg-center bg-no-repeat hover:-translate-y-2 duration-300"
      style={{
        backgroundImage: `url(${Image15})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#43008126]"></div>

      {/* Card Content */}
      <div className="relative z-10">
        <img
          src={card.image}
          alt={card.title}
          className="w-28 h-28 object-contain"
        />

        <h3 className="text-white text-3xl font-serif mt-6">
          {card.title}
        </h3>

        <p className="text-white/90 text-lg leading-7 mt-4">
          {card.description}
        </p>

          <button className="mt-10 flex items-center gap-3 bg-white rounded-full px-3 py-2 text-[#270E36] font-semibold">
          <span className="ml-3">Explore Now</span>

          <span className="bg-[#47185F] rounded-full p-2">
            <FiArrowRight className="text-white w-6 h-3" />
          </span>
        </button>
      </div>
    </div>
  ))}
</div>
</div>
    </section>

    <section className="bg-[#5C008D1A] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-3xl font-normal text-black leading-tight mb-20">
          Discover the plan that aligns with your soul's
          <br />
          journey to deeper wisdom.
        </h2>

     <div className="grid lg:grid-cols-3 gap-7">
  {plans.map((plan, index) => (
    <div
  key={index}
  className={`
    rounded-[35px]
    p-8
    bg-cover
    bg-center
    border
    border-white/10
    flex
    flex-col
    transition-all
    duration-300
    ${index === 1 ? "lg:scale-105 z-10" : ""}
  `}
  style={{
    backgroundImage: `url(${PricingBG})`,
  }}
>
      <div className={`flex justify-end text-sm ${plan.color}`}>
        {plan.tag}
      </div>

      <h2 className={`text-4xl font-normal mt-6 ${plan.color}`}>
        {plan.title}
      </h2>

      <div className="flex items-end mt-4">
        <span className="text-3xl font-bold text-white">
          {plan.price}
        </span>

        <span className="text-white ml-1 mb-1">
          /month
        </span>
      </div>

      <button
        className="
          w-full
          bg-white
          rounded-full
          py-3
          mt-8
          text-2xl
          font-semibold
          text-black
          hover:scale-105
          duration-300
        "
      >
        BUY NOW
      </button>

      <div className="space-y-6 mt-10">
        {features.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-4"
          >
            <div className="w-5 h-5 rounded-full bg-white flex-shrink-0"></div>

            <p className="text-white text-sm whitespace-pre-line leading-5">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  ))}
</div>
      </div>
    </section>

       <section className="bg-[#5C008D1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 items-center min-h-screen gap-12">

          {/* Left */}
          <div>

            <h1 className="text-[#0D0D1E] text-2xl lg:text-4xl font-normal leading-tight">
              Your Spirit
              <br />
              Feels Connected
              
              Always
            </h1>

            <p className="text-[#565656] text-[20px] leading-9 mt-10 max-w-xl">
              Discover astrology, tarot, AI oracle guidance,
              and daily <br/> wisdom designed to illuminate your path
              and awaken <br/> your inner potential.
            </p>

            <div className="flex gap-5 mt-12 flex-wrap">

              <img
                src={GooglePlay}
                alt="Google Play"
                className="w-44 cursor-pointer hover:scale-105 duration-300"
              />

              <img
                src={AppStore}
                alt="App Store"
                className="w-44 cursor-pointer hover:scale-105 duration-300"
              />

            </div>

          </div>

          {/* Right */}

          <div className="relative flex justify-center lg:justify-end">

            <img
              src={Phones}
              alt="Phones"
              className="w-full max-w-[850px]"
            />

          </div>

        </div>

      </div>
    </section>
    </>
  );
};

export default Features;
