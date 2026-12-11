/**
 * Centralized Landing Page Image Registry
 *
 * All slots currently point to verified existing assets in `public/images/`
 * so the site renders with zero 404s right now.
 *
 * When you place your custom-designed photos in `public/images/...`,
 * simply swap the path below (see the Image Asset Guide for exact pixel sizes).
 */
/**
 * Hero Display Mode Toggle:
 * - false (default): Clean editorial headline + CTAs over documentary hero banner photo
 * - true: Pure full-bleed custom campaign artwork banner (1920 x 720 px, JDC-style)
 *   Set to `true` once you generate a complete custom hero graphic and save it to `heroBanner`.
 */
export const HERO_FULL_IMAGE_MODE = true;

export const LANDING_IMAGES = {
  // 1a. Homepage custom full-artwork Hero Banner (text & Donate button already designed into image)
  heroArtwork: "/images/hero/Gemini_Generated_Image_sxtxwpsxtxwpsxtx.jpeg",

  // 1b. Clean documentary photo backdrop for inner page heroes (/donate, /track, /about, etc.)
  heroBanner: "/images/hero/DASTARKHWAAN.jpg",

  // 2. About Mission Band full-bleed background — Target: /images/sections/about-karachi-mission.jpg (1920 x 1080 px)
  aboutMissionBg: "/images/hero/DASTARKHWAAN.jpg",

  // 3. About Mission circular portrait — Target: /images/sections/about-circle.jpg (500 x 500 px)
  aboutCircle: "/images/programmes/ration.jpg",

  // 4. Our Projects & Impact 4x2 Counter Grid (each 720 x 600 px, 6:5 ratio)
  impactMeals: "/images/programmes/DASTARKHWAAN.jpg",
  impactRation: "/images/programmes/ration.jpg",
  impactTaleem: "/images/programmes/taleem.jpg",
  impactHunar: "/images/programmes/hunar.jpg",
  impactGraduatesEarning: "/images/programmes/hunar.jpg",       // Target: /images/impact/graduates-earning.jpg
  impactFamilySupport: "/images/programmes/ration.jpg",         // Target: /images/impact/family-support.jpg
  impactCommunityKitchen: "/images/programmes/DASTARKHWAAN.jpg",// Target: /images/impact/community-kitchen.jpg
  impactPartnerUniversities: "/images/programmes/taleem.jpg",   // Target: /images/impact/partner-universities.jpg

  // 5. Active Campaigns 4-Column Cards (each 800 x 500 px, 16:10 ratio)
  campaignFirstKitchen: "/images/programmes/DASTARKHWAAN.jpg",  // Target: /images/campaigns/first-kitchen.jpg
  campaignRamadanRation: "/images/programmes/ration.jpg",       // Target: /images/campaigns/ramadan-ration.jpg
  campaignTaleem: "/images/programmes/taleem.jpg",              // Target: /images/campaigns/taleem-scholarships.jpg
  campaignHunar: "/images/programmes/hunar.jpg",                // Target: /images/campaigns/hunar-tailoring.jpg

  // 6. Founder Spotlight & About Page (Najam Saeed)
  // Blurred left documentary backdrop — Target: /images/sections/founder-bg.jpg (900 x 600 px)
  founderBg: "/images/hero/DASTARKHWAAN.jpg",
  // Transparent PNG pop-out cutout for Homepage Founder Spotlight
  founderCutout: "/images/Najam-Saeed-Pics/Najam-Saeed1.png",
  // Speaking on mic documentary photo for About page Founder Story
  founderSpeaking: "/images/Najam-Saeed-Pics/Najam-Saeed2.jpeg",
  // Formal Navy Suit & Red Tie studio portrait for Board of Trustees & Mobile cards
  founderPortrait: "/images/Najam-Saeed-Pics/Najam-Saeed3.jpeg",

  // 7. Media & Field Updates 3-Column Cards (each 800 x 500 px, 16:10 ratio)
  newsLyariKitchen: "/images/programmes/DASTARKHWAAN.jpg",      // Target: /images/news/lyari-kitchen.jpg
  newsTaleemFees: "/images/programmes/taleem.jpg",              // Target: /images/news/taleem-direct-fees.jpg
  newsHunarGraduation: "/images/programmes/hunar.jpg",          // Target: /images/news/hunar-graduation.jpg
} as const;
