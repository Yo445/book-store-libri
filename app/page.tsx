"use client";

import BookForAll from "@/components/BookForAll";
import BooksShilf from "@/components/BooksShilf";
import Navbar from "@/components/Navbar";
import StartButton from "@/components/StartButton";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F0E8] flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col lg:flex-row items-center lg:items-stretch overflow-hidden relative">
        
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10 lg:py-12 text-center lg:text-left">
          
        <div className="w-full flex justify-center items-center">
            <BookForAll />
          </div>

          {/* <div className="flex justify-center lg:justify-start"> */}
            <StartButton />
          {/* </div> */}
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <BooksShilf />
        </div>

      </div>
    </div>
  );
}