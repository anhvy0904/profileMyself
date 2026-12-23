import { ArrowUpRight, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { GitHubIcon } from "../ui/Icons";

export function Contact() {
  const { email, github } = profileData.contact;
  return (
    <section id="contact" className="content-section page-width split-section">
      <h2>Get in touch</h2>
      <div className="prose">
        <p>I’m open to internships, research collaborations, and international projects.</p>
        <div className="actions">
          <a className="pill primary" href={`mailto:${email}`}><Mail /> {email}</a>
          <a className="pill" href={github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon /> GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
