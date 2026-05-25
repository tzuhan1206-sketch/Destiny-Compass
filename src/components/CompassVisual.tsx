import { motion } from "motion/react";

interface CompassVisualProps {
  isAnalyzing: boolean;
  size?: number;
}

export function CompassVisual({ isAnalyzing, size = 320 }: CompassVisualProps) {
  // Trigrams (Bagua) characters
  const trigrams = ["☰ 乾", "☱ 兌", "☲ 離", "☳ 震", "☴ 巽", "☵ 坎", "☶ 艮", "☷ 坤"];
  
  // Heavenly Stems & Earthly Branches
  const stems = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
  const branches = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
  
  // Zodiac Signs symbols/chinese
  const zodiacs = ["白羊", "金牛", "雙子", "巨蟹", "獅子", "處女", "天秤", "天蠍", "射手", "摩羯", "水瓶", "雙魚"];

  return (
    <div className="relative flex items-center justify-center select-none overflow-hidden p-6" style={{ width: size + 40, height: size + 40 }}>
      {/* Background Soft Zen Aura */}
      <div className={`absolute w-72 h-72 rounded-full blur-3xl transition-all duration-1000 ${
        isAnalyzing 
          ? "bg-[#C0A375]/15 scale-125 animate-pulse" 
          : "bg-[#8A9A86]/5"
      }`} />

      {/* Outer Rim Decorator */}
      <div 
        className="absolute rounded-full border border-[#E4DDD3] flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div className="absolute inset-0 rounded-full border border-dashed border-[#C0A375]/25" />
      </div>

      {/* Ring 1 (Zodiacs - Outer) */}
      <motion.div
        className="absolute rounded-full border border-[#E6E0D5] flex items-center justify-center text-[10px] font-serif font-medium text-[#7C7365]"
        style={{ width: size - 30, height: size - 30 }}
        animate={{ rotate: isAnalyzing ? -360 : -15 }}
        transition={{ 
          repeat: Infinity, 
          duration: isAnalyzing ? 12 : 120, 
          ease: isAnalyzing ? "linear" : "easeOut" 
        }}
      >
        {zodiacs.map((z, idx) => {
          const angle = (idx * 360) / zodiacs.length;
          return (
            <div
              key={`zod-${idx}`}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translateY(-${(size - 30) / 2 - 12}px)`,
              }}
            >
              {z}
            </div>
          );
        })}
      </motion.div>

      {/* Ring 2 (Trigrams - Middle-Outer) */}
      <motion.div
        className="absolute rounded-full bg-[#FAF8F5] border border-[#E4DDD3] flex items-center justify-center text-xs font-serif font-bold text-[#AC3B2B] shadow-sm"
        style={{ width: size - 80, height: size - 80 }}
        animate={{ rotate: isAnalyzing ? 720 : 30 }}
        transition={{ 
          repeat: Infinity, 
          duration: isAnalyzing ? 16 : 160, 
          ease: isAnalyzing ? "linear" : "easeOut" 
        }}
      >
        <div className="absolute inset-0 rounded-full border border-[#AC3B2B]/5" />
        {trigrams.map((t, idx) => {
          const angle = (idx * 360) / trigrams.length;
          return (
            <div
              key={`tri-${idx}`}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translateY(-${(size - 80) / 2 - 16}px)`,
              }}
            >
              {t}
            </div>
          );
        })}
      </motion.div>

      {/* Ring 3 (Branches - Middle-Inner) */}
      <motion.div
        className="absolute rounded-full border border-[#E4DDD3] flex items-center justify-center text-[11px] font-serif font-semibold text-[#5C554C]"
        style={{ width: size - 142, height: size - 142 }}
        animate={{ rotate: isAnalyzing ? -540 : -45 }}
        transition={{ 
          repeat: Infinity, 
          duration: isAnalyzing ? 8 : 90, 
          ease: isAnalyzing ? "linear" : "easeOut" 
        }}
      >
        {branches.map((b, idx) => {
          const angle = (idx * 360) / branches.length;
          return (
            <div
              key={`br-${idx}`}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translateY(-${(size - 142) / 2 - 12}px)`,
              }}
            >
              {b}
            </div>
          );
        })}
      </motion.div>

      {/* Ring 4 (Heavenly Stems) */}
      <motion.div
        className="absolute rounded-full border border-[#E4DDD3]/60 flex items-center justify-center text-[10px] font-serif text-[#8E8271]"
        style={{ width: size - 194, height: size - 194 }}
        animate={{ rotate: isAnalyzing ? 360 : 10 }}
        transition={{ 
          repeat: Infinity, 
          duration: isAnalyzing ? 6 : 60, 
          ease: isAnalyzing ? "linear" : "easeOut" 
        }}
      >
        {stems.map((s, idx) => {
          const angle = (idx * 360) / stems.length;
          return (
            <div
              key={`st-${idx}`}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translateY(-${(size - 194) / 2 - 10}px)`,
              }}
            >
              {s}
            </div>
          );
        })}
      </motion.div>

      {/* Core Tai Chi (Yin Yang) Symbol */}
      <motion.div
        id="taichi_core"
        className={`absolute rounded-full border border-[#C0A375] shadow-sm flex items-center justify-center cursor-pointer bg-[#2C2924] ${
          isAnalyzing ? "scale-110 shadow-md" : "hover:scale-105"
        }`}
        style={{ width: 76, height: 76 }}
        animate={{ rotate: isAnalyzing ? 1080 : 0 }}
        transition={{ 
          repeat: isAnalyzing ? Infinity : 0, 
          duration: isAnalyzing ? 4 : 1, 
          ease: "linear" 
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#C0A375]">
          <path d="M 50,0 A 50,50 0 0,0 50,100 A 25,25 0 0,0 50,50 A 25,25 0 0,1 50,0" fill="#2C2924" />
          <path d="M 50,0 A 50,50 0 0,1 50,100 A 25,25 0 0,0 50,50 A 25,25 0 0,1 50,0" fill="#FAF8F5" />
          <circle cx="50" cy="25" r="7" fill="#2C2924" />
          <circle cx="50" cy="75" r="7" fill="#FAF8F5" />
        </svg>
      </motion.div>

      {/* Compass Needle (Pointer line) when analyzing */}
      {isAnalyzing && (
        <motion.div 
          className="absolute h-0.5 bg-[#AC3B2B] origin-left z-10"
          style={{ width: size / 2, left: "50%" }}
          animate={{ scaleX: [0.8, 1.05, 0.8] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      )}
    </div>
  );
}

