import React from 'react'
import CTAButton from "../HomePage/Button";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import Instructor from "../../assets/Images/pexel.jpeg";
import HighlightText from './HighlightText';

const InstructorSection = () => {
  return (
    <div>
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="mt-16 lg:w-[50%]">
            <img
              src={Instructor}
              alt=""
              className="shadow-white shadow-[-20px_-20px_0_0]"
            />
          </div>
          <div className="lg:w-[50%] flex gap-10 flex-col">
            <h1 className="lg:w-[50%] text-4xl font-semibold ">
              Grow as an Instructor, 
              <HighlightText text1={"Build Your Legacy"} />
            </h1>

            <p className="font-medium text-[16px] text-justify w-[90%] text-richblack-300">
              At Study APP, we empower educators with the resources, technology, and global reach to transform passion into profession.
              
            </p>

            <div className="w-fit">
              <CTAButton active={true} linkto={"/signup"}>
                <div className="flex items-center gap-3">
                  Start Teaching Today
          <FaRegArrowAltCircleRight className="text-xl" />
                </div>
              </CTAButton>
            </div>
          </div>
        </div>
    </div>
  )
}

export default InstructorSection