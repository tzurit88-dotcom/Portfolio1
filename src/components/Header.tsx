import { motion } from 'framer-motion';

export default function Header({ 
  onNavigate 
}: { 
  onNavigate?: (view: 'home' | 'drive-space') => void 
}) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#fbfafa]/80 backdrop-blur-md border-b border-[#e0e0e0] px-12 h-20 flex items-center"
    >
      <div className="w-full flex items-center justify-between">
        <div className="flex flex-col">
          <button 
            onClick={() => {
              if (onNavigate) {
                onNavigate('home');
              } else {
                window.location.hash = '';
              }
            }} 
            className="font-medium text-lg tracking-tighter uppercase leading-none text-left hover:opacity-50 transition-opacity cursor-pointer border-none bg-transparent"
          >
            Tzurit Avraham
          </button>
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-50 mt-1">Product Designer</span>
        </div>

        <nav className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.2em] font-medium">
          {['Projects', 'About', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => onNavigate?.('home')}
              className="hover:opacity-50 transition-opacity"
            >
              {item}
            </a>
          ))}
          <div className="h-4 w-[1px] bg-[#D1D1D1]" />
          <button 
            onClick={() => onNavigate?.('drive-space')}
            className="hover:opacity-50 transition-opacity font-bold text-[#4285F4] hover:text-blue-600 uppercase tracking-[0.2em] cursor-pointer border-none bg-transparent"
          >
            Drive Assets
          </button>
        </nav>

        <div 
          onClick={() => onNavigate?.('drive-space')} 
          className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-[#4285F4]/10 rounded-full border border-[#4285F4]/20 cursor-pointer hover:bg-[#4285F4]/15 transition-all"
        >
          <span className="text-[9px] text-[#4285F4] uppercase tracking-wider font-bold">Drive Assets</span>
        </div>
      </div>
    </motion.header>
  );
}

