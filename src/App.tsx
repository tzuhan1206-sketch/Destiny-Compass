import { useState, useRef } from "react";
import { 
  Sparkles, 
  MapPin, 
  Briefcase, 
  Calendar, 
  Layers, 
  Star, 
  Hexagon, 
  TrendingUp, 
  ShieldCheck, 
  Share2, 
  Download, 
  Copy, 
  Compass, 
  Info,
  CheckCircle2,
  BookmarkCheck,
  Key,
  ExternalLink,
  Eye,
  EyeOff
} from "lucide-react";
import { FortuneForm } from "./components/FortuneForm";
import { CompassVisual } from "./components/CompassVisual";
import { FortuneResult, FortuneRequest } from "./types";
import { analyzeDestinyWithKey } from "./utils/gemini";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FortuneResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("bazi-ziwei");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // API Key management states
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [tempKey, setTempKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [showKeyField, setShowKeyField] = useState(() => !localStorage.getItem("gemini_api_key"));
  const [isKeyVisible, setIsKeyVisible] = useState(false);
  
  const resultsRef = useRef<HTMLDivElement>(null);

  // Simple toast trigger
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleAnalyze = async (formData: FortuneRequest) => {
    if (!apiKey.trim()) {
      setError("請先在下方「Gemini API 金鑰設定」卡片中設定您的 API 金鑰，方能叩問解析。");
      setShowKeyField(true);
      triggerToast("🗝️ 請先設定您的 Gemini API 金鑰！");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const parsedData = await analyzeDestinyWithKey(apiKey.trim(), formData);
      setResult(parsedData);
      // Stagger slightly for transition feel
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } catch (e: any) {
      console.error(e);
      setError(e.message || "推算命盤時發生錯誤，請檢查您的金鑰是否正確（通常以 AIzaSy 開頭且無隱藏空格），以及您的網路連線。");
    } finally {
      setIsLoading(false);
    }
  };

  // Generate copyable text report
  const handleShare = () => {
    if (!result) return;
    const shareText = `【 🌟 命理小羅盤 - 個人命盤綜合報告 】
--------------------------------------------------
☸️ 命格總綱：
${result.summary}

☯️ 八字日元：${result.baZi.element}
年柱月柱日柱時柱：${result.baZi.pillars.join(" | ")}

🌠 紫微主星：${result.ziWei.mainStars.join(" • ")}
宮位特徵：${result.ziWei.palaceStrength}

🔢 生命靈數：${result.numerology?.lifePathNumber} 號數 (${result.numerology?.coreMeaning || ""})
天賦數組合：${result.numerology?.talentNumbers?.join(", ") || ""}

🌌 人類圖能譜：${result.humanDesign.type} (${result.humanDesign.profile})
內在權威：${result.humanDesign.authority} | 策略：${result.humanDesign.strategy}

🪐 西方星宿：${result.zodiac.sign}
幸運密碼：幸運色【${result.zodiac.luckyColor}】 | 數字【${result.zodiac.luckyNumber}】

💻 天賦事業方向：${result.career.suitableFields.join(", ")}
🍀 專屬大吉開運方位：${result.remedies.luckyDirections.join(", ")}
開運飾品：${result.remedies.accessories}

立即查看屬於您的全方位命盤： ${window.location.href}
--------------------------------------------------`;

    navigator.clipboard.writeText(shareText);
    triggerToast("✨ 已複製完整命盤文字報告至剪貼簿！可直接分享給好友。");
  };

  // Trigger print standard window
  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="vibrant_palette_root" className="min-h-screen bg-[#F4F1EA] text-[#2C2924] font-serif selection:bg-[#AC3B2B]/10 selection:text-[#AC3B2B]">
      {/* Background celestial soft aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#FAF8F5] via-[#F4F1EA] to-[#ECE8DF] pointer-events-none opacity-95 z-0" />
      
      {/* Header Bar */}
      <header className="relative z-40 border-b border-[#E4DDD3] bg-[#FAF8F5]/90 backdrop-blur-md sticky top-0 px-4 py-3 md:px-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 border border-[#AC3B2B] bg-[#FDF4F2] rounded-full flex items-center justify-center shadow-xs">
            <span className="text-[#AC3B2B] font-serif font-extrabold text-[#AC3B2B] text-lg">☯</span>
          </div>
          <div>
            <h1 className="text-md sm:text-lg font-serif font-bold text-[#AC3B2B] tracking-wider leading-none">
              命理小羅盤 <span className="text-xs text-[#7C7365] font-sans font-normal ml-1">Personal Destiny Compass</span>
            </h1>
            <p className="text-[10px] text-[#7C7365] mt-1 font-sans">多維度干支星理 • 輕鬆解鎖終身格局與天賦命盤</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-sans tracking-widest text-[#7C7365] bg-[#F5F2EC] px-2 py-1 rounded border border-[#E4DDD3] hidden sm:inline">
            天時合參 • 凝神明心
          </span>
          <button
            onClick={() => triggerToast("☯️ 您已開啟本命小羅盤。請在左側填入生辰資訊，點擊「叩問玄機」解鎖。")}
            className="text-xs text-[#AC3B2B] hover:underline flex items-center gap-1 bg-[#AC3B2B]/5 px-2.5 py-1 rounded border border-[#AC3B2B]/20 transition-all cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-[#AC3B2B]" />
            使用指南
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Input Form & Aesthetic Spinner Compass */}
        <section className="lg:col-span-4 flex flex-col space-y-6">
          
          {/* API Key configuration card */}
          <div className={`bg-[#FAF8F5] rounded-2xl border transition-all shadow-sm p-5 space-y-3 relative ${
            !apiKey ? "border-[#AC3B2B] bg-[#FDF4F2]/30" : "border-[#E4DDD3]"
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Key className={`w-4 h-4 ${!apiKey ? "text-[#AC3B2B]" : "text-[#7C7365]"}`} />
                <span className="text-xs font-bold font-serif text-[#2C2924]">
                  Gemini API 金鑰設定
                </span>
              </div>
              {apiKey ? (
                <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  已儲存啟用
                </span>
              ) : (
                <span className="text-[10px] text-[#AC3B2B] font-semibold bg-[#FDF4F2] px-2 py-0.5 rounded-full border border-[#F5E2DE] animate-pulse">
                  ⚠️ 未設定金鑰
                </span>
              )}
            </div>

            {(!apiKey || showKeyField) ? (
              <div className="space-y-2.5">
                <p className="text-[11px] text-[#7C7365] leading-relaxed">
                  本系統採前端 Direct-API 架構，省去伺服器轉發與連線超時問題。請填入您的 Gemini API 金鑰開始使用：
                </p>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={isKeyVisible ? "text" : "password"}
                      value={tempKey}
                      onChange={(e) => setTempKey(e.target.value.trim())}
                      placeholder="請輸入 AIzaSy... 開頭的金鑰"
                      className="w-full bg-[#FCFAF7] border border-[#E4DDD3] rounded-lg pl-3 pr-9 py-2 text-xs font-mono text-[#2C2924] focus:border-[#AC3B2B] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setIsKeyVisible(!isKeyVisible)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7C7365] hover:text-[#AC3B2B] p-0.5"
                    >
                      {isKeyVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      if (!tempKey.trim()) {
                        triggerToast("❌ 金鑰不能為空！");
                        return;
                      }
                      if (!tempKey.startsWith("AIzaSy")) {
                        triggerToast("❌ API 金鑰格式不正確（通常以 AIzaSy 開頭）");
                        return;
                      }
                      localStorage.setItem("gemini_api_key", tempKey.trim());
                      setApiKey(tempKey.trim());
                      setShowKeyField(false);
                      triggerToast("✅ 成功儲存 API 金鑰，解鎖本命羅盤！");
                    }}
                    className="bg-[#AC3B2B] hover:bg-[#8F2E20] text-white text-xs font-serif font-bold px-3.5 py-2 rounded-lg transition-all shadow-sm shrink-0 cursor-pointer"
                  >
                    儲存
                  </button>
                </div>
                <div className="flex items-center justify-between pt-1 font-sans text-[10px]">
                  <a
                    href="https://aistudio.google.com/"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="text-[#AC3B2B] hover:underline flex items-center gap-1 font-serif font-medium"
                  >
                    免費獲取 Google AI Studio 金鑰 <ExternalLink className="w-2.5 h-2.5 inline" />
                  </a>
                  {apiKey && (
                    <button
                      onClick={() => setShowKeyField(false)}
                      className="text-[#7C7365] hover:text-[#2C2924] hover:underline cursor-pointer"
                    >
                      取消
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-[#FCFAF7] border border-[#E4DDD3]/50 rounded-xl p-3 flex items-center justify-between text-xs font-sans">
                <div className="space-y-0.5">
                  <p className="text-[10px] text-[#8E8271] uppercase tracking-wider font-serif">連結金鑰</p>
                  <p className="font-mono text-[#2C2924] tracking-wider">
                    AIzaSy••••••••{apiKey.slice(-5)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setTempKey(apiKey);
                      setShowKeyField(true);
                    }}
                    className="text-[10px] text-[#AC3B2B] hover:underline font-serif font-medium cursor-pointer"
                  >
                    變更
                  </button>
                  <button
                    onClick={() => {
                      localStorage.removeItem("gemini_api_key");
                      setApiKey("");
                      setTempKey("");
                      setShowKeyField(true);
                      triggerToast("🗑️ 已清除儲存之 API 金鑰。");
                    }}
                    className="text-[10px] text-red-600 hover:underline font-serif font-medium cursor-pointer"
                  >
                    清除
                  </button>
                </div>
              </div>
            )}
            <p className="text-[9px] text-[#8E8271]/80 leading-normal font-sans pt-1 border-t border-[#E4DDD3]/40">
              🛡️ 安全聲明：本命盤分析之 API 金鑰僅儲存於您個人的瀏覽器（localStorage），絕不上傳至任何第三方，直接在您的流覽器中與官方 Gemini 伺服器進行端對端安全連線。
            </p>
          </div>

          {/* Main Input Card */}
          <FortuneForm onSubmit={handleAnalyze} isLoading={isLoading} />

          {/* Golden Turning Compass (Vibrant Theme adaptation) */}
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E4DDD3] p-5 flex flex-col items-center justify-center shadow-sm relative overflow-hidden">
            <div className="absolute top-3 left-4 text-[9px] font-sans uppercase tracking-widest text-[#8E8271]">
              Celestial Compass Grid 羅盤
            </div>
            
            <CompassVisual isAnalyzing={isLoading} size={280} />
            
            <div className="text-center mt-3 max-w-xs space-y-1">
              <p className="text-xs font-serif font-bold text-[#AC3B2B] tracking-wide">羅盤流轉 • 氣象萬千</p>
              <p className="text-[10px] text-[#7C7365] leading-relaxed font-serif">
                外環星象、中環卦象、內環干支。旋轉叩問間，輔助對照生命天賦能量與時空磁場，觀照當下，趨吉避凶。
              </p>
            </div>
          </div>
        </section>

        {/* Right column: Results Dashboard */}
        <section className="lg:col-span-8 flex flex-col space-y-6">
          
          {error && (
            <div className="bg-[#FDF4F2] text-[#AC3B2B] border border-[#F5E2DE] rounded-xl p-4 text-sm flex items-start gap-2.5 animate-fadeIn">
              <span className="text-xl">⚠️</span>
              <div>
                <p className="font-bold">推算中斷</p>
                <p className="text-xs text-[#AC3B2B]/85 mt-1">{error}</p>
              </div>
            </div>
          )}

          {!result ? (
            /* Dashboard Empty State Placeholder */
            <div className="bg-[#FAF8F5] border border-[#E4DDD3] rounded-2xl p-8 md:p-16 flex flex-col items-center justify-center text-center space-y-6 min-h-[500px] shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#AC3B2B]/5 flex items-center justify-center border border-[#AC3B2B]/20">
                <Compass className="w-8 h-8 text-[#AC3B2B] animate-pulse" />
              </div>
              <div className="max-w-md space-y-2">
                <h3 className="text-xl font-serif font-bold text-[#AC3B2B]">等待您的出生乾坤</h3>
                <p className="text-xs sm:text-sm text-[#7C7365] leading-relaxed font-serif">
                  請填寫左側您的生辰資訊，即刻為您起卦配盤。
                  <br />
                  命理小羅盤將精確合參四柱八字與紫微天盤神星，多維融合生命靈數、星命與社會成就暗示。
                </p>
              </div>

              {/* Decorative Features Highlights for aesthetics */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-lg pt-6">
                {[
                  { title: "乾坤八字", desc: "命理陰陽與喜用神" },
                  { title: "紫微斗數", desc: "命宮星曜與大開局" },
                  { title: "生命靈數", desc: "主命與天賦密碼" },
                  { title: "人類圖藍圖", desc: "人生角色與能譜權威" },
                  { title: "星座幸運學", desc: "元素能量與幸運密碼" },
                  { title: "姓名學筆劃", desc: "三才配置與天格人格" }
                ].map((f, i) => (
                  <div key={i} className="bg-[#FCFAF7] border border-[#E4DDD3]/70 p-3 rounded-xl hover:border-[#AC3B2B]/35 transition-all text-left">
                    <p className="text-xs font-bold text-[#AC3B2B] font-serif">{f.title}</p>
                    <p className="text-[10px] text-[#7C7365] mt-0.5 font-serif">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Dashboard Full Analysis Display */
            <div ref={resultsRef} className="space-y-6 animate-fadeIn">
              
              {/* Dynamic summary Gilded Card */}
              <div className="relative bg-[#FAF8F5] border-2 border-[#AC3B2B]/20 rounded-2xl p-6 md:p-8 shadow-xs overflow-hidden">
                {/* Decorative border Corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#AC3B2B]" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#AC3B2B]" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#AC3B2B]" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#AC3B2B]" />
                
                {/* User badge */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🔮</span>
                    <div>
                      <h3 className="text-lg font-bold font-serif text-[#AC3B2B]">
                        {result.onomancy.rawAnalysis ? "本命盤主" : "命格解析"}：{result.zodiac.sign ? "釋讀成功" : ""}
                      </h3>
                      <p className="text-xs text-[#7C7365] font-sans">
                        生辰命限：西元 {result.zodiac.rawAnalysis ? "陽曆" : ""} • 性別稱謂：{result.humanDesign.type ? "合參推導" : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      id="save_as_txt_report_btn"
                      onClick={handleShare}
                      className="px-3 py-1.5 rounded-lg bg-[#F5F2EC] hover:bg-[#FAF8F5] border border-[#E4DDD3] text-xs text-[#AC3B2B] flex items-center gap-1 transition-all cursor-pointer font-serif shadow-xs"
                      title="分享給好友或複製文字"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#AC3B2B]" />
                      <span>印信分享</span>
                    </button>
                    <button 
                      id="print_report_btn"
                      onClick={handlePrint}
                      className="px-3 py-1.5 rounded-lg bg-[#F5F2EC] hover:bg-[#FAF8F5] border border-[#E4DDD3] text-xs text-[#2C2924] flex items-center gap-1 transition-all cursor-pointer font-serif shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-[#7C7365]" />
                      <span>列印卦報</span>
                    </button>
                  </div>
                </div>

                <hr className="border-[#E4DDD3] my-3" />

                {/* Overall summary content */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-[#AC3B2B] tracking-wider uppercase bg-[#FDF4F2] border border-[#F5E2DE] py-0.5 px-2 rounded font-sans">
                    乾坤終身總批 Summary
                  </span>
                  <p className="text-md sm:text-lg font-serif text-[#2C2924] leading-relaxed italic border-l-2 border-[#AC3B2B] pl-3 py-1">
                    「{result.summary}」
                  </p>
                </div>
              </div>

              {/* Top Stats Bar with vibrant core colors matching the Palette guidelines */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Stat 1: BaZi Element */}
                <div className="bg-[#FAF8F5] border border-[#E4DDD3] p-4 rounded-xl flex flex-col justify-between shadow-xs">
                  <p className="text-[10px] text-[#7C7365] uppercase tracking-wider mb-1 font-sans">八字日元 Bazi</p>
                  <div>
                    <p className="text-base sm:text-md font-bold text-[#AC3B2B] font-serif">{result.baZi.element}</p>
                    <p className="text-[10px] text-[#7C7365] mt-0.5 font-serif">{result.baZi.pillars[2] ? `日柱: ${result.baZi.pillars[2].split(" - ")[1] || ""}` : "五行推演"}</p>
                  </div>
                </div>

                {/* Stat 2: ZiWei Main Star */}
                <div className="bg-[#FAF8F5] border border-[#E4DDD3] p-4 rounded-xl flex flex-col justify-between shadow-xs">
                  <p className="text-[10px] text-[#7C7365] uppercase tracking-wider mb-1 font-sans">紫微星曜 Star</p>
                  <div>
                    <p className="text-base sm:text-md font-bold text-[#7D5A9E] overflow-hidden text-ellipsis whitespace-nowrap font-serif" title={result.ziWei.mainStars.join(" • ")}>
                      {result.ziWei.mainStars.join(" • ")}
                    </p>
                    <p className="text-[10px] text-[#7C7365] mt-0.5 font-sans">命宮宮位格局</p>
                  </div>
                </div>

                {/* Stat 3: Life Path Number */}
                <div className="bg-[#FAF8F5] border border-[#E4DDD3] p-4 rounded-xl flex flex-col justify-between shadow-xs">
                  <p className="text-[10px] text-[#7C7365] uppercase tracking-wider mb-1 font-sans">生命靈數 Number</p>
                  <div>
                    <p className="text-base sm:text-md font-bold text-[#B18E44] font-serif">
                      {result.numerology?.lifePathNumber} 號
                    </p>
                    <p className="text-[10px] text-[#7C7365] mt-0.5 truncate font-serif" title={result.numerology?.coreMeaning}>
                      {result.numerology?.coreMeaning ? result.numerology.coreMeaning.split("：")[1] || result.numerology.coreMeaning : "身心靈密碼"}
                    </p>
                  </div>
                </div>

                {/* Stat 4: Human Design Profile */}
                <div className="bg-[#FAF8F5] border border-[#E4DDD3] p-4 rounded-xl flex flex-col justify-between shadow-xs">
                  <p className="text-[10px] text-[#7C7365] uppercase tracking-wider mb-1 font-sans">人類圖 HD</p>
                  <div>
                    <p className="text-base sm:text-md font-bold text-[#3B7A57] truncate font-serif">{result.humanDesign.type}</p>
                    <p className="text-[10px] text-[#7C7365] mt-0.5 truncate font-sans">角色: {result.humanDesign.profile}</p>
                  </div>
                </div>

                {/* Stat 5: Lucky/Auspicious highlights */}
                <div className="bg-[#FAF8F5] border border-[#E4DDD3] p-4 rounded-xl flex flex-col justify-between shadow-xs">
                  <p className="text-[10px] text-[#7C7365] uppercase tracking-wider mb-1 font-sans">本命幸運色 Color</p>
                  <div>
                    <p className="text-base sm:text-md font-bold text-[#2C8558] font-serif">{result.zodiac.luckyColor}</p>
                    <p className="text-[10px] text-[#7C7365] mt-0.5 font-sans">密碼: 數字 {result.zodiac.luckyNumber}</p>
                  </div>
                </div>
              </div>

              {/* Main Analysis Tab buttons */}
              <div className="flex overflow-x-auto border-b border-[#E4DDD3] gap-1 pb-px scrollbar-thin">
                {[
                  { id: "bazi-ziwei", label: "☯️ 東方乾坤 (八字/紫微)" },
                  { id: "numerology-life", label: "🔢 生命靈數 (主命密碼)" },
                  { id: "hd-zodiac", label: "🌌 星命能譜 (人類/星座)" },
                  { id: "onomancy-name", label: "📝 姓名吉凶 (數理/五行)" },
                  { id: "career-guidance", label: "💼 天賦與事業 (職涯)" },
                  { id: "destiny-trend", label: "📅 流年大運 (2026-28)" },
                  { id: "remedies-remedy", label: "🍀 專屬開運 (消煞調理)" },
                ].map((tab) => (
                  <button
                    id={`analysis_tab_btn_${tab.id}`}
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all border-b-2 -mb-px flex items-center gap-1.5 font-serif cursor-pointer ${
                      activeTab === tab.id
                        ? "border-[#AC3B2B] text-[#AC3B2B] bg-[#AC3B2B]/5 font-bold"
                        : "border-transparent text-[#7C7365] hover:text-[#2C2924]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Tab Body Container */}
              <div className="bg-[#FAF8F5] border border-[#E4DDD3] rounded-2xl p-6 shadow-sm relative min-h-[300px]">
                
                {/* 1. Tab: Bazi & ZiWei */}
                {activeTab === "bazi-ziwei" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#AC3B2B]/5 flex items-center justify-center border border-[#AC3B2B]/20">
                        <span className="text-[#AC3B2B] text-sm">☯</span>
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">東方四柱八字與紫微天盤對照</h4>
                    </div>

                    {/* Columns structure for alignment */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-4">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-[#7C7365] font-sans">八字四柱干支 (乾坤干支)</h5>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          {result.baZi.pillars.map((p, idx) => {
                            const [label, ganZhi] = p.split(" - ");
                            return (
                              <div key={idx} className="bg-[#FCFAF7] rounded-lg p-2 border border-[#E4DDD3] flex flex-col justify-between h-20 shadow-xs">
                                <span className="text-[10px] text-[#7C7365] font-sans">{label}</span>
                                <span className="text-sm font-bold font-serif text-[#AC3B2B]">{ganZhi}</span>
                              </div>
                            );
                          })}
                        </div>
                        <p className="text-xs text-[#2C2924] leading-relaxed bg-[#FDFBF7] p-3 rounded-lg border border-[#E4DDD3] font-serif">
                          {result.baZi.rawAnalysis}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-[#7C7365] font-sans">紫微斗數命宮命格</h5>
                        <div className="bg-[#FCFAF7] rounded-lg p-4 border border-[#E4DDD3] space-y-3 shadow-xs">
                          <div>
                            <span className="text-[10px] text-[#7C7365] block font-sans">命宮主星曜宿：</span>
                            <span className="text-base font-bold text-[#7D5A9E] font-serif">{result.ziWei.mainStars.join(" 、 ")}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#7C7365] block font-sans">宮位格局特徵：</span>
                            <p className="text-xs text-[#2C2924] mt-0.5 font-serif">{result.ziWei.palaceStrength}</p>
                          </div>
                        </div>
                        <p className="text-xs text-[#2C2924] leading-relaxed bg-[#FDFBF7] p-3 rounded-lg border border-[#E4DDD3] font-serif">
                          {result.ziWei.rawAnalysis}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 1.5. Tab: Numerology */}
                {activeTab === "numerology-life" && result.numerology && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#B18E44]/5 flex items-center justify-center border border-[#B18E44]/20">
                        <span className="text-[#B18E44] text-sm">🔢</span>
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">生命靈數與天賦密碼解析</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                      {/* Big Circle with Life Path Number and Core Meaning */}
                      <div className="md:col-span-4 bg-[#FCFAF7] rounded-xl p-6 border border-[#E4DDD3] flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xs">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#AC3B2B]/3 via-transparent to-transparent opacity-80 pointer-events-none" />
                        
                        <span className="text-[10px] uppercase tracking-wider text-[#7C7365] mb-2 font-sans">Life Path Number</span>
                        <div className="w-24 h-24 rounded-full border-2 border-[#AC3B2B] flex flex-col items-center justify-center bg-[#FAF8F5] shadow-xs mb-4">
                          <span className="text-4xl font-extrabold font-serif text-[#AC3B2B] leading-none">
                            {result.numerology.lifePathNumber}
                          </span>
                        </div>
                        <h5 className="text-sm font-bold text-[#2C2924] font-serif">{result.numerology.coreMeaning}</h5>
                        
                        <div className="mt-4 pt-3 border-t border-[#E4DDD3] w-full">
                          <span className="text-[10px] text-[#7C7365] block font-sans">天賦數組合 Talent Numbers</span>
                          <div className="flex justify-center gap-1.5 mt-1.5">
                            {result.numerology.talentNumbers.map((num, i) => (
                              <span key={i} className="px-2 py-0.5 bg-[#FAF8F5] text-[#AC3B2B] border border-[#E4DDD3] rounded text-xs font-bold font-sans">
                                {num}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Detailed Psychology/Personality description */}
                      <div className="md:col-span-8 flex flex-col justify-between space-y-4">
                        <div className="bg-[#FCFAF7] rounded-xl p-5 border border-[#E4DDD3] space-y-3 shadow-xs">
                          <span className="text-[10px] uppercase font-bold text-[#7C7365] tracking-wider block font-sans">占數心理學 & 天賦藍圖分析:</span>
                          <p className="text-xs text-[#2C2924] leading-relaxed whitespace-pre-line font-serif">
                            {result.numerology.rawAnalysis}
                          </p>
                        </div>
                        
                        <div className="bg-[#FAF8F5] border border-[#E4DDD3] p-3 rounded-lg text-center">
                          <p className="text-[10px] text-[#7C7365] font-serif">
                            💡 生命靈數源自古希臘占數術，代表您的出生靈魂印記與天生秉賦，與八字五行、人類圖類型相輔相成。
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Tab: Human Design & Zodiac */}
                {activeTab === "hd-zodiac" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#3B7A57]/5 flex items-center justify-center border border-[#3B7A57]/20">
                        <Hexagon className="w-4 h-4 text-[#3B7A57]" />
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">西方星座與人類生命能量圖藍圖</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      {/* Human Design */}
                      <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] space-y-4 shadow-xs">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-[#3B7A57] font-sans">🧬 人類圖能譜解鎖</h5>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <span className="text-[#7C7365] block text-[10px]">人生類型 TYPE</span>
                            <span className="font-bold text-[#2C2924] font-serif">{result.humanDesign.type}</span>
                          </div>
                          <div>
                            <span className="text-[#7C7365] block text-[10px]">角色屬性 PROFILE</span>
                            <span className="font-bold text-[#2C2924] font-serif">{result.humanDesign.profile}</span>
                          </div>
                          <div>
                            <span className="text-[#7C7365] block text-[10px]">內在權威 AUTHORITY</span>
                            <span className="font-bold text-[#2C2924] font-serif">{result.humanDesign.authority}</span>
                          </div>
                          <div>
                            <span className="text-[#7C7365] block text-[10px]">策略指引 STRATEGY</span>
                            <span className="font-bold text-[#2C2924] font-serif">{result.humanDesign.strategy}</span>
                          </div>
                        </div>
                        <hr className="border-[#E4DDD3]" />
                        <p className="text-xs text-[#2C2924] leading-relaxed italic font-serif">
                          {result.humanDesign.rawAnalysis}
                        </p>
                      </div>

                      {/* Western Zodiac */}
                      <div className="space-y-4">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-[#7C7365] font-sans">🪐 西方十二星辰能量</h5>
                        <div className="bg-[#FCFAF7] p-4 rounded-xl border border-[#E4DDD3] space-y-3 text-xs shadow-xs">
                          <div className="flex justify-between">
                            <span className="text-[#7C7365]">對應太陽星座：</span>
                            <span className="font-bold text-[#AC3B2B]">{result.zodiac.sign}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#7C7365]">自然星相元素：</span>
                            <span className="font-semibold text-[#2C2924]">{result.zodiac.element}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#7C7365]">天命調和數字：</span>
                            <span className="font-mono text-[#AC3B2B] bg-[#FAF8F5] border border-[#E4DDD3] px-2 rounded">{result.zodiac.luckyNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#7C7365]">開鳴能量色澤：</span>
                            <span className="font-semibold text-[#2C8558] font-serif">{result.zodiac.luckyColor}</span>
                          </div>
                        </div>
                        <p className="text-xs text-[#2C2924] leading-relaxed bg-[#FCFAF7]/50 p-3 rounded-lg border border-[#E4DDD3] font-serif">
                          {result.zodiac.rawAnalysis}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Tab: Name / Onomancy */}
                {activeTab === "onomancy-name" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#AC3B2B]/5 flex items-center justify-center border border-[#AC3B2B]/20">
                        <span className="text-[#AC3B2B]">📝</span>
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">姓名學筆劃五行數理解算</h4>
                    </div>

                    <div className="bg-[#FCFAF7] rounded-xl p-5 border border-[#E4DDD3] space-y-4 shadow-xs">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-[#7C7365] block mb-1 font-sans">三才五行配置：</span>
                          <span className="text-md font-serif font-bold text-[#AC3B2B] border-b border-[#E4DDD3] pb-1 block">
                            {result.onomancy.fiveElements}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-[#7C7365] block mb-1 font-sans font-serif">五格數理吉凶：</span>
                          <span className="text-xs text-[#2C2924] bg-[#FAF8F5] py-1 px-3.5 rounded border border-[#E4DDD3] block font-serif">
                            {result.onomancy.strokeAnalysis}
                          </span>
                        </div>
                      </div>

                      <hr className="border-[#E4DDD3]" />
                      
                      <div className="space-y-2 text-xs leading-relaxed">
                        <p className="text-[#AC3B2B] uppercase tracking-wider font-semibold font-serif">姓名玄機與社會成就暗示：</p>
                        <p className="text-[#2C2924] bg-[#FAF8F5] p-3 rounded-lg border border-[#E4DDD3] italic font-serif">
                          {result.onomancy.rawAnalysis}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Tab: Career Guidance */}
                {activeTab === "career-guidance" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#3B7A57]/5 flex items-center justify-center border border-[#3B7A57]/20">
                        <Briefcase className="w-4 h-4 text-[#3B7A57]" />
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">本天賦適合之事業與職涯引航</h4>
                    </div>

                    {/* Suitable fields tag listing */}
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-bold text-[#7C7365] font-sans">契合理想領域 Recommended Fields：</span>
                      <div className="flex flex-wrap gap-2">
                        {result.career.suitableFields.map((field, idx) => (
                          <span 
                            key={idx} 
                            className="px-3 py-1 bg-[#FCFAF7] text-[#AC3B2B] rounded-full text-xs border border-[#E4DDD3] hover:border-[#AC3B2B] transition-all font-serif shadow-xs"
                          >
                            🏮 {field}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs pt-2">
                      <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] space-y-2 shadow-xs">
                        <span className="font-bold text-[#AC3B2B] block font-serif">🎯 核心優勢與競爭力解鎖</span>
                        <p className="text-[#2C2924] leading-relaxed font-serif">{result.career.talentDescription}</p>
                      </div>
                      <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] space-y-2 shadow-xs">
                        <span className="font-bold text-[#3B7A57] block font-serif">📈 觀機突破與職涯指引解局</span>
                        <p className="text-[#2C2924] leading-relaxed font-serif">{result.career.careerAdvice}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Tab: Destiny Trend */}
                {activeTab === "destiny-trend" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#7D5A9E]/5 flex items-center justify-center border border-[#7D5A9E]/20">
                        <TrendingUp className="w-4 h-4 text-[#7D5A9E]" />
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">目前大運走勢與未來三年流年預計</h4>
                    </div>

                    {/* Active major cycle info */}
                    <div className="bg-[#FCFAF7] p-4 rounded-xl border border-[#E4DDD3] space-y-2 shadow-xs">
                      <span className="text-[10px] font-bold text-[#7C7365] tracking-wider block font-sans">十年大運局勢 Current Big Cycle：</span>
                      <p className="text-sm font-serif font-bold text-[#AC3B2B]">{result.destinyTrend.currentMajorCycle}</p>
                    </div>

                    {/* Chrono Timelines forecast */}
                    <div className="space-y-4">
                      <span className="text-[10px] font-bold text-[#7C7365] tracking-wider block font-sans">三年特定流年契合 (2026-2028)：</span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {result.destinyTrend.yearlyProspects.map((prospect, idx) => (
                          <div key={idx} className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] hover:border-[#AC3B2B]/40 transition-all relative shadow-xs">
                            <span className="absolute top-2 right-3 text-xl font-bold font-serif text-[#E4DDD3] select-none">
                              {idx === 0 ? "丙午" : idx === 1 ? "丁未" : "戊申"}
                            </span>
                            <div className="flex items-center gap-1.5 mb-1">
                              <span className="w-2 h-2 rounded-full bg-[#AC3B2B]" />
                              <span className="text-xs font-serif font-bold text-[#AC3B2B]">{prospect.year} 年</span>
                            </div>
                            <hr className="border-[#E4DDD3] my-1.5" />
                            <p className="text-xs text-[#2C2924] leading-relaxed mt-1 font-serif">
                              {prospect.trend}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. Tab: Remedies */}
                {activeTab === "remedies-remedy" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#3B7A57]/5 flex items-center justify-center border border-[#3B7A57]/20">
                        <Layers className="w-4 h-4 text-[#3B7A57]" />
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#AC3B2B]">五行調候開運與日常避凶化煞方案</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Lucky Directions */}
                      <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] text-center space-y-2 flex flex-col justify-between shadow-xs">
                        <span className="text-[10px] font-semibold text-[#7C7365] font-sans">觀吉開運方位 Directions</span>
                        <div className="flex items-center justify-center gap-2">
                          {result.remedies.luckyDirections.map((dir, i) => (
                            <span key={i} className="px-2.5 py-1 text-xs bg-[#FAF8F5] text-[#AC3B2B] border border-[#E4DDD3] rounded font-serif font-bold shadow-xs">
                              {dir}
                            </span>
                          ))}
                        </div>
                        <p className="text-[10px] text-[#7C7365] font-serif">利於出行求財、安床、置產、面試吉相方位</p>
                      </div>

                      {/* Spiritual Accessory */}
                      <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] text-center space-y-2 flex flex-col justify-between shadow-xs">
                        <span className="text-[10px] font-semibold text-[#7C7365] font-sans">凝神調理配飾 Shield</span>
                        <div className="text-sm font-serif font-bold text-[#3B7A57] my-1">
                          📿 {result.remedies.accessories}
                        </div>
                        <p className="text-[10px] text-[#7C7365] font-serif">建議隨身手持或配載，諧和五行磁場隔絕污雜</p>
                      </div>

                      {/* Daily Ceremony */}
                      <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] text-center space-y-2 flex flex-col justify-between shadow-xs">
                        <span className="text-[10px] font-semibold text-[#7C7365] font-sans">開鳴本命數字 Number</span>
                        <div className="text-sm font-bold font-mono text-[#AC3B2B] my-1 bg-[#FAF8F5] border border-[#E4DDD3] rounded px-3 py-1 inline-block mx-auto">
                          🔢 {result.zodiac.luckyNumber}
                        </div>
                        <p className="text-[10px] text-[#7C7365] font-serif">最契合您的天命調度與量子諧振本徵常數</p>
                      </div>
                    </div>

                    {/* Detailed Remedy Strategy Narrative */}
                    <div className="bg-[#FCFAF7] rounded-xl p-4 border border-[#E4DDD3] space-y-2 text-xs shadow-xs">
                      <span className="font-bold text-[#AC3B2B] block font-serif">🧘 修善行道，日常修身化厄指歸</span>
                      <p className="text-[#2C2924] leading-relaxed italic pr-1 font-serif">{result.remedies.dailyRemedy}</p>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Decorative disclaimer */}
              <div className="flex justify-between items-center z-10 pt-4 border-t border-[#E4DDD3] text-[#7C7365] text-[10px] italic">
                <p className="font-serif">「命關天時，德格人道」• 命格由天，運道在我，心生善念即是改命開端。</p>
                <div className="flex gap-2 items-center">
                  <span className="w-2 h-2 rounded-full bg-[#3B7A57]" /> 
                  <span className="leading-none font-sans">干支二十四吉神全解析完整</span>
                </div>
              </div>

            </div>
          )}
        </section>
      </main>

      {/* Floating toast message for visual response */}
      {showToast && (
        <div id="toast" className="fixed bottom-6 right-6 z-50 bg-[#FAF8F5] text-[#2C2924] border-2 border-[#AC3B2B] rounded-xl px-5 py-3 shadow-md flex items-center gap-2.5 animate-slideIn select-none">
          <BookmarkCheck className="w-5 h-5 text-[#AC3B2B]" />
          <span className="text-xs font-serif font-semibold">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
