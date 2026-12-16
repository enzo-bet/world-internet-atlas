// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  social: { n: "Social networks and online services", count: 95, min: 15, person: 0, f: ["Owner", "Founded by"] },
  online: { n: "Social networks and online services", count: 26, min: 20, person: 0, f: ["Owner", "Founded by"] },
  search: { n: "Search engines", count: 33, min: 8, person: 0, f: ["Owner"] },
  browser: { n: "Web browsers", count: 97, min: 10, person: 0, f: ["Developer"] },
  meme: { n: "Internet memes", count: 128, min: 6, person: 0, f: ["Created by"] },
  software: { n: "Software and apps", count: 315, min: 25, person: 0, f: ["Developer", "Runs on", "Written in"] },
  os: { n: "Operating systems", count: 362, min: 8, person: 0, f: ["Developer", "Written in", "Based on"] },
  lang: { n: "Programming languages", count: 260, min: 10, person: 0, f: ["Paradigm", "Designed by", "Influenced by"] },
  standard: { n: "Standards, protocols and file formats", count: 417, min: 15, person: 0, f: ["Developer", "Part of"] },
  malware: { n: "Computer viruses and malware", count: 76, min: 6, person: 0, f: ["Made by", "Targets"] },
  company: { n: "Tech companies", count: 104, min: 15, person: 0, f: ["Founded by", "Headquarters", "Products"] },
  coder: { n: "Computer scientists and programmers", count: 794, min: 15, person: 1, f: ["Known for", "Awards"] }
};
