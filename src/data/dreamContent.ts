const oldSiteAsset = (fileName: string) => `/old-site/${fileName}`;

const bindingImage = oldSiteAsset("binding.jpg");
const boardBooksImage = oldSiteAsset("board-books.jpg");
const finishingImage = oldSiteAsset("finishing.jpg");
const logoLittleTiger = oldSiteAsset("logo-little-tiger.png");
const logoMacmillan = oldSiteAsset("logo-macmillan.png");
const logoPenguin = oldSiteAsset("logo-penguin.png");
const logoQuarto = oldSiteAsset("logo-quarto.png");
const logoScholastic = oldSiteAsset("logo-scholastic.png");
const logoWalker = oldSiteAsset("logo-walker.jpg");
const officeImage = oldSiteAsset("office.jpg");
const packagingImage = oldSiteAsset("packaging.jpg");
const printingImage = oldSiteAsset("printing.png");
const samplesImage = oldSiteAsset("samples.jpg");
const workBoxset = oldSiteAsset("work-boxset.png");
const workPopUp = oldSiteAsset("work-pop-up.png");
const workSoundModule = oldSiteAsset("work-sound-module.png");
const workSoundModules = oldSiteAsset("work-sound-modules.jpg");
const workTouchfeel = oldSiteAsset("work-touchfeel.png");

export const SOURCE_LINKS = {
  home: "http://www.dcprinthk.com/",
  about: "http://www.dcprinthk.com/about/",
  services: "http://www.dcprinthk.com/services/",
  showcase: "http://www.dcprinthk.com/showcase/",
  showcaseUpdated: "http://www.dcprinthk.com/showcase-updated/",
  sustainability: "http://www.dcprinthk.com/sustainability/",
  materials: "http://www.dcprinthk.com/materials-surface-finishing/",
  contact: "http://www.dcprinthk.com/contact/",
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
  { name: "Walker Books", image: logoWalker },
  { name: "Scholastic", image: logoScholastic },
  { name: "Penguin", image: logoPenguin },
  { name: "Macmillan", image: logoMacmillan },
  { name: "Quarto Group", image: logoQuarto },
  { name: "Little Tiger Group", image: logoLittleTiger },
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
    title: "Pop-up books",
    category: "Board Books",
    image: workPopUp,
    source: "http://www.dcprinthk.com/project/pop-up-books/",
  },
  {
    title: "Sound module books",
    category: "Board Books",
    image: workSoundModule,
    source: "http://www.dcprinthk.com/project/sound-module-books/",
  },
  {
    title: "Touch&feel books",
    category: "Board Books",
    image: workTouchfeel,
    source: "http://www.dcprinthk.com/project/touchfeel-books/",
  },
  {
    title: "Boxset",
    category: "Boxsets",
    image: workBoxset,
    source: "http://www.dcprinthk.com/project/boxset/",
  },
  {
    title: "Sound Modules",
    category: "Components",
    image: workSoundModules,
    source: "http://www.dcprinthk.com/project/sound-modules/",
  },
] satisfies Array<{
  title: string;
  category: Exclude<WorkCategory, "All">;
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

export const PROCESS_IMAGES = {
  office: officeImage,
  samples: samplesImage,
  printing: printingImage,
  boardBooks: boardBooksImage,
  binding: bindingImage,
  finishing: finishingImage,
  packaging: packagingImage,
} as const;
