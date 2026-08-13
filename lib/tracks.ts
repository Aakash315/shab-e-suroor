export type Track = {
  id: string;
  title: string;
  artist: string;
  film?: string;
  year?: number;
  /**
   * Official YouTube video ID, from the rights holder's own upload with
   * embedding enabled. Left blank intentionally — see README for why.
   */
  videoId: string;
};

export type Playlist = {
  id: string;
  name: string;
  tracks: Track[];
};

function track(
  id: string,
  title: string,
  artist: string,
  videoId = ""
): Track {
  return { id, title, artist, videoId };
}

// Group 1, as listed — filmi ghazal / romantic qawwali leaning.
const goldenGhazals: Track[] = [
  track("gg-01", "Tumhein Dillagi Bhool Jani Padegi", "TBD — confirm artist", "IxUr9pHuE4g"),
  track("gg-02", "Piya Re Piya Re", "TBD — confirm artist", "qSqyy_oJuEk"),
  track("gg-03", "Yeh Jo Halka Halka Suroor Hai", "Nusrat Fateh Ali Khan", "UIPXHsUXVH0"),
  track("gg-04", "Mere Rashke Qamar", "Nusrat Fateh Ali Khan", "gY01irEl8Eo"),
  track("gg-05", "Sochta Hoon Ke Woh Kitne Masoom Thay", "TBD — confirm artist", "QuNyMxLlVig"),
  track("gg-06", "Halka Halka Saroor", "TBD — confirm artist", "UIPXHsUXVH0"),
  track("gg-07", "Un Ke Andaz-e-Karam", "TBD — confirm artist", "g4wk720e5YU"),
  track("gg-08", "Bewafa Se Bhi Pyar Hota Hai", "TBD — confirm artist", "yIn53KEjqdY"),
  track("gg-09", "Aaj Koi Baat Ho Gayi", "TBD — confirm artist", "NAJX1H_Zvmc"),
  track("gg-10", "Dil Pe Zakham Khate Hain", "TBD — confirm artist", "yqRjdsMVF3I"),
  track("gg-11", "Aisa Banaana Sanwarna Mubarak Tumhein", "TBD — confirm artist", "tSChZ0l8yI8"),
  track("gg-12", "Gham Hai Ya Khushi Hai Tu", "TBD — confirm artist", "htSs_H8lxco"),
  track("gg-13", "Na Rukte Hain Aansoo", "TBD — confirm artist", "c5RbkAcgGAE"),
  track("gg-14", "Kina Sohna Tenu Rab Ne Banaya", "TBD — confirm artist", "q6cmrpmPV_I"),
  track("gg-15", "Je Tu Rab Nu Manauna", "TBD — confirm artist", "VyvlJoV_q8s"),
  track("gg-16", "Tere Bin Nahi Lagda", "Rahat Fateh Ali Khan", "-oB-vvDC9ao"),
  track("gg-17", "Meri Ankhon Ko Bakhshe Hain Aansoo", "TBD — confirm artist", "xLJ7s_Num-0"),
  track("gg-18", "Aap Se Milke", "TBD — confirm artist", "aRQFffb2Lt4"),
  track("gg-19", "Main Yaar Yaar", "TBD — confirm artist", "MZ_3IfsyJ4A"),
  track("gg-20", "Is Shaane Karam Ka Kya Kehna", "TBD — confirm artist", "4nkGpB8vEZE"),
  track("gg-21", "Ishq Da Rutba", "TBD — confirm artist", "t1QlI_MYOC4"),
  track("gg-22", "Dulhe Ka Sehra", "TBD — confirm artist", "iZAv9zDeFSc"),
  track("gg-23", "Kaisa Yeh Pyaar Hai Allah Allah", "Nusrat Fateh Ali Khan", "HSFytotpl88"),
];

// Group 2, as listed — Sufi qawwali, largely the Nusrat Fateh Ali Khan canon.
const sufiQawwaliNights: Track[] = [
  track("sq-01", "Sanson Ki Mala Pe Simroon", "Nusrat Fateh Ali Khan", "eYSaHXXFIBU"),
  track("sq-02", "Kali Kali Zulfon Ke Phande Na Dalo", "Nusrat Fateh Ali Khan", "lsqsggtTZfs"),
  track("sq-03", "Nit Khair Mangan", "Nusrat Fateh Ali Khan", "f-s4mM9ls8o"),
  track("sq-04", "Akhiyan Udeek Diyan", "TBD — confirm artist", "YSMIDIt2Ku4"),
  track("sq-05", "Mast Nazron Se Allah Bachaye", "Nusrat Fateh Ali Khan", "GkejOgSZ8qw"),
  track("sq-06", "Ranjha Ranjha Kardi Kardi", "Nusrat Fateh Ali Khan", "vPFSqlT1l58"),
  track("sq-07", "Dam Mast Qalandar", "Nusrat Fateh Ali Khan", "v38w5djsbXM"),
  track("sq-08", "Mera Piya Ghar Aaya", "Nusrat Fateh Ali Khan", "qoqlJGOQtuQ"),
  track("sq-09", "Sanu Ek Pal Chain Na Aave", "Nusrat Fateh Ali Khan", "neqk34rPJfU"),
  track("sq-10", "Chaap Tilak Sab Cheeni", "Nusrat Fateh Ali Khan", "f3dnF-GmscM"),
  track("sq-11", "Kehna Ghalat Ghalat To Chupaana Sehi Sehi", "TBD — confirm artist", "q89NdfH-P8Q"),
];

export const playlists: Playlist[] = [
  { id: "golden-ghazals", name: "Golden Ghazals & Filmi", tracks: goldenGhazals },
  { id: "sufi-qawwali-nights", name: "Sufi Qawwali Nights", tracks: sufiQawwaliNights },
];
