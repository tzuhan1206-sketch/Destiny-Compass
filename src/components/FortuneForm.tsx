import { useState, FormEvent } from "react";
import { Sparkles, ArrowRight, User, Calendar, Clock, Smile } from "lucide-react";
import { FortuneRequest } from "../types";

interface FortuneFormProps {
  onSubmit: (data: FortuneRequest) => void;
  isLoading: boolean;
}

const CHINESE_HOURS = [
  { value: "不清楚", label: "不清楚 / 未提供" },
  { value: "子時 (23:00-01:00)", label: "子時 (23:00 - 01:00) - 夜半" },
  { value: "丑時 (01:00-03:00)", label: "丑時 (01:00 - 03:00) - 雞鳴" },
  { value: "寅時 (03:00-05:00)", label: "寅時 (03:00 - 05:00) - 平旦" },
  { value: "卯時 (05:00-07:00)", label: "卯時 (05:00 - 07:00) - 日出" },
  { value: "辰時 (07:00-09:00)", label: "辰時 (07:00 - 09:00) - 食時" },
  { value: "巳時 (09:00-11:00)", label: "巳時 (09:00 - 11:00) - 隅中" },
  { value: "午時 (11:00-13:00)", label: "午時 (11:00 - 13:00) - 日中" },
  { value: "未時 (13:00-15:00)", label: "未時 (13:00 - 15:00) - 日昳" },
  { value: "申時 (15:00-17:00)", label: "申時 (15:00 - 17:00) - 晡時" },
  { value: "酉時 (17:00-19:00)", label: "酉時 (17:00 - 19:00) - 日入" },
  { value: "戌時 (19:00-21:00)", label: "戌時 (19:00 - 21:00) - 黃昏" },
  { value: "亥時 (21:00-23:00)", label: "亥時 (21:00 - 23:00) - 人定" },
];

const PRESETS = [
  {
    title: "✨ 開創型大亨 (範例)",
    request: {
      name: "林震南",
      birthDate: "1988-08-08",
      birthTime: "午時 (11:00-13:00)",
      gender: "男"
    }
  },
  {
    title: "🌸 藝術派才女 (範例)",
    request: {
      name: "蘇心語",
      birthDate: "1995-10-24",
      birthTime: "卯時 (05:00-07:00)",
      gender: "女"
    }
  },
  {
    title: "☯️ 哲思玄學家 (範例)",
    request: {
      name: "葉太玄",
      birthDate: "1991-03-21",
      birthTime: "子時 (23:00-01:00)",
      gender: "男"
    }
  }
];

export function FortuneForm({ onSubmit, isLoading }: FortuneFormProps) {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("1996-06-18");
  const [birthTime, setBirthTime] = useState("不清楚");
  const [gender, setGender] = useState("男");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePresetClick = (preset: typeof PRESETS[0]["request"]) => {
    setName(preset.name);
    setBirthDate(preset.birthDate);
    setBirthTime(preset.birthTime);
    setGender(preset.gender);
    setErrorMsg("");
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("請輸入您的姓名或暱稱，以便計算姓名學格局");
      return;
    }
    if (!birthDate) {
      setErrorMsg("請選擇您的出生日期");
      return;
    }
    setErrorMsg("");
    onSubmit({
      name: name.trim(),
      birthDate,
      birthTime,
      gender,
    });
  };

  return (
    <div className="bg-[#FAF8F5] rounded-2xl border border-[#E4DDD3] shadow-md p-6 md:p-8 space-y-6 text-[#2C2924]">
      {/* Title */}
      <div className="text-center">
        <span className="inline-block px-3 py-1 text-xs font-semibold text-[#AC3B2B] bg-[#FDF4F2] rounded-full border border-[#F5E2DE] mb-2 font-serif tracking-wider">
          命理小羅盤 • 終身運勢總覽
        </span>
        <h2 className="text-2xl font-serif font-bold text-[#2C2924] tracking-tight">
          推演天命乾坤
        </h2>
        <p className="text-xs text-[#7C7365] mt-1 max-w-sm mx-auto">
          依據姓名卦象配合生辰，融匯東方神數、生命靈數與太空能譜，助您破迷澄心。
        </p>
      </div>

      {/* Quick Presets */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-[#8E8271] tracking-wider uppercase font-serif">
          快速預設體驗 Preset Options：
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {PRESETS.map((p, idx) => (
            <button
              id={`preset_btn_${idx}`}
              key={idx}
              type="button"
              onClick={() => handlePresetClick(p.request)}
              disabled={isLoading}
              className="text-xs text-left py-2 px-3 rounded-lg border border-[#E9E3D8] bg-[#F5F2EC] text-[#5C554C] hover:border-[#AC3B2B] hover:bg-[#FAF8F5] transition-all font-serif font-medium whitespace-nowrap overflow-hidden text-ellipsis shadow-sm"
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-[#E4DDD3]" />

      {/* Main Form */}
      <form onSubmit={handleFormSubmit} className="space-y-4">
        {/* Name */}
        <div className="space-y-1">
          <label htmlFor="user_name_input" className="block text-sm font-semibold text-[#2C2924] flex items-center gap-2 font-serif">
            <User className="w-4 h-4 text-[#AC3B2B]" />
            姓名 / 暱稱 <span className="text-xs text-[#8E8271] font-sans font-normal">Name</span>
          </label>
          <input
            id="user_name_input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="請輸入您的真實姓名"
            disabled={isLoading}
            className="w-full bg-[#FCFAF7] border border-[#E4DDD3] rounded-lg px-4 py-3 text-[#2C2924] focus:border-[#AC3B2B] focus:ring-2 focus:ring-[#AC3B2B]/10 outline-none transition-all placeholder-[#A89E90] text-sm font-serif"
          />
        </div>

        {/* Birth Date */}
        <div className="space-y-1">
          <label htmlFor="user_birthdate_input" className="block text-sm font-semibold text-[#2C2924] flex items-center gap-2 font-serif">
            <Calendar className="w-4 h-4 text-[#AC3B2B]" />
            出生年月日 <span className="text-xs text-[#8E8271] font-sans font-normal font-serif">Date of Birth</span>
          </label>
          <input
            id="user_birthdate_input"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            disabled={isLoading}
            className="w-full bg-[#FCFAF7] border border-[#E4DDD3] rounded-lg px-4 py-3 text-[#2C2924] focus:border-[#AC3B2B] focus:ring-2 focus:ring-[#AC3B2B]/10 outline-none transition-all text-sm font-medium"
          />
        </div>

        {/* Birth Hour */}
        <div className="space-y-1">
          <label htmlFor="user_birthhour_select" className="block text-sm font-semibold text-[#2C2924] flex items-center gap-2 font-serif">
            <Clock className="w-4 h-4 text-[#AC3B2B]" />
            出生時辰 <span className="text-xs text-[#8E8271] font-sans font-normal">Birth Hour</span>
          </label>
          <select
            id="user_birthhour_select"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            disabled={isLoading}
            className="w-full bg-[#FCFAF7] border border-[#E4DDD3] rounded-lg px-4 py-3 text-[#2C2924] focus:border-[#AC3B2B] focus:ring-2 focus:ring-[#AC3B2B]/10 outline-none transition-all text-sm font-serif"
          >
            {CHINESE_HOURS.map((h) => (
              <option key={h.value} value={h.value} className="bg-[#FAF8F5]">
                {h.label}
              </option>
            ))}
          </select>
        </div>

        {/* Gender Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#2C2924] flex items-center gap-2 font-serif">
            <Smile className="w-4 h-4 text-[#AC3B2B]" />
            性別 <span className="text-xs text-[#8E8271] font-sans font-normal">Gender</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["男", "女", "不透露"].map((g) => (
              <button
                id={`gender_btn_${g}`}
                key={g}
                type="button"
                onClick={() => setGender(g)}
                disabled={isLoading}
                className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all font-serif ${
                  gender === g
                    ? "bg-[#AC3B2B]/5 text-[#AC3B2B] border-[#AC3B2B] ring-2 ring-[#AC3B2B]/10 font-bold"
                    : "bg-[#F5F2EC] text-[#5C554C] border-[#E4DDD3] hover:bg-[#FAF8F5]"
                }`}
              >
                {g === "男" ? "乾造 (男)" : g === "女" ? "坤造 (女)" : "其餘"}
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {errorMsg && (
          <p className="text-xs text-[#AC3B2B] bg-[#FDF4F2] p-2.5 rounded border border-[#F5E2DE] font-medium">
            ⚠️ {errorMsg}
          </p>
        )}

        {/* Submit Cinnabar Button */}
        <button
          id="summit_fortune_analysis_btn"
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#AC3B2B] hover:bg-[#8F2E20] text-white font-bold py-4 rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-[#DFD8CF] disabled:text-[#8E8271] disabled:cursor-not-allowed group mt-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span className="font-serif tracking-wider">正在叩問乾坤，凝神推盤中...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-white group-hover:scale-115 transition-transform" />
              <span className="font-serif tracking-widest text-sm">叩問玄機 • 啟動羅盤</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Bottom hint */}
      <div className="text-center text-[10px] text-[#A89E90] italic font-serif leading-relaxed">
        「命關天時，德格人道」<br />
        生辰演繹流年吉凶，僅作明心指路，修身行善方能萬流歸一。
      </div>
    </div>
  );
}
