import { Music } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="max-w-xl mx-auto text-center text-sm py-20 px-8 text-slate-400 leading-relaxed">
      <div className="flex items-center justify-center gap-2 text-teal-400 mb-1.5">
        <Music size={18} />
        <p><a href="https://open.spotify.com/intl-es/track/1TllKdIw8xYhOVbRU0G9At?si=97471eed00484384" target="blank" className="text-teal-400 inline-flex relative items-center after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:bg-teal-400 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200" rel="noopener">Something to say</a></p>
      </div>
      <p>Designed in Figma and coded in Visual Studio Code by José Miguel Pérez. Built with Next.js and Tailwind CSS, deployed with Vercel.</p>
    </footer>
  );
}
