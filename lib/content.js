import { Radar, SearchCheck, PenLine, RefreshCw } from "lucide-react";

// ⚠️ Sample stats for demo purposes — replace with real numbers before a public launch.
export const STATS = [
  { n: "142", l: "Active sites managed by Zirak" },
  { n: "3.8×", l: "Average organic traffic growth in 120 days" },
  { n: "21,400", l: "Articles published and refreshed" },
  { n: "94%", l: "Customer messages resolved without a human" },
];

export const COUNTRIES = {
  Germany: { tag: "de-DE", rivals: [["marktfuchs.de", 82], ["preisklar.de", 74], ["shopwerk.de", 61]], gap: 318 },
  UAE: { tag: "ar-AE", rivals: [["souqline.ae", 88], ["gulfcart.ae", 70], ["dunemart.ae", 57]], gap: 264 },
  Turkey: { tag: "tr-TR", rivals: [["pazarist.com.tr", 79], ["sepetim.com.tr", 68], ["kapimda.com.tr", 52]], gap: 291 },
  Iran: { tag: "fa-IR", rivals: [["kalayab.ir", 85], ["bazarche.ir", 71], ["sabadkala.ir", 58]], gap: 346 },
  USA: { tag: "en-US", rivals: [["cartnest.com", 91], ["shopwave.com", 77], ["buyloop.com", 63]], gap: 402 },
};

export const STEPS = [
  { icon: Radar, t: "Scan competitors in your target country", d: "Zirak searches the market in the local language and search engine, and finds your real competitors." },
  { icon: SearchCheck, t: "Find the keyword gaps", d: "Keywords that bring your rivals traffic while you still have no page for them." },
  { icon: PenLine, t: "Publish a new article every day", d: "Each day an article is written in your brand voice, optimized, and published." },
  { icon: RefreshCw, t: "Refresh automatically", d: "When an article loses rankings, Zirak rewrites it and republishes it." },
];

export const FEED = [
  { when: "Today, 06:00", up: false, t: "How to choose running shoes for flat feet" },
  { when: "Yesterday, 06:00", up: false, t: "7 smartwatches under $150, compared" },
  { when: "2 days ago", up: true, t: "Shoe size chart: rank moved from 14 to 6" },
  { when: "3 days ago", up: false, t: "Staying warm on winter mountain walks" },
];

export const CHAT = [
  ["c", "Hi, my order still hasn't arrived. Tracking code is 84192."],
  ["a", "Hi! Your order reached the distribution center this morning and will be delivered by tomorrow at 6 PM. A tracking text has been sent to you."],
  ["c", "Can I change the address?"],
  ["a", "Yes, as long as it hasn't left the distribution center. Send me the new address and I'll update it."],
];
