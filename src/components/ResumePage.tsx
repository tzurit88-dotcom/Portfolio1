import { motion } from 'framer-motion';
import { ArrowLeft, Printer } from 'lucide-react';

interface ResumePageProps {
  onBack: () => void;
  onNavigate: (view: 'home' | 'about' | 'resume', targetId?: string) => void;
  isPrintOnlyMode?: boolean;
}

const experience = [
  {
    company: 'MindCET',
    role: 'Sole Product Designer',
    period: '2024 – Present',
    description: 'Designed the Development Area of MindEd — a vibe coding platform for educators. Led the end-to-end redesign of the core build stage after post-pilot research revealed high drop-off rates.',
    tags: ['EdTech', 'User Research', 'UX Redesign'],
  },
  {
    company: 'Global University Systems (GUS)',
    role: 'Sole Product Designer',
    period: '2025 – 2026',
    description: 'Designed an AI-powered adaptive learning MVP across three interfaces: Lecturer Desktop, Student Desktop, and Student Mobile. Shipped within 3 months.',
    tags: ['AI', 'Higher Education', 'Design Systems'],
  },
  {
    company: 'PressPective',
    role: 'Sole Product Designer · Research & Strategy',
    period: '2025 – 2026',
    description: 'Led design across 15 months on an EdTech platform that transforms history education through dual-perspective AI interviews. Ran 3 pilot rounds with 160 students and 6 teachers.',
    tags: ['Research', 'Prototyping', 'B2B2C'],
  },
];

const education = [
  { institution: 'Occupational Therapy', degree: 'B.Sc.', field: 'Occupational Therapy', year: '2010 – 2014' },
  { institution: 'UX/UI Design', degree: 'Certification', field: 'Product Design', year: '2022' },
];

const skills = [
  'Figma', 'Prototyping', 'User Research', 'Usability Testing', 'Design Systems',
  'Information Architecture', 'Interaction Design', 'Wireframing', 'AI-Powered Products',
  'B2B SaaS', 'EdTech', 'Agile / Lean UX',
];

export default function ResumePage({ onBack, onNavigate, isPrintOnlyMode }: ResumePageProps) {

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#FDFCFA] text-[#32404F] font-sans"
    >
      {/* Header — hidden in print mode */}
      {!isPrintOnlyMode && (
        <header className="fixed top-0 left-0 right-0 h-20 flex items-center px-6 md:px-12 bg-[#FDFCFA]/80 backdrop-blur-md z-50 justify-between border-b border-[#858E97]/20 print:hidden">
          <button
            onClick={onBack}
            className="group flex items-center gap-2 text-[10px] uppercase tracking-widest hover:opacity-100 opacity-60 transition-all font-bold text-[#32404F]"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <button
            onClick={handlePrint}
            className="group flex items-center gap-2 text-[10px] uppercase tracking-widest hover:opacity-100 opacity-60 transition-all font-bold text-[#32404F] border-none bg-transparent cursor-pointer"
          >
            <Printer size={14} />
            Print / PDF
          </button>
        </header>
      )}

      <main className={`${isPrintOnlyMode ? 'pt-12' : 'pt-40'} pb-32 px-6 md:px-12 max-w-4xl mx-auto`}>

        {/* Top section */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-6xl font-light tracking-tight leading-none mb-3"
            >
              Tzurit Avraham
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-sm uppercase tracking-[0.25em] opacity-50"
            >
              Product Designer · Tel Aviv, Israel
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-right space-y-1"
          >
            <a href="mailto:tzurit88@gmail.com" className="block text-sm opacity-60 hover:opacity-100 transition-opacity">tzurit88@gmail.com</a>
            <a
              href="https://linkedin.com/in/tzurit-avraham-886013104"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm opacity-60 hover:opacity-100 transition-opacity"
            >
              linkedin.com/in/tzurit-avraham
            </a>
          </motion.div>
        </div>

        <div className="h-[1px] bg-[#858E97]/25 mb-16" />

        {/* Summary */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mb-16"
        >
          <p className="text-xl font-light leading-relaxed opacity-70 max-w-2xl">
            Product designer with 3+ years of experience in AI-powered SaaS, EdTech, and B2B platforms. Previously 7 years as an occupational therapist — bringing a behavior-driven, human-centered perspective to every product decision.
          </p>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-widest opacity-30 block mb-10">Experience</span>
          <div className="space-y-12">
            {experience.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                <div className="md:col-span-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-wider opacity-40">{item.period}</div>
                  <div className="text-xs font-medium opacity-60">{item.company}</div>
                </div>
                <div className="md:col-span-9 space-y-3">
                  <div className="text-sm font-medium">{item.role}</div>
                  <p className="text-sm font-light leading-relaxed opacity-60">{item.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[9px] uppercase tracking-wider px-2 py-1 bg-[#32404F]/5 rounded-full opacity-60">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="h-[1px] bg-[#858E97]/25 mb-16" />

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-widest opacity-30 block mb-10">Education</span>
          <div className="space-y-8">
            {education.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                <div className="md:col-span-3">
                  <div className="text-[10px] uppercase tracking-wider opacity-40">{item.year}</div>
                </div>
                <div className="md:col-span-9 space-y-1">
                  <div className="text-sm font-medium">{item.institution}</div>
                  <div className="text-xs opacity-60">{item.degree} · {item.field}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="h-[1px] bg-[#858E97]/25 mb-16" />

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <span className="text-[10px] uppercase tracking-widest opacity-30 block mb-10">Skills & Tools</span>
          <div className="flex flex-wrap gap-3">
            {skills.map(skill => (
              <span
                key={skill}
                className="text-xs px-4 py-2 border border-[#858E97]/25 rounded-full hover:border-[#32404F]/40 hover:bg-[#32404F]/5 transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

      </main>
    </motion.div>
  );
}
