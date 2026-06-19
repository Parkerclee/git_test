// Mock data for the Stargazer concept prototype.
// All numbers are illustrative — they exist to make the flow feel real.

const TELESCOPES = [
  {
    id: "seestar",
    name: "Seestar S50",
    tier: "Wide-field",
    site: "Sedona, AZ",
    bortle: 3,
    ratePerMin: 0.55,
    best: "Galaxies & large nebulae",
    weather: "clear",
  },
  {
    id: "vespera",
    name: "Vaonis Vespera II",
    tier: "Wide-field",
    site: "Atacama, Chile",
    bortle: 1,
    ratePerMin: 0.8,
    best: "Faint, wide targets under dark skies",
    weather: "clear",
  },
  {
    id: "dwarf3",
    name: "Dwarf 3",
    tier: "Detail",
    site: "Tenerife, ES",
    bortle: 2,
    ratePerMin: 0.7,
    best: "Smaller, brighter objects",
    weather: "partly cloudy",
  },
  {
    id: "evscope",
    name: "Unistellar eVscope 2",
    tier: "Premium hosted",
    site: "Mauna Kea, HI",
    bortle: 1,
    ratePerMin: 1.2,
    best: "Faint detail, long focal length",
    weather: "clear",
  },
];

// Capturability: easy | moderate | hard
const OBJECTS = [
  {
    id: "m42",
    name: "Orion Nebula",
    catalog: "M42",
    type: "Emission nebula",
    tagline: "The showpiece of the winter sky — bright, vast, and beginner-proof.",
    capturability: "easy",
    altitude: "High",
    hemisphere: "Both",
    recommendedTier: "Wide-field",
    color: ["#ff7a59", "#7a3cff"],
  },
  {
    id: "m31",
    name: "Andromeda Galaxy",
    catalog: "M31",
    type: "Spiral galaxy",
    tagline: "The nearest big galaxy — 2.5 million light-years, fills the frame.",
    capturability: "easy",
    altitude: "High",
    hemisphere: "Northern",
    recommendedTier: "Wide-field",
    color: ["#6fb1ff", "#b48bff"],
  },
  {
    id: "m51",
    name: "Whirlpool Galaxy",
    catalog: "M51",
    type: "Spiral galaxy",
    tagline: "Two galaxies mid-collision — needs patience and a dark site.",
    capturability: "moderate",
    altitude: "Medium",
    hemisphere: "Northern",
    recommendedTier: "Detail",
    color: ["#5ee0c0", "#3c6cff"],
  },
  {
    id: "m57",
    name: "Ring Nebula",
    catalog: "M57",
    type: "Planetary nebula",
    tagline: "A tiny smoke ring — small, so it rewards longer focal length.",
    capturability: "hard",
    altitude: "High",
    hemisphere: "Both",
    recommendedTier: "Premium hosted",
    color: ["#8affc1", "#2f7bff"],
  },
  {
    id: "ngc7000",
    name: "North America Nebula",
    catalog: "NGC 7000",
    type: "Emission nebula",
    tagline: "A continent drawn in hydrogen — huge and wide-field friendly.",
    capturability: "moderate",
    altitude: "High",
    hemisphere: "Northern",
    recommendedTier: "Wide-field",
    color: ["#ff6f91", "#7a3cff"],
  },
  {
    id: "m45",
    name: "Pleiades",
    catalog: "M45",
    type: "Open cluster",
    tagline: "Seven Sisters wrapped in blue reflection nebulosity. Easy + gorgeous.",
    capturability: "easy",
    altitude: "High",
    hemisphere: "Both",
    recommendedTier: "Wide-field",
    color: ["#9cc6ff", "#5b6bff"],
  },
];

// Good / Better / Best capture presets (minutes of integration).
const PRESETS = [
  { id: "good", label: "Good", minutes: 10, blurb: "Quick capture, social-ready." },
  { id: "better", label: "Better", minutes: 30, blurb: "Cleaner detail, less noise." },
  { id: "best", label: "Best", minutes: 60, blurb: "Deep integration, print quality." },
];

const FORMATS = [
  { id: "jpeg", label: "JPEG (social)", note: "Processed & color-balanced" },
  { id: "tiff", label: "TIFF (print)", note: "16-bit, print-ready" },
  { id: "fits", label: "FITS + calibration", note: "Raw data for processing", pro: true },
];

const DESTINATIONS = ["Download", "Email", "Google Drive", "Dropbox", "Send to print"];

const EVENTS = [
  { id: "perseids", name: "Perseid Meteor Shower", when: "Aug 12", note: "Peak night auto-capture available" },
  { id: "saturn", name: "Saturn at Opposition", when: "Sep 21", note: "Closest & brightest of the year" },
  { id: "comet", name: "Comet C/2026 (incoming)", when: "Oct", note: "Standing order: auto-shoot when visible" },
];
