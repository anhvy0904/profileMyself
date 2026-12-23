import { ArrowUp } from "lucide-react";
import { profileData } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="page-width">
        <span>© {new Date().getFullYear()} {profileData.name}</span>
        <a href="#top">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
