import { FortuneRequest, FortuneResult } from "../types";

export async function analyzeDestinyWithKey(apiKey: string, req: FortuneRequest): Promise<FortuneResult> {
  const { name, birthDate, birthTime, gender } = req;
  const birthTimeString = birthTime || "未提供精確時間";

  const prompt = `您是一位精通東方與西方命理學的玄學與現代身心靈導師。
請針對以下客戶的個人資訊進行深度、全面且連貫的「命理羅盤綜合解析」：

【客戶個人資訊】
- 姓名：${name}
- 出生日期（太陽曆/西元）：${birthDate}
- 出生時間：${birthTimeString}
- 性別：${gender}

請運用您的玄學造詣，融合以下六大體系：
1. **八字（四柱命理）**：推算其年柱、月柱、日柱、時柱天干地支（若無具體時間請估算時柱或註明），分析日元五行與格局特徵。
2. **紫微斗數**：推算命宮主星特徵與星盤格局優勢。
3. **人類圖（Human Design）**：整合其星盤或出生能譜推算其類型（生產者/顯示生產者/顯示者/投射者/反映者）、人生角色、內在權威與策略。
4. **西方星座**：對應其太陽星座、星座象性（火土風水），提供星座守護星、幸運密碼。
5. **姓名學**：依據其姓名之繁體/簡體字進行筆畫數理推算或字義五行配置，提供天格、地格、人格、總格、外格等格局概述及五行相生相剋關係。
6. **生命靈數（Numerology）**：根據其出生年月日的數字加總，重複相加直至個位數，得到其主命數（1-9），並推算其前置的天賦數（例如：1995年10月24日 => 1+9+9+5+1+0+2+4 = 31 => 3+1 = 4，生命靈數為 4，天賦數為 3 與 1）。

另外提供：
- **天賦事業適合領域**：分析其適合的角色與產業，並給予具體的職涯建議。
- **大運流年**：推估其目前的大運發展階段，以及未來三年的特定流年運勢預測（以2026年、2027年、2028年為例）。
- **專屬開運與改善建議**：列出幸運方位、幸運配飾，以及融入日常生活的開運改善方案（身心靈、風水、或色彩配置）。

請務必以精準、精緻、充滿同理心與專業度之中文，將分析結果填寫至指定的 JSON 結構中。所有分析必須保持深度，拒絕敷衍的萬能套話。`;

  const systemInstruction = "你是一位資深的東方八字算命、紫微星盤、姓名學、西方占星、生命靈數與人類圖大師。精準嚴謹地根據用戶出生年月日、時間、姓名 and 性別，估算、推導和預測其各項命盤特質，包含精確計算其生命靈數與天賦數，並嚴格以 JSON 格式完整返回解析內容。不要輸出任何 Markdown 標記，純粹返回合法的 JSON 數據。";

  const responseMimeType = "application/json";
  const responseSchema = {
    type: "OBJECT",
    properties: {
      summary: {
        type: "STRING",
        description: "對該用戶命格格局的100字綜合總結，精闢點出其人生定位。"
      },
      baZi: {
        type: "OBJECT",
        properties: {
          pillars: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "天干地支四柱，例如 ['年柱 - 丙午', '月柱 - 辛丑', '日柱 - 己酉', '時柱 - 己巳']"
          },
          element: {
            type: "STRING",
            description: "日元五行（例如：己土，喜用神：金、水）"
          },
          rawAnalysis: {
            type: "STRING",
            description: "對其八字格局、用神忌神及性格長短板的深度解析短文。"
          }
        },
        required: ["pillars", "element", "rawAnalysis"]
      },
      ziWei: {
        type: "OBJECT",
        properties: {
          mainStars: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "命宮主星（例如：['紫微', '破軍'] 或 ['天同']，若無主星則寫 ['命無正星，對宮借星']）"
          },
          palaceStrength: {
            type: "STRING",
            description: "命宮宮位與星曜旺度特徵，如：『命宮在未，紫微破軍同宮，性格剛強有開創力』"
          },
          rawAnalysis: {
            type: "STRING",
            description: "紫微格局深度解析，分析其命宮、遷移宮或三方四正的互動特質。"
          }
        },
        required: ["mainStars", "palaceStrength", "rawAnalysis"]
      },
      humanDesign: {
        type: "OBJECT",
        properties: {
          type: {
            type: "STRING",
            description: "人類圖類型：顯示者 / 生產者 / 顯示生產者 / 投射者 / 反映者"
          },
          profile: {
            type: "STRING",
            description: "人生角色，如 '1/3', '3/5', '4/6', '2/4'"
          },
          authority: {
            type: "STRING",
            description: "內在權威，如 '情緒中心', '薦骨中心', '脾中心', '無內在權威'"
          },
          strategy: {
            type: "STRING",
            description: "行動策略，如 '等待回應', '告知後發起', '等待邀請', '經歷一個月亮週期'"
          },
          rawAnalysis: {
            type: "STRING",
            description: "人類圖能譜中心、通道、空白中心或定義的特徵解析。"
          }
        },
        required: ["type", "profile", "authority", "strategy", "rawAnalysis"]
      },
      zodiac: {
        type: "OBJECT",
        properties: {
          sign: {
            type: "STRING",
            description: "太陽星座，如 '雙子座'"
          },
          element: {
            type: "STRING",
            description: "星座象性：火象 / 土象 / 風象 / 水象"
          },
          luckyNumber: {
            type: "INTEGER",
            description: "年度專屬個人幸運數字"
          },
          luckyColor: {
            type: "STRING",
            description: "最適合調和能量的幸運色，如 '極光綠'"
          },
          rawAnalysis: {
            type: "STRING",
            description: "太陽、守護星與其能量運作特徵解析。"
          }
        },
        required: ["sign", "element", "luckyNumber", "luckyColor", "rawAnalysis"]
      },
      onomancy: {
        type: "OBJECT",
        properties: {
          strokeAnalysis: {
            type: "STRING",
            description: "繁簡體筆畫數理說明與天格、人格、地格、總格吉凶概況（姓名學）"
          },
          fiveElements: {
            type: "STRING",
            description: "三才五行配置（例如：土 - 金 - 水，相生助運）"
          },
          rawAnalysis: {
            type: "STRING",
            description: "姓名對個人能量、人際關係、社會成就的暗示與解析。"
          }
        },
        required: ["strokeAnalysis", "fiveElements", "rawAnalysis"]
      },
      numerology: {
        type: "OBJECT",
        properties: {
          lifePathNumber: {
            type: "INTEGER",
            description: "生命靈數主命數（1-9 之間的整數，依出生年月日相加直到個位數）"
          },
          talentNumbers: {
            type: "ARRAY",
            items: { type: "INTEGER" },
            description: "天賦數（相加至個位數前的最後兩個個位數字相加前的加數數字，或是組成主命數前的十位和個位）"
          },
          coreMeaning: {
            type: "STRING",
            description: "此生命靈數的核心精髓與能量特徵（例如：『4號建設數：穩定、規律與秩序感共振』）"
          },
          rawAnalysis: {
            type: "STRING",
            description: "對其生命靈數、天賦數，以及其天性格局、盲點、感情與事業影響的心理占數分析論述。"
          }
        },
        required: ["lifePathNumber", "talentNumbers", "coreMeaning", "rawAnalysis"]
      },
      career: {
        type: "OBJECT",
        properties: {
          suitableFields: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "適合的行業或職稱列表"
          },
          talentDescription: {
            type: "STRING",
            description: "核心天賦與競爭力分析"
          },
          careerAdvice: {
            type: "STRING",
            description: "職涯長期發展與突破建議"
          }
        },
        required: ["suitableFields", "talentDescription", "careerAdvice"]
      },
      destinyTrend: {
        type: "OBJECT",
        properties: {
          currentMajorCycle: {
            type: "STRING",
            description: "目前的大運走勢（例如：現階段逢食神生財大運，適合探索新興副業）"
          },
          yearlyProspects: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                year: { type: "STRING", description: "年份（如 2026 丙午年）" },
                trend: { type: "STRING", description: "流年運勢關鍵詞與趨勢預測（事業、財富、健康、感情）" }
              },
              required: ["year", "trend"]
            },
            description: "未來三年的具體流年運勢"
          }
        },
        required: ["currentMajorCycle", "yearlyProspects"]
      },
      remedies: {
        type: "OBJECT",
        properties: {
          luckyDirections: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "大吉方位（如 ['正北', '西南']）"
          },
          accessories: {
            type: "STRING",
            description: "避邪、增強磁場的專屬水晶 or 配飾建議"
          },
          dailyRemedy: {
            type: "STRING",
            description: "日常簡單可行的開運儀式或心態調適方案，具體、可行、充實"
          }
        },
        required: ["luckyDirections", "accessories", "dailyRemedy"]
      }
    },
    required: [
      "summary",
      "baZi",
      "ziWei",
      "humanDesign",
      "zodiac",
      "onomancy",
      "numerology",
      "career",
      "destinyTrend",
      "remedies"
    ]
  };

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ],
      systemInstruction: {
        parts: [
          {
            text: systemInstruction
          }
        ]
      },
      generationConfig: {
        responseMimeType: responseMimeType,
        responseSchema: responseSchema
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    let parsedErr;
    try {
      parsedErr = JSON.parse(errText);
    } catch {
      // ignore
    }

    const message = parsedErr?.error?.message || `HTTP ${response.status} Error`;
    throw new Error(`Gemini API 呼叫失敗: ${message}`);
  }

  const json = await response.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Gemini 回傳了空的解析內容，請重試。");
  }

  try {
    const parsedData = JSON.parse(text.trim());
    return parsedData as FortuneResult;
  } catch (err: any) {
    console.error("Failed to parse Gemini JSON:", text);
    throw new Error("Gemini 回傳的文本並非合法的命盤 JSON，請再試一次。");
  }
}
