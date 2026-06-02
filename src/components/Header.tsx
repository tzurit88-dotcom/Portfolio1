import { motion } from 'framer-motion';

interface HeaderProps {
  currentView: 'home' | 'about' | 'resume' | 'project-page';
  onNavigate: (view: 'home' | 'about' | 'resume', targetId?: string) => void;
}

export default function Header({ currentView, onNavigate }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#FDFCFA]/80 backdrop-blur-md border-b border-[#858E97]/20 px-6 md:px-12 h-20 flex items-center"
    >
      <div className="w-full flex items-center justify-between">
        <div className="flex flex-col">
          <button
            onClick={() => onNavigate('home')}
            className="font-medium text-lg tracking-tighter uppercase leading-none text-left hover:opacity-50 transition-opacity cursor-pointer border-none bg-transparent text-[#32404F]"
          >
            Tzurit Avraham
          </button>
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-50 mt-1 text-[#32404F]">Product Designer</span>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.2em] font-medium text-[#32404F]">
          <a
            href="#Projects"
            onClick={(e) => { e.preventDefault(); onNavigate('home', 'Projects'); }}
            className="opacity-60 hover:opacity-100 transition-opacity relative py-1 group"
          >
            Work
            <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
          </a>
          <button
            onClick={() => onNavigate('about')}
            className={`transition-opacity relative py-1 group border-none bg-transparent cursor-pointer text-[10px] uppercase tracking-[0.2em] font-medium text-[#32404F] ${currentView === 'about' ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
          >
            About
            <span className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left ${currentView === 'about' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
          </button>
          <button
            onClick={() => onNavigate('resume')}
            className={`transition-opacity relative py-1 group border-none bg-transparent cursor-pointer text-[10px] uppercase tracking-[0.2em] font-medium text-[#32404F] ${currentView === 'resume' ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
          >
            Resume
            <span className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left ${currentView === 'resume' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
          </button>
          <a
            href="#Contact"
            onClick={(e) => { e.preventDefault(); onNavigate('home', 'Contact'); }}
            className="opacity-60 hover:opacity-100 transition-opacity relative py-1 group"
          >
            Contact
            <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
          </a>
        </nav>

        {/* Mobile nav */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => onNavigate('about')}
            className="opacity-60 hover:opacity-100 transition-opacity border-none bg-transparent cursor-pointer text-[10px] uppercase tracking-[0.2em] font-medium text-[#32404F]"
          >
            About
          </button>
          <button
            onClick={() => onNavigate('resume')}
            className="opacity-60 hover:opacity-100 transition-opacity border-none bg-transparent cursor-pointer text-[10px] uppercase tracking-[0.2em] font-medium text-[#32404F]"
          >
            CV
          </button>
        </div>
      </div>
    </motion.header>
  );
}
