import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { ProfilePass } from "./ProfilePass";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="intro">
      <div className="page-width hero-inner">
        <div className="intro">
          <h1 id="intro">
            Hi, I&apos;m {profileData.nickname}.<br />
            I love using tech<br />
            to brighten your day<br />
            <span>and make you smile.</span>
          </h1>
          <p>
            I study Computer Science at {profileData.universityShort} and learn best by
            building things. I’m teaching myself AWS and would love to use it
            on a real-world project.
          </p>
          <div className="actions">
            <a className="pill primary" href="#projects">View projects <ArrowDownRight /></a>
            <Link className="pill" href="/resume">Resume <ArrowUpRight /></Link>
          </div>
        </div>
        <ProfilePass />
      </div>
      <div className="hero-edge">
        <span><MapPin size={16} /> {profileData.location}</span>
        <a href="#projects">Scroll down <ArrowDown size={16} /></a>
      </div>
    </section>
  );
}
