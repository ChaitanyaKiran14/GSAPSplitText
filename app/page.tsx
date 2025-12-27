"use client"
import Navbar from "./components/navbar";
import Video from "./components/video";
import GsapSection from "./components/gsapSection";

export default function Home() {
  return (
    <div>
      <div>
        <Navbar />
        <Video/>
        <GsapSection/>
      </div>

    </div>
  );
}
