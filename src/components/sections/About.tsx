import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="content-section page-width split-section">
      <h2>About me</h2>
      <div className="prose">
        <p>
          I’m {profileData.name}, a Computer Science student at {profileData.university} in {profileData.location}.
        </p>
        <p>
          I like turning things I’m learning into tools I can use. While studying for
          the JLPT N3, I built a <a href="https://websitereviewjlpt.vercel.app/">Japanese study site</a> to
          revisit mistakes and practice translating sentences.
        </p>
        <p>
          I’m also interested in how people with different needs use software.
          For Color Blindness Assistant, I researched how jobs rely on color
          so students could explore careers that fit them.
        </p>
        <p>Away from my laptop, I’m usually reading or out hiking.</p>
        <Link className="pill" href="/resume">View resume <ArrowUpRight /></Link>
      </div>
    </section>
  );
}
