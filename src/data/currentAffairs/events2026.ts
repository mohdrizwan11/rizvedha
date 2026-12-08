export type CurrentAffairEvent = {
  id: string;
  category: string;
  date: string;
  importance: string;
  title: string;
  summary: string;
  examAngle: string;
  keyFacts: [string, string][];
};

export const CA_CATEGORIES = [
  { id: "all", label: "All Events" },
  { id: "budget-economy", label: "Budget & Economy" },
  { id: "awards", label: "Nobel & Padma 2026" },
  { id: "space-defence", label: "ISRO & Science" },
  { id: "summits", label: "Summits & Polity" },
  { id: "sports", label: "Sports & Vision 2036" },
];

export const CA_EVENTS: CurrentAffairEvent[] = [
  {
    id: "ca-budget-2026-numbers",
    category: "budget-economy",
    date: "Feb 2026",
    importance: "MUST-KNOW",
    title: "Union Budget 2026–27: Key Fiscal Targets & Capex",
    summary:
      "Finance Minister Nirmala Sitharaman presented Union Budget 2026–27 with total expenditure estimated at ₹53.47 lakh crore (+7.7%) and public capital expenditure raised to ₹12.2 lakh crore.",
    examAngle:
      "Fiscal Deficit target is 4.3% of GDP for FY 2026–27; Nominal GDP growth projected at 10%.",
    keyFacts: [
      ["Total Expenditure", "₹53.47 lakh crore"],
      ["Public Capex Outlay", "₹12.2 lakh crore (up from ₹11.2L Cr)"],
      ["Fiscal Deficit Target", "4.3% of GDP"],
      ["Nominal GDP Growth", "10% projected"],
    ],
  },
  {
    id: "ca-income-tax-act-2025",
    category: "budget-economy",
    date: "Apr 1, 2026",
    importance: "HIGH YIELD",
    title: "New Income Tax Act, 2025 Replaces 1961 Act",
    summary:
      "The Income Tax Act, 1961 was replaced by the simplified Income Tax Act, 2025 effective April 1, 2026, introducing cleaner tax-year vs assessment-year rules.",
    examAngle:
      "Direct tax slabs remained unchanged; revised ITR deadline extended to March 31; STT hiked on Futures (0.05%) & Options (0.15%).",
    keyFacts: [
      ["Effective Date", "April 1, 2026"],
      ["Replaced Law", "Income Tax Act, 1961"],
      ["LRS TCS (Edu/Med)", "Reduced from 5% to 2%"],
      ["Cancer Drugs Relief", "17 critical cancer drugs BCD-exempt"],
    ],
  },
  {
    id: "ca-budget-schemes-2026",
    category: "budget-economy",
    date: "2026–27",
    importance: "HIGH YIELD",
    title: "Biopharma SHAKTI, MSME Fund & 7 High-Speed Rail Corridors",
    summary:
      "Budget 2026–27 launched Biopharma SHAKTI (₹10,000 Cr over 5 yrs) for biologics/biosimilars, a ₹10,000 Cr MSME Growth Fund, ISM 2.0, and 7 high-speed rail corridors.",
    examAngle:
      "200 legacy industrial clusters to be revived; global cloud data-centre tax holiday granted until 2047.",
    keyFacts: [
      ["Biopharma SHAKTI", "₹10,000 crore (5 years)"],
      ["MSME Growth Fund", "₹10,000 crore"],
      ["Rail Infrastructure", "7 High-Speed Rail Corridors"],
      ["Cloud Tax Holiday", "Until 2047 for India-based data centres"],
    ],
  },
  {
    id: "ca-nobel-2026",
    category: "awards",
    date: "Oct 2026",
    importance: "MUST-KNOW",
    title: "2026 Nobel Prize Winners (Complete 6-Category List)",
    summary:
      "The 2026 Nobel Prizes honoured breakthroughs in IceCube neutrino astrophysics, asymmetric autocatalysis, optogenetics, classical-dialogue literature, international law, and macro stabilisation.",
    examAngle:
      "Physics: Francis Halzen | Peace: Navi Pillay | Literature: Anne Carson | Economics: Robert E. Hall & Michael Woodford.",
    keyFacts: [
      ["Physics (2026)", "Francis Halzen (IceCube Neutrino Observatory)"],
      ["Chemistry (2026)", "Henri B. Kagan & Kenso Soai (Asymmetric autocatalysis)"],
      ["Medicine (2026)", "Karl Deisseroth, Peter Hegemann & Georg Nagel (Optogenetics)"],
      ["Literature (2026)", "Anne Carson"],
      ["Peace (2026)", "Navi Pillay (International law & peace)"],
      ["Economics (2026)", "Robert E. Hall & Michael Woodford"],
    ],
  },
  {
    id: "ca-nobel-2025",
    category: "awards",
    date: "Oct 2025",
    importance: "EXAM RECAP",
    title: "2025 Nobel Prize Winners (Quick Recap)",
    summary:
      "SSC exams frequently ask the preceding year Nobel winners alongside current year laureates.",
    examAngle:
      "2025 Peace: María Corina Machado (Venezuela) | Chemistry: Kitagawa, Robson & Yaghi (MOFs) | Economics: Mokyr, Aghion & Howitt.",
    keyFacts: [
      ["Physics (2025)", "John Clarke, Michel H. Devoret, John M. Martinis (Quantum tunnelling)"],
      ["Chemistry (2025)", "Susumu Kitagawa, Richard Robson, Omar M. Yaghi (Metal-Organic Frameworks)"],
      ["Medicine (2025)", "Mary E. Brunkow, Fred Ramsdell, Shimon Sakaguchi (Immune tolerance)"],
      ["Literature (2025)", "László Krasznahorkai"],
      ["Peace (2025)", "María Corina Machado"],
      ["Economics (2025)", "Joel Mokyr, Philippe Aghion, Peter Howitt"],
    ],
  },
  {
    id: "ca-padma-2026",
    category: "awards",
    date: "Jan 2026",
    importance: "MUST-KNOW",
    title: "Padma Awards 2026: 131 Civilian Honours Announced",
    summary:
      "The Government of India announced 131 Padma Awards for 2026: 5 Padma Vibhushan, 13 Padma Bhushan, and 113 Padma Shri, including 19 women and 16 posthumous awardees.",
    examAngle:
      "Exact split (5 + 13 + 113 = 131) and notable recipients (Mammootty, Alka Yagnik, R. Madhavan, Rohit Sharma, Pravin Kumar).",
    keyFacts: [
      ["Total Awards", "131 (5 Vibhushan, 13 Bhushan, 113 Shri)"],
      ["Women / Posthumous", "19 Women · 16 Posthumous"],
      ["Sports Recipients", "Rohit Sharma (Cricket), Pravin Kumar (Para-athletics)"],
      ["Arts & Cinema", "Mammootty, Alka Yagnik, R. Madhavan"],
    ],
  },
  {
    id: "ca-isro-gslv-2026",
    category: "space-defence",
    date: "Sep–Oct 2026",
    importance: "MUST-KNOW",
    title: "ISRO 2026: GSLV-F17 (EOS-05) & GSLV-F18 (NVS-03)",
    summary:
      "ISRO executed two major geosynchronous launches in late 2026: GSLV-F17 placed EOS-05 (GISAT-1A) imaging satellite on Sep 4, 2026, and GSLV-F18 launched NVS-03 on Oct 30, 2026 to strengthen NavIC.",
    examAngle:
      "EOS-05 = GISAT-1A (GSLV-F17); NVS-03 = NavIC regional navigation replenishment (GSLV-F18); Gaganyaan airdrop validations.",
    keyFacts: [
      ["GSLV-F17 (Sep 4, 2026)", "EOS-05 (GISAT-1A) Earth Imaging Satellite"],
      ["GSLV-F18 (Oct 30, 2026)", "NVS-03 (NavIC Navigation Constellation)"],
      ["Gaganyaan 2026", "Parachute airdrop & crew module checkout milestones"],
      ["Propulsion", "CE-20 cryogenic restart & semi-cryogenic trials"],
    ],
  },
  {
    id: "ca-summits-india-2026",
    category: "summits",
    date: "2026",
    importance: "MUST-KNOW",
    title: "Major International Summits Hosted by India in 2026",
    summary:
      "India hosted the 18th BRICS Summit (New Delhi Declaration), the India AI Impact Summit at Bharat Mandapam, and the 11th Raisina Dialogue.",
    examAngle:
      "18th BRICS theme: 'Building for Resilience, Innovation, Cooperation and Sustainability'; Raisina 11th chief guest: Finland President Alexander Stubb.",
    keyFacts: [
      ["18th BRICS Summit", "New Delhi · New Delhi Declaration adopted"],
      ["India AI Impact Summit", "Bharat Mandapam · Pillars: People, Planet, Progress"],
      ["11th Raisina Dialogue", "Theme: 'Saṁskāra' · Chief Guest: Alexander Stubb (Finland)"],
      ["Diplomatic Focus", "Global South & AI Governance"],
    ],
  },
  {
    id: "ca-sports-2026",
    category: "sports",
    date: "May–Aug 2026",
    importance: "HIGH YIELD",
    title: "Sport India Expo 'Vision 2036' & Sports Summits 2026",
    summary:
      "New Delhi hosted Sport India Expo & Awards (Aug 2026) under 'Vision 2036: Powering India's Rise as a Global Sporting Superpower', alongside the 3rd Indian Sports Summit in Bengaluru.",
    examAngle:
      "Vision 2036 aligns with India's Olympic hosting ambition; 3rd Indian Sports Summit held in Bengaluru (May 2026).",
    keyFacts: [
      ["Sport India Expo (Aug 2026)", "Bharat Mandapam, New Delhi · Theme: Vision 2036"],
      ["3rd Indian Sports Summit", "Bengaluru (May 2026) · RCB Innovation Lab"],
      ["Mass Participation Summit", "Mumbai (July 2026) · Fitness & Sports Tech"],
    ],
  },
];

export const CA_ONE_LINERS: { q: string; a: string }[] = [
  { q: "Which Act replaced the Income Tax Act, 1961 from April 1, 2026?", a: "Income Tax Act, 2025" },
  { q: "What is the Fiscal Deficit target for FY 2026–27 in the Union Budget?", a: "4.3% of GDP" },
  { q: "What is the Public Capex outlay in Union Budget 2026–27?", a: "₹12.2 lakh crore" },
  { q: "Who won the 2026 Nobel Peace Prize?", a: "Navi Pillay (for international law & peace)" },
  { q: "Who won the 2026 Nobel Prize in Physics?", a: "Francis Halzen (IceCube Neutrino Observatory)" },
  { q: "Who won the 2026 Nobel Prize in Literature?", a: "Anne Carson" },
  { q: "How many total Padma Awards were announced in 2026?", a: "131 (5 Vibhushan, 13 Bhushan, 113 Shri)" },
  { q: "Which satellite was launched by ISRO GSLV-F18 on Oct 30, 2026?", a: "NVS-03 (for NavIC navigation)" },
  { q: "Which satellite was launched by ISRO GSLV-F17 on Sep 4, 2026?", a: "EOS-05 (GISAT-1A)" },
  { q: "Who was the Chief Guest at the 11th Raisina Dialogue in New Delhi (2026)?", a: "Alexander Stubb (President of Finland)" },
  { q: "What was the theme of the 18th BRICS Summit hosted by India in 2026?", a: "Building for Resilience, Innovation, Cooperation and Sustainability" },
  { q: "What is the outlay of the Biopharma SHAKTI scheme announced in Budget 2026–27?", a: "₹10,000 crore over 5 years" },
];

export const CA_MCQS = [
  {
    q: "What is the Fiscal Deficit target set in the Union Budget 2026–27?",
    options: ["4.9% of GDP", "4.5% of GDP", "4.3% of GDP", "3.8% of GDP"],
    answer: "4.3% of GDP",
    source: "Union Budget 2026–27 set the fiscal deficit target at 4.3% of GDP with total expenditure of ₹53.47 lakh crore.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Which historic legislation replaced the Income Tax Act, 1961 starting April 1, 2026?",
    options: ["Direct Taxes Code, 2024", "Income Tax Act, 2025", "Finance Simplification Act, 2026", "Unified Revenue Act, 2025"],
    answer: "Income Tax Act, 2025",
    source: "The Income Tax Act, 2025 came into effect on April 1, 2026 to modernize compliance and tax-year terminology.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Who won the 2026 Nobel Prize in Physics for contributions to the IceCube Neutrino Observatory?",
    options: ["John Clarke", "Francis Halzen", "Michel H. Devoret", "Karl Deisseroth"],
    answer: "Francis Halzen",
    source: "Francis Halzen won the 2026 Nobel Prize in Physics for discovering high-energy astrophysical neutrinos via IceCube.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Who was awarded the 2026 Nobel Peace Prize for efforts to promote peace and international law?",
    options: ["María Corina Machado", "Navi Pillay", "Anne Carson", "Narges Mohammadi"],
    answer: "Navi Pillay",
    source: "Navi Pillay won the 2026 Nobel Peace Prize; María Corina Machado was the 2025 Peace laureate.",
    subject: "Current Affairs 2026",
  },
  {
    q: "How many Padma Awards were announced in 2026 across all three categories?",
    options: ["112", "125", "131", "142"],
    answer: "131",
    source: "In 2026, 131 Padma Awards were announced: 5 Padma Vibhushan, 13 Padma Bhushan, and 113 Padma Shri.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Which navigation satellite was launched by ISRO aboard GSLV-F18 on October 30, 2026?",
    options: ["NVS-01", "NVS-02", "NVS-03", "EOS-05"],
    answer: "NVS-03",
    source: "GSLV-F18 launched NVS-03 on Oct 30, 2026 to replenish India's NavIC regional navigation constellation.",
    subject: "Current Affairs 2026",
  },
  {
    q: "EOS-05 (GISAT-1A), launched on September 4, 2026, was carried by which launch vehicle?",
    options: ["PSLV-C60", "GSLV-F17", "LVM3-M5", "SSLV-D4"],
    answer: "GSLV-F17",
    source: "GSLV-F17 successfully placed EOS-05 (GISAT-1A) into geosynchronous orbit on September 4, 2026.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Who was the Chief Guest at the 11th Raisina Dialogue held in New Delhi in 2026?",
    options: ["Emmanuel Macron", "Alexander Stubb", "Kyriakos Mitsotakis", "Olaf Scholz"],
    answer: "Alexander Stubb",
    source: "Finland's President Alexander Stubb was the Chief Guest at the 11th Raisina Dialogue themed 'Saṁskāra'.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Which city hosted the 18th BRICS Summit in 2026 adopting the New Delhi Declaration?",
    options: ["Kazan", "Rio de Janeiro", "New Delhi", "Johannesburg"],
    answer: "New Delhi",
    source: "India hosted the 18th BRICS Summit in New Delhi under the theme 'Building for Resilience, Innovation, Cooperation and Sustainability'.",
    subject: "Current Affairs 2026",
  },
  {
    q: "Under Union Budget 2026–27, basic customs duty was completely exempted on how many critical cancer drugs?",
    options: ["7", "12", "17", "25"],
    answer: "17",
    source: "Basic customs duty was completely exempted on 17 critical cancer drugs and medicines in Union Budget 2026–27.",
    subject: "Current Affairs 2026",
  },
  {
    q: "The 2026 Nobel Prize in Physiology or Medicine was awarded for discoveries in which field?",
    options: ["mRNA Vaccines", "Optogenetics & Light-gated Ion Channels", "CRISPR Gene Editing", "Peripheral Immune Tolerance"],
    answer: "Optogenetics & Light-gated Ion Channels",
    source: "Karl Deisseroth, Peter Hegemann, and Georg Nagel won the 2026 Medicine Nobel for light-gated ion channels and optogenetics.",
    subject: "Current Affairs 2026",
  },
  {
    q: "What was the thematic focus of Sport India Expo 2026 held at Bharat Mandapam, New Delhi?",
    options: ["Khelo India 2030", "Vision 2036: Powering India's Rise", "Fit India Movement 2.0", "Commonwealth 2030"],
    answer: "Vision 2036: Powering India's Rise",
    source: "Sport India Expo 2026 (August 2026) focused on 'Vision 2036: Powering India's Rise as a Global Sporting Superpower'.",
    subject: "Current Affairs 2026",
  },
];
