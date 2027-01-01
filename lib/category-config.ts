/**
 * lib/category-config.ts
 *
 * Tier-1 category registry for LustHub (34 curated, DB-verified SEO hubs).
 * Prioritized for North American & European high-CPM audiences while keeping
 * every existing global category route unbroken.
 *
 * Each entry defines a crawlable /category/{slug} hub with:
 *  - slug: URL segment (generated from name via slugify)
 *  - name: display name (primary query term for EpornerAPI & DB feeds)
 *  - imageId: Eporner category image ID for /categories visual cards
 *  - regionGroup: grouping for semantic directory tables
 *  - title: SEO <title> segment (30-34 chars; + " — LustHub" = 40-44 chars total)
 *  - description: click-worthy meta description (135-158 chars)
 *  - intro: unique 90-115 word direct lead rendered above the grid (SSR HTML)
 *  - editorialDetail: unique below-grid editorial depth paragraph (SSR HTML)
 *  - queryAliases: word-boundary terms matched in PostgreSQL & watch-page routing
 *  - anchorVariants: 5 distinct 3-7 word descriptive anchors for reverse/lateral linking
 *  - faqs: 3 factual, category-specific visible Q&A entries
 *  - related: slugs of sibling categories for lateral hub-and-spoke linking
 */

export type CategoryRegionGroup = "EU/US Core" | "EU/US Niche" | "Global";

export interface CategoryFaqItem {
  question: string;
  answer: string;
}

export interface CategoryConfig {
  slug: string;
  name: string;
  imageId: string;
  regionGroup: CategoryRegionGroup;
  title: string;
  description: string;
  intro: string;
  editorialDetail: string;
  queryAliases: string[];
  anchorVariants: string[];
  faqs: CategoryFaqItem[];
  related: string[];
}

export const TIER1_CATEGORIES: CategoryConfig[] = [
  // ── EU/US CORE PILLARS (19) ────────────────────────────────────────────────
  {
    slug: "european",
    name: "European",
    imageId: "37",
    regionGroup: "EU/US Core",
    title: "Free European Porn Videos in HD",
    description:
      "Watch free European porn videos in 1080p HD on LustHub. Stream French, German, Czech, British, Italian, and Eastern European scenes daily with no signup.",
    intro:
      "Stream free European porn videos in crisp HD on LustHub, featuring authentic performers and top studios from France, Germany, the Czech Republic, Italy, Spain, the UK, and Eastern Europe. Every scene in our European catalog is screened for active playback, clear audio, and full-length streaming without registration. Whether you enjoy stylish studio shoots from Prague and Paris or natural homemade European couples, this hub updates daily with verified high-definition uploads.",
    editorialDetail:
      "European adult cinema stands apart for its natural aesthetics, expressive chemistry, and wide regional variety—from candid street castings and Czech public adventures to polished Western European glamour productions. Our catalog groups multi-country tags together so viewers across the US and Europe can quickly find high-rated scenes in one organized hub.",
    queryAliases: [
      "european",
      "euro",
      "czech",
      "french",
      "german",
      "british",
      "uk",
      "italian",
      "spanish",
      "russian",
      "polish",
      "ukrainian",
      "hungarian",
      "dutch",
      "swedish",
    ],
    anchorVariants: [
      "free HD European porn videos",
      "curated European 1080p adult scenes",
      "top Czech and European HD clips",
      "daily updated European video hub",
      "watch authentic European amateur videos",
    ],
    faqs: [
      {
        question: "Which countries are featured in LustHub's European porn category?",
        answer:
          "Our European hub brings together HD videos featuring performers and studios from the Czech Republic, France, Germany, the United Kingdom, Italy, Spain, Poland, Hungary, the Netherlands, and Eastern Europe.",
      },
      {
        question: "Are European porn videos on LustHub free in HD without signup?",
        answer:
          "Yes. Every video listed in the European category streams free in 720p or 1080p HD directly in your mobile or desktop browser with zero account creation required.",
      },
      {
        question: "How frequently are new European scenes added?",
        answer:
          "Our automated catalog syncs fresh high-engagement European releases every day and removes broken or deleted upstream embeds automatically.",
      },
    ],
    related: ["blonde", "brunette", "milf", "amateur", "anal"],
  },
  {
    slug: "milf",
    name: "MILF",
    imageId: "53",
    regionGroup: "EU/US Core",
    title: "Free MILF Porn Videos in 1080p HD",
    description:
      "Watch free MILF porn videos in 1080p HD on LustHub. Curated mature women, real housewives, stepmoms, and American & European MILF scenes updated daily.",
    intro:
      "Explore free MILF porn videos in 1080p HD on LustHub, spotlighting confident, experienced women from top US and European studios alongside real amateur housewives. Our MILF catalog prioritizes full-length, high-rating videos with instant adaptive playback and no signup barriers. From passionate cougar encounters and glamorous mature stars to candid homemade bedrooms, new verified MILF clips are indexed daily for desktop and mobile viewers.",
    editorialDetail:
      "MILF remains one of the highest-rated categories across North America and Western Europe thanks to genuine on-screen confidence, varied body types, and strong storyline chemistry. Every listing here is filtered against spam titles and dead embeds so you spend more time watching clear HD streams and less time clicking broken links.",
    queryAliases: ["milf", "milfs", "mature", "cougar", "mom", "mommy", "housewife", "housewives"],
    anchorVariants: [
      "free 1080p MILF porn videos",
      "top-rated mature MILF HD scenes",
      "daily American and European MILF clips",
      "watch real amateur MILF videos",
      "curated HD MILF streaming hub",
    ],
    faqs: [
      {
        question: "What types of MILF videos are available on LustHub?",
        answer:
          "The MILF hub spans glamorous studio features, real amateur housewives, cougar pairings, solo scenes, POV encounters, and stepmom roleplay—all verified for instant HD playback.",
      },
      {
        question: "Do I need an account to watch 1080p MILF videos?",
        answer:
          "No registration or subscription is needed. LustHub offers instant free streaming on phones, tablets, and desktop browsers.",
      },
      {
        question: "How are the top MILF videos ranked on this page?",
        answer:
          "Videos are ordered by verified catalog quality, viewer approval rating, and total views so the most popular active HD streams appear first.",
      },
    ],
    related: ["stepmom", "big-tits", "blonde", "cuckold", "amateur"],
  },
  {
    slug: "amateur",
    name: "Amateur",
    imageId: "1",
    regionGroup: "EU/US Core",
    title: "Real Amateur Porn Videos Free HD",
    description:
      "Watch real amateur porn videos free in HD on LustHub. Authentic homemade couples, verified solo clips, and candid US & European amateur scenes updated daily.",
    intro:
      "Discover real amateur porn videos streaming free in HD on LustHub, curated for viewers who prefer genuine passion over scripted studio sets. Our amateur collection covers candid American and European couples, authentic bedroom recordings, verified webcam captures, and spontaneous POV sessions. Every clip is checked for working playback and clean metadata so you can browse thousands of unscripted moments instantly without creating an account.",
    editorialDetail:
      "Unfiltered amateur content continues to surge in popularity across the US, UK, and Europe because real chemistry and natural lighting create an intimacy traditional sets rarely match. We continuously filter out low-effort spam uploads and prioritize longer, higher-rated amateur videos with crisp mobile playback.",
    queryAliases: ["amateur", "amateurs", "homemade", "real couple", "verified amateur"],
    anchorVariants: [
      "real amateur HD porn videos",
      "authentic unscripted amateur clips",
      "free homemade and amateur streams",
      "browse daily amateur couple videos",
      "top-rated amateur porn collection",
    ],
    faqs: [
      {
        question: "What makes LustHub's Amateur category different from studio videos?",
        answer:
          "Amateur videos feature real couples, independent creators, and unscripted bedroom sessions filmed in natural environments rather than commercial sets.",
      },
      {
        question: "Are amateur clips available in HD on mobile devices?",
        answer:
          "Yes. Most curated amateur videos support 720p or 1080p adaptive playback inside a responsive full-width mobile player.",
      },
      {
        question: "How do you prevent broken or spammy amateur uploads?",
        answer:
          "LustHub automatically screens out URL-spam titles, ultra-short clips, and upstream DMCA removals every day.",
      },
    ],
    related: ["homemade", "pov", "creampie", "european", "milf"],
  },
  {
    slug: "blonde",
    name: "Blonde",
    imageId: "37",
    regionGroup: "EU/US Core",
    title: "Hot Blonde Porn Videos in Free HD",
    description:
      "Stream hot blonde porn videos in free HD on LustHub. Watch American & European blonde amateurs, busty stars, POV, and hardcore 1080p scenes updated daily.",
    intro:
      "Watch hot blonde porn videos free in HD on LustHub, featuring radiant American and European performers across studio productions, homemade couples, and close-up POV scenes. Whether you prefer petite natural blondes, curvy busty stars, or experienced blonde MILFs, our curated hub filters out broken links and surfaces top-rated 1080p streams ready for instant viewing with zero signup.",
    editorialDetail:
      "Blonde performers anchor some of the highest-viewed scenes in Western adult entertainment, spanning glamorous California studios, Czech and Eastern European showcases, and authentic college-age (18+) amateur clips. Explore related hubs below to narrow your feed by body type or camera angle.",
    queryAliases: ["blonde", "blondes", "blond", "pawg"],
    anchorVariants: [
      "hot blonde HD porn videos",
      "free American and European blonde clips",
      "top-rated blonde 1080p scenes",
      "explore daily blonde adult videos",
      "watch busty and petite blonde streams",
    ],
    faqs: [
      {
        question: "Which niches are included in the Blonde category?",
        answer:
          "You will find blonde performers across POV, amateur, MILF, European, big tits, anal, threesome, and interracial HD videos.",
      },
      {
        question: "Can I stream Blonde videos free in 1080p?",
        answer:
          "Yes, LustHub streams all available HD qualities completely free with no registration or paywall.",
      },
      {
        question: "How often is the Blonde video feed refreshed?",
        answer:
          "Fresh top-monthly and newly released blonde scenes are synced into our catalog daily.",
      },
    ],
    related: ["european", "brunette", "milf", "big-tits", "petite"],
  },
  {
    slug: "brunette",
    name: "Brunette",
    imageId: "38",
    regionGroup: "EU/US Core",
    title: "Free Brunette Porn Videos in HD",
    description:
      "Watch free brunette porn videos in HD on LustHub. Stream sensual dark-haired American, European, and Latina stars in amateur, POV, and hardcore 1080p clips.",
    intro:
      "Browse free brunette porn videos in crisp HD on LustHub, showcasing dark-haired amateurs and world-famous adult stars from the United States, Europe, and Latin America. From intense solo showcases and intimate homemade couples to polished 1080p studio scenes, every brunette video in our catalog loads directly in your browser without registration.",
    editorialDetail:
      "Brunette performers bring tremendous stylistic range—from Italian and French European elegance to fiery Latina passion and girl-next-door American amateur recordings. Our catalog automatically ranks verified high-approval videos first so every click delivers reliable HD streaming.",
    queryAliases: ["brunette", "brunettes", "dark hair"],
    anchorVariants: [
      "free HD brunette porn videos",
      "sensual dark-haired 1080p scenes",
      "watch top-rated brunette adult clips",
      "curated US and European brunette hub",
      "browse daily brunette amateur videos",
    ],
    faqs: [
      {
        question: "What styles of brunette videos are featured on LustHub?",
        answer:
          "Our brunette hub spans European glamour, American studio stars, homemade couples, Latina scenes, POV oral, and hardcore features.",
      },
      {
        question: "Are brunette videos verified for working playback?",
        answer:
          "Yes. Our automated maintenance checks upstream availability daily and removes dead links automatically.",
      },
      {
        question: "Is mobile streaming supported without an app?",
        answer:
          "Every brunette scene plays natively in Safari, Chrome, and Firefox on iOS and Android with zero downloads.",
      },
    ],
    related: ["blonde", "european", "latina", "petite", "amateur"],
  },
  {
    slug: "big-tits",
    name: "Big Tits",
    imageId: "25",
    regionGroup: "EU/US Core",
    title: "Free Big Tits Porn Videos in HD",
    description:
      "Watch free big tits porn videos in HD on LustHub. Curated busty amateurs, natural DD+ MILFs, and top curvy pornstars streaming free in 1080p with no signup.",
    intro:
      "Stream free big tits porn videos in HD on LustHub, curated with naturally busty amateurs, voluptuous MILFs, and celebrated curvy stars from leading US and European studios. Every clip in this collection is verified for sharp resolution, smooth mobile playback, and clean categorization—giving you instant access to solo, POV, tittyfuck, and hardcore big-boob scenes without registration.",
    editorialDetail:
      "Big Tits is consistently a top-three search category across the United States, Germany, and the United Kingdom. LustHub combines both natural busty performers and iconic studio stars into a spam-free feed updated daily with high-engagement releases.",
    queryAliases: ["big tits", "bigtits", "huge tits", "busty", "big boobs", "natural tits", "boobs"],
    anchorVariants: [
      "free HD big tits porn videos",
      "busty 1080p adult video collection",
      "watch natural big boobs HD scenes",
      "top-rated busty MILF and amateur clips",
      "browse daily big tits streaming hub",
    ],
    faqs: [
      {
        question: "Does the Big Tits category include both natural and studio performers?",
        answer:
          "Yes. You can watch both naturally busty amateur creators and top professional stars across MILF, BBW, European, and POV genres.",
      },
      {
        question: "Are LustHub's Big Tits videos available in 1080p HD?",
        answer:
          "Yes, we prioritize high-definition 720p and 1080p streams that automatically adapt to your connection speed.",
      },
      {
        question: "Do I need to sign up or pay to watch full videos?",
        answer:
          "Never. Every video in the Big Tits catalog streams completely free with no registration required.",
      },
    ],
    related: ["milf", "big-ass", "bbw", "blonde", "hardcore"],
  },
  {
    slug: "big-ass",
    name: "Big Ass",
    imageId: "44",
    regionGroup: "EU/US Core",
    title: "Free Big Ass Porn Videos in HD",
    description:
      "Watch free big ass porn videos in HD on LustHub. Stream curvy PAWG, Latina, Ebony, and thick amateur booty scenes in 1080p daily with no registration.",
    intro:
      "Enjoy free big ass porn videos in 1080p HD on LustHub, featuring curvy PAWGs, thick Latinas, voluptuous Ebony performers, and real homemade amateurs. Every scene in our Big Ass hub is vetted for active streaming, high viewer ratings, and smooth mobile viewing—spanning doggystyle, anal, POV, and interracial action with zero signup required.",
    editorialDetail:
      "Driven by massive demand across North America, the UK, and Western Europe, our Big Ass collection merges popular sub-niches including bubble butt, PAWG, thick amateur, and curvy studio showcases into one fast-loading HD feed.",
    queryAliases: ["big ass", "bigass", "pawg", "bubble butt", "phat ass", "thick ass", "huge ass", "booty"],
    anchorVariants: [
      "free HD big ass porn videos",
      "curvy PAWG and big booty 1080p clips",
      "top-rated thick and big ass scenes",
      "watch daily big ass adult streams",
      "explore HD big ass video hub",
    ],
    faqs: [
      {
        question: "Are PAWG and bubble butt videos included in Big Ass?",
        answer:
          "Yes. Our Big Ass feed matches PAWG, bubble butt, phat ass, curvy Latina, and thick Ebony scenes in one unified HD catalog.",
      },
      {
        question: "Can I watch Big Ass videos in HD on mobile?",
        answer:
          "Yes, all videos stream seamlessly in full-width HD on smartphones and tablets without installing any app.",
      },
      {
        question: "How often do new Big Ass scenes appear?",
        answer:
          "Our sync pipeline ingests fresh top-rated Big Ass videos daily from verified HD sources.",
      },
    ],
    related: ["latina", "ebony", "anal", "big-tits", "bbw"],
  },
  {
    slug: "pov",
    name: "POV",
    imageId: "33",
    regionGroup: "EU/US Core",
    title: "Free POV Porn Videos in 1080p HD",
    description:
      "Watch free POV porn videos in 1080p HD on LustHub. Immersive first-person amateur, blowjob, creampie, and studio POV adult scenes updated daily.",
    intro:
      "Step directly into the action with free POV porn videos in 1080p HD on LustHub. Filmed from an immersive first-person perspective, our POV collection features eye-contact blowjobs, intimate amateur girlfriends, European castings, and high-budget studio productions. Every video streams instantly on desktop and mobile with crisp framing and zero signup requirements.",
    editorialDetail:
      "Point-of-view filming delivers unmatched realism and viewer engagement across US and European mobile audiences. We curate both homemade boyfriend POV clips and sharp 60fps studio angles so every scene feels personal and crystal clear.",
    queryAliases: ["pov", "point of view"],
    anchorVariants: [
      "free 1080p POV porn videos",
      "immersive first-person POV HD clips",
      "watch real amateur POV scenes",
      "daily updated POV adult streaming hub",
      "top-rated close-up POV videos",
    ],
    faqs: [
      {
        question: "What does POV mean in adult videos?",
        answer:
          "POV stands for Point of View—videos filmed from the participant's first-person camera perspective so viewers experience the scene directly.",
      },
      {
        question: "Does LustHub include both amateur and studio POV clips?",
        answer:
          "Yes. Our POV hub features candid homemade boyfriend/girlfriend recordings alongside sharp 1080p studio productions.",
      },
      {
        question: "Why are POV videos popular on mobile phones?",
        answer:
          "Close-up framing and direct eye contact look especially immersive on modern smartphone screens, where over 80% of our audience watches.",
      },
    ],
    related: ["blowjob", "amateur", "creampie", "teen", "homemade"],
  },
  {
    slug: "anal",
    name: "Anal",
    imageId: "3",
    regionGroup: "EU/US Core",
    title: "Free Anal Porn Videos in 1080p HD",
    description:
      "Watch free anal porn videos in 1080p HD on LustHub. Curated European, American studio, amateur, POV, and interracial anal scenes streaming free daily.",
    intro:
      "Stream free anal porn videos in 1080p HD on LustHub, featuring intense European studio classics, bold American pornstars, and passionate amateur couples. Our Anal hub filters for verified active playback and top viewer ratings across big-ass anal, POV backdoor sessions, interracial scenes, and double-penetration action—available free with zero registration.",
    editorialDetail:
      "Anal adult entertainment enjoys massive search demand across Germany, the UK, France, Poland, and the United States. LustHub keeps this category fresh with daily curated additions while eliminating broken embeds and spammy low-resolution uploads.",
    queryAliases: ["anal", "assfuck", "buttfuck", "gaping", "gape", "backdoor"],
    anchorVariants: [
      "free 1080p anal porn videos",
      "curated European and US anal scenes",
      "top-rated hardcore anal HD clips",
      "watch amateur and studio anal streams",
      "explore daily HD anal video hub",
    ],
    faqs: [
      {
        question: "What subgenres are covered in LustHub's Anal hub?",
        answer:
          "The Anal hub features European studio anal, amateur couples, big-ass anal, POV backdoor scenes, interracial pairings, and gangbang/DP clips.",
      },
      {
        question: "Are all Anal videos free to watch in full?",
        answer:
          "Yes. Every video listed plays in full directly in your browser at no cost and with no account signup.",
      },
      {
        question: "How does LustHub maintain HD video quality?",
        answer:
          "We automatically filter out low-quality spam uploads and prioritize verified 720p/1080p videos with strong viewer ratings.",
      },
    ],
    related: ["big-ass", "hardcore", "european", "gangbang", "interracial"],
  },
  {
    slug: "creampie",
    name: "Creampie",
    imageId: "47",
    regionGroup: "EU/US Core",
    title: "Free Creampie Porn Videos in HD",
    description:
      "Watch free creampie porn videos in HD on LustHub. Stream authentic amateur couples, MILF, stepmom, Asian, and studio creampie scenes updated daily.",
    intro:
      "Watch free creampie porn videos in crisp HD on LustHub, spanning passionate homemade couples, confident MILFs, European amateurs, and uncensored studio finales. Every creampie scene in our curated catalog is vetted for reliable playback, clean descriptions, and fast loading on mobile and desktop with zero signup required.",
    editorialDetail:
      "Creampie ranks among the most searched adult genres in both North America and Europe because viewers value authentic intimacy and satisfying full-length finishes. Explore related hubs below for amateur couples, stepmom stories, and POV perspectives.",
    queryAliases: ["creampie", "creampies", "cum inside", "breeding", "breed"],
    anchorVariants: [
      "free HD creampie porn videos",
      "authentic amateur creampie 1080p clips",
      "top-rated MILF and couple creampies",
      "watch daily HD creampie streams",
      "curated creampie adult video hub",
    ],
    faqs: [
      {
        question: "Which styles of creampie videos can I watch on LustHub?",
        answer:
          "Our Creampie catalog includes homemade couple clips, POV finishes, MILF and stepmom stories, teen (18+) scenes, and Japanese uncensored releases.",
      },
      {
        question: "Do creampie videos stream free without registration?",
        answer:
          "Yes, instant free HD playback is available on every device with zero signup.",
      },
      {
        question: "Are broken videos removed from the Creampie feed?",
        answer:
          "Yes. Our automated cleanup syncs with upstream removal feeds daily to keep every listed link working.",
      },
    ],
    related: ["amateur", "homemade", "milf", "cumshot", "pov"],
  },
  {
    slug: "latina",
    name: "Latina",
    imageId: "54",
    regionGroup: "EU/US Core",
    title: "Hot Latina Porn Videos in Free HD",
    description:
      "Watch hot Latina porn videos in free HD on LustHub. Stream curvy Colombian, Mexican, Brazilian, and Spanish amateur & studio stars daily with no signup.",
    intro:
      "Stream hot Latina porn videos in free HD on LustHub, showcasing passionate performers from Latin America, Spain, and the United States. From curvy big-ass amateurs and homemade couples to vibrant studio productions in 1080p, our Latina category delivers high-energy chemistry and smooth browser playback with zero account creation required.",
    editorialDetail:
      "Latina videos are consistently top performers among US, Spanish, and European audiences who appreciate expressive energy, natural curves, and sensual authenticity. Browse related Big Ass, Amateur, and MILF hubs for even more handpicked scenes.",
    queryAliases: ["latina", "latinas", "mexican", "colombian", "brazilian", "spanish"],
    anchorVariants: [
      "hot Latina HD porn videos",
      "curvy Latina 1080p adult scenes",
      "watch free amateur Latina clips",
      "daily updated Latina video collection",
      "top-rated Latina and big ass streams",
    ],
    faqs: [
      {
        question: "What regions are represented in the Latina category?",
        answer:
          "The Latina hub features adult stars and amateur creators from Mexico, Colombia, Brazil, Argentina, Venezuela, Spain, and the US.",
      },
      {
        question: "Are Latina videos available in 1080p HD?",
        answer:
          "Yes, we prioritize crisp 720p and 1080p streams that load fast on both mobile data and Wi-Fi.",
      },
      {
        question: "Is LustHub completely free to browse?",
        answer:
          "Yes. All Latina HD streams are free to watch with no login or credit card needed.",
      },
    ],
    related: ["big-ass", "big-tits", "brunette", "amateur", "milf"],
  },
  {
    slug: "ebony",
    name: "Ebony",
    imageId: "10",
    regionGroup: "EU/US Core",
    title: "Free Ebony Porn Videos in 1080p HD",
    description:
      "Watch free ebony porn videos in 1080p HD on LustHub. Curated Black amateurs, curvy stars, solo clips, and studio scenes updated daily with no signup.",
    intro:
      "Explore free ebony porn videos in 1080p HD on LustHub, spotlighting gorgeous Black women and couples in authentic amateur recordings and high-budget American and UK studio scenes. Every clip in our Ebony catalog is screened for working HD playback, strong viewer approval, and clean navigation—ready to watch free without registration.",
    editorialDetail:
      "Ebony is a cornerstone category across the US, UK, Canada, and France, celebrated for vibrant energy, natural curves, and top-tier star power. Our curated feed spans big-ass, interracial, solo, MILF, and hardcore ebony clips updated daily.",
    queryAliases: ["ebony", "black woman", "african", "darkskin"],
    anchorVariants: [
      "free 1080p ebony porn videos",
      "curated Black amateur and studio scenes",
      "top-rated curvy ebony HD clips",
      "watch daily ebony adult streams",
      "browse HD ebony video hub",
    ],
    faqs: [
      {
        question: "What types of videos appear in the Ebony category?",
        answer:
          "You will find amateur couples, top American and British ebony pornstars, curvy big-ass clips, solo shows, and interracial studio features.",
      },
      {
        question: "Are Ebony videos free to stream on mobile?",
        answer:
          "Yes. All Ebony clips stream free in adaptive HD directly inside any mobile or desktop browser.",
      },
      {
        question: "How often is new Ebony content added?",
        answer:
          "Our sync pipeline refreshes the Ebony catalog daily with active, high-rated releases.",
      },
    ],
    related: ["interracial", "big-ass", "bbw", "amateur", "milf"],
  },
  {
    slug: "interracial",
    name: "Interracial",
    imageId: "48",
    regionGroup: "EU/US Core",
    title: "Free Interracial Porn Videos HD",
    description:
      "Watch free interracial porn videos in HD on LustHub. Stream top BBC, Ebony, blonde, MILF, and European interracial 1080p studio & amateur scenes daily.",
    intro:
      "Stream free interracial porn videos in crisp HD on LustHub, featuring high-chemistry pairings across celebrated US and European studios as well as real amateur couples. From glamorous blonde and MILF interracial productions to passionate ebony and Latina scenes, every video loads fast in 720p/1080p with no registration required.",
    editorialDetail:
      "Interracial scenes consistently earn some of the highest click-through rates and longest watch times among American and European viewers. Our curated catalog includes leading luxury studio releases alongside authentic homemade encounters updated every day.",
    queryAliases: ["interracial", "bbc", "bwc", "blacked"],
    anchorVariants: [
      "free HD interracial porn videos",
      "top-rated BBC and interracial scenes",
      "watch US and European interracial clips",
      "daily updated interracial 1080p hub",
      "curated studio interracial streams",
    ],
    faqs: [
      {
        question: "Does the Interracial hub feature major studio scenes and amateurs?",
        answer:
          "Yes. We index high-production American and European interracial studio videos alongside authentic amateur couples.",
      },
      {
        question: "Are BBC and hotwife scenes included in Interracial?",
        answer:
          "Yes, you will find BBC, cuckold/hotwife, blonde, MILF, and ebony interracial pairings throughout this curated feed.",
      },
      {
        question: "Is signup needed to watch HD interracial videos?",
        answer:
          "No signup is required—click any thumbnail for instant free playback.",
      },
    ],
    related: ["ebony", "cuckold", "blonde", "milf", "hardcore"],
  },
  {
    slug: "teen",
    name: "Teen",
    imageId: "0",
    regionGroup: "EU/US Core",
    title: "Free 18+ Teen Porn Videos in HD",
    description:
      "Watch free 18+ teen porn videos in HD on LustHub. All performers are verified adults (18+). Stream petite amateur, college, and studio 1080p clips daily.",
    intro:
      "Browse free 18+ teen porn videos in crisp HD on LustHub, where every performer is a verified adult aged 18 or older in full compliance with 18 U.S.C. 2257 standards. Discover petite college-age amateurs, European castings, POV encounters, and polished studio scenes streaming free in 720p/1080p with zero signup.",
    editorialDetail:
      "Our 18+ category emphasizes legal compliance, verified adult studios, and authentic high-definition quality across American and European releases. Every listed video is filtered for active playback and clean metadata.",
    queryAliases: ["teen", "teens", "18", "19", "college", "young"],
    anchorVariants: [
      "free 18+ teen HD porn videos",
      "verified adult college 1080p clips",
      "watch petite 18+ amateur scenes",
      "daily updated 18+ HD video hub",
      "curated 18+ studio and POV streams",
    ],
    faqs: [
      {
        question: "Are all performers in the Teen category verified adults (18+)?",
        answer:
          "Yes. Every performer featured on LustHub is a verified adult aged 18 or older, sourced strictly from compliant upstream catalogs.",
      },
      {
        question: "What subgenres are available in the 18+ Teen hub?",
        answer:
          "Popular subgenres include petite, college amateur, POV, European castings, solo masturbation, and lesbian HD scenes.",
      },
      {
        question: "Can I stream 18+ videos free on my phone?",
        answer:
          "Yes, all videos play free in adaptive HD on mobile and desktop browsers with no registration.",
      },
    ],
    related: ["petite", "amateur", "pov", "lesbian", "homemade"],
  },
  {
    slug: "blowjob",
    name: "Blowjob",
    imageId: "8",
    regionGroup: "EU/US Core",
    title: "Free Blowjob Porn Videos in HD",
    description:
      "Watch free blowjob porn videos in HD on LustHub. Stream POV, deepthroat, amateur, sloppy oral, and cumshot scenes in 1080p daily with no signup.",
    intro:
      "Watch free blowjob porn videos in sharp HD on LustHub, curated with enthusiastic POV oral sessions, intense deepthroat performances, sloppy amateur clips, and satisfying facial finales. Every video in our Blowjob hub is vetted for active HD playback and clean sound so US and European viewers can stream instantly without signing up.",
    editorialDetail:
      "From tender homemade girlfriend sessions to intense studio facefucking and sloppy deepthroat compilations, oral scenes remain one of the most replayed categories on mobile devices. Combine this hub with our POV and Cumshot collections for targeted browsing.",
    queryAliases: ["blowjob", "blowjobs", "deepthroat", "deep throat", "oral", "sucking", "facefuck", "cocksucking"],
    anchorVariants: [
      "free HD blowjob porn videos",
      "POV and deepthroat 1080p oral clips",
      "watch amateur sloppy blowjob scenes",
      "top-rated oral sex HD streams",
      "daily updated blowjob video hub",
    ],
    faqs: [
      {
        question: "Are deepthroat and POV oral clips included in Blowjob?",
        answer:
          "Yes. Our Blowjob feed covers deepthroat, sloppy POV, amateur couples, facial finishes, and studio oral sex scenes.",
      },
      {
        question: "Do blowjob videos include clear audio and HD quality?",
        answer:
          "Yes, we prioritize verified 720p and 1080p streams with clean audio across desktop and mobile browsers.",
      },
      {
        question: "Is an account needed to stream Blowjob videos?",
        answer:
          "No registration is ever required to watch videos on LustHub.",
      },
    ],
    related: ["pov", "cumshot", "amateur", "blonde", "teen"],
  },
  {
    slug: "lesbian",
    name: "Lesbian",
    imageId: "6",
    regionGroup: "EU/US Core",
    title: "Free Lesbian Porn Videos in HD",
    description:
      "Watch free lesbian porn videos in HD on LustHub. Stream sensual girl-on-girl amateur, scissoring, strap-on, and 1080p studio scenes daily with no signup.",
    intro:
      "Enjoy free lesbian porn videos in crisp HD on LustHub, showcasing genuine girl-on-girl chemistry across passionate amateur couples, European glamour studios, sensual massage scenes, and playful strap-on sessions. Every video streams directly in your browser with adaptive HD quality and zero registration barriers.",
    editorialDetail:
      "Lesbian adult cinema attracts high-retention audiences across the US, Canada, UK, and Western Europe thanks to unhurried intimacy, strong visual artistry, and wide subgenre variety—from romantic softcore to intense squirting and threesome encounters.",
    queryAliases: ["lesbian", "lesbians", "girl on girl", "scissoring", "sapphic", "strap-on", "tribbing"],
    anchorVariants: [
      "free HD lesbian porn videos",
      "sensual girl-on-girl 1080p scenes",
      "watch amateur and studio lesbian clips",
      "top-rated sapphic HD video hub",
      "daily updated lesbian adult streams",
    ],
    faqs: [
      {
        question: "What styles of lesbian videos are on LustHub?",
        answer:
          "Our Lesbian hub features sensual studio productions, authentic amateur girlfriends, scissoring, toy play, squirting, and threesome scenes.",
      },
      {
        question: "Are Lesbian videos free to stream in 1080p?",
        answer:
          "Yes. Every video plays free in up to 1080p HD on phones, tablets, and computers.",
      },
      {
        question: "How often is the Lesbian catalog updated?",
        answer:
          "New high-rated girl-on-girl videos are curated and verified daily.",
      },
    ],
    related: ["threesome", "squirt", "masturbation", "teen", "amateur"],
  },
  {
    slug: "threesome",
    name: "Threesome",
    imageId: "9",
    regionGroup: "EU/US Core",
    title: "Free Threesome Porn Videos in HD",
    description:
      "Watch free threesome porn videos in HD on LustHub. Stream FFM, MMF, amateur couples, European, and studio 3some 1080p scenes updated daily.",
    intro:
      "Watch free threesome porn videos in 1080p HD on LustHub, featuring high-energy FFM and MMF trio scenes from top American and European studios alongside adventurous amateur couples. Every threesome video in our catalog is vetted for full-length playback, smooth streaming, and clean categorization without signup.",
    editorialDetail:
      "Whether you enjoy two gorgeous stars sharing one partner in an FFM fantasy or intense MMF double-team energy, threesome videos deliver nonstop action and high viewer ratings. Explore our Gangbang and Cuckold hubs for even more group dynamics.",
    queryAliases: ["threesome", "threesomes", "3some", "ffm", "mmf", "menage", "trio"],
    anchorVariants: [
      "free HD threesome porn videos",
      "FFM and MMF 1080p trio scenes",
      "watch amateur couple threesome clips",
      "top-rated threesome adult streams",
      "daily updated threesome video hub",
    ],
    faqs: [
      {
        question: "Does the Threesome category include both FFM and MMF videos?",
        answer:
          "Yes. You can browse both FFM (two women, one man) and MMF (two men, one woman) scenes across amateur and studio catalogs.",
      },
      {
        question: "Can I watch full threesome videos without signing up?",
        answer:
          "Yes, all threesome streams on LustHub are free and require zero registration.",
      },
      {
        question: "Which related categories pair well with Threesome?",
        answer:
          "Viewers who enjoy Threesome frequently explore our Gangbang, Lesbian, Cuckold, and European HD hubs.",
      },
    ],
    related: ["gangbang", "lesbian", "cuckold", "european", "hardcore"],
  },
  {
    slug: "homemade",
    name: "Homemade",
    imageId: "12",
    regionGroup: "EU/US Core",
    title: "Real Homemade Porn Videos Free HD",
    description:
      "Watch real homemade porn videos free in HD on LustHub. Self-filmed couples, genuine bedroom clips, and authentic solo scenes updated daily with no signup.",
    intro:
      "Stream real homemade porn videos free in HD on LustHub, capturing unscripted intimacy filmed by genuine couples and independent creators at home. Free from artificial studio scripts, our Homemade hub focuses on natural chemistry, honest audio, and crisp handheld or tripod HD recordings—all streaming instantaneously without registration.",
    editorialDetail:
      "Homemade bedroom recordings are a perennial favorite in the United States, UK, and Europe because authenticity drives repeat visits and longer viewing sessions. We automatically remove spam links and surface real, verified couple videos first.",
    queryAliases: ["homemade", "real couple", "home video", "bedroom", "selfie"],
    anchorVariants: [
      "real homemade HD porn videos",
      "self-filmed couple 1080p clips",
      "authentic bedroom homemade streams",
      "watch unscripted homemade scenes",
      "daily curated homemade video hub",
    ],
    faqs: [
      {
        question: "How is Homemade different from general Amateur videos?",
        answer:
          "Homemade highlights self-filmed bedroom recordings by real couples and independent individuals without external camera crews or studio lighting.",
      },
      {
        question: "Are Homemade clips available in HD?",
        answer:
          "Yes. Modern phone and camera recordings mean most curated homemade videos stream clearly in 720p or 1080p HD.",
      },
      {
        question: "Is my viewing private on LustHub?",
        answer:
          "LustHub requires no login, accounts, or personal data—watch history stays strictly in your own browser storage.",
      },
    ],
    related: ["amateur", "creampie", "cuckold", "milf", "pov"],
  },
  {
    slug: "hardcore",
    name: "Hardcore",
    imageId: "5",
    regionGroup: "EU/US Core",
    title: "Free Hardcore Porn Videos in HD",
    description:
      "Watch free hardcore porn videos in HD on LustHub. Intense rough, anal, BDSM, interracial, and explicit 1080p studio & amateur scenes updated daily.",
    intro:
      "Stream free hardcore porn videos in sharp 1080p HD on LustHub, showcasing high-intensity explicit performances from elite US and European studios alongside uninhibited amateurs. Covering rough pounding, anal, deepthroat, BDSM, and interracial action, every hardcore video is screened for reliable playback and instant browser streaming with zero signup.",
    editorialDetail:
      "Built for viewers seeking unfiltered intensity and high-energy pacing, our Hardcore hub curates top-rated full-length scenes rather than clipped teasers. Navigate directly to Anal, BDSM, or Gangbang for more specialized action.",
    queryAliases: ["hardcore", "rough", "pounding", "intense", "explicit"],
    anchorVariants: [
      "free HD hardcore porn videos",
      "intense 1080p hardcore adult scenes",
      "watch rough and explicit HD clips",
      "top-rated hardcore studio streams",
      "daily curated hardcore video hub",
    ],
    faqs: [
      {
        question: "What kind of scenes are featured in the Hardcore category?",
        answer:
          "Hardcore collects high-energy explicit scenes including rough sex, intense anal, deepthroat, interracial, BDSM, and group performances.",
      },
      {
        question: "Are Hardcore videos full length and free?",
        answer:
          "Yes. Every video plays completely free in your browser without paywalls or account signups.",
      },
      {
        question: "How does LustHub keep video streams fast?",
        answer:
          "Pages are edge-cached globally with adaptive embed players that scale cleanly on mobile and desktop networks.",
      },
    ],
    related: ["anal", "bdsm", "gangbang", "interracial", "big-tits"],
  },

  // ── WAVE-1 EU/US PROGRAMMATIC NICHES (9 — ALL VERIFIED >= 30 CURATED DB VIDEOS) ──
  {
    slug: "masturbation",
    name: "Masturbation",
    imageId: "28",
    regionGroup: "EU/US Niche",
    title: "Free Masturbation & Solo Porn HD",
    description:
      "Watch free solo & masturbation porn videos in HD on LustHub. Stream fingering, dildo play, vibrator orgasms, and webcam solo 1080p scenes daily.",
    intro:
      "Explore free masturbation and solo porn videos in crisp HD on LustHub, our deepest single-performer catalog featuring intimate fingering, dildo riding, vibrator orgasms, and live-style cam recordings. Popular across the US, UK, and Europe, every solo clip is checked for active playback and clear audio so you can watch genuine orgasms instantly with no signup.",
    editorialDetail:
      "With over 200 curated solo scenes already in our active database, Masturbation offers unmatched variety—from shy amateur bedroom sessions and petite spinners to experienced MILFs and intense squirting toy play.",
    queryAliases: ["masturbation", "solo", "dildo", "fingering", "vibrator", "toy", "webcam", "cam"],
    anchorVariants: [
      "free solo and masturbation HD videos",
      "watch intimate solo fingering 1080p clips",
      "top-rated dildo and vibrator orgasm scenes",
      "daily updated solo female porn hub",
      "curated HD masturbation video streams",
    ],
    faqs: [
      {
        question: "What types of solo videos are in LustHub's Masturbation hub?",
        answer:
          "This hub covers solo fingering, dildo and vibrator play, close-up orgasms, webcam captures, and intimate amateur bedroom sessions.",
      },
      {
        question: "Are solo masturbation clips available in 1080p HD?",
        answer:
          "Yes. Our curated solo catalog prioritizes crisp 720p and 1080p streams with clear audio.",
      },
      {
        question: "Do I have to create an account to watch solo scenes?",
        answer:
          "No account or subscription is needed—every solo video streams free immediately.",
      },
    ],
    related: ["squirt", "petite", "amateur", "lesbian", "homemade"],
  },
  {
    slug: "bbw",
    name: "BBW",
    imageId: "63",
    regionGroup: "EU/US Niche",
    title: "Free BBW & Curvy Porn Videos HD",
    description:
      "Watch free BBW & curvy porn videos in HD on LustHub. Stream thick amateurs, busty chubby MILFs, and voluptuous American & European BBW scenes daily.",
    intro:
      "Stream free BBW and curvy porn videos in HD on LustHub, celebrating thick, voluptuous, and plus-size women from the US, UK, and Europe. Our BBW catalog gathers high-rated amateur couples, busty chubby MILFs, solo toy sessions, and bold studio productions—all vetted for reliable HD playback with no registration required.",
    editorialDetail:
      "BBW enjoys one of the most loyal, high-engagement audiences in North America and Britain. By unifying BBW, curvy, chubby, and plump tags into one dedicated hub, LustHub makes it effortless to discover top-rated full-figured HD videos.",
    queryAliases: ["bbw", "chubby", "curvy", "plump", "ssbbw", "thick"],
    anchorVariants: [
      "free BBW and curvy HD porn videos",
      "watch thick and chubby 1080p scenes",
      "top-rated voluptuous BBW adult clips",
      "curated US and UK BBW streaming hub",
      "daily updated curvy BBW videos",
    ],
    faqs: [
      {
        question: "What does BBW mean on LustHub?",
        answer:
          "BBW stands for Big Beautiful Women, featuring curvy, chubby, thick, and plus-size adult performers across amateur and studio scenes.",
      },
      {
        question: "Which subgenres are popular inside the BBW category?",
        answer:
          "Viewers especially love BBW MILF, curvy big tits, thick big ass, solo masturbation, and interracial BBW clips.",
      },
      {
        question: "Are BBW videos free to stream in HD?",
        answer:
          "Yes, every BBW video on LustHub streams free in HD on both mobile and desktop.",
      },
    ],
    related: ["big-tits", "big-ass", "milf", "ebony", "amateur"],
  },
  {
    slug: "cuckold",
    name: "Cuckold",
    imageId: "32",
    regionGroup: "EU/US Niche",
    title: "Free Cuckold & Hotwife Porn HD",
    description:
      "Watch free cuckold & hotwife porn videos in HD on LustHub. Stream real cheating wives, husband-watching scenes, and BBC hotwife 1080p clips daily.",
    intro:
      "Watch free cuckold and hotwife porn videos in crisp HD on LustHub, featuring real adventurous wives, intense husband-watching scenarios, cheating fantasies, and interracial hotwife encounters. Curated for US and European viewers, every video streams instantly in 720p/1080p with verified playback and zero signup.",
    editorialDetail:
      "Cuckold and hotwife storytelling is one of the fastest-growing high-CPM niches across the United States, Germany, the Netherlands, and the UK—combining taboo tension, mature wife appeal, and authentic homemade couple dynamics.",
    queryAliases: ["cuckold", "hotwife", "cheating", "wife", "bull", "swinger"],
    anchorVariants: [
      "free cuckold and hotwife HD videos",
      "watch cheating wife 1080p porn scenes",
      "curated hotwife and bull adult clips",
      "top-rated cuckold streaming hub",
      "daily updated hotwife HD collection",
    ],
    faqs: [
      {
        question: "Are both amateur hotwife and studio cuckold videos included?",
        answer:
          "Yes. Our Cuckold hub combines authentic homemade hotwife couple videos with top American and European studio storylines.",
      },
      {
        question: "Can I find interracial and MILF hotwife clips here?",
        answer:
          "Yes, many of our highest-rated cuckold scenes feature mature wives, BBC pairings, and creampie finishes.",
      },
      {
        question: "Is viewing cuckold videos on LustHub private and free?",
        answer:
          "Completely free and private—no accounts, emails, or subscriptions are required.",
      },
    ],
    related: ["milf", "interracial", "homemade", "threesome", "creampie"],
  },
  {
    slug: "petite",
    name: "Petite",
    imageId: "65",
    regionGroup: "EU/US Niche",
    title: "Free Petite Porn Videos in 1080p",
    description:
      "Watch free petite porn videos in 1080p HD on LustHub. Stream slim spinners, tiny 18+ amateurs, and petite European & American stars daily with no signup.",
    intro:
      "Stream free petite porn videos in 1080p HD on LustHub, spotlighting slim, small-framed adult performers (18+) across American, European, and Asian productions. From intimate solo sessions and POV blowjobs to intense hardcore contrasts, every petite video in our curated feed is screened for sharp resolution and instant browser streaming without signup.",
    editorialDetail:
      "Petite and spinner performers are among the most searched traits across US and European mobile traffic. LustHub collects verified petite amateurs and elite studio models into a fast, spam-free hub refreshed daily.",
    queryAliases: ["petite", "spinner", "skinny", "slim", "tiny"],
    anchorVariants: [
      "free petite 1080p porn videos",
      "watch slim spinner HD adult scenes",
      "curated petite amateur and studio clips",
      "top-rated petite European and US videos",
      "daily updated petite streaming hub",
    ],
    faqs: [
      {
        question: "Are all performers in the Petite hub verified adults?",
        answer:
          "Yes. Every performer on LustHub is strictly 18+ and sourced from compliant adult catalogs.",
      },
      {
        question: "What subgenres are featured in the Petite category?",
        answer:
          "Popular Petite scenes span solo masturbation, POV, European amateurs, blonde and brunette spinners, and interracial hardcore.",
      },
      {
        question: "Do Petite videos support mobile HD streaming?",
        answer:
          "Yes, all videos stream smoothly in 720p or 1080p on smartphones, tablets, and desktops.",
      },
    ],
    related: ["teen", "blonde", "brunette", "masturbation", "pov"],
  },
  {
    slug: "squirt",
    name: "Squirt",
    imageId: "51",
    regionGroup: "EU/US Niche",
    title: "Free Squirt Porn Videos in 1080p",
    description:
      "Watch free squirt porn videos in 1080p HD on LustHub. Stream explosive female orgasms, solo squirting, lesbian play, and amateur wet scenes daily.",
    intro:
      "Watch free squirt porn videos in 1080p HD on LustHub, capturing explosive female orgasms across solo toy play, passionate couples, lesbian encounters, and European studio showcases. Every squirting video in our database is vetted for crisp visual clarity and reliable streaming so you can watch uninterrupted HD action with zero registration.",
    editorialDetail:
      "Squirting consistently generates high engagement and long watch durations among Western audiences who seek authentic, intense climaxes. Pair this hub with our Masturbation and Lesbian categories for even more orgasm-focused HD content.",
    queryAliases: ["squirt", "squirting", "squirter", "orgasm"],
    anchorVariants: [
      "free 1080p squirt porn videos",
      "explosive female orgasm HD clips",
      "watch amateur and solo squirting scenes",
      "top-rated squirting adult streams",
      "daily curated squirt video hub",
    ],
    faqs: [
      {
        question: "What types of squirting videos are in this hub?",
        answer:
          "You will find solo fingering and vibrator squirting, lesbian orgasms, intense POV couples, and studio squirting showcases.",
      },
      {
        question: "Are squirt videos free in HD without an account?",
        answer:
          "Yes. Every video plays free in HD right in your browser with no signup needed.",
      },
      {
        question: "How often are new squirt scenes indexed?",
        answer:
          "New top-rated squirting clips are synced into our catalog every day.",
      },
    ],
    related: ["masturbation", "lesbian", "amateur", "cumshot", "milf"],
  },
  {
    slug: "cumshot",
    name: "Cumshot",
    imageId: "4",
    regionGroup: "EU/US Niche",
    title: "Free Cumshot & Facial Porn in HD",
    description:
      "Watch free cumshot & facial porn videos in HD on LustHub. Stream messy facials, swallowing, bukkake, and explosive 1080p compilations daily with no signup.",
    intro:
      "Stream free cumshot and facial porn videos in crisp HD on LustHub, showcasing messy facials, enthusiastic swallowing, group bukkake finales, and intense POV finishes. Every video in our Cumshot hub is checked for active playback and sharp detail, giving US and European viewers instant free access with zero signup.",
    editorialDetail:
      "Cumshot and facial scenes rank among the highest-converting search intents worldwide. Our curated feed merges facial, swallow, bukkake, and blowjob finishes into one clean HD hub while keeping broken or low-res clips out.",
    queryAliases: ["cumshot", "cumshots", "facial", "facials", "swallow", "bukkake", "cumming"],
    anchorVariants: [
      "free cumshot and facial HD videos",
      "watch messy facial 1080p porn clips",
      "top-rated swallowing and cumshot scenes",
      "curated HD facial and finish hub",
      "daily updated cumshot adult streams",
    ],
    faqs: [
      {
        question: "Does the Cumshot category include facials and swallowing?",
        answer:
          "Yes. Our Cumshot hub covers messy facials, cum swallowing, bukkake, POV oral finishes, and compilation scenes.",
      },
      {
        question: "How is Cumshot different from the Creampie category?",
        answer:
          "Cumshot focuses on external finishes like facials, body cumshots, and swallowing, whereas Creampie focuses on internal finishes.",
      },
      {
        question: "Are all Cumshot videos free in HD?",
        answer:
          "Yes, every listed clip streams free in adaptive HD without registration.",
      },
    ],
    related: ["blowjob", "creampie", "pov", "gangbang", "squirt"],
  },
  {
    slug: "bdsm",
    name: "BDSM",
    imageId: "29",
    regionGroup: "EU/US Niche",
    title: "Free BDSM & Fetish Porn Videos HD",
    description:
      "Watch free BDSM & fetish porn videos in HD on LustHub. Stream bondage, femdom, spanking, rough domination, and latex 1080p scenes daily with no signup.",
    intro:
      "Explore free BDSM and fetish porn videos in crisp HD on LustHub, covering consensual bondage, strict femdom, spanking, latex fashion, and intense dominant/submissive productions from leading European and American studios. Every BDSM video streams directly in your browser in 720p/1080p with verified active playback and zero registration.",
    editorialDetail:
      "BDSM and fetish niches command strong audience loyalty across Germany, the UK, the US, and Scandinavia—where viewers actively search for specialized femdom, rope bondage, and rough hardcore aesthetics.",
    queryAliases: ["bdsm", "bondage", "femdom", "spanking", "fetish", "latex", "dominated", "submissive", "humiliation"],
    anchorVariants: [
      "free BDSM and fetish HD porn videos",
      "watch bondage and femdom 1080p clips",
      "curated European and US BDSM scenes",
      "top-rated fetish and rough domination hub",
      "daily updated BDSM adult streams",
    ],
    faqs: [
      {
        question: "What fetish subgenres appear in LustHub's BDSM hub?",
        answer:
          "Our BDSM catalog covers rope bondage, femdom, humiliation/SPH, spanking, latex, rough domination, and fetish studio productions.",
      },
      {
        question: "Are BDSM videos free to watch on mobile and desktop?",
        answer:
          "Yes. Every video plays completely free in adaptive HD with no login required.",
      },
      {
        question: "How often is the BDSM catalog refreshed?",
        answer:
          "Fresh top-rated BDSM and fetish clips are added daily through our automated EU/US sync pipeline.",
      },
    ],
    related: ["hardcore", "anal", "european", "gangbang", "milf"],
  },
  {
    slug: "gangbang",
    name: "Gangbang",
    imageId: "26",
    regionGroup: "EU/US Niche",
    title: "Free Gangbang & Orgy Porn in HD",
    description:
      "Watch free gangbang & orgy porn videos in HD on LustHub. Stream group sex, double penetration, bukkake, and European & US studio gangbangs daily.",
    intro:
      "Stream free gangbang and orgy porn videos in sharp HD on LustHub, featuring high-intensity group sex, double penetration, and multi-partner studio showcases starring top US and European performers. Every gangbang clip in our curated catalog is vetted for full-length playback and crisp 1080p quality with zero signup required.",
    editorialDetail:
      "Group sex and gangbang scenes draw high-intent viewers across North America and Europe, spotlighting iconic performers in intense anal, DP, and bukkake productions. Browse our Anal and Threesome hubs for closely related action.",
    queryAliases: ["gangbang", "orgy", "group sex", "double penetration", "dp", "multiple"],
    anchorVariants: [
      "free gangbang and orgy HD videos",
      "watch intense group sex 1080p scenes",
      "top-rated DP and gangbang adult clips",
      "curated studio gangbang streaming hub",
      "daily updated orgy and gangbang videos",
    ],
    faqs: [
      {
        question: "Does the Gangbang hub include orgies and double penetration?",
        answer:
          "Yes. This category brings together multi-partner gangbangs, group orgies, double penetration (DP), and bukkake studio releases.",
      },
      {
        question: "Are gangbang scenes full-length and free?",
        answer:
          "Yes, all videos stream free directly in your browser with no account required.",
      },
      {
        question: "Which categories are similar to Gangbang?",
        answer:
          "Viewers often pair Gangbang with our Threesome, Anal, Hardcore, and Cumshot hubs.",
      },
    ],
    related: ["threesome", "anal", "hardcore", "cumshot", "interracial"],
  },
  {
    slug: "stepmom",
    name: "Stepmom",
    imageId: "53",
    regionGroup: "EU/US Niche",
    title: "Free Stepmom Porn Videos in HD",
    description:
      "Watch free stepmom porn videos in HD on LustHub. Stream taboo family roleplay, busty stepmoms, mature seduction, and 1080p studio stories daily.",
    intro:
      "Watch free stepmom porn videos in 1080p HD on LustHub, featuring story-driven adult roleplay starring glamorous American and European MILFs. Every scene in our Stepmom hub involves consenting verified adults (18+) and is screened for smooth playback, clear dialogue, and top viewer ratings—streaming completely free without registration.",
    editorialDetail:
      "Stepmom and taboo adult fantasy is consistently one of the top-searched storylines in the United States, Canada, and the United Kingdom. LustHub curates high-production narrative studios alongside popular mature stars into one dedicated HD hub.",
    queryAliases: ["stepmom", "step mom", "stepmother", "step aunt", "step mother", "familyswap"],
    anchorVariants: [
      "free HD stepmom porn videos",
      "story-driven stepmom 1080p roleplay",
      "watch busty stepmom adult scenes",
      "curated US and European stepmom hub",
      "daily updated stepmom video streams",
    ],
    faqs: [
      {
        question: "Are all performers in Stepmom roleplay videos consenting adults?",
        answer:
          "Yes. Every scene features strictly verified adult actors (18+) performing fictional roleplay from compliant studios.",
      },
      {
        question: "What makes Stepmom different from the main MILF category?",
        answer:
          "Stepmom focuses specifically on narrative family-fantasy roleplay scenes, whereas MILF spans all mature amateur, solo, and studio genres.",
      },
      {
        question: "Can I watch full Stepmom episodes free in HD?",
        answer:
          "Yes, every stepmom video streams free in adaptive HD on mobile and desktop with zero signup.",
      },
    ],
    related: ["milf", "creampie", "big-tits", "cuckold", "blonde"],
  },

  // ── GLOBAL SECONDARY CATEGORIES (6 — ALL EXISTING URLS PRESERVED) ──────────
  {
    slug: "japanese",
    name: "Japanese",
    imageId: "52",
    regionGroup: "Global",
    title: "Free Japanese JAV Porn Videos HD",
    description:
      "Watch free Japanese JAV porn videos in HD on LustHub. Stream uncensored, English-subtitled, amateur, and top studio Japanese adult titles daily.",
    intro:
      "Watch free Japanese JAV porn videos in crisp HD on LustHub, featuring iconic Tokyo studios, English-subtitled storylines, decensored releases, and authentic Japanese amateurs. Every JAV title is indexed cleanly with active stream verification so fans worldwide can watch full-length HD Japanese adult videos without registration.",
    editorialDetail:
      "Japanese adult video (JAV) maintains a massive global following across the US, Europe, and Asia thanks to detailed storytelling, memorable studio codes, and distinctive production craft. Explore our Asian and Hentai hubs for closely related content.",
    queryAliases: ["japanese", "jav", "uncensored", "decensored", "tokyo", "japan"],
    anchorVariants: [
      "free Japanese JAV HD porn videos",
      "uncensored Japanese 1080p adult scenes",
      "watch top-rated JAV studio releases",
      "curated Japanese amateur and JAV hub",
      "daily updated Japanese porn streams",
    ],
    faqs: [
      {
        question: "Does LustHub include uncensored and English-subtitled JAV?",
        answer:
          "Yes. Our Japanese catalog indexes decensored, uncensored, English-subbed, and classic studio JAV titles in HD.",
      },
      {
        question: "Can I find specific JAV studio codes on LustHub?",
        answer:
          "Yes—you can browse our Japanese hub or search by studio code directly using the top search bar.",
      },
      {
        question: "Are Japanese JAV videos free to stream?",
        answer:
          "All Japanese videos stream free in your browser with no signup required.",
      },
    ],
    related: ["asian", "korean", "hentai", "creampie", "amateur"],
  },
  {
    slug: "asian",
    name: "Asian",
    imageId: "11",
    regionGroup: "Global",
    title: "Free Asian Porn Videos in 1080p HD",
    description:
      "Watch free Asian porn videos in 1080p HD on LustHub. Browse Japanese JAV, Korean, Chinese, Thai, and Western Asian stars daily with no signup.",
    intro:
      "Stream free Asian porn videos in 1080p HD on LustHub, uniting Japanese JAV releases, Korean amateur couples, Chinese and Southeast Asian clips, and Asian-American studio stars. Every video is verified for working HD playback and clean metadata, offering instant free streaming on mobile and desktop without registration.",
    editorialDetail:
      "Spanning petite amateurs, glamorous studio icons, and authentic homemade sessions, our Asian hub bridges East Asian, Southeast Asian, and Western Asian-American adult entertainment in one high-speed catalog.",
    queryAliases: ["asian", "asians", "chinese", "thai", "vietnamese", "filipino", "japanese", "korean"],
    anchorVariants: [
      "free 1080p Asian porn videos",
      "curated Asian amateur and JAV clips",
      "watch petite Asian HD adult scenes",
      "daily updated Asian video streaming hub",
      "top-rated East and Southeast Asian porn",
    ],
    faqs: [
      {
        question: "Which Asian niches are included in this category?",
        answer:
          "The Asian hub brings together Japanese JAV, Korean, Chinese, Thai, Filipino, Indonesian, and Asian-American HD videos.",
      },
      {
        question: "Are Asian videos updated every day?",
        answer:
          "Yes, fresh high-rated Asian releases are synced automatically each day.",
      },
      {
        question: "Do I need an account to stream Asian HD videos?",
        answer:
          "No signup is needed—all streams are free and mobile-ready.",
      },
    ],
    related: ["japanese", "korean", "indian", "indonesia", "petite"],
  },
  {
    slug: "hentai",
    name: "Hentai",
    imageId: "42",
    regionGroup: "Global",
    title: "Free Hentai Porn Videos in 1080p",
    description:
      "Watch free hentai porn videos in 1080p HD on LustHub. Stream uncensored 2D anime, 3D SFM animation, subbed, and fantasy hentai daily with no signup.",
    intro:
      "Watch free hentai porn videos in sharp 1080p HD on LustHub, showcasing classic 2D Japanese adult anime, English-subbed episodes, and modern 3D SFM animated clips. Every hentai title streams smoothly on phones and computers without registration, curated to avoid broken mirrors and spam links.",
    editorialDetail:
      "Adult animation enjoys strong search demand across the US, Europe, and Asia—combining fantasy storytelling, cosplay aesthetics, and crisp 60fps 3D rendering.",
    queryAliases: ["hentai", "anime", "3d", "cartoon", "sfm", "rule34"],
    anchorVariants: [
      "free 1080p hentai porn videos",
      "uncensored anime and 3D hentai clips",
      "watch subbed hentai HD episodes",
      "curated adult animation video hub",
      "daily updated hentai streaming catalog",
    ],
    faqs: [
      {
        question: "Does the Hentai category include both 2D anime and 3D animations?",
        answer:
          "Yes. You can watch classic 2D Japanese hentai alongside 3D SFM and Blender animated adult clips.",
      },
      {
        question: "Are hentai episodes free to watch in HD?",
        answer:
          "Yes, every animated clip streams free in HD directly in your browser.",
      },
      {
        question: "Which categories pair well with Hentai?",
        answer:
          "Fans of Hentai often browse our Japanese, Asian, and Petite HD categories.",
      },
    ],
    related: ["japanese", "asian", "korean", "teen"],
  },
  {
    slug: "korean",
    name: "Korean",
    imageId: "11",
    regionGroup: "Global",
    title: "Free Korean Porn Videos in 1080p",
    description:
      "Watch free Korean porn videos in 1080p HD on LustHub. Stream amateur Korean couples, BJ cam clips, and East Asian adult scenes daily with no signup.",
    intro:
      "Explore free Korean porn videos in 1080p HD on LustHub, highlighting authentic Korean amateur couples, popular BJ webcam recordings, and sleek East Asian adult clips. Every video is verified for reliable browser streaming on mobile and desktop with zero registration barriers.",
    editorialDetail:
      "Korean adult clips stand out for high-clarity webcam lighting, natural amateur chemistry, and enthusiastic global demand across East Asia, the US, and Europe.",
    queryAliases: ["korean", "korea", "k-bj", "korean bj"],
    anchorVariants: [
      "free 1080p Korean porn videos",
      "watch Korean amateur and BJ cam clips",
      "curated Korean HD adult scenes",
      "daily updated Korean streaming hub",
      "top-rated East Asian Korean videos",
    ],
    faqs: [
      {
        question: "What kind of Korean videos are on LustHub?",
        answer:
          "Our Korean hub features authentic amateur couples, Korean BJ webcam shows, solo clips, and East Asian HD scenes.",
      },
      {
        question: "Can I stream Korean videos free on mobile?",
        answer:
          "Yes, every video streams free in adaptive HD on iOS, Android, and desktop.",
      },
      {
        question: "Are broken Korean embeds removed automatically?",
        answer:
          "Yes, our daily cleanup removes unavailable upstream videos automatically.",
      },
    ],
    related: ["asian", "japanese", "amateur", "homemade", "masturbation"],
  },
  {
    slug: "indian",
    name: "Indian",
    imageId: "59",
    regionGroup: "Global",
    title: "Free Indian Desi Porn Videos HD",
    description:
      "Watch free Indian Desi porn videos in HD on LustHub. Stream authentic amateur couples, bhabhi clips, and South Asian adult videos daily with no signup.",
    intro:
      "Watch free Indian Desi porn videos in crisp HD on LustHub, featuring authentic Indian amateur couples, bhabhi clips, solo recordings, and South Asian studio scenes. Every video loads smoothly in your mobile or desktop browser with verified active playback and zero registration.",
    editorialDetail:
      "Indian (Desi) adult content draws huge daily global viewership across India, the UK, Canada, and the US—prized for authentic homemade couples and expressive regional variety.",
    queryAliases: ["indian", "desi", "bhabhi", "hindi", "bengali", "tamil"],
    anchorVariants: [
      "free Indian Desi HD porn videos",
      "watch authentic Indian amateur clips",
      "curated Desi bhabhi and couple scenes",
      "daily updated Indian video hub",
      "top-rated South Asian HD streams",
    ],
    faqs: [
      {
        question: "What styles of Indian videos are available on LustHub?",
        answer:
          "You can watch homemade Indian couples, Desi bhabhi clips, solo recordings, and professional South Asian scenes in HD.",
      },
      {
        question: "Do Indian Desi videos play smoothly on mobile networks?",
        answer:
          "Yes, our responsive player adapts cleanly to mobile connections with zero app install required.",
      },
      {
        question: "Is LustHub free to use?",
        answer:
          "Completely free—no registration or credit card is ever asked.",
      },
    ],
    related: ["asian", "indonesia", "amateur", "homemade", "milf"],
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    imageId: "8",
    regionGroup: "Global",
    title: "Free Indonesian Porn Videos in HD",
    description:
      "Watch free Indonesian porn videos in HD on LustHub. Stream Southeast Asian amateur couples, homemade clips, and curated HD scenes daily with no signup.",
    intro:
      "Stream free Indonesian porn videos in HD on LustHub, showcasing authentic Southeast Asian amateur couples, candid homemade sessions, and regional Asian adult clips. Every listing is checked for working playback and fast mobile loading without signup.",
    editorialDetail:
      "Our Indonesian hub focuses on verified amateur and homemade clips across Southeast Asia, linked cleanly with our broader Asian, Indian, and Amateur catalogs.",
    queryAliases: ["indonesia", "indonesian", "indo", "bokep", "hijab", "abg", "tante", "colmek"],
    anchorVariants: [
      "free Indonesian HD porn videos",
      "Southeast Asian amateur couple clips",
      "watch Indonesian homemade adult scenes",
      "curated Indonesian HD video hub",
      "daily updated Indonesian streams",
    ],
    faqs: [
      {
        question: "What videos are featured in LustHub's Indonesian hub?",
        answer:
          "This hub collects authentic Indonesian and Southeast Asian amateur couple clips and homemade HD videos.",
      },
      {
        question: "Are Indonesian clips verified for active playback?",
        answer:
          "Yes, dead links and spam uploads are filtered out automatically.",
      },
      {
        question: "Do I need an account to watch?",
        answer:
          "No signup is needed—all streams play free in your browser.",
      },
    ],
    related: ["asian", "indian", "amateur", "homemade"],
  },
];

/**
 * Map of slug → CategoryConfig for O(1) lookup.
 */
export const CATEGORY_MAP: Map<string, CategoryConfig> = new Map(
  TIER1_CATEGORIES.map((cat) => [cat.slug, cat])
);

/**
 * Map of lowercase name/slug → CategoryConfig for alias & SQL lookups.
 */
const CATEGORY_BY_KEY: Map<string, CategoryConfig> = new Map(
  TIER1_CATEGORIES.flatMap((cat) => [
    [cat.slug.toLowerCase(), cat] as const,
    [cat.name.toLowerCase(), cat] as const,
  ])
);

/**
 * Returns the CategoryConfig for a given slug, or null if not a Tier-1 category.
 */
export function getCategoryBySlug(slug: string): CategoryConfig | null {
  return CATEGORY_MAP.get(slug) ?? null;
}

/**
 * Returns all Tier-1 slugs as a Set for O(1) membership checks.
 */
export const TIER1_SLUGS: Set<string> = new Set(TIER1_CATEGORIES.map((c) => c.slug));

/**
 * Top EU/US Tier-1 category hubs prioritized in sitewide chrome, footer & fallbacks.
 */
export const EU_US_PRIORITY_SLUGS: string[] = [
  "european",
  "milf",
  "amateur",
  "blonde",
  "brunette",
  "big-tits",
  "big-ass",
  "pov",
  "anal",
  "creampie",
  "latina",
  "ebony",
  "interracial",
  "blowjob",
  "lesbian",
  "threesome",
  "homemade",
  "hardcore",
  "teen",
];

/**
 * Returns the expanded list of search terms / aliases for a category name or slug,
 * used by PostgreSQL word-boundary regex filtering so e.g. "European" matches
 * "czech", "french", "german", "british", etc.
 */
export function getCategorySearchTerms(nameOrSlug: string): string[] {
  const key = nameOrSlug.trim().toLowerCase();
  const cat = CATEGORY_BY_KEY.get(key);
  if (!cat) return key ? [key] : [];
  return Array.from(
    new Set([cat.name.toLowerCase(), ...cat.queryAliases.map((a) => a.toLowerCase())])
  );
}

/**
 * Precompiled JS word-boundary regexes per category for fast watch-page routing.
 */
const CATEGORY_MATCHERS: Array<{ cat: CategoryConfig; regex: RegExp }> = TIER1_CATEGORIES.map(
  (cat) => {
    const terms = Array.from(
      new Set([cat.name.toLowerCase(), ...cat.queryAliases.map((a) => a.toLowerCase())])
    ).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return {
      cat,
      regex: new RegExp(`\\b(?:${terms.join("|")})(?:n|s|ns|es)?\\b`, "i"),
    };
  }
);

/**
 * Matches a video's keywords and title against all 34 Tier-1 categories using
 * word-boundary alias detection. EU/US Core & Niche hubs appear first in TIER1_CATEGORIES
 * so Western content routes cleanly into high-CPM hubs instead of Asian fallbacks.
 */
export function matchTier1Categories(
  title: string,
  keywords?: string | null,
  limit = 4
): CategoryConfig[] {
  const kwText = (keywords || "").trim();
  const titleText = (title || "").trim();
  const matched: CategoryConfig[] = [];
  const seen = new Set<string>();

  // Pass 1: match against keywords first (highest topical precision)
  if (kwText) {
    for (const { cat, regex } of CATEGORY_MATCHERS) {
      if (regex.test(kwText) && !seen.has(cat.slug)) {
        seen.add(cat.slug);
        matched.push(cat);
        if (matched.length >= limit) return matched;
      }
    }
  }

  // Pass 2: match against title if we still need more categories
  if (titleText) {
    for (const { cat, regex } of CATEGORY_MATCHERS) {
      if (regex.test(titleText) && !seen.has(cat.slug)) {
        seen.add(cat.slug);
        matched.push(cat);
        if (matched.length >= limit) return matched;
      }
    }
  }

  return matched;
}

/**
 * Deterministically picks one of a category's 5 varied 3-7 word descriptive anchors
 * based on a stable seed (such as video ID or source slug) — zero SSR/hydration mismatch
 * and prevents identical exact-match anchor spam across the site.
 */
export function pickCategoryAnchor(cat: CategoryConfig, seed: string): string {
  const variants = cat.anchorVariants;
  if (!variants || variants.length === 0) {
    return `free HD ${cat.name} porn videos`;
  }
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return variants[hash % variants.length];
}

/**
 * Cleans ugly leading Eporner numeric dump prefixes (e.g. "4965813 A Real Tik Toker...")
 * for H1 / display / Breadcrumb readability WITHOUT changing canonical watch URL slugs.
 */
export function cleanDisplayVideoTitle(rawTitle: string): string {
  if (!rawTitle) return "HD Adult Video";
  const cleaned = rawTitle
    .replace(/^\s*\d{5,9}\s*[-–:|]?\s+/u, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned.length >= 8 ? cleaned : rawTitle.trim();
}
