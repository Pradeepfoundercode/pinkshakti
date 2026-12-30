import womenSafetyIcon from "../assets/logo/women_safety.png"
import anonymousReportIcon from "../assets/logo/bell.png"
import womenSchemesIcon from "../assets/logo/women_schems.png"
import womenLawsIcon from "../assets/logo/laws&rights.png"
import pinkHealthIcon from "../assets/logo/healths.png"
import eFirIcon from "../assets/logo/note.png"
import communityIcon from "../assets/logo/communities.png"
import downloadImpactIcon from "../assets/logo/Download Icon.png"

import image1 from "../assets/home/1fourth.png"
import image2 from "../assets/home/2fourth.png"
import image3 from "../assets/home/3fourth.png"
import image4 from "../assets/home/3th.png"
import cardImg1 from "../assets/home/Untitled_design_(24).png"
import cardImg2 from "../assets/home/any1.png"
import cardImg3 from "../assets/home/Untitled_design_(20)1.png"
import cardImg4 from "../assets/home/sch1.png"
import cardImg5 from "../assets/home/rig1.png"

export const homeFeatures = [
  {
    title: "Women Safety",
    description: "Emergency Response Support System (ERSS) for women.",
    icon: womenSafetyIcon,
    path: "/highlights/women-safety",
  },
  {
    title: "Anonymous Crime Reporting",
    description: "Report incidents anonymously with map location & e-FIR.",
    icon: anonymousReportIcon,
    path: "/highlights/anonymous-crime-reporting",
  },
  {
    title: "Women Schemes",
    description: "Information about government schemes for women.",
    icon: womenSchemesIcon,
    path: "/highlights/pink-info/women-schemes",
  },
  {
    title: "Women Laws & Rights",
    description: "Know your rights, laws and PoSH Act 2013.",
    icon: womenLawsIcon,
    path: "/highlights/pink-info/women-laws",
  },
  {
    title: "Pink Health",
    description: "Mental health, menstrual health and cervical cancer awareness.",
    icon: pinkHealthIcon,
    path: "/highlights/pink-health",
  },
  {
    title: "E-FIR",
    description: "Direct access to UP Police e-FIR portal.",
    icon: eFirIcon,
    path: "/highlights/e-fir",
  },
]

export const homeImpactItems = [
  { title: "Women's Safety", icon: womenSafetyIcon },
  { title: "Community Awareness", icon: communityIcon },
  { title: "Access to Rights", icon: eFirIcon },
  { title: "Health & Wellbeing", icon: pinkHealthIcon },
  {
    title: "Download Impact Report",
    icon: downloadImpactIcon,
    downloadUrl: "/PINK SHAKTI IMPACT REPORT.pdf",
    downloadName: "PINK SHAKTI IMPACT REPORT.pdf",
  },
]

export const homeGalleryItems = [
  { id: 1, src: image1, alt: "Community Awareness" },
  { id: 2, src: image2, alt: "Pink Shakti Outreach" },
  { id: 3, src: image3, alt: "Women Workshop" },
  { id: 4, src: image4, alt: "Awareness Drive" },
]

export const homeFeatureCards = [
  {
    id: 1,
    key: "app",
    image: cardImg1,
    title: "PINK SHAKTI WOMEN SAFETY APP",
    description: "Introducing Pink Shakti-An Award-Winning Women Safety Tech Solution dedicated to the Women Folk of Uttar Pradesh. This Mobile App was developed after a thorough research of four years. Through Pink Shakti App we aim to create a Social Impact to achieve SDG-5, Gender Equality. With a holistic approach towards Women Empowerment, the App is a complete power-packed solution of Women Safety, Awareness & Empowerment.",
    buttonText: "Download Now",
    buttonLink: "https://play.google.com/store/apps/details?id=com.inaequalisconsulting.pinkshakti",
  },
  {
    id: 2,
    key: "analytics",
    image: cardImg2,
    title: "Crime Data Analytics",
    description: "City-wise crime trend analytics generated through user inputs are securely stored with us. We do not share any user data with third parties. Anonymous, city-level insights derived from user activity help us identify unsafe zones, alert users in real time, and contribute to strengthening women’s safety measures across cities.",
  },
  {
    id: 3,
    key: "crimeReporting",
    image: cardImg3,
    title: "ANONYMOUS CRIME REPORTING AND SHARING",
    description: "Women can share crime type even the smallest ones by giving the full description manually. They can also share the crime type via map on their location. This can be done in a confidential manner. Not only this, if they want to report a crime to police, they can file an e-FIR through Pink Shakti App.",
  },
  {
    id: 4,
    key: "schemes",
    image: cardImg4,
    title: "Women Specific Schemes",
    description: "Aiming to create a social impact, updating women about government schemes specifically for them would increase Women Beneficiary Enrollment in the schemes. Women can avail benefits of the schemes helping them to become economically independent. Economically weaker and destitute women and girls would also benefit from the schemes. All the information is available on the Pink Shakti App.",
  },
  {
    id: 5,
    key: "rights",
    image: cardImg5,
    title: "Women Rights",
    description: "We aim to provide simple and reliable information on women’s rights, laws, and safety resources. Our objective is to create awareness, empower women with knowledge, and help them understand their rights in everyday situations.",
  },
]

export const homeVideos = [
  {
    id: "Ym_MzW8g5u8",
    title: "SASHAKT NARI SAMRIDDH BHARAT - Panel Discussion",
    speaker: "Women Empowerment Panel",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/Ym_MzW8g5u8?si=aeb_fbbhJvXSKod3",
  },
  {
    id: "U-Ura0Zymxo",
    title: "Chief Visionary Pink Shakti - Ms. Snigdhaa Ritesh on Akashwani Lucknow",
    speaker: "Ms. Snigdhaa Ritesh",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/U-Ura0Zymxo?si=ktQeYvl1cXNgLSfZ",
  },
  {
    id: "gmyMQ0iuaK4",
    title: "Pink Shakti Women Safety & Awareness",
    speaker: "Pink Shakti Initiative",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/gmyMQ0iuaK4?si=r8886AMs_Ne2Tm2G",
  },
  {
    id: "Ja14ocNuiv8",
    title: "Ms. Shushma Kharkwal , Hon'ble Mayor Lucknow",
    speaker: "Ms. Shushma Kharkwal , Hon'ble Mayor",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/Ja14ocNuiv8?si=gGqCXB5J-27xX9Ck",
  },
  {
    id: "Ym0oXYPTVQc",
    title: "CEO, Lucknow Smart City, Mr. Inderjit Singh",
    speaker: "CEO, Lucknow Smart City, Mr. Inderjit Singh",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/Ym0oXYPTVQc?si=sAYxjvilfoG3z_lr",
  },
  {
    id: "Z75FfAK5b0g",
    title: "Pink Shakti Women Empowerment & Safety Session",
    speaker: "Pink Shakti Safety Initiative",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/Z75FfAK5b0g?si=9BjG2w2nhExD6lqM",
  },
  {
    id: "E9E3TDXnbrE",
    title: "Pink Shakti Community Awareness Drive",
    speaker: "Pink Shakti Outreach Program",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/E9E3TDXnbrE?si=x2xDCf4kx3L3I3-V",
  },
  {
    id: "ImAQXZ480Ak",
    title: "Social Impact & Leadership for Women",
    speaker: "Pink Shakti Leadership",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/ImAQXZ480Ak?si=qOTp_xF_KJdV3DJ9",
  },
  {
    id: "UpnHZr4okXo",
    title: "Women Safety Tech Innovation & Future",
    speaker: "Pink Shakti Tech Solution",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/UpnHZr4okXo?si=ekpLvLkPEtCNcUG3",
  },
  {
    id: "8747m6G1lFQ",
    title: "Pink Shakti Highlights & Event Outreach",
    speaker: "Pink Shakti Team",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/8747m6G1lFQ?si=hRJpg0ABR-h_HHjZ",
  },
  {
    id: "Qrew_rdc6Zs",
    title: "Pink Shakti Community & Empowerment Session",
    speaker: "Pink Shakti Outreach",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/Qrew_rdc6Zs?si=bpwXRVGVDyK8uf7m",
  },
  {
    id: "2JQyGfMlRA8",
    title: "Pink Shakti Women Safety & Leadership Program",
    speaker: "Pink Shakti Official",
    channel: "PINK SHAKTI OFFICIAL",
    embedUrl: "https://www.youtube.com/embed/2JQyGfMlRA8?si=Qbf2ah48Gilfdtwv",
  },
]

