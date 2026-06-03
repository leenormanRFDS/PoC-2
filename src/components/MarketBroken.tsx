import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const COMMENTS = [
  { id: 1, role: "Buyer", price: "$1.50/ct", text: "Similar material $5 per ct. best offer I got on here is $1.50 per ct 🥴", pos: "md:top-[2%] md:left-[2%]" },
  { id: 2, role: "Speculator", price: "24k USD", text: "So he wants 24k USD for the two chunks?", pos: "md:top-[8%] md:right-[2%]" },
  { id: 3, role: "Evaluator", price: "$2,400", text: "not gonna happen. Coober maybe 2400", pos: "md:top-[35%] md:left-[5%]" },
  { id: 4, role: "Enthusiast", price: "$30/ct", text: "that gem is worth a ton, 30 bucks a 🥕 no not at all much more than that", pos: "md:top-[42%] md:right-[5%]" },
  { id: 5, role: "Veteran Cutter", price: "$50/g", text: "Last I saw show price was $15-40/g for CP whites of that type... $50/g would be very top price.", pos: "md:top-[65%] md:left-[8%]" },
  { id: 6, role: "Observer", price: "50k AUD", text: "Basically 50k AUD...id have a long hard think about that 🤔", pos: "md:top-[72%] md:right-[6%]" },
  { id: 7, role: "Industry Professional", price: "$3–$5/ct", text: "Nobody’s gonna pay $15,000... market is likely somewhere in the $3–$5 per carat range.", pos: "md:top-[85%] md:left-[28%]" },
];

const TICKER_PRICES = [
  "$1.50/CT", "$5/CT", "$15-40/G", "$900", "$1,500", "$2,400", "$15,000", "24K USD", "50K AUD"
];

export function MarketBroken({ mode }: { mode: 'physical' | 'digital' }) {
  const isPhysical = mode === 'physical';

  return (
    <div className="w-full mt-12 mb-24 relative z-10">
      
      {/* Header content */}
      <div className="mb-12 relative z-20">
         <div className={cn("text-xs tracking-widest uppercase font-mono mb-4 flex items-center gap-3", isPhysical ? "text-red-600" : "text-digital-accent")}>
            <span className="w-2 h-2 rounded-full bg-current animate-pulse opacity-70" />
            Social Consensus Data
         </div>
         <h3 className={cn("text-3xl lg:text-4xl font-serif tracking-tight mb-4", isPhysical ? "text-stone-900" : "text-white")}>
            
         </h3>
         <div className={cn("text-sm font-sans max-w-xl leading-relaxed", isPhysical ? "text-stone-600" : "text-white/60")}>
            A real-world extraction of a public pricing dispute. One asset. Zero consensus. The absence of an objective standard reduces professional evaluation to absolute chaos.
         </div>
      </div>

      {/* The Comment Wall Arena */}
      <div className="relative w-full min-h-[auto] md:h-[900px] flex flex-col items-center gap-6 md:block pt-8 md:pt-0">
          
          {/* Center Post */}
          <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={cn(
                  "md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-0",
                  "w-full max-w-[420px] p-4 md:p-6 border",
                  isPhysical ? "bg-white border-stone-200 shadow-xl" : "bg-[#06080f] border-white/10 shadow-[0_0_50px_rgba(0,255,213,0.1)]"
              )}
          >
              <div className="flex items-center justify-between mb-4">
                  <div className={cn("text-xs font-mono uppercase tracking-widest", isPhysical ? "text-stone-500" : "text-white/50")}>
                      Posted in: Australian Opal Cutters
                  </div>
                  <div className={cn("text-xs font-mono", isPhysical ? "text-stone-400" : "text-white/30")}>
                      3 Days Ago
                  </div>
              </div>
              <div className={cn("w-full aspect-[4/3] border overflow-hidden relative mb-5", isPhysical ? "bg-stone-100 border-stone-200" : "bg-stone-900 border-white/10")}>
                  <img src="/images/CPopal.png" alt="Coober Pedy Rough Opal" className="w-full h-full object-cover absolute inset-0 z-10 mix-blend-multiply dark:mix-blend-normal" />
              </div>
              <p className={cn("font-serif text-xl leading-snug", isPhysical ? "text-stone-800" : "text-white/90")}>
                  "What would you guys value these two chunks at? Thinking of selling."
              </p>
          </motion.div>

          {/* Floating Comments */}
          {COMMENTS.map((c, i) => (
              <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ delay: 0.2 + (i * 0.15), duration: 0.6 }}
                  className={cn(
                      "w-full max-w-[340px] p-5 border flex flex-col gap-3 relative",
                      c.pos,
                      "md:absolute z-10",
                      isPhysical ? "bg-white/95 border-stone-200 shadow-lg backdrop-blur-md" : "bg-[#0a0e18]/95 border-white/10 shadow-2xl backdrop-blur-md"
                  )}
              >
                  <div className="flex justify-between items-start">
                      <div className={cn("text-xs uppercase font-mono tracking-widest flex items-center gap-2", isPhysical ? "text-stone-500" : "text-white/40")}>
                          <span className="w-1 h-3 bg-current opacity-30" />
                          {c.role}
                      </div>
                  </div>
                  <div className={cn("font-serif text-[17px] leading-relaxed", isPhysical ? "text-stone-800" : "text-white/80")}>
                      "{c.text}"
                  </div>
                  <div className={cn("font-mono text-xl mt-1 tracking-tight font-medium", isPhysical ? "text-red-600" : "text-digital-accent")}>
                      {c.price}
                  </div>
              </motion.div>
          ))}
      </div>

      {/* The Price Chaos Strip (Option A) */}
      <div className={cn("w-full border-y py-6 overflow-hidden flex relative mt-16", isPhysical ? "bg-stone-50 border-stone-200" : "bg-digital-accent/5 border-digital-accent/20")}>
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" style={{ backgroundImage: `linear-gradient(to right, ${isPhysical ? '#ffffff' : '#05080f'}, transparent)` }} />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" style={{ backgroundImage: `linear-gradient(to left, ${isPhysical ? '#ffffff' : '#05080f'}, transparent)` }} />
          
          <motion.div
             animate={{ x: ["0%", "-50%"] }}
             transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
             className={cn("flex gap-12 whitespace-nowrap font-sans font-medium text-4xl md:text-5xl tracking-tight items-center", isPhysical ? "text-red-600/80" : "text-digital-accent/80")}
          >
               <div className="flex gap-12 items-center">
                   {TICKER_PRICES.map((price, i) => (
                      <React.Fragment key={`t1-${i}`}>
                         <span>{price}</span>
                         <span className={cn("font-mono text-xl", isPhysical ? "text-stone-300" : "text-white/20")}>•</span>
                      </React.Fragment>
                   ))}
               </div>
               <div className="flex gap-12 items-center">
                   {TICKER_PRICES.map((price, i) => (
                      <React.Fragment key={`t2-${i}`}>
                         <span>{price}</span>
                         <span className={cn("font-mono text-xl", isPhysical ? "text-stone-300" : "text-white/20")}>•</span>
                      </React.Fragment>
                   ))}
               </div>
          </motion.div>
      </div>

       {/* Footer stat */}
       <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className={cn("mt-12 flex flex-col md:flex-row items-center justify-between border pt-8 pb-8 px-8 gap-6 text-center md:text-left z-20 relative", isPhysical ? "border-stone-200 bg-stone-50" : "border-white/10 bg-[#0a0e18]")}
       >
          <div>
            <h4 className={cn("font-serif text-2xl mb-2", isPhysical ? "text-stone-900" : "text-white")}>Without a standard, value is destroyed.</h4>
            <div className={cn("text-sm font-sans max-w-2xl", isPhysical ? "text-stone-600" : "text-white/60")}>
                By plotting blind valuations from both sides of the transaction, our system shifts subjective negotiation into <strong className={isPhysical ? "text-red-600 font-medium" : "text-digital-accent font-medium"}>objective market reality</strong>. Let the data prove it.
            </div>
          </div>
       </motion.div>

    </div>
  );
}
