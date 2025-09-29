import React from 'react';
import HighlightText from '../component/HomePage/HighlightText';
import { Link } from 'react-router-dom';
import { FaLocationArrow } from "react-icons/fa";
import CodeBlocks from '../component/HomePage/CodeBlocks';
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import CTAButton from "../component/HomePage/Button"
import TimelineSection from '../component/HomePage/TimelineSection';
import LearningLanguageSection from '../component/HomePage/LearningLanguageSection';
import InstructorSection from '../component/HomePage/InstructorSection';
import Footer from '../component/HomePage/Footer';
import ReviewSlider from '../component/HomePage/ReviewSlider';

const Home = () => {
  return (
    <div>
    <div className="relative mx-auto flex w-full flex-col items-center justify-center gap-8 text-white min-h-screen bg-gradient-to-r from-gray-800 via-gray-900 to-blue-900 px-6">
        <div className=''>
            <Link>
             <div className="group mx-auto mt-16 w-fit rounded-full bg-gradient-to-r from-gray-800 via-gray-900 to-blue-900 p-1 font-bold text-gray-200 drop-shadow-[0_2px_rgba(255,255,255,0.25)] transition-all duration-200 hover:scale-95 hover:drop-shadow-none">
                <div className="flex flex-row items-center gap-3 rounded-full px-14 py-4 text-lg transition-all duration-200 group-hover:from-gray-900 group-hover:via-gray-950 group-hover:to-blue-950 bg-gradient-to-r from-gray-800 via-gray-900 to-blue-900">
                    <p>Become an Instructor</p>
                    <FaLocationArrow className="text-xl" />
                </div>
                </div>
                </Link>

      {/* Heading */}
      <div className="text-center text-4xl mt-12 font-extrabold text-white">
            Level Up Your Skills,
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                <HighlightText text1=" Anytime, Anywhere" />
            </span>
            </div>

            {/* Subtext */}
            <div className="mt-4 max-w-2xl text-center text-lg font-medium text-gray-300">
            Learn coding the smart way with{" "}
            <span className="text-white font-semibold">StudyApp</span>. 
            Access engaging lessons, hands-on projects, and interactive quizzes, 
            while receiving guidance and feedback from experienced instructors — anytime, anywhere.
            </div>

             

        </div>
        <div className="w-9/12 mx-3 my-7 shadow-[10px_-5px_50px_-5px] shadow-blue-200">
          <video
            className="shadow-[20px_20px_rgba(255,255,255)]"
            muted
            loop
            autoPlay
          >
            <source src="/Banner/herobanner.mp4" type="video/mp4" />
          </video>
        </div>
         <div className="w-9/12">
          <CodeBlocks
            position={"lg:flex-row"}
            heading={
              <div className="text-4xl font-semibold">
                 
                <HighlightText text1={"Transform"} /> your career with expert-led courses
              </div>
            }
            subheading={
              "Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."
            }
            ctabtn1={{
              btnText: "Try it Yourself",
              link: "/signup",
              active: true,
            }}
            ctabtn2={{
              btnText: "Learn More",
              link: "/signup",
              active: false,
            }}
            codeColor={"text-yellow-25"}
            codeblock={`<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`}
            backgroundGradient={<div className="codeblock1 absolute"></div>}
          />
        </div>
          {/* Code Section 2 */}
        <div>
          <CodeBlocks
            position={"lg:flex-row-reverse"}
            heading={
              <div className="w-[100%] text-4xl font-semibold lg:w-[50%]">
                <HighlightText text1={"Kickstart "} />Your Journey
              </div>
            }
            subheading={
              "Begin today and dive straight into coding. With practical exercises, you’ll be building projects from the very first module."
            }
            ctabtn1={{
              btnText: "Continue Lesson",
              link: "/signup",
              active: true,
            }}
            ctabtn2={{
              btnText: "Learn More",
              link: "/signup",
              active: false,
            }}
            codeColor={"text-white"}
            codeblock={`import React from "react";\n import CTAButton from "./Button";\nimport TypeAnimation from "react-type";\nimport { FaArrowRight } from "react-icons/fa";\n\nconst Home = () => {\nreturn (\n<div>Home</div>\n)\n}\nexport default Home;`}
            backgroundGradient={<div className="codeblock2 absolute"></div>}
          />

          
        </div>
        <div className="bg-pure-greys-5 text-richblack-700">
</div>

    </div>
    

    {/* Background Section */}
<div
  className="homepage_bg h-[320px] flex items-center bg-cover bg-center relative"
  style={{ backgroundImage: "url('/Banner/bg.webp')" }}
>
  {/* Optional Dark Overlay for readability */}
  <div className="absolute inset-0 bg-black/40"></div>

  <div className="relative mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-center gap-6">
    {/* Spacer for large screens */}
    <div className="lg:h-[120px]"></div>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row gap-5 text-white mt-6">
      <CTAButton active={true} linkto="/signup">
        <div className="flex items-center gap-2 text-lg font-semibold">
          Explore Full Catalog
          <FaRegArrowAltCircleRight className="text-xl" />
        </div>
      </CTAButton>

      <CTAButton active={false} linkto="/login">
        <span className="text-lg font-semibold">Learn More</span>
      </CTAButton>
    </div>
  </div>
</div>
 <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8 ">
          {/* Job that is in Demand - Section 1 */}
          <div className="mb-10 mt-[-100px] flex flex-col justify-between gap-7 lg:mt-20 lg:flex-row lg:gap-0">
            <div className="text-4xl font-semibold lg:w-[45%] ">
              Learn smarter,{" "}
              <HighlightText text1={"not harder"} />
            </div>
            <div className="flex flex-col items-start gap-10 lg:w-[40%]">
              <div className="text-[16px]">
                With Study app, you’ll gain practical knowledge, real-world experience, and the confidence to stand out in today’s job market
              </div>
              <CTAButton active={true} linkto={"/signup"}>
                <div className="">Learn More</div>
              </CTAButton>
            </div>
          </div>

          {/* Timeline Section*/}
          <TimelineSection />

          {/* Learning Language Section*/}
          <LearningLanguageSection />
        </div>
         {/* Section 3 */}
      <div className="relative mx-auto my-20 flex w-full max-w-maxContent flex-col items-center justify-between gap-8 bg-gradient-to-r from-gray-800 via-gray-900 to-blue-900
 text-white">
        {/* Become a instructor section */}
        <InstructorSection />

        {/* Reviws from Other Learner */}
        <h1 className="text-center text-4xl font-semibold mt-8">
          Reviews from other learners
        </h1>
        {/* <ReviewSlider /> */}
        <ReviewSlider/>
      </div>

      {/* Footer */}
      <Footer />
</div>

  )
}

export default Home;
