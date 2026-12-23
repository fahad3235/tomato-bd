"use strict";
/* Tomato BD core: data + pure calculators. Loadable in browser (window.TOMATO) and Node. */
const FACTS=[
{id:"totals",en:{t:"National crop: about 5.4 lakh tonnes",b:"BBS Yearbook of Agricultural Statistics 2025 puts the 2024-25 tomato crop at 538,693 tonnes (about 539,000 t) on about 77,000 acres (31,161 ha). Up from 469,000 t (2022-23) and 491,000 t (2023-24) on flat ~77,000 acres — growth from yield, not area. Farm-average yield ~7,000 kg/acre ≈ 17.3 t/ha ≈ 70 kg/decimal.",s:"Source: BBS Yearbook 2025 (checked 2026-12-23)."},
 bn:{t:"জাতীয় ফসল: প্রায় ৫.৪ লাখ টন",b:"বিবিএস বর্ষপঞ্জি ২০২৫ অনুযায়ী ২০২৪-২৫ মৌসুমে উৎপাদন ৫,৩৮,৬৯৩ টন, জমি প্রায় ৭৭,০০০ একর (৩১,১৬১ হেক্টর)। ২০২২-২৩-এ ৪,৬৯,০০০ ও ২০২৩-২৪-এ ৪,৯১,০০০ টন থেকে বেড়েছে একই জমিতে — বৃদ্ধি ফলন থেকে। খামার-গড় একরে প্রায় ৭,০০০ কেজি ≈ ১৭.৩ টন/হেক্টর ≈ শতাংশে ৭০ কেজি।",s:"উৎস: বিবিএস বর্ষপঞ্জি ২০২৫ (যাচাই ২০২৬-১২-২৩)।"}},
{id:"belt",en:{t:"Rajshahi leads; Godagari is the famous belt",b:"Rajshahi district ranked first in 2024-25 with 71,115 tonnes, 13.2% of the national crop. Godagari upazila on the Barind is the best-known tomato area and a processing-industry hub. Next came Chattogram (43,438 t), Mymensingh (32,032 t), Dinajpur (29,818 t) and Cumilla (28,139 t).",s:"Source: BBS district data 2024-25 (checked 2026-12-23)."},
 bn:{t:"রাজশাহী প্রথম; গোদাগাড়ী বিখ্যাত বলয়",b:"২০২৪-২৫-এ রাজশাহী প্রথম — ৭১,১১৫ টন (১৩.২%)। বরেন্দ্রের গোদাগাড়ী সবচেয়ে পরিচিত টমেটো এলাকা ও প্রক্রিয়াজাত শিল্পের কেন্দ্র। এরপর চট্টগ্রাম ৪৩,৪৩৮, ময়মনসিংহ ৩২,০৩২, দিনাজপুর ২৯,৮১৮, কুমিল্লা ২৮,১৩৯ টন।",s:"উৎস: বিবিএস জেলাভিত্তিক তথ্য ২০২৪-২৫ (যাচাই ২০২৬-১২-২৩)।"}},
{id:"season",en:{t:"Winter crop: sow Aug–Nov, harvest from December",b:"The BBS crop calendar puts tomato sowing/planting from mid-August to late November, with the first harvest from the beginning of December. Seed rate is 50–70 g per acre, giving about 6,000–8,000 seedlings per acre for transplanting. A Hathazari (Chattogram) trial in 2019-20 found 18 December transplanting best there, so local timing matters — ask your DAE office.",s:"Source: BBS crop calendar; Hathazari trial 2019-20 (checked 2026-12-23)."},
 bn:{t:"শীতের ফসল: আগস্ট–নভেম্বরে বপন, ডিসেম্বর থেকে তোলা",b:"বিবিএস ফসল-পঞ্জি: বপন/রোপণ মধ্য-আগস্ট থেকে নভেম্বরের শেষ, প্রথম তোলা ডিসেম্বরের শুরু থেকে। বীজ একরে ৫০–৭০ গ্রাম, চারা প্রায় ৬,০০০–৮,০০০/একর। হাটহাজারী ২০১৯-২০ পরীক্ষায় ১৮ ডিসেম্বর রোপণ সেরা ছিল — স্থানীয় সময় কৃষি অফিসে জিজ্ঞেস করুন।",s:"উৎস: বিবিএস ফসল-পঞ্জি; হাটহাজারী পরীক্ষা ২০১৯-২০ (যাচাই ২০২৬-১২-২৩)।"}},
{id:"yield-gap",en:{t:"Farm average vs research yields — a big gap",b:"The farm average is about 17.3 t/ha, but the BARC Fertilizer Recommendation Guide 2024 sets a winter-tomato yield goal of 75 ±7.5 t/ha. Research stations go higher: BARI Tomato-14 90–95 t/ha in rabi, -15 80–85, -16 71–80 (HRC BARI). Trials vary by site/season — potential, not a promise.",s:"Source: FRG 2024 (BARC); BSMRAU Digital Herbarium / HRC BARI table (checked 2026-12-23)."},
 bn:{t:"খামার-গড় বনাম গবেষণা ফলন — বড় ব্যবধান",b:"খামার-গড় প্রায় ১৭.৩ টন/হেক্টর, কিন্তু এফআরজি ২০২৪-এর শীতকালীন ফলন-লক্ষ্য ৭৫ ±৭.৫ টন/হেক্টর। গবেষণা-কেন্দ্রে আরও বেশি: রবিতে বারি-১৪ ৯০–৯৫, বারি-১৫ ৮০–৮৫, বারি-১৬ ৭১–৮০ টন/হেক্টর। পরীক্ষার ফল জায়গা/মৌসুমভেদে বদলায় — সম্ভাবনা, প্রতিশ্রুতি নয়।",s:"উৎস: এফআরজি ২০২৪ (বার্ক); বশেমুরকৃবি ডিজিটাল হারবেরিয়াম / এইচআরসি বারি তালিকা (যাচাই ২০২৬-১২-২৩)।"}},
{id:"price-swing",en:{t:"March glut, August scarcity",b:"BBS 2025 monthly retail averages swung from about Tk 18.28/kg in March, the tail of the winter glut, to about Tk 148.71/kg in August, when supply is off-season and import-dependent. Imports were 48,189 tonnes in 2024-25. These are 2025 monthly averages, not today's price — check your local market.",s:"Source: BBS 2025 monthly retail averages (checked 2026-12-23)."},
 bn:{t:"মার্চে প্রাচুর্য, আগস্টে ঘাটতি",b:"বিবিএস ২০২৫ মাসিক খুচরা গড়: মার্চে প্রায় ১৮.২৮ টাকা/কেজি (প্রাচুর্যের শেষ) থেকে আগস্টে প্রায় ১৪৮.৭১ টাকা/কেজি (মৌসুম-বহির্ভূত, আমদানিনির্ভর)। ২০২৪-২৫-এ আমদানি ৪৮,১৮৯ টন। এগুলো ২০২৫-এর গড়, আজকের দাম নয়।",s:"উৎস: বিবিএস ২০২৫ মাসিক খুচরা গড় (যাচাই ২০২৬-১২-২৩)।"}},
{id:"field-care",en:{t:"Drainage, stakes and the leaf-curl virus",b:"Tomato cannot tolerate waterlogging: BAMIS/DAE guidance is raised beds with drains. Indeterminate (tall, continuously fruiting) varieties are staked, commonly with bamboo. The major disease is tomato yellow leaf curl virus (TYLCV), spread by whitefly; in one SAU Dhaka trial BARI Tomato-16 showed the highest incidence, 91% at 60 days after transplanting. See the Problem helper tab.",s:"Source: BAMIS/DAE guidance; SAU Dhaka TYLCV trial (checked 2026-12-23)."},
 bn:{t:"নিষ্কাশন, মাচা/খুঁটি ও পাতা-কোঁকড়ানো ভাইরাস",b:"টমেটো জলাবদ্ধতা সহ্য করে না: উঁচু বেড ও নালা (বামিস/কৃষি সম্প্রসারণ)। লম্বা জাত বাঁশের খুঁটিতে বাঁধা হয়। প্রধান রোগ টিওয়াইএলসিভি, সাদা মাছি ছড়ায়; শেকৃবি পরীক্ষায় বারি-১৬-তে সংক্রমণ সর্বোচ্চ, রোপণের ৬০ দিনে ৯১%। সমস্যা-সহায়ক ট্যাব দেখুন।",s:"উৎস: বামিস/কৃষি সম্প্রসারণ নির্দেশনা; শেকৃবি ঢাকা টিওয়াইএলসিভি পরীক্ষা (যাচাই ২০২৬-১২-২৩)।"}},
{id:"nutrition",en:{t:"Nutrition: light, vitamin C and lycopene",b:"Typical reference values for raw tomato per 100 g: about 18 kcal, vitamin C about 14 mg, and lycopene about 2,573 micrograms — the red pigment tomato is famous for. Values vary by variety and ripeness; treat these as typical, not exact for your fruit.",s:"Source: typical reference values per 100 g raw (checked 2026-12-23)."},
 bn:{t:"পুষ্টি: হালকা, ভিটামিন সি ও লাইকোপেন",b:"প্রতি ১০০ গ্রাম কাঁচা টমেটো (সাধারণ রেফারেন্স): প্রায় ১৮ কিলোক্যালরি, ভিটামিন সি প্রায় ১৪ মিলিগ্রাম, লাইকোপেন প্রায় ২,৫৭৩ মাইক্রোগ্রাম। জাত/পাকাভেদে বদলায়।",s:"উৎস: প্রতি ১০০ গ্রাম কাঁচা টমেটোর সাধারণ রেফারেন্স মান (যাচাই ২০২৬-১২-২৩)।"}}
];
const TYPES=[
{id:"bari-11",group:"bari",en:{n:"BARI Tomato-11",d:"Small-fruit variety: in a Kotalipara (Gopalganj) trial 2019-20 fruit averaged about 10.85 g with about 143 fruits per plant and 51.67 t/ha. A current winter variety in FRG 2024. Trial figure, not a farm promise."},bn:{n:"বারি টমেটো-১১",d:"ছোট ফল: কোটালীপাড়া ২০১৯-২০ পরীক্ষায় ফল ~১০.৮৫ গ্রাম, গাছপ্রতি ~১৪৩ ফল, ৫১.৬৭ টন/হেক্টর। এফআরজি ২০২৪-এ বর্তমান শীতকালীন জাত। পরীক্ষার সংখ্যা, প্রতিশ্রুতি নয়।"}},
{id:"bari-14",group:"bari",en:{n:"BARI Tomato-14",d:"Large round red fruit, suited to late winter with a long harvest window. Research figures: 90–95 t/ha in rabi (HRC BARI table); 91.33 t/ha at Kotalipara 2019-20 (fruit ~78.5 g, ~34.9 fruits/plant, flowering ~40 days after transplanting); 38.55 t/ha at Hathazari 2019-20. Site/season change results a lot."},bn:{n:"বারি টমেটো-১৪",d:"বড় গোল লাল ফল, শেষ-শীতে উপযোগী, দীর্ঘ তোলার সময়। গবেষণা: রবিতে ৯০–৯৫ টন/হেক্টর; কোটালীপাড়া ২০১৯-২০-এ ৯১.৩৩ (ফল ~৭৮.৫ গ্রাম, গাছপ্রতি ~৩৪.৯ ফল); হাটহাজারীতে ৩৮.৫৫ টন/হেক্টর। জায়গা/মৌসুমে ফল বদলায়।"}},
{id:"bari-15",group:"bari",en:{n:"BARI Tomato-15",d:"Oval fruit with thick skin and good shelf life, reported TYLCV tolerant. Research figures: 80–85 t/ha (HRC BARI table); 61.67 t/ha at Kotalipara 2019-20. Current winter variety in FRG 2024."},bn:{n:"বারি টমেটো-১৫",d:"ডিম্বাকার ফল, পুরু খোসা, ভালো সংরক্ষণকাল, টিওয়াইএলসিভি সহনশীল বলে প্রতিবেদিত। গবেষণা: ৮০–৮৫ টন/হেক্টর; কোটালীপাড়া ২০১৯-২০-এ ৬১.৬৭। এফআরজি ২০২৪-এ বর্তমান জাত।"}},
{id:"bari-16",group:"bari",en:{n:"BARI Tomato-16",d:"Research figure 71–80 t/ha (HRC BARI table), a current winter variety in FRG 2024 — but handle with care: in an SAU Dhaka trial it showed the highest TYLCV incidence, 91% at 60 days after transplanting. Ask DAE about local virus pressure before choosing it."},bn:{n:"বারি টমেটো-১৬",d:"গবেষণা: ৭১–৮০ টন/হেক্টর, এফআরজি ২০২৪-এ বর্তমান জাত — তবে শেকৃবি পরীক্ষায় টিওয়াইএলসিভি সংক্রমণ সর্বোচ্চ ছিল (৬০ দিনে ৯১%)। বাছাইয়ের আগে কৃষি অফিসে জিজ্ঞেস করুন।"}},
{id:"bari-19",group:"bari",en:{n:"BARI Tomato-19",d:"Current winter variety in FRG 2024. In a 2022-23 university trial it was the earliest and highest yielding at 85.03 t/ha (trial result, summarised by Agro News Today). Farm results will differ."},bn:{n:"বারি টমেটো-১৯",d:"এফআরজি ২০২৪-এ বর্তমান জাত। ২০২২-২৩ বিশ্ববিদ্যালয় পরীক্ষায় আগাম ও সর্বোচ্চ ৮৫.০৩ টন/হেক্টর (পরীক্ষার ফল)। খামারে ভিন্ন হবে।"}},
{id:"bari-5",group:"bari",en:{n:"BARI Tomato-5",d:"Older BARI variety noted for big fruit: in the SAU Dhaka trial it had the largest fruit, 181.3 g, and 4.10 kg per plant. Not in the FRG 2024 current winter list (BARI Tomato-11, 14–21), so check seed availability with BARI/DAE."},bn:{n:"বারি টমেটো-৫",d:"বড় ফলের পুরনো জাত: শেকৃবি পরীক্ষায় ফল ১৮১.৩ গ্রাম, গাছপ্রতি ৪.১০ কেজি। এফআরজি ২০২৪-এর বর্তমান তালিকায় নেই — বীজ বারি/কৃষি অফিসে যাচাই করুন।"}},
{id:"binatomato",group:"other",en:{n:"Binatomato series (BINA)",d:"BINA's Binatomato-5 to Binatomato-12 are listed among current winter varieties in FRG 2024. No per-variety numbers invented here — see BINA/BARI/DAE for current seed advice."},bn:{n:"বিনাটমেটো সিরিজ (বিনা)",d:"বিনাটমেটো-৫ থেকে -১২ এফআরজি ২০২৪-এ বর্তমান শীতকালীন তালিকায় আছে। জাতভিত্তিক সংখ্যা বানানো হয়নি — বীজ পরামর্শে বিনা/বারি/কৃষি অফিস দেখুন।"}},
{id:"khattabegun",group:"other",en:{n:"Khattabegun (local)",d:"A local variety, included in the Hathazari (Chattogram) 2019-20 trial alongside BARI varieties. Farmers save local seed; see BARI/DAE for advice. Marglobe/Roma appear in older trials."},bn:{n:"খাট্টাবেগুন (স্থানীয়)",d:"স্থানীয় জাত, হাটহাজারী ২০১৯-২০ পরীক্ষায় ছিল। বীজ কৃষকরা সংরক্ষণ করেন; পরামর্শে বারি/কৃষি অফিস দেখুন। মার্গলোব/রোমাও পুরনো পরীক্ষায় আছে।"}}
];
const CLUES=[
{id:"curl",en:"Leaves curl upward, yellowing at the edges",bn:"পাতা উপরের দিকে কোঁকড়ায়, কিনারা হলুদ হয়"},
{id:"stunt",en:"Plants stunted, new leaves small",bn:"গাছ বামন হয়ে যায়, নতুন পাতা ছোট"},
{id:"whitefly",en:"Many tiny white insects under the leaves",bn:"পাতার নিচে অনেক ছোট সাদা পোকা"},
{id:"wilt-wet",en:"Sudden wilting even though the soil is wet",bn:"মাটি ভেজা থাকলেও হঠাৎ ঢলে পড়ে"},
{id:"stem-ooze",en:"Cut stem is brown inside / milky ooze in water",bn:"কাটা কাণ্ডের ভিতর বাদামি / পানিতে দুধের মতো নিঃসরণ"},
{id:"fruit-holes",en:"Holes in fruit with droppings (frass)",bn:"ফলে ছিদ্র ও পোকার মল"},
{id:"dark-bottom",en:"Dark sunken patch at the blossom (bottom) end of fruit",bn:"ফলের নিচের (ফুলের) প্রান্তে কালো ডোবা দাগ"},
{id:"uneven-water",en:"Irregular watering — dry spells then heavy water",bn:"অনিয়মিত সেচ — শুকনো সময়ের পর বেশি পানি"},
{id:"leaf-blotch",en:"Dark water-soaked patches on leaves in cool wet weather",bn:"ঠান্ডা ভেজা আবহাওয়ায় পাতায় গাঢ় পানি-ভেজা দাগ"},
{id:"white-growth",en:"White downy growth under the leaves",bn:"পাতার নিচে সাদা তুলোর মতো আবরণ"},
{id:"fruit-rot",en:"Fruit rotting quickly in wet weather",bn:"ভেজা আবহাওয়ায় ফল দ্রুত পচে যায়"},
{id:"seedling-collapse",en:"Seedlings collapse at the soil line",bn:"চারা মাটির রেখায় ভেঙে পড়ে"}
];
const PROBLEMS=[
{id:"tylcv",weights:{curl:3,stunt:2,whitefly:2},en:{n:"Tomato yellow leaf curl virus (TYLCV)",d:"A major disease, spread by whitefly. Remove badly infected plants early, control whitefly (netting/traps, hygiene), avoid old infected fields nearby, prefer tolerant varieties (BARI Tomato-15 reported tolerant). No spray cures a virus — confirm with DAE."},bn:{n:"টমেটো ইয়েলো লিফ কার্ল ভাইরাস (টিওয়াইএলসিভি)",d:"প্রধান রোগ, সাদা মাছি ছড়ায়। আক্রান্ত গাছ তুলে ধ্বংস করুন, জাল/ফাঁদে সাদা মাছি নিয়ন্ত্রণ করুন, পুরনো আক্রান্ত মাঠের পাশে লাগাবেন না, পরের মৌসুমে সহনশীল জাত (বারি-১৫) নিন। স্প্রেতে ভাইরাস সারে না — কৃষি অফিসে নিশ্চিত করুন।"}},
{id:"bacterial-wilt",weights:{"wilt-wet":3,"stem-ooze":3},en:{n:"Bacterial wilt",d:"Soil-borne bacteria block the stem's water flow. Pull wilted plants with roots and destroy away from the field, don't move infected soil/water, rotate away from tomato/potato/brinjal, raised beds, ask DAE/BARI about resistant varieties/grafted seedlings."},bn:{n:"ব্যাকটেরিয়াল উইল্ট (ঢলে পড়া)",d:"মাটিবাহিত ব্যাকটেরিয়া পানি চলাচল বন্ধ করে। ঢলে পড়া গাছ শিকড়সহ তুলে ধ্বংস করুন, আক্রান্ত মাটি/পানি সরাবেন না, ফসল আবর্তন ও উঁচু বেড করুন, প্রতিরোধী জাত/গ্রাফটেড চারা কৃষি অফিসে জিজ্ঞেস করুন।"}},
{id:"fruit-borer",weights:{"fruit-holes":3},en:{n:"Fruit borer",d:"Caterpillars bore into fruit. General steps: pick and destroy bored fruit regularly, use pheromone traps for monitoring where available, keep the field clean of old fruit, and talk to DAE about IPM options and timing. This app gives no pesticide dosage advice."},bn:{n:"ফল ছিদ্রকারী পোকা",d:"শুঁয়োপোকা ফলে ছিদ্র করে। ছিদ্রযুক্ত ফল তুলে ধ্বংস করুন, ফেরোমোন ফাঁদে পর্যবেক্ষণ করুন, মাঠ পরিষ্কার রাখুন, আইপিএম নিয়ে কৃষি অফিসে কথা বলুন। মাত্রার পরামর্শ নেই।"}},
{id:"blossom-end-rot",weights:{"dark-bottom":3,"uneven-water":2},en:{n:"Blossom-end rot",d:"Usually a calcium-uptake problem driven by uneven watering, not an infection. General steps: water evenly and regularly, mulch to hold soil moisture, avoid root damage and waterlogging, and remove affected fruit. If it persists, ask DAE about soil testing before adding anything."},bn:{n:"ব্লসম-এন্ড রট (ফলের নিচ পচা)",d:"অনিয়মিত সেচজনিত ক্যালসিয়াম সমস্যা, সংক্রমণ নয়। সমান নিয়মিত সেচ, মালচ, জলাবদ্ধতা এড়ানো, আক্রান্ত ফল সরানো। চলতে থাকলে মাটি পরীক্ষা কৃষি অফিসে জিজ্ঞেস করুন।"}},
{id:"late-blight",weights:{"leaf-blotch":3,"white-growth":3,"fruit-rot":2},en:{n:"Late blight",d:"A fast disease in cool, wet, foggy weather. General steps: improve airflow (spacing, staking, pruning lower leaves), avoid wetting leaves when watering, remove infected leaves/plants in a bag, and act fast with DAE advice — it can destroy a field in days. No dosage advice here."},bn:{n:"লেট ব্লাইট (নাবি ধসা)",d:"ঠান্ডা ভেজা কুয়াশায় দ্রুত ছড়ায়। বায়ু চলাচল বাড়ান, পাতা ভেজাবেন না, আক্রান্ত অংশ ব্যাগে সরান, কৃষি অফিসের পরামর্শে দ্রুত ব্যবস্থা নিন। মাত্রার পরামর্শ নেই।"}},
{id:"damping-off",weights:{"seedling-collapse":3},en:{n:"Damping-off (seedbed)",d:"Seedlings rot at the soil line, often in wet, crowded seedbeds. General steps: use a raised, well-drained seedbed, sow thinly, water gently and not excessively, remove collapsed seedlings with surrounding soil, and use clean seedbed soil next time."},bn:{n:"ড্যাম্পিং-অফ (বীজতলা)",d:"চারা মাটির রেখায় পচে, ভেজা ঘন বীজতলায়। উঁচু নিষ্কাশনযুক্ত বীজতলা, পাতলা বপন, হালকা সেচ, আক্রান্ত চারা মাটিসহ সরান।"}}
];
const BENCH={farm:{low:17.3,high:17.3},frg:{low:67.5,high:82.5},research:{low:90,high:95}};
const UNITS={decimal:0.00404686,acre:0.404686,hectare:1};
const QUIZ=[
{answer:1,en:{q:"Bangladesh's 2024-25 tomato production (BBS) was about…",o:["54,000 t","539,000 t","5.4 million t","54 million t"],why:"538,693 t on about 77,000 acres (BBS Yearbook 2025)."},bn:{q:"বাংলাদেশের ২০২৪-২৫ টমেটো উৎপাদন (বিবিএস) ছিল প্রায়…",o:["৫৪,০০০ টন","৫,৩৯,০০০ টন","৫৪ লাখ টন","৫.৪ কোটি টন"],why:"প্রায় ৭৭,০০০ একরে ৫,৩৮,৬৯৩ টন (বিবিএস বর্ষপঞ্জি ২০২৫)।"}},
{answer:2,en:{q:"The top tomato district in 2024-25 was…",o:["Cumilla","Dinajpur","Rajshahi","Chattogram"],why:"Rajshahi 71,115 t, 13.2% of the national crop; Godagari is its famous belt."},bn:{q:"২০২৪-২৫ সালে শীর্ষ টমেটো জেলা ছিল…",o:["কুমিল্লা","দিনাজপুর","রাজশাহী","চট্টগ্রাম"],why:"রাজশাহী ৭১,১১৫ টন, জাতীয় ফসলের ১৩.২%; গোদাগাড়ী এর বিখ্যাত বলয়।"}},
{answer:0,en:{q:"National farm-average tomato yield is about…",o:["17.3 t/ha","75 t/ha","95 t/ha","170 t/ha"],why:"About 7,000 kg/acre ≈ 17.3 t/ha; 75 is the FRG goal, 90–95 research plots."},bn:{q:"জাতীয় খামার-গড় টমেটো ফলন প্রায়…",o:["১৭.৩ টন/হেক্টর","৭৫ টন/হেক্টর","৯৫ টন/হেক্টর","১৭০ টন/হেক্টর"],why:"একরে প্রায় ৭,০০০ কেজি ≈ ১৭.৩ টন/হেক্টর; ৭৫ এফআরজি লক্ষ্য, ৯০–৯৫ গবেষণা প্লট।"}},
{answer:3,en:{q:"TYLCV (leaf curl virus) is spread by…",o:["Rain","Bees","Soil only","Whitefly"],why:"Tomato yellow leaf curl virus is whitefly-transmitted."},bn:{q:"টিওয়াইএলসিভি (পাতা-কোঁকড়ানো ভাইরাস) ছড়ায়…",o:["বৃষ্টি","মৌমাছি","শুধু মাটি","সাদা মাছি"],why:"টমেটো ইয়েলো লিফ কার্ল ভাইরাস সাদা মাছিবাহিত।"}},
{answer:1,en:{q:"BBS monthly retail tomato price was highest in 2025 in…",o:["March, ~Tk 18/kg","August, ~Tk 149/kg","December, ~Tk 5/kg","It never changes"],why:"March glut ~Tk 18.28/kg vs August off-season ~Tk 148.71/kg (2025 averages)."},bn:{q:"২০২৫ সালে বিবিএস মাসিক খুচরা টমেটোর দাম সবচেয়ে বেশি ছিল…",o:["মার্চে, ~১৮ টাকা/কেজি","আগস্টে, ~১৪৯ টাকা/কেজি","ডিসেম্বরে, ~৫ টাকা/কেজি","কখনো বদলায় না"],why:"মার্চের প্রাচুর্য ~১৮.২৮ টাকা/কেজি বনাম আগস্টের মৌসুম-বহির্ভূত ~১৪৮.৭১ টাকা/কেজি (২০২৫ গড়)।"}},
{answer:2,en:{q:"Seed needed per acre is about…",o:["5–7 kg","500–700 g","50–70 g","5–7 g"],why:"50–70 g/acre, for about 6,000–8,000 seedlings per acre."},bn:{q:"একরে বীজ লাগে প্রায়…",o:["৫–৭ কেজি","৫০০–৭০০ গ্রাম","৫০–৭০ গ্রাম","৫–৭ গ্রাম"],why:"একরে ৫০–৭০ গ্রাম, প্রায় ৬,০০০–৮,০০০ চারার জন্য।"}},
{answer:0,en:{q:"Tomato fields must avoid…",o:["Waterlogging","Sunlight","Raised beds","Staking"],why:"Tomato cannot tolerate waterlogging — raised beds with drains (BAMIS/DAE)."},bn:{q:"টমেটো মাঠে অবশ্যই এড়াতে হবে…",o:["জলাবদ্ধতা","সূর্যের আলো","উঁচু বেড","খুঁটি দেওয়া"],why:"টমেটো জলাবদ্ধতা সহ্য করে না — নালাসহ উঁচু বেড (বামিস/কৃষি সম্প্রসারণ)।"}},
{answer:3,en:{q:"The red pigment tomato is famous for is…",o:["Chlorophyll","Melanin","Curcumin","Lycopene"],why:"About 2,573 µg lycopene per 100 g raw (typical reference value)."},bn:{q:"যে লাল রঞ্জকের জন্য টমেটো বিখ্যাত তা হলো…",o:["ক্লোরোফিল","মেলানিন","কারকিউমিন","লাইকোপেন"],why:"প্রতি ১০০ গ্রাম কাঁচা টমেটোতে প্রায় ২,৫৭৩ মাইক্রোগ্রাম লাইকোপেন (সাধারণ রেফারেন্স মান)।"}}
];
function bnNum(v){return String(v).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
const bad=(v,lo,hi)=>typeof v!=="number"||!isFinite(v)||v<lo||v>hi;
function yieldCalc(area,unit,bench,priceKg){area=Number(area);priceKg=priceKg===undefined||priceKg===""?0:Number(priceKg);
 const u=UNITS[unit],b=BENCH[bench];
 if(!u||!b||bad(area,0.01,1000000)||bad(priceKg,0,100000))return{error:"range"};
 const ha=area*u,kgLow=Math.round(ha*b.low*1000),kgHigh=Math.round(ha*b.high*1000);
 return{ha:Math.round(ha*10000)/10000,kgLow,kgHigh,
  kgPerDecimal:Math.round(kgLow/(ha/UNITS.decimal)),
  valueLow:Math.round(kgLow*priceKg),valueHigh:Math.round(kgHigh*priceKg)};}
function seedCalc(decimal){decimal=Number(decimal);
 if(bad(decimal,0.1,1000000))return{error:"range"};
 const acres=decimal/100;
 return{acres:Math.round(acres*100)/100,seedLowG:Math.round(acres*50),seedHighG:Math.round(acres*70),
  seedlingsLow:Math.round(acres*6000),seedlingsHigh:Math.round(acres*8000)};}
function nutritionCalc(grams){grams=Number(grams);if(bad(grams,1,5000))return{error:"range"};
 const f=grams/100;
 return{kcal:Math.round(18*f),vitC:Math.round(14*f*10)/10,lycopene:Math.round(2573*f)};}
function diagnose(clueIds){if(!Array.isArray(clueIds)||!clueIds.length)return{error:"none"};
 if(clueIds.some(c=>!CLUES.some(x=>x.id===c)))return{error:"clue"};
 const ranked=PROBLEMS.map(p=>{let score=0,max=0;
  for(const[k,w]of Object.entries(p.weights)){max+=w;if(clueIds.includes(k))score+=w;}
  return{id:p.id,score,pct:max?Math.round(score/max*100):0};})
  .filter(r=>r.score>0).sort((a,b)=>b.score-a.score||b.pct-a.pct);
 return{ranked};}
const KINDS=["buy","sow","harvest","sell"];
const FORMS=[...TYPES.map(t=>t.id),"other"];
function validateLog(e,today){if(!e||typeof e!=="object")return"entry";
 if(!KINDS.includes(e.kind))return"kind";if(!FORMS.includes(e.form))return"form";
 if(bad(Number(e.grams),1,10000000))return"grams";if(bad(Number(e.tk),0,100000000))return"tk";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")||isNaN(Date.parse(e.date)))return"date";
 if(e.date>today)return"future";return null;}
function totals(log){const t={count:log.length,buy:0,sow:0,harvest:0,sell:0,spent:0,earned:0};
 for(const e of log){if(KINDS.includes(e.kind))t[e.kind]+=Number(e.grams)||0;
  if(e.kind==="buy")t.spent+=Number(e.tk)||0;if(e.kind==="sell")t.earned+=Number(e.tk)||0;}
 return t;}
function validateImport(o,today){if(!o||typeof o!=="object")return"object";
 if(o.app!=="tomato-bd")return"app";if(o.version!==1)return"version";
 if(!Array.isArray(o.log)||o.log.length>5000)return"log";
 for(const e of o.log){const v=validateLog(e,today);if(v)return v;}
 if(o.favs!==undefined&&(!Array.isArray(o.favs)||o.favs.some(f=>!TYPES.some(t=>t.id===f))))return"favs";
 if(o.best!==undefined&&bad(Number(o.best),0,QUIZ.length))return"best";return null;}
const API={FACTS,TYPES,CLUES,PROBLEMS,BENCH,UNITS,QUIZ,bnNum,yieldCalc,seedCalc,nutritionCalc,diagnose,validateLog,totals,validateImport};
if(typeof module!=="undefined"&&module.exports)module.exports=API;
if(typeof window!=="undefined")window.TOMATO=API;
