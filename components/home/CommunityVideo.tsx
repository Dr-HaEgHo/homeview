"use client";
import React, { useRef, useState } from "react";
import SectionHeader from "../shared/SectionHeader";

const CommunityVideo = () => {
  const videoRef = useRef<any | null>(null); // Reference to the video element
  const [isMuted, setIsMuted] = useState<boolean>(true); // Mute state

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted; // Toggle the muted property
      setIsMuted(!isMuted); // Update state
    }
  };

  return (
    <div>
      <div className="container">
        <div className="">
          <SectionHeader
            title="A Community Without Compromise"
            subtitle="A community without compromise, Bay Ghantoot is a stunning beachside development nestled between Abu Dhabi and Dubai, in the heart of Ghantoot. This exclusive enclave features Gemini villas and townhouses walking distance from the beach, offering a flexible payment plan for an unparalleled living experience."
          />
          {/* Use an iframe to embed a YouTube video instead of the video tag */}
          <div className="w-full md:w-[90%] mx-auto bg-accent rounded-[10px] overflow-hidden aspect-[1.85] mt-[30px] object-cover">
            {/* <iframe
              // width="1208"
              // height="653"
              src="https://www.youtube.com/embed/zumJJUL_ruM?autoplay=1&mute=1&loop=1&playlist=zumJJUL_ruM"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe> */}
            <iframe
              width="1296"
              height="729"
              src="https://www.youtube.com/embed/IdejM6wCkxA"
              title="Dubai, United Arab Emirates 🇦🇪 - by drone [4K]"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              // referrerpolicy="strict-origin-when-cross-origin"
              className="w-full h-full"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityVideo;
