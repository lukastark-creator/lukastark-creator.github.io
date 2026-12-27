/* ==========================================================================
   catalog.js : the only file you edit to update the site
   ==========================================================================

   ADD A NEW PROJECT IN 10 SECONDS
   1. Copy the block below.
   2. Paste it inside the `projects: [ ... ]` list further down.
   3. Change the text, save, push. The card, modal, filter counts and
      fallback artwork are all created for you.

    {
      title: "My New Tool",
      category: "tools",                     // "tools" or "games" (a new word adds a new filter tab)
      status: "LIVE",                        // "LIVE", "IN DEV", or any short label
      price: "$5 one-time",
      tagline: "One sentence shown on the card.",
      tags: ["OBS Studio", "100% Offline"],
      highlights: ["First feature", "Second feature"],
      coverImage: "assets/my-new-tool.jpg",  // 1600 x 900 works best
      primaryCta: { label: "Buy on Ko-fi ($5)", url: "https://ko-fi.com/s/XXXXXXX" }
    },

   OPTIONAL EXTRAS FOR ANY PROJECT
      featured: true                 Wide card with the "FLAGSHIP" badge.
      description: "..."             Longer text for the modal. Without it, the tagline is used.
      subtitle: "..."                Small credit line under the title.
      platform: "Windows PC"         Badge beside the status.
      highlight: true                Accent-coloured border and status badge.
      secondaryCta: { label, url }   A second button in the modal.
                                     Use action: "trailer" instead of url to play the trailer.
      itchUrl: "https://..."         Adds an "Also on itch.io" button in the modal.
      trailerVideo: "assets/x.mp4"   Trailer player in the modal and a badge on the card.
      youtubeEmbedUrl: "https://..." Same, from YouTube. Used instead of trailerVideo.
                                     Keep "/shorts/" in the link for vertical videos.
      trailerNote: "..."             Small warning under the player.
      accent: "#2CE6FF"              Colour of the fallback artwork and small details.
      art: "widgets"                 Fallback artwork: "widgets", "dose", "ridge", "swarm" or "orbit".

   GOOD TO KNOW
   - Leave out primaryCta and the button becomes "Follow Development on GitHub".
   - A missing coverImage file is fine. Artwork is drawn until you add it.
   - A missing trailer file is fine too. On the live site the Trailer buttons
     stay hidden until the file is there.
   - YouTube trailers only play on the live site, not when you double-click
     index.html, because YouTube refuses to play inside local files.
   - Every block needs a comma after its closing brace.
   ========================================================================== */

window.SITE_CATALOG = {

  /* --- Your links ---------------------------------------------------------
     An empty link ("") is hidden on the site, so nothing ever points nowhere. */
  links: {
    shop: "https://ko-fi.com/H5Y22D4QM9/shop",     // coral "Shop on Ko-fi" button: your whole shop
    commission: "https://ko-fi.com/H5Y22D4QM9",    // "Commission on Ko-fi" button. Swap in a commission listing if you make one
    kofi: "https://ko-fi.com/H5Y22D4QM9",           // your Ko-fi page: footer link and the workshop tile
    github: "https://github.com/lukastark-creator",

    youtube: "https://www.youtube.com/@lukaStark-creator",
    tiktok: "https://www.tiktok.com/@lukastarkcreator",

    email: "lukabebia0608@gmail.com"
  },

  /* --- The main button in the hero ---------------------------------------- */
  heroCta: { label: "Get StreamForge — $7", url: "https://ko-fi.com/s/2c1d2a1136" },

  /* --- Filter tabs, in order. "All" is added automatically. --------------- */
  categories: [
    { id: "tools", label: "Tools" },
    { id: "games", label: "Games" }
  ],

  /* --- Your projects, in the order they appear ---------------------------- */
  projects: [
    {
      title: "StreamForge Local Kit",
      category: "tools",
      featured: true,
      status: "LIVE",
      price: "$7 one-time",
      tagline: "5-in-1 offline OBS Studio widget pack with a visual customizer, 4 built-in themes, and a live OBS control dock.",
      description: "Five OBS browser-source widgets that run from a folder on your own computer. Open the visual customizer, pick a theme, edit your text, and paste the URL into OBS. While you stream, update goals and scores from a dock inside OBS.",
      tags: ["OBS Studio", "HTML/CSS/JS", "100% Offline", "Windows / Mac / Linux"],
      highlights: [
        "Animated Countdown Ring",
        "Shimmering Goal Bar + Live OBS Control Dock",
        "Rotating Socials Pill",
        "Pomodoro Timer with Task Checklist",
        "Top-5 Leaderboard",
        "4 Themes: Cyber Neon, Cozy Lo-Fi, Minimal Glass, Broadcast Pro",
        "Zero accounts or monthly fees"
      ],
      accent: "#2CE6FF",
      art: "widgets",
      coverImage: "assets/streamforge-cover.jpg",
      // itchUrl: "https://lukastark-creator.itch.io/streamforge-local-kit",   // <-- remove the two slashes at the start and paste your itch.io link
      primaryCta: { label: "Buy on Ko-fi ($7)", url: "https://ko-fi.com/s/2c1d2a1136" },
      secondaryCta: { label: "GitHub Showcase", url: "https://github.com/lukastark-creator/streamforge-local-kit" }
    },

    {
      title: "DeckLocal",
      category: "tools",
      status: "LIVE",
      price: "$7 one-time",
      platform: "Windows PC",
      tagline: "Turn any phone into a touch deck for OBS Studio, soundboards and PC hotkeys. No subscription, no cloud.",
      description: "Run one small app on your PC, scan the QR code, and your phone becomes a stream deck. Switch scenes, mute your mic, go live, fire sounds and press PC shortcuts with one tap. Lamps on every key follow OBS in real time, and a visual editor on your PC updates the phone as you type. It all stays on your own Wi-Fi.",
      tags: ["OBS Studio", "Stream Deck", "100% Offline", "Windows", "iPhone / Android"],
      highlights: [
        "Scan a QR code to connect any phone or tablet",
        "Built-in OBS control with live tally lights, no plugins",
        "Soundboard with 6 starter sounds plus your own MP3s",
        "PC hotkeys, media keys, apps, links and webhooks",
        "Macros that chain up to 5 actions in one tap",
        "Drag-and-drop editor that updates your phone instantly",
        "4 Themes: Cyber Neon, Cozy Lo-Fi, Minimal Glass, Broadcast Pro",
        "Zero accounts or monthly fees"
      ],
      accent: "#2CE6FF",
      art: "widgets",
      coverImage: "assets/decklocal-cover.jpg",
      // itchUrl: "https://lukastark-creator.itch.io/decklocal",   // <-- remove the two slashes at the start once the itch.io page is live
      primaryCta: { label: "Buy on Ko-fi ($7)", url: "https://ko-fi.com/s/d3bcef139d" }
    },

    {
      title: "RED DOSE",
      subtitle: "A Game by Stark",
      category: "games",
      featured: false,
      status: "LIVE",
      highlight: true,
      price: "Free",
      platform: "Windows PC",
      tagline: "Five people took the red medicine. They stopped dying. Fast-paced zombie FPS with 30 guns, drivable vehicles, 5 bosses, and doubling waves.",
      tags: ["Unity", "Windows PC", "FPS", "30 Guns", "Vehicles", "5 Bosses"],
      highlights: [
        "5 handcrafted levels with escalating, doubling zombie waves",
        "30 distinct weapons (including Hand Railgun and Hellpipe)",
        "Drivable combat vehicles — shoot straight from a motorcycle on the road",
        "5 mutated bosses (from Ghoul and Skinless up to Colossus)",
        "Standalone Windows PC download, free or pay what you want"
      ],
      accent: "#E11D48",
      art: "dose",
      coverImage: "assets/red-dose-cover.jpg",

      /* TRAILER. The MP4 plays until youtubeEmbedUrl has a link, then YouTube
         is used instead. Any YouTube link to the video works. */
      trailerVideo: "assets/red-dose-trailer.mp4",
      youtubeEmbedUrl: "https://www.youtube.com/shorts/41KiAHdR1tk",   // "/shorts/" links get a vertical player
      trailerNote: "Trailer contains flashing lights, blood and gore.",

      // itchUrl: "https://lukastark-creator.itch.io/red-dose",   // <-- remove the two slashes at the start once the itch.io page is live
      primaryCta: { label: "Get It on Ko-fi (Free)", url: "https://ko-fi.com/s/1dac9c892e" },
      secondaryCta: { label: "Watch Trailer", action: "trailer" }
    },

    {
      title: "Didgori — Historical War Project",
      category: "games",
      featured: false,
      status: "IN DEV",
      price: "Devlog",
      tagline: "Historically grounded tactical action game built in Unity, recreating the Battle of Didgori with period-accurate atmosphere and mechanics.",
      tags: ["Unity", "C#", "Historical", "3D / Systems"],
      highlights: [
        "Built in Unity/C#",
        "Focused on historical authenticity, combat systems, and immersive battlefield scale",
        "Currently in active development"
      ],
      accent: "#E0A458",
      art: "ridge",
      coverImage: "assets/didgori-cover.jpg"
    }
  ]
};
