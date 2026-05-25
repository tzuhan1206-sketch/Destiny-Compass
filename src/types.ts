export interface BaZiData {
  pillars: string[];
  element: string;
  rawAnalysis: string;
}

export interface ZiWeiData {
  mainStars: string[];
  palaceStrength: string;
  rawAnalysis: string;
}

export interface HumanDesignData {
  type: string;
  profile: string;
  authority: string;
  strategy: string;
  rawAnalysis: string;
}

export interface ZodiacData {
  sign: string;
  element: string;
  luckyNumber: number;
  luckyColor: string;
  rawAnalysis: string;
}

export interface OnomancyData {
  strokeAnalysis: string;
  fiveElements: string;
  rawAnalysis: string;
}

export interface CareerData {
  suitableFields: string[];
  talentDescription: string;
  careerAdvice: string;
}

export interface YearlyProspect {
  year: string;
  trend: string;
}

export interface DestinyTrendData {
  currentMajorCycle: string;
  yearlyProspects: YearlyProspect[];
}

export interface RemediesData {
  luckyDirections: string[];
  accessories: string;
  dailyRemedy: string;
}

export interface NumerologyData {
  lifePathNumber: number;
  talentNumbers: number[];
  coreMeaning: string;
  rawAnalysis: string;
}

export interface FortuneResult {
  summary: string;
  baZi: BaZiData;
  ziWei: ZiWeiData;
  humanDesign: HumanDesignData;
  zodiac: ZodiacData;
  onomancy: OnomancyData;
  career: CareerData;
  destinyTrend: DestinyTrendData;
  remedies: RemediesData;
  numerology: NumerologyData;
}

export interface FortuneRequest {
  name: string;
  birthDate: string;
  birthTime: string;
  gender: string;
}
