import { createRoot } from "react-dom/client";
import logoImage from "./assets/Header Logo Container.svg";
import logoImage2 from "./assets/Footer Logo.png";
import shape from "./assets/Rectangle.svg";
import shapeTwo from "./assets/Rectangle Copy 15.png";
import shapeThere from "./assets/Rectangle Copy 12.png";
import heroImage from "./assets/Right-Section.png";
import Anisha from "./assets/Anisha-Li.png";
import Ali from "./assets/Ali-Bravo.png";
import Richard from "./assets/Richard-Watts.png";
import { IoMdMenu } from "react-icons/io";
import { RiFacebookBoxFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <>
    <header className="w-full flex justify-center px-6 md:px-12 lg:px-0 py-14 relative">
      <img src={shape} alt="shape" className="absolute top-0 right-0 -z-1" />
      <div className="container flex justify-between items-center">
        <img
          src={logoImage}
          alt="logo"
          className="w-[109.35px] lg:w-[145.53px]"
        />

        <nav className="hidden lg:flex justify-between gap-8 ">
          <a href="#" className="font-medium text-fonts font-vitnam">
            Pricing
          </a>
          <a href="#" className="font-medium text-fonts font-vitnam">
            Product
          </a>
          <a href="#" className="font-medium text-fonts font-vitnam">
            About Us
          </a>
          <a href="#" className="font-medium text-fonts font-vitnam">
            Careers
          </a>
          <a href="#" className="font-medium text-fonts font-vitnam">
            Careers
          </a>
        </nav>

        <button className="btn bg-orangeButton rounded-full px-8 py-4 text-white font-vitnam border-none shadow-lg/50 shadow-orangeButton hidden lg:flex">
          Get Started
        </button>
        <IoMdMenu className="text-[25px] text-fonts font-vitnam block lg:hidden" />
      </div>
    </header>

    <section className="w-full flex  justify-center mt-16 relative mb-28 md:mb-24 lg:mb-33">
      <div className="container flex flex-col-reverse lg:flex-row justify-between">
        <div className="w-full lg:w-2/3 flex flex-col items-center lg:items-start">
          <h1 className="w-full lg:w-3/4 text-center lg:text-left text-[40px] lg:text-[56px] font-vitnam font-bold text-fonts tracking-[-1px] mb-6 lg:mb-4">
            Bring everyone together to build better products.
          </h1>
          <p className="w-62 md:w-98 lg:w-80 text-center lg:text-left text-[16px]/[28px] text-fonts font-vitnam tracking-[-1px] mb-10 opacity-[0.5]">
            Manage makes it simple for software teams to plan day-to-day tasks
            while keeping the larger team goals in view.
          </p>
          <button className="btn bg-orangeButton rounded-full px-8 py-4 text-white font-vitnam border-none shadow-lg/50 shadow-orangeButton">
            Get Started
          </button>
        </div>
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
          <img src={heroImage} alt="" />
        </div>
      </div>
      <img
        src={shapeTwo}
        alt="shape"
        className="absolute -bottom-45 right-0 -z-1 flex lg:hidden "
      />
    </section>

    <section className="w-full flex justify-center relative mb-28 md:mb-24 lg:mb-37.25">
      <div className="container flex flex-col lg:flex-row  items-center lg:items-start lg:justify-between">
        <div className="flex flex-col items-center lg:items-start lg:justify-start mb-10 md:mb-8 lg:mb-0">
          <h2 className="w-83 md:w-125 text-[32px] font-vitnam md:text-[40px] font-bold text-center lg:text-left text-fonts mb-6">
            What’s different about Manage?
          </h2>
          <p className="w-full md:w-125 text-[12px]/[200%] font-vitnam md:text-[16px]/[163%] text-center lg:text-left text-fonts opacity-[.5] ">
            Manage provides all the functionality your team needs, without the
            complexity. Our software is tailor-made for modern digital product
            teams.
          </p>
        </div>
        <div className="flex flex-col items-center lg:items-start lg:justify-start pl-0 md:pl-8">
          <div className="mb-10">
            <div className=" flex items-center gap-4 md:gap-8 lg:gap-6 rounded-l-full bg-shape lg:bg-transparent mb-2 md:mb-4 lg:mb-0">
              <div className="py-2 px-6 bg-orangeButton rounded-full ">
                <p className="text-white font-bold text-[16px] font-vitnam">
                  01
                </p>
              </div>
              <h4 className="text-[16px] font-bold text-fonts font-vitnam">
                Track company-wide progress
              </h4>
            </div>
            <div className="pl-0 lg:pl-23 pr-0 md:pr-16 lg:pr-0 ">
              <p className="w-full lg:w-112.25 text-[13px]/[200%] md:text-[16px]/[163%] font-vitnam  text-fonts opacity-[.5] ">
                See how your day-to-day tasks fit into the wider vision. Go from
                tracking progress at the milestone level all the way done to the
                smallest of details. Never lose sight of the bigger picture
                again.
              </p>
            </div>
          </div>
          <div className="mb-10">
            <div className=" flex items-center gap-4 md:gap-8 lg:gap-6 rounded-l-full bg-shape lg:bg-transparent mb-2 md:mb-4 lg:mb-0">
              <div className="py-2 px-6 bg-orangeButton rounded-full ">
                <p className="text-white font-bold font-vitnam text-[16px]">
                  02
                </p>
              </div>
              <h4 className="text-[16px] font-bold font-vitnam text-fonts">
                Advanced built-in reports
              </h4>
            </div>
            <div className="pl-0 lg:pl-23 pr-0 md:pr-16 lg:pr-0 ">
              <p className="w-full lg:w-112.25 text-[13px]/[200%] font-vitnam md:text-[16px]/[163%]  text-fonts opacity-[.5] ">
                Set internal delivery estimates and track progress toward
                company goals. Our customisable dashboard helps you build out
                the reports you need to keep key stakeholders informed.
              </p>
            </div>
          </div>
          <div className="mb-10">
            <div className=" flex items-center gap-4 md:gap-8 lg:gap-6 rounded-l-full bg-shape lg:bg-transparent mb-2 md:mb-4 lg:mb-0">
              <div className="py-2 px-6 bg-orangeButton rounded-full ">
                <p className="text-white font-bold text-[16px] font-vitnam">
                  03
                </p>
              </div>
              <h4 className="text-[16px] font-bold text-fonts font-vitnam">
                Everything you need in one place
              </h4>
            </div>
            <div className="pl-0 lg:pl-23 pr-0 md:pr-16 lg:pr-0 ">
              <p className="w-full lg:w-112.25 text-[13px]/[200%] font-vitnam md:text-[16px]/[163%]  text-fonts opacity-[.5] ">
                Stop jumping from one service to another to communicate, store
                files, track tasks and share documents. Manage offers an
                all-in-one team productivity solution.
              </p>
            </div>
          </div>
        </div>
      </div>
      <img
        src={shapeThere}
        alt=""
        className="absolute -bottom-150 left-0 -z-1 hidden lg:flex"
      />
    </section>

    <section className=" flex flex-col items-center overflow-hidden pb-4 mb-21.25 md:mb-23.75 lg:mb-45">
      <h3 className="text-[32px] md:text-[40px] text-fonts font-vitnam font-bold mb-16.5 md:mb-25">
        What they’ve said
      </h3>
      <div className="container lg:max-w-none w-full flex flex-col lg:flex-row justify-between gap-6 mb-0 lg:mb-12">
        <div className="w-full lg:w-1/3 bg-cardGray px-12.5 pb-10.75 pt-14 hidden lg:flex flex-col items-center relative lg:-mx-16">
          <div className="w-18 h-18 rounded-full absolute top-0  -translate-y-1/2">
            <img src={Anisha} alt="" className="rounded-full" />
          </div>
          <h5 className="text-fonts text-[16px] font-bold mb-4">Anisha Li</h5>
          <p className="text-fonts text-[16px] opacity-[.5] text-center">
            “Manage has supercharged our team’s workflow. The ability to
            maintain visibility on larger milestones at all times keeps everyone
            motivated.”
          </p>
        </div>
        <div className="w-full lg:w-1/3 bg-cardGray px-12.5 pb-10.75 pt-14 flex flex-col items-center relative ">
          <div className="w-18 h-18 rounded-full absolute top-0  -translate-y-1/2">
            <img src={Ali} alt="" className="rounded-full" />
          </div>
          <h5 className="text-fonts text-[16px] font-bold mb-4">Ali Bravo</h5>
          <p className="text-fonts text-[16px] opacity-[.5] text-center">
            “We have been able to cancel so many other subscriptions since using
            Manage. There is no more cross-channel confusion and everyone is
            much more focused.”
          </p>
        </div>
        <div className="w-full lg:w-1/3 bg-cardGray px-12.5 pb-10.75 pt-14 hidden lg:flex flex-col items-center relative lg:-mx-16">
          <div className="w-18 h-18 rounded-full absolute top-0  -translate-y-1/2">
            <img src={Richard} alt="" className="rounded-full" />
          </div>
          <h5 className="text-fonts text-[16px] font-bold mb-4">
            Richard Watts
          </h5>
          <p className="text-fonts text-[16px] opacity-[.5] text-center">
            “Manage allows us to provide structure and process. It keeps us
            organized and focused. I can’t stop recommending them to everyone I
            talk to!”
          </p>
        </div>
        <div className="flex lg:hidden gap-2 justify-center items-center mb-8">
          <div className="w-1.75 h-1.75 rounded-full border border-orangeButton"></div>
          <div className="w-1.75 h-1.75 rounded-full bg-orangeButton"></div>
          <div className="w-1.75 h-1.75 rounded-full border border-orangeButton"></div>
          <div className="w-1.75 h-1.75 rounded-full border border-orangeButton"></div>
        </div>
      </div>
      <button className="btn bg-orangeButton rounded-full px-8 py-4 text-white font-vitnam border-none shadow-lg/50 shadow-orangeButton flex">
        Get Started
      </button>
    </section>

    <section className="bg-orangeButton relative overflow-hidden flex justify-center ">
      <img
        src={shapeTwo}
        alt=""
        className="absolute -top-37.5 right-0 opacity-[0.07] hidden lg:flex"
      />
      <img
        src={shape}
        alt=""
        className="w-100 lg:w-100 absolute top-10 lg:top-0 -left-50 lg:left-80 opacity-[0.07] rotate-180 lg:rotate-160"
      />
      <div className="container flex flex-col lg:flex-row justify-between items-center py-[94.5px] md:py-9.75 lg:[62px]">
        <h4 className="w-full md:w-2/3 lg:w-1/3 text-white font-vitnam text-center lg:text-left text-[40px]/[110.001%] mb-10 lg:mb-0">
          Simplify how your team works today.
        </h4>
        <button className="btn bg-white rounded-full px-8 py-4 text-orangeButton font-vitnam border-none ">
          Get Started
        </button>
      </div>
    </section>

    <footer className="flex flex-col items-center justify-center bg-[#1D1E25]">
      <div className="container flex flex-col-reverse lg:flex-row items-center lg:items-stretch lg:justify-between py-[40.14px] md:py-[47.64px] lg:py[61px]">
        <div className="w-full lg:w-1/4 flex flex-col items-center lg:items-start justify-between">
          <img src={logoImage2} alt="" className="w-1/2 md:w-1/3 lg:w-1/2 mb-14" />
          <div className="flex gap-8 lg:gap-4 items-center mb-14">
            <RiFacebookBoxFill className="text-white text-[32px] lg:text-[20px]" />
            <FaYoutube className="text-white text-[32px] lg:text-[20px]" />
            <FaTwitter className="text-white text-[32px] lg:text-[20px]" />
            <FaPinterest className="text-white text-[32px] lg:text-[20px]" />
            <FaInstagram className="text-white text-[32px] lg:text-[20px]" />
          </div>
        </div>
        <div className="w-full lg:w-1/4 flex flex-row lg:flex-col justify-center lg:justify-start gap-2 mb-14">
          <a href="#" className="text-white font-vitnam">
            Home
          </a>
          <a href="#" className="text-white font-vitnam">
            Pricing
          </a>
          <a href="#" className="text-white font-vitnam">
            Products
          </a>
          <a href="#" className="text-white font-vitnam">
            About Us
          </a>
        </div>
        <div className="w-full lg:w-1/4 flex flex-row lg:flex-col justify-center lg:justify-start gap-2 mb-2">
          <a href="#" className="text-white font-vitnam">
            Careers
          </a>
          <a href="#" className="text-white font-vitnam">
            Community
          </a>
          <a href="#" className="text-white font-vitnam">
            Privacy Policy
          </a>
        </div>
        <div className="w-full lg:w-1/4 flex flex-col justify-between items-center lg:items-end mb-14">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Updates in your inbox…"
              className="py-2.25 pl-4 bg-white rounded-full placeholder:text-[#8D8D8D] placeholder:text-[13px]"
            />
            <button className=" bg-orangeButton rounded-full px-[23.5px] py-[12.5px] text-white font-vitnam border-none">
              Go
            </button>
          </div>
          <p className="text-white text-[13px] opacity-[0.5] hidden lg:flex">Copyright 2020. All Rights Reserved</p>
        </div>
      </div>
          <p className="text-white text-[13px] opacity-[0.5] flex lg:hidden">Copyright 2020. All Rights Reserved</p>
    </footer>
  </>
);
