/* ===== EDIT THIS FILE to change your links, products and articles ===== */
const SITE = {
  name: "Petal & Pixel",
  tagline: "CURATED LIVING. THOUGHTFUL DISCOVERIES.",
  gumroad: "https://ayeshakraft6.gumroad.com/",
  email: "ayeshakurhe@gmail.com",
  social: { Pinterest: "https://in.pinterest.com/ayeshakurhe/" },
  newsletterAction: ""                            // <- paste a free form service URL here (see README). Empty = form stays off.
};

const CATS = {
  beauty:    { title: "Beauty",       file: "beauty.html",     intro: "Quiet rituals, considered skincare and a vanity that feels like a small sanctuary.", subs: { skincare: "Skincare", accessories: "Beauty accessories", vanity: "Vanity organization", inspiration: "Inspiration" } },
  fashion:   { title: "Fashion",      file: "fashion.html",    intro: "Pieces that earn their place: refined everyday outfits, bags, jewellery and seasonal edits.", subs: { outfits: "Everyday outfits", bags: "Bags", jewellery: "Jewellery", accessories: "Accessories", seasonal: "Seasonal" } },
  home:      { title: "Home & Decor", file: "home-decor.html", intro: "Calm bedrooms, thoughtful desk setups and rooms that feel layered, not crowded.", subs: { bedroom: "Bedroom", desk: "Desk setups", decor: "Interior decor", organization: "Organization" } },
  lifestyle: { title: "Lifestyle",    file: "lifestyle.html",  intro: "Self-care, productivity, journaling and reading for an unhurried, intentional life.", subs: { "self-care": "Self-care", productivity: "Productivity", journaling: "Journaling", reading: "Reading" } }
};

/* Preview product cards only. They are NOT real products or affiliate links.
   Replace them with genuine products, accurate prices, licensed images and approved affiliate URLs before promoting. */
const PRODUCTS = [
  { id: "p1", cat: "beauty",    sub: "vanity",       name: "Glass Vanity Organiser",     desc: "A clear, tiered tray that keeps daily essentials within reach.", price: "", url: "", image: "", preview: true },
  { id: "p2", cat: "beauty",    sub: "skincare",     name: "Barrier-Support Moisturiser", desc: "A light, fragrance-free cream for an easy morning routine.",   price: "", url: "", image: "", preview: true },
  { id: "p3", cat: "fashion",   sub: "bags",         name: "Structured Everyday Tote",    desc: "An example of the kind of considered everyday accessory featured in The Edit.",           price: "", url: "", image: "", preview: true },
  { id: "p4", cat: "fashion",   sub: "jewellery",    name: "Minimal Gold Hoops",          desc: "Lightweight hoops that go from desk to dinner.",               price: "", url: "", image: "", preview: true },
  { id: "p5", cat: "home",      sub: "bedroom",      name: "Washed Linen Bedding Set",    desc: "Soft, breathable layers in a neutral palette.",                price: "", url: "", image: "", preview: true },
  { id: "p6", cat: "home",      sub: "desk",         name: "Walnut Desk Shelf",           desc: "Lifts your screen and frees up space for what matters.",       price: "", url: "", image: "", preview: true },
  { id: "p7", cat: "lifestyle", sub: "journaling",   name: "Linen-Bound Journal",         desc: "Thick, smooth pages for morning pages and weekly plans.",      price: "", url: "", image: "", preview: true },
  { id: "p8", cat: "lifestyle", sub: "self-care",    name: "Ceramic Candle Vessel",       desc: "A reusable matte vessel for an evening wind-down.",            price: "", url: "", image: "", preview: true }
];

const DIGITAL = [
  { name: "Digital Planners",   desc: "Printable and tablet-ready planning pages." },
  { name: "Vision Boards",      desc: "Layouts for mapping out the year ahead." },
  { name: "Journals",           desc: "Guided pages for reflection and gratitude." },
  { name: "Canva Templates",    desc: "Editable designs for your own projects." },
  { name: "Productivity Tools", desc: "Trackers and checklists to simplify your week." }
].map((d, i) => ({ ...d, cat: "lifestyle", id: "d" + i, url: SITE.gumroad, price: "", image: "" }));

/* Original starter articles. Add your own photographs and update details as the site grows. */
const ARTICLES = [
  { slug: "beautiful-everyday-routine", cat: "lifestyle", sub: "self-care", date: "2026-11-02", title: "The Art of Creating a Beautiful Everyday Routine", excerpt: "Small, repeatable rituals that make ordinary days feel considered.", image: "", products: ["p7", "p8"],
    body: ["A beautiful routine is rarely about doing more. It starts with choosing two or three moments in your day and giving them a little care: a slow morning drink, a tidy desk, a few quiet minutes before bed.", "Begin with what you already do. Add one object you love to each ritual, then protect the time. Consistency matters far more than ambition.", "Choose rituals that fit your real schedule. A routine should support your day, not become another task to complete."] },
  { slug: "elegant-bedroom-decor-ideas", cat: "home", sub: "bedroom", date: "2026-10-26", title: "15 Elegant Bedroom Decor Ideas", excerpt: "Texture, restraint and soft light for a bedroom that feels like a retreat.", image: "", products: ["p5", "p6"],
    body: ["Start with a calm base: warm whites, soft taupes and one muted accent. Layer textures such as linen, wool and wood instead of adding more colour.", "Lighting does the rest. Choose warm bulbs, place lamps at different heights and keep surfaces clear.", "Finish with a small edit: remove what feels distracting, keep what serves a purpose and let a few meaningful details stand out."] },
  { slug: "beauty-organization-guide", cat: "beauty", sub: "vanity", date: "2026-10-18", title: "The Ultimate Beauty Organization Guide", excerpt: "Edit, group and display your products so every morning feels easier.", image: "", products: ["p1", "p2"],
    body: ["Begin by removing everything and keeping only what you use. Group what remains by routine: skincare, base, finishing touches.", "Choose clear, uniform containers so your vanity looks calm and you can see what you have at a glance.", "Review the arrangement every few weeks and adjust it as your routine changes. The best system is one that remains easy to use."] },
  { slug: "timeless-everyday-wardrobe", cat: "fashion", sub: "outfits", date: "2026-10-09", title: "Building a Timeless Everyday Wardrobe", excerpt: "A short list of well-made pieces that work together all year.", image: "", products: ["p3", "p4"],
    body: ["A timeless wardrobe is built around a neutral palette and good fit. Choose pieces that combine easily so fewer items make more outfits.", "Invest in the things you reach for most, such as a bag, a coat and simple jewellery, and keep the rest affordable.", "Before buying something new, consider whether it works with at least three pieces you already own. This simple check can make a wardrobe more versatile."] },
  { slug: "guide-to-a-more-organized-life", cat: "lifestyle", sub: "productivity", date: "2026-09-30", title: "Your Guide to a More Organized Life", excerpt: "Simple systems for your space, your time and your to-do list.", image: "", products: ["p6", "p7"],
    body: ["Organization works best when it is easy to maintain. Give every item a home, plan your week in one place and review it on the same day each week.", "Start with the area that causes the most daily friction and build from there.", "Keep the system visible and simple. If it takes too many steps to maintain, remove a step until it feels natural."] },
  { slug: "creating-your-dream-life-2027", cat: "lifestyle", sub: "journaling", date: "2026-09-21", title: "Creating Your Dream Life in 2027", excerpt: "Reflect, set intentions and turn them into a year you can plan.", image: "", products: ["p7", "p8"],
    body: ["Begin by looking back: what gave you energy this year, and what drained it? Let those answers shape a handful of clear intentions for 2027.", "Turn each intention into one small monthly action. A plan you can follow beats a perfect one you abandon.", "Revisit your intentions throughout the year. Goals can change as you learn more about what matters to you."] }
];
