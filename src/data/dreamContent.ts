import capAutomationImage from "../assets/cap-automation.jpg";
import capInkImage from "../assets/cap-ink.jpg";
import capMachineryImage from "../assets/cap-machinery.jpg";
import capPaperImage from "../assets/cap-paper.jpg";
import cultureDinnerImage from "../assets/culture-dinner.jpg";
import cultureNaptimeImage from "../assets/culture-naptime.jpg";
import founderAlbertImage from "../assets/founder-albert.jpg";
import leaderSnowyImage from "../assets/leader-snowy.jpg";

const oldSiteAsset = (fileName: string) => `/old-site/${fileName}`;

export const PAPER_MATERIAL_SAMPLE_IMAGE = "/paper-material-samples.png";

const bindingImage = oldSiteAsset("binding.jpg");
const boardBooksImage = oldSiteAsset("board-books.jpg");
const finishingImage = oldSiteAsset("finishing.jpg");
const officeImage = oldSiteAsset("office.jpg");
const packagingImage = oldSiteAsset("packaging.jpg");
const printingImage = oldSiteAsset("printing.png");
const samplesImage = oldSiteAsset("samples.jpg");
const workBoxset = oldSiteAsset("work-boxset.png");
const workNormalDieCuts = oldSiteAsset("work-normal-books-with-die-cuts.png");
const workNoveltyBooks = oldSiteAsset("work-novelty-books.png");
const workPopUp = oldSiteAsset("work-pop-up.png");
const workSliderBooks = oldSiteAsset("work-slider-books.png");
const workSoundModule = oldSiteAsset("work-sound-module.png");
const workSoundModules = oldSiteAsset("work-sound-modules.jpg");
const workTabbedBooks = oldSiteAsset("work-tabbed-books.png");
const workTouchfeel = oldSiteAsset("work-touchfeel.png");
const workWheelBooks = oldSiteAsset("work-wheel-books.png");

export const SOURCE_LINKS = {
  home: "https://www.dcprinthk.com/",
  about: "https://www.dcprinthk.com/about/",
  services: "https://www.dcprinthk.com/services/",
  showcase: "https://www.dcprinthk.com/showcase/",
  showcaseUpdated: "https://www.dcprinthk.com/showcase-updated/",
  sustainability: "https://www.dcprinthk.com/sustainability/",
  materials: "https://www.dcprinthk.com/materials-surface-finishing/",
  contact: "https://www.dcprinthk.com/contact/",
  pdf: "E:/LiuLanQi/DC__Leiturinha-2026_-_3.17.pdf",
} as const;

export const CONTACT = {
  email: "Hello@dreamcolourprint.com",
  mailto: "hello@dreamcolourprint.com",
  phone: "+86 135 1018 3655",
  tel: "+8613510183655",
  location: "Dapeng New District, Shenzhen, Guangdong, China",
} as const;

export const COMPANY_FACTS = [
  {
    value: "2000",
    label: "Established",
    note: "Family-owned international printing solutions provider.",
    source: SOURCE_LINKS.about,
  },
  {
    value: "24,000 sqm",
    label: "Facility",
    note: "Current Dapeng New District site, moved in 2022.",
    source: SOURCE_LINKS.pdf,
  },
  {
    value: "350-400",
    label: "Seasonal staff",
    note: "Staffing varies with production seasonality.",
    source: SOURCE_LINKS.pdf,
  },
  {
    value: "<4 years",
    label: "Average equipment age",
    note: "A modern children-book manufacturing facility for conventional and hand assembly.",
    source: SOURCE_LINKS.pdf,
  },
] as const;

export const LEADERSHIP_STORIES = [
  {
    id: "albert",
    name: "Albert Chan",
    role: "Founder",
    image: founderAlbertImage,
    accent: "var(--ink-yellow)",
    paragraphs: [
      "Albert Chan built Dream Colour from the ground up, first by taking care of small briefs, then by learning where ordinary print factories usually said no.",
      "The logo grew from a simple belief: colour should make work feel open, generous and alive. That belief still shapes how the company treats books, machines and people.",
    ],
    details: [
      "Started with practical problem solving, not ceremony.",
      "Chose complex craft and custom equipment as the difference.",
      "Set a culture that values patience, warmth and technical curiosity.",
    ],
  },
  {
    id: "snowy",
    name: "Snowy Peng",
    role: "Vice President",
    image: leaderSnowyImage,
    accent: "var(--ink-cyan)",
    paragraphs: [
      "Snowy Peng is one of the key leaders carrying that culture into the next stage of Dream Colour.",
      "Her role is visible in the way teams communicate: direct, careful and practical, with enough room for people to speak up before a difficult project reaches production.",
    ],
    details: [
      "Leads alongside Albert across customer, production and team decisions.",
      "Represents a modern leadership style without turning care into a slogan.",
      "Keeps the human side of the factory present in daily work.",
    ],
  },
] as const;

export const CULTURE_MOMENTS = [
  {
    id: "naptime",
    title: "A real pause in the middle of the day.",
    body: "Lunch break is protected time. Rest chairs can fold down into beds, giving people a proper reset before the afternoon shift.",
    image: cultureNaptimeImage,
    accent: "var(--ink-magenta)",
  },
  {
    id: "dinner",
    title: "Dinner, conversation, then back to craft.",
    body: "Teams share food and talk naturally after work. It is ordinary, but it says a lot about how the company wants people to feel here.",
    image: cultureDinnerImage,
    accent: "var(--ink-yellow)",
  },
] as const;

export const PEOPLE_GALLERY = [
  "/people/ChatGPT_Image_2026年6月29日_21_34_08_(1).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_08_(2).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_09_(3).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_11_(4).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_12_(5).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_12_(6).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_12_(7).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_13_(8).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_13_(9).png",
  "/people/ChatGPT_Image_2026年6月29日_21_34_14_(10).png",
] as const;

export const PEOPLE_REGIONS = [
  {
    id: "us",
    name: "United States",
    mapPosition: { left: "23%", top: "44%" },
    accent: "var(--ink-magenta)",
    routing: "Sales and CSR routing for US publishing teams.",
    focus:
      "Schedules, retail requirements, safety testing, carton packing and repeat seasonal programs.",
    handoff:
      "Briefs are reviewed for format, quantity and compliance needs before sample and costing questions move to production.",
    briefTips: [
      "Target retail or school channel",
      "Quantity breaks and delivery window",
      "Testing, labeling and packing requirements",
    ],
  },
  {
    id: "europe",
    name: "Europe",
    mapPosition: { left: "50%", top: "36%" },
    accent: "var(--ink-cyan)",
    routing: "Project routing for UK and continental European publishers.",
    focus:
      "Board books, novelty structures, paper substitution, certification documents and multi-language editions.",
    handoff:
      "Publishing, material and documentation questions are grouped early so costing can reflect the full title requirement.",
    briefTips: [
      "Language versions and shared components",
      "Paper, board and finishing preferences",
      "Certification or audit documents needed",
    ],
  },
  {
    id: "australia",
    name: "Australia",
    mapPosition: { left: "79%", top: "70%" },
    accent: "var(--ink-yellow)",
    routing: "Quote and production routing for Australia and Pacific partners.",
    focus:
      "Freight-aware schedules, compact formats, special finishes and clear sample approval milestones.",
    handoff:
      "Project notes are organized around sampling, shipping route, packing plan and final delivery timing.",
    briefTips: [
      "Required sample date",
      "Port or delivery destination",
      "Packing format and carton limits",
    ],
  },
  {
    id: "china",
    name: "China",
    mapPosition: { left: "70%", top: "48%" },
    accent: "var(--ink-vermilion)",
    routing: "Factory, engineering and production communication in China.",
    focus:
      "Paper engineering, dummy making, tooling, production planning, press checks and final assembly.",
    handoff:
      "Once the brief is clear, factory teams align structure, materials, equipment path and quality control checkpoints.",
    briefTips: [
      "Trim size, page count and binding",
      "Special components or mechanisms",
      "Finishing, packing and QC concerns",
    ],
  },
] as const;

export const FACTORY_VISUALS = [
  {
    id: "automation",
    title: "Automation with hands nearby.",
    body: "Dream Colour is small enough to solve unusual problems directly, and technical enough to use automation where repeatability matters.",
    image: capAutomationImage,
    poster: capAutomationImage,
    videoSrc: null as string | null,
  },
  {
    id: "custom-machinery",
    title: "Machines adapted around the book.",
    body: "For formats that standard lines cannot handle cleanly, the team modifies tools, jigs and process steps around the structure.",
    image: capMachineryImage,
    poster: capMachineryImage,
    videoSrc: null as string | null,
  },
  {
    id: "material-detail",
    title: "Material decisions stay visible.",
    body: "Paper, ink, glue, board thickness and finishing are reviewed as part of one object, not as separate production chores.",
    image: capPaperImage,
    poster: capPaperImage,
    videoSrc: null as string | null,
  },
  {
    id: "ink-control",
    title: "Colour is a production discipline.",
    body: "The visual promise of the brand becomes practical in press checks, surface tests and controlled finishing choices.",
    image: capInkImage,
    poster: capInkImage,
    videoSrc: null as string | null,
  },
] as const;

export const CAPACITY_ROWS = [
  { product: "Saddle stitch", capacity: "2.2m", unit: "copies / month" },
  { product: "Limpbound", capacity: "2.0m", unit: "copies / month" },
  { product: "Board books", capacity: "1.8m", unit: "copies / month" },
  { product: "Casebound", capacity: "1.2m", unit: "copies / month" },
  { product: "Novelty books", capacity: "1.0m", unit: "copies / month" },
  { product: "Boxsets", capacity: "0.9m", unit: "copies / month" },
  { product: "Wire-O & spiral", capacity: "0.8m", unit: "copies / month" },
  { product: "Flash cards", capacity: "0.6m", unit: "copies / month" },
] as const;

export const CAPABILITY_GROUPS = [
  {
    title: "Publishing",
    body: "Board books, novelty formats, pop-ups, lift-flaps, touch-and-feel, sound modules, limpbound, casebound and saddle-stitched books.",
    image: boardBooksImage,
    source: SOURCE_LINKS.services,
  },
  {
    title: "Samples",
    body: "Structural dummies and printed samples supported by in-house paper engineers, dummy makers and cross-department production review.",
    image: samplesImage,
    source: SOURCE_LINKS.services,
  },
  {
    title: "Printing",
    body: "Heidelberg sheet-fed presses, current four-colour investment, press scan cameras and production quality control.",
    image: printingImage,
    source: SOURCE_LINKS.pdf,
  },
  {
    title: "Binding",
    body: "Board book binding, novelty book lines, section-sewn, saddle stitch, paperback, Wire-O and spiral.",
    image: bindingImage,
    source: SOURCE_LINKS.pdf,
  },
  {
    title: "Finishing",
    body: "Foil, emboss, deboss, spot UV, spray edge, touch-and-feel application and material substitution ideas.",
    image: finishingImage,
    source: SOURCE_LINKS.materials,
  },
  {
    title: "Packaging",
    body: "Rigid boxes, slipcases, display shelves, paper boxes and product-plus-book sets.",
    image: packagingImage,
    source: SOURCE_LINKS.services,
  },
] as const;

export const NPD_POINTS = [
  "1-2 days for mock-ups",
  "3-5 days for normal dummies",
  "5-7 days for novelty dummies",
  "7 skilled dummy workers",
  "2 professional paper engineers",
] as const;

export const INVESTMENT_LINES = [
  "2024: automatic deboss/emboss, auto-gluing, touch-and-feel application, section-sewn, saddle stitch, paperback binding, novelty binding and spot UV.",
  "2025: 4C Heidelberg Speed Master, foil stamping, section-sewn, novelty board book line, spray-edge, Walmart and Dollar Tree certifications.",
  "2026: continued investment in experienced product engineers and mono-order press growth.",
] as const;

export const CERTIFICATIONS = [
  "Disney Certification",
  "ISO 9001",
  "ISO 14001",
  "SEDEX",
  "BSCI",
  "Costco",
  "GSV",
  "Walmart",
  "Dollar Tree",
] as const;

export const PARTNER_LOGOS = [
  { name: "Walker Books", image: oldSiteAsset("partner-walker-book-logo.jpg") },
  { name: "Scholastic", image: oldSiteAsset("partner-scholastic.png") },
  { name: "Lion Hudson", image: oldSiteAsset("partner-lion-hudson.png") },
  { name: "Penguin Random House", image: oldSiteAsset("partner-penguin.png") },
  { name: "Houghton", image: oldSiteAsset("partner-houghton.png") },
  { name: "Insight Editions", image: oldSiteAsset("partner-insight-editions.png") },
  { name: "Little Tiger Group", image: oldSiteAsset("partner-little-tiger-group.png") },
  { name: "Quarto Group", image: oldSiteAsset("partner-quarto-group.png") },
  { name: "Pavilion", image: oldSiteAsset("partner-pavilion.png") },
  { name: "Bonnier", image: oldSiteAsset("partner-bonnier.png") },
  { name: "Macmillan", image: oldSiteAsset("partner-macmillan.png") },
  { name: "Priddy Books", image: oldSiteAsset("partner-priddy-books.png") },
  { name: "YoYo Books", image: oldSiteAsset("partner-yoyo-books.jpg") },
  {
    name: "Weldon Owen Publishing",
    image: oldSiteAsset("partner-weldon-owen-publishing.jpg"),
  },
  {
    name: "North Parade Publishing",
    image: oldSiteAsset("partner-north-parade-publishing.jpg"),
  },
  { name: "Lake Press", image: oldSiteAsset("partner-lake-press.png") },
  {
    name: "New Frontier Publishing",
    image: oldSiteAsset("partner-new-frontier-publishing.jpg"),
  },
  { name: "Moody Publishers", image: oldSiteAsset("partner-moody-publishers.jpg") },
  { name: "mama makes books", image: oldSiteAsset("partner-mama-makes-books.jpg") },
  { name: "Liontree", image: oldSiteAsset("partner-liontree.png") },
  { name: "Kregel Publications", image: oldSiteAsset("partner-kregel-publications.png") },
  { name: "Kids Books", image: oldSiteAsset("partner-kids-books.png") },
  { name: "Indigo Jamm", image: oldSiteAsset("partner-indigo-jamm.jpg") },
  { name: "I Seek Creative", image: oldSiteAsset("partner-i-seek-creative.png") },
  {
    name: "Elephant Book Company",
    image: oldSiteAsset("partner-elephant-book-company.jpg"),
  },
  { name: "Editions Auzou", image: oldSiteAsset("partner-editions-auzou.png") },
  {
    name: "Chouette Publishing",
    image: oldSiteAsset("partner-chouette-publishing.png"),
  },
  { name: "Bayard", image: oldSiteAsset("partner-bayard.png") },
  {
    name: "Award Publications",
    image: oldSiteAsset("partner-award-publications.png"),
  },
  {
    name: "Hachette Book Group",
    image: oldSiteAsset("partner-hachette-book-group.png"),
  },
  { name: "Clever Publishing", image: oldSiteAsset("partner-clever-publishing.jpg") },
] as const;

export const WORK_CATEGORIES = [
  "All",
  "Board Books",
  "Boxsets",
  "Components",
  "Picture Books",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export const SELECTED_WORK = [
  {
    title: "Normal books with die-cuts",
    category: "Picture Books",
    description: "Picture-book production with die-cut pages and controlled finishing.",
    image: workNormalDieCuts,
    source: "https://www.dcprinthk.com/project/normal-books-with-die-cuts/",
  },
  {
    title: "Novelty books",
    category: "Board Books",
    description: "Engineered board-book structures for interactive children's formats.",
    image: workNoveltyBooks,
    source: "https://www.dcprinthk.com/project/novelty-books/",
  },
  {
    title: "Pop-up books",
    category: "Board Books",
    description: "Hand-assembled pop-up spreads with structure-led production review.",
    image: workPopUp,
    source: "https://www.dcprinthk.com/project/pop-up-books/",
  },
  {
    title: "Slider books",
    category: "Board Books",
    description: "Moving paper mechanisms built around smooth repeatable interaction.",
    image: workSliderBooks,
    source: "https://www.dcprinthk.com/project/slider-books/",
  },
  {
    title: "Sound module books",
    category: "Board Books",
    description: "Board-book formats prepared for sound modules and component assembly.",
    image: workSoundModule,
    source: "https://www.dcprinthk.com/project/sound-module-books/",
  },
  {
    title: "Tabbed books",
    category: "Board Books",
    description: "Tabbed board books requiring accurate cutting, binding and durability checks.",
    image: workTabbedBooks,
    source: "https://www.dcprinthk.com/project/tabbed-books/",
  },
  {
    title: "Touch&feel books",
    category: "Board Books",
    description: "Tactile material applications reviewed with safety and bonding in mind.",
    image: workTouchfeel,
    source: "https://www.dcprinthk.com/project/touchfeel-books/",
  },
  {
    title: "Wheel books",
    category: "Board Books",
    description: "Rotating paper components aligned for clean movement and assembly.",
    image: workWheelBooks,
    source: "https://www.dcprinthk.com/project/wheel-books/",
  },
  {
    title: "Boxset",
    category: "Boxsets",
    description: "Book-plus packaging formats with coordinated print and packing review.",
    image: workBoxset,
    source: "https://www.dcprinthk.com/project/boxset/",
  },
  {
    title: "Sound Modules",
    category: "Components",
    description: "Component-led projects where audio hardware becomes part of the product plan.",
    image: workSoundModules,
    source: "https://www.dcprinthk.com/project/sound-modules/",
  },
] satisfies Array<{
  title: string;
  category: Exclude<WorkCategory, "All">;
  description: string;
  image: string;
  source: string;
}>;

export const SHOWCASE_NAMES = [
  "Normal books with die-cuts",
  "Novelty books",
  "Pop-up books",
  "Slider books",
  "Sound module books",
  "Tabbed books",
  "Touch&feel books",
  "Wheel books",
  "Botton&Lid",
  "Display shelf",
  "Slipcase",
  "Different pens",
  "Plush & Embroidery",
  "Sound Modules",
  "Stickers",
  "Book with inserts",
  "Cased limpbound books",
  "Chinese binding",
  "Colouring books",
  "Puzzles",
  "Wire-O & Spiral",
] as const;

export const SMART_IDEAS = [
  "Substituting plastic with card or paper-based materials",
  "Foil and embossing used as tactile alternatives",
  "Coloured corrugated materials as alternatives to rubber and plush",
  "Organic materials such as flax for tactile grain",
  "Corner binding and fold-out formats",
  "Embossing and spot UV used to mimic fabric, nets and embroidery",
] as const;

export const FUTURE_FORMATS = [
  {
    title: "Interactive game books",
    body: "Reusable cling stickers, dice, cards, puzzles and activity-led book formats.",
  },
  {
    title: "Glow and scratch effects",
    body: "Glow paste, scratch-off panels and reveal mechanics for play-led titles.",
  },
  {
    title: "Sound and audio modules",
    body: "Custom audio formats and module-led products where sound is part of the story.",
  },
  {
    title: "Miniaturisation",
    body: "Smaller formats, multi-set programs and deluxe small editions with special finishes.",
  },
] as const;

export const PROCESS_IMAGES = {
  office: officeImage,
  samples: samplesImage,
  printing: printingImage,
  boardBooks: boardBooksImage,
  binding: bindingImage,
  finishing: finishingImage,
  packaging: packagingImage,
} as const;
