import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MousePointer2 } from 'lucide-react';

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<any>(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setIsHovered(true);
    // Stop the hover animation after exactly 2.0 seconds
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 2000);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovered(false);
  };

  // Cleanup timeout on component unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  return (
    <motion.section 
      id="hero" 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[50vh] flex flex-col justify-center pt-32 px-12 border-b border-[#D1D1D1] bg-[#ffffff]"
    >
      <div className="max-w-4xl space-y-8 py-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">Available for new opportunities 2024</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-6xl font-light leading-tight tracking-tight max-w-3xl"
        >
          Solving complex problems through{' '}
          <span className="inline-block">
            <span
              className="inline-flex whitespace-nowrap font-semibold text-neutral-950 relative select-none"
            >
              {Array.from("intentional").map((letter, index) => {
                // Division of indices into separate groups so that adjacent letters do not flicker together.
                // Group 1: indices [0, 3, 6, 9] (i, e, i, a)
                // Group 2: indices [1, 4, 7, 10] (n, n, o, l)
                // Group 3: indices [2, 5, 8] (t, t, n)
                // Using sophisticated warm-neutral tones (sandstone, clay, and taupe) with visible opacity changes (0.45 - 0.55)
                // to make the animation clearly observable while retaining an ultra-polished, elegant aesthetic.
                let colorSequence: string[];
                let opacitySequence: number[];

                if ([0, 3, 6, 9].includes(index)) {
                  colorSequence = ['#1c1917', '#a19285', '#1c1917', '#1c1917'];
                  opacitySequence = [1, 0.45, 1, 1];
                } else if ([1, 4, 7, 10].includes(index)) {
                  colorSequence = ['#1c1917', '#1c1917', '#bdaea2', '#1c1917'];
                  opacitySequence = [1, 1, 0.55, 1];
                } else {
                  colorSequence = ['#1c1917', '#1c1917', '#1c1917', '#918276'];
                  opacitySequence = [1, 1, 1, 0.4];
                }

                return (
                  <motion.span
                    key={index}
                    animate={isHovered ? "heroHover" : "initial"}
                    variants={{
                      initial: { 
                        color: '#1c1917',
                        opacity: 1,
                        transition: {
                          duration: 0.15,
                          ease: "easeOut"
                        }
                      },
                      heroHover: {
                        color: colorSequence,
                        opacity: opacitySequence,
                        transition: {
                          duration: 2.0, // Beautiful, fluid 2-second tempo
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                      }
                    }}
                    className="inline-block font-semibold"
                  >
                    {letter}
                  </motion.span>
                );
              })}
            </span>
          </span>{' '}
          design and systematic thinking.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex gap-12 pt-4"
        >
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-widest opacity-30 block">Location</span>
            <span className="text-xs uppercase tracking-wider font-medium">Tel Aviv, Israel</span>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-widest opacity-30 block">Focus</span>
            <span className="text-xs uppercase tracking-wider font-medium">B2B, SaaS, Healthcare</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
