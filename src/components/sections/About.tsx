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
          I enjoy exploring new technologies, and I learn best by building things.
          While preparing for the JLPT N3, I built a{" "}
          <a href="https://websitereviewjlpt.vercel.app/">Japanese study site</a>{" "}
          to review my mistakes and practice translating sentences.
        </p>
        <p>
          Right now, I’m learning Amazon Web Services (AWS) on my own.
          I’d love to contribute to a real-world AWS project and learn how
          teams deploy an app and keep it running as more people use it.
        </p>
        <p>Away from my laptop, I’m usually reading or out hiking.</p>
        <Link className="pill" href="/resume">View resume <ArrowUpRight /></Link>
      </div>
    </section>
  );
}
