import React from 'react';

const QuadrantCard = ({ title, tagline, items, link, linkText = "View programs →" }: any) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col h-full transition-all hover:-translate-y-1 hover:shadow-xl">
    <h3 className="text-2xl font-bold mb-2 text-teal-700">{title}</h3>
    <p className="italic text-slate-500 mb-6">{tagline}</p>
    <ul className="list-disc pl-6 mb-8 flex-grow text-slate-800 space-y-2">
      {items.map((item: string, i: number) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
    <a href={link} className="text-sky-500 font-semibold mt-auto hover:underline no-underline">
      {linkText}
    </a>
  </div>
);

export const QuadrantGrid = () => {
  const quadrants = [
    {
      title: "AI & Future Skills",
      tagline: "AI/ML/LLM/Gen AI & Agentic AI for kids 10+.",
      items: ["Foundations of AI & Machine Learning", "Generative AI & LLMs", "Agentic AI & workflow automation", "Ethics, bias & healthy AI habits"],
      link: "/programs/ai-future-skills-students.html"
    },
    {
      title: "Cybersecurity & Safety",
      tagline: "Stay safe while you learn, play and build with AI.",
      items: ["Online safety & digital footprints", "Passwords, phishing & scams", "Safe use of AI tools in school", "Intro to cyber defence careers"],
      link: "/programs/cybersecurity-safety-digital-defence.html"
    },
    {
      title: "Parenting & AI Safety",
      tagline: "Help your child use AI positively and safely.",
      items: ["Understanding AI tools your child uses", "Setting family rules for AI", "Spotting AI‑driven risks", "Supporting homework without AI‑dependence"],
      link: "/programs/parenting-ai-safety.html"
    },
    {
      title: "Astrology & Self‑Discovery",
      tagline: "Human‑centred guidance using ancient wisdom and modern tools.",
      items: ["Tarot & cartomancy basics", "Astrology fundamentals", "Ethics and boundaries", "Using AI for journaling (not prediction)"],
      link: "/programs/astrology-tarot-self-discovery.html"
    },
    {
      title: "Resin Art & Creative DIY",
      tagline: "Hands‑on creativity with clear safety and sharing rules.",
      items: ["Resin art safety and materials", "Beginner and advanced DIY projects", "Sharing art safely online", "Basics of selling creations"],
      link: "/programs/resin-art-creative-diy.html"
    },
    {
      title: "Sports & Performance",
      tagline: "Train smarter with guided skills and curated gear.",
      items: ["Core technique fundamentals", "Warm‑ups & injury prevention", "AI‑supported reflection", "Gear recommendations & Store"],
      link: "/programs/sports-performance.html"
    },
    {
      title: "Information Technology",
      tagline: "Master the digital infrastructure of tomorrow.",
      items: ["Cloud Computing Basics", "Data Science Fundamentals", "Full-Stack Development", "IT Project Management"],
      link: "#",
      linkText: "Coming Soon →"
    },
    {
      title: "Other Products & Services",
      tagline: "Explore our ecosystem of tools and workshops.",
      items: ["Corporate Workshops", "Consulting Services", "Digital Tools & Templates", "Community Events"],
      link: "/programs/other-products-services.html",
      linkText: "Explore →"
    },
    {
      title: "Explore our marketplace",
      tagline: "Curated goods and services for your journey.",
      items: ["Our Academies", "Sports Equipments, Gear's & Accessories", "Genuine Leather Goods", "Resin Art"],
      link: "/programs/sports-performance.html",
      linkText: "Shop Now →"
    }
  ];

  return (
    <section id="programs" className="py-16 container mx-auto px-4">
      <h2 className="text-center text-3xl font-bold mb-4 text-slate-900">Learning Quadrants</h2>
      <p className="text-center text-slate-500 mb-12">Select a Learning Path to start upscalling your skills journey.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {quadrants.map((q, i) => (
          <QuadrantCard key={i} {...q} />
        ))}
      </div>
    </section>
  );
};
