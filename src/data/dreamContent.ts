import capAutomationImage from "../assets/cap-automation.jpg";
import capInkImage from "../assets/cap-ink.jpg";
import capMachineryImage from "../assets/cap-machinery.jpg";
import capPaperImage from "../assets/cap-paper.jpg";
import cultureDinnerImage from "../assets/culture-dinner.jpg";
import cultureNaptimeImage from "../assets/culture-naptime.jpg";
import equipmentBoardBookBindingImage from "../assets/equipment/board-book-binding.webp";
import equipmentCaseHardcoverImage from "../assets/equipment/case-hardcover.webp";
import equipmentCustomAssemblyImage from "../assets/equipment/custom-assembly.webp";
import equipmentDieCuttingImage from "../assets/equipment/die-cutting.webp";
import equipmentFoldingLineImage from "../assets/equipment/folding-line.webp";
import equipmentHeidelbergPressImage from "../assets/equipment/heidelberg-press.webp";
import equipmentPackagingLineImage from "../assets/equipment/packaging-line.webp";
import equipmentPerfectBindingImage from "../assets/equipment/perfect-binding.webp";
import equipmentPrepressImage from "../assets/equipment/prepress-ctp.webp";
import equipmentSectionSewingImage from "../assets/equipment/section-sewing.webp";
import equipmentSurfaceFinishingImage from "../assets/equipment/surface-finishing.webp";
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
      "Albert Chan built Dream Colour from the ground up in 2000, first by taking care of small briefs, then by learning where ordinary print factories usually said no.",
      "His promise is still practical: combine patient craft, custom equipment and a kind factory culture so ambitious books can move from idea to finished object without losing their soul.",
    ],
    details: [
      "Built the company around practical problem solving, not ceremony.",
      "Chose complex craft, custom equipment and new luxury publishing categories as the difference.",
      "Set a culture that values patience, warmth, technical curiosity and strong women across leadership, CSR and inspection teams.",
    ],
  },
  {
    id: "snowy",
    name: "Snowy Peng",
    role: "Vice President",
    image: leaderSnowyImage,
    accent: "var(--ink-cyan)",
    paragraphs: [
      "As one of the few women executives in the global heavy-printing industry, Snowy Peng brings strategic rigor, empathetic communication and uncompromising quality standards to Dream Colour's next stage.",
      "She champions an inclusive, people-first factory culture, connecting German precision engineering with warm, efficient collaboration so global publishing clients can move complex briefs with confidence.",
    ],
    details: [
      "Leads alongside Albert across customer, production and team decisions.",
      "Keeps quality control visible from early briefing through inspection and final delivery.",
      "Keeps the human side of the factory present even when projects are technically demanding.",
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

export type TeamConstellationGroup =
  | "Leadership"
  | "USA"
  | "Europe"
  | "Australia"
  | "China & Asia"
  | "Factory";

export type TeamConstellationLocationGroup = Exclude<TeamConstellationGroup, "Leadership">;

export type TeamConstellationFilter = "All" | "Location" | "Leadership";

export type TeamConstellationMember = {
  id: string;
  name: string;
  role: string;
  region: string;
  group: TeamConstellationGroup;
  image: string;
  isLeadership: boolean;
};

export const TEAM_CONSTELLATION_LOCATION_GROUPS = [
  "USA",
  "Europe",
  "Australia",
  "China & Asia",
] as const satisfies readonly TeamConstellationLocationGroup[];

const TEAM_CONSTELLATION_FIRST_NAMES = [
  "Avery",
  "Billie",
  "Casey",
  "Devon",
  "Ellis",
  "Frankie",
  "Harper",
  "Jordan",
  "Kai",
  "Logan",
  "Morgan",
  "Nico",
  "Parker",
  "Quinn",
  "Riley",
  "Rowan",
  "Sasha",
  "Taylor",
  "Ari",
  "Blair",
  "Cameron",
  "Drew",
  "Emery",
  "Finley",
  "Greer",
  "Hayden",
  "Jules",
  "Kendall",
  "Lane",
  "Marlow",
  "Noel",
  "Reese",
  "Remy",
  "Sidney",
  "Tessa",
  "Valen",
  "Wren",
] as const;

const TEAM_CONSTELLATION_LAST_NAMES = ["Lau", "Tan", "Rivera", "Okafor"] as const;

const TEAM_CONSTELLATION_ROLES_BY_GROUP = {
  USA: [
    "Publishing Account Lead",
    "CSR Coordinator",
    "Retail Compliance Planner",
    "Seasonal Program Manager",
    "Packaging Handoff Lead",
    "Production Schedule Partner",
  ],
  Europe: [
    "Language Edition Coordinator",
    "Certification Desk Lead",
    "Material Sourcing Partner",
    "European CSR Coordinator",
    "Paper Substitution Planner",
    "Co-Edition Planner",
  ],
  Australia: [
    "Pacific Production Coordinator",
    "Freight Planning Lead",
    "Sample Approval Coordinator",
    "Special Finishing Planner",
    "Packing Review Lead",
    "CSR Partner",
  ],
  "China & Asia": [
    "Paper Engineering Coordinator",
    "Press Check Coordinator",
    "Factory Planning Lead",
    "QC Checkpoint Lead",
    "Assembly Liaison",
    "Tooling Coordinator",
  ],
  Factory: [
    "Master Dummy Maker",
    "Paper Engineer",
    "Press Operator",
    "Assembly Line Lead",
    "Finishing Specialist",
    "Quality Inspector",
    "Hand Assembly Lead",
    "Sample Room Coordinator",
  ],
} as const satisfies Record<TeamConstellationLocationGroup, readonly string[]>;

const TEAM_CONSTELLATION_LEADERSHIP_ROLES = [
  "Operations Director",
  "Production Director",
  "Quality Director",
  "People & Culture Lead",
  "Engineering Lead",
  "Client Service Director",
] as const;

const teamSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const generatedTeamNames = TEAM_CONSTELLATION_LAST_NAMES.flatMap((lastName) =>
  TEAM_CONSTELLATION_FIRST_NAMES.map((firstName) => `${firstName} ${lastName}`),
);

const coreTeamConstellationMembers = [
  {
    id: "albert-chan",
    name: "Albert Chan",
    role: "Founder",
    region: "Global",
    group: "Leadership",
    image: founderAlbertImage,
    isLeadership: true,
  },
  {
    id: "snowy-peng",
    name: "Snowy Peng",
    role: "Vice President",
    region: "Global",
    group: "Leadership",
    image: leaderSnowyImage,
    isLeadership: true,
  },
  {
    id: "christin-patterson",
    name: "Christin Patterson",
    role: "USA Sales Executive",
    region: "USA",
    group: "USA",
    image: PEOPLE_GALLERY[0],
    isLeadership: false,
  },
  {
    id: "elise-laurent",
    name: "Elise Laurent",
    role: "Europe Territory Lead",
    region: "Europe",
    group: "Europe",
    image: PEOPLE_GALLERY[2],
    isLeadership: false,
  },
  {
    id: "luca-marino",
    name: "Luca Marino",
    role: "Australia Territory Lead",
    region: "Australia",
    group: "Australia",
    image: PEOPLE_GALLERY[4],
    isLeadership: false,
  },
  {
    id: "mia-chen",
    name: "Mia Chen",
    role: "China & Asia Territory Lead",
    region: "China & Asia",
    group: "China & Asia",
    image: PEOPLE_GALLERY[6],
    isLeadership: false,
  },
] as const satisfies readonly TeamConstellationMember[];

export const TEAM_CONSTELLATION_MEMBERS = [
  ...coreTeamConstellationMembers,
  ...generatedTeamNames.map((name, index) => {
    const leadershipMember = index % 23 === 8;
    const locationGroup =
      TEAM_CONSTELLATION_LOCATION_GROUPS[index % TEAM_CONSTELLATION_LOCATION_GROUPS.length];
    const group: TeamConstellationGroup = leadershipMember ? "Leadership" : locationGroup;
    const role = leadershipMember
      ? TEAM_CONSTELLATION_LEADERSHIP_ROLES[index % TEAM_CONSTELLATION_LEADERSHIP_ROLES.length]
      : TEAM_CONSTELLATION_ROLES_BY_GROUP[locationGroup][
          index % TEAM_CONSTELLATION_ROLES_BY_GROUP[locationGroup].length
        ];

    return {
      id: teamSlug(`${name}-${index}`),
      name,
      role,
      region: leadershipMember ? "Global" : locationGroup,
      group,
      image: PEOPLE_GALLERY[index % PEOPLE_GALLERY.length],
      isLeadership: leadershipMember,
    };
  }),
] satisfies TeamConstellationMember[];

export const TERRITORY_DESKS = [
  {
    id: "us",
    region: "United States",
    leadName: "Christin Patterson",
    leadRole: "USA Sales Executive",
    csrTeam: "USA CSR desk",
    image: PEOPLE_GALLERY[0],
    teamImage: PEOPLE_GALLERY[1],
    accent: "var(--ink-magenta)",
    summary:
      "With deep insight into the North American publishing industry and a fast, precise communication style, Christin Patterson acts as a creative and strategic bridge between publishing clients and factory engineers.",
    support:
      "The USA desk keeps schedules, retail requirements, safety testing, carton packing and repeat seasonal programs calm and visible.",
    personal:
      "Away from layouts and schedules, Christin loves painting, studies modern visual design and keeps a close eye on the books that families return to again and again.",
  },
  {
    id: "europe",
    region: "Europe",
    leadName: "Elise Laurent",
    leadRole: "Europe Territory Lead",
    csrTeam: "Europe CSR desk",
    image: PEOPLE_GALLERY[2],
    teamImage: PEOPLE_GALLERY[3],
    accent: "var(--ink-cyan)",
    summary:
      "Elise organizes UK and European briefs around language editions, shared components, paper choices and certification needs.",
    support:
      "The Europe desk groups publishing, material and documentation questions early so costing reflects the full title requirement.",
    personal:
      "She is drawn to tactile books, quiet sample-room conversations and the small details that make a complex edition feel effortless.",
  },
  {
    id: "australia",
    region: "Australia",
    leadName: "Luca Marino",
    leadRole: "Australia Territory Lead",
    csrTeam: "Australia CSR desk",
    image: PEOPLE_GALLERY[4],
    teamImage: PEOPLE_GALLERY[5],
    accent: "var(--ink-yellow)",
    summary:
      "Luca translates Australia and Pacific briefs into freight-aware schedules, sample milestones and clear packing decisions.",
    support:
      "The Australia desk keeps compact formats, special finishes, port requirements and final delivery windows aligned from the start.",
    personal:
      "Luca likes clean dummies, strong coffee and production notes that make the next decision easier for everyone.",
  },
  {
    id: "china",
    region: "China & Asia",
    leadName: "Mia Chen",
    leadRole: "China & Asia Territory Lead",
    csrTeam: "China CSR coordination desk",
    image: PEOPLE_GALLERY[6],
    teamImage: PEOPLE_GALLERY[7],
    accent: "var(--ink-vermilion)",
    summary:
      "Mia keeps factory, engineering and production communication tight once a brief moves toward structure, tooling and assembly.",
    support:
      "The China desk coordinates paper engineering, dummy making, press checks, production planning and final QC checkpoints.",
    personal:
      "She enjoys material swatches, precise hand samples and the moment a difficult mechanism finally moves cleanly.",
  },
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

export const PRESS_FLEET_TOTAL = {
  value: "15.4M+",
  label: "precision sheets / month",
  note: "Combined equipment capacity from the Heidelberg 8C, 5C and 4C sheet-fed press fleet.",
} as const;

export const HOMEPAGE_FLAGSHIP_METRICS = [
  {
    value: "24,000+",
    label: "sqm Dapeng campus",
    note: "A clean manufacturing campus for print, hand craft, assembly and inspection.",
  },
  {
    value: "15.4M+",
    label: "precision sheets / month",
    note: "Equipment-level capacity across the Heidelberg 8C, 5C and 4C press fleet.",
  },
  {
    value: "25+",
    label: "years of craft",
    note: "Family-owned paper engineering and manufacturing experience since 2000.",
  },
] as const;

export const HOMEPAGE_SHOWCASE_FRAMES = [
  {
    id: "ink-rollers",
    title: "CMYK ink and Heidelberg rollers",
    body: "A cinematic close-up space for saturated ink, roller movement and the precision of the press fleet.",
    image: capInkImage,
  },
  {
    id: "artisan-hands",
    title: "Master artisan hands",
    body: "A craft-led frame for paper engineers opening pop-ups, testing folds and checking structure in warm light.",
    image: samplesImage,
  },
  {
    id: "automated-line",
    title: "Automated assembly line motion",
    body: "A long horizontal frame for cementing, locating and board-book assembly lines moving at production speed.",
    image: capAutomationImage,
  },
] as const;

export const HEIDELBERG_PRESS_FLEET = [
  {
    id: "xl-106-8p",
    name: "Heidelberg 8C",
    model: "XL-106-8P",
    maxSize: "1060 x 752 mm",
    minSize: "410 x 480 mm",
    speed: "12K sheets/h",
    monthlyCapacity: "6.6M sheets/month",
    role: "Flagship 8-colour precision press for high-colour publishing sheets and demanding illustrated work.",
  },
  {
    id: "xl-105-5l",
    name: "Heidelberg 5C",
    model: "XL-105-5+L",
    maxSize: "1050 x 750 mm",
    minSize: "340 x 480 mm",
    speed: "10K sheets/h",
    monthlyCapacity: "4.8M sheets/month",
    role: "Five-colour sheet-fed production with coating support for premium book and packaging programs.",
  },
  {
    id: "cx-102-4",
    name: "Heidelberg 4C",
    model: "CX-102-4",
    maxSize: "1040 x 720 mm",
    minSize: "340 x 480 mm",
    speed: "8K sheets/h",
    monthlyCapacity: "4.0M sheets/month",
    role: "Four-colour capacity for repeat publishing runs, mono-order growth and reliable sheet output.",
  },
] as const;

export const AUTOMATED_ASSEMBLY_LINES = [
  {
    id: "hm-600e",
    line: "Line 1",
    model: "HM-600E",
    process: "Auto cementing & locating",
    maxSize: "1000 x 180 mm",
    minSize: "610 x 95 mm",
    speed: "1,500 copies/h",
    monthlyCapacity: "363K copies/month",
    role: "High-speed locating and cementing for repeat board-book assembly tasks.",
  },
  {
    id: "hm-850a",
    line: "Line 2",
    model: "HM-850A",
    process: "Auto paper feeding & cementing",
    maxSize: "80 x 800 mm",
    minSize: "50 x 150 mm",
    speed: "1,300 copies/h",
    monthlyCapacity: "330K copies/month",
    role: "Paper feeding and cementing support for long-format interactive structures.",
  },
  {
    id: "fsj-850",
    line: "Line 3",
    model: "FSJ-850",
    process: "Auto paper feeding & cementing",
    maxSize: "800 x 2000 mm",
    minSize: "100 x 250 mm",
    speed: "400 copies/h",
    monthlyCapacity: "116K copies/month",
    role: "Large-format feeding and cementing for complex components and oversized structures.",
  },
  {
    id: "hm-650a",
    line: "Line 4",
    model: "HM-650A",
    process: "Auto paper feeding & cementing",
    maxSize: "80 x 600 mm",
    minSize: "50 x 175 mm",
    speed: "380 copies/h",
    monthlyCapacity: "112K copies/month",
    role: "Additional feeding capacity for paper structures that need stable repeat placement.",
  },
  {
    id: "jy-d-yjj",
    line: "Line 5",
    model: "JY-D-YJJ",
    process: "Auto big gluing",
    maxSize: "2.8m x 1.25m x 0.85m",
    minSize: "100 x 100 x 50 mm",
    speed: "350 copies/h",
    monthlyCapacity: "106K copies/month",
    role: "Large gluing support for book-plus-packaging and specialty paper assembly.",
  },
] as const;

export const EQUIPMENT_FLEET_FILTERS = [
  "All",
  "Prepress",
  "Printing",
  "Cutting",
  "Finishing",
  "Binding",
  "Packaging",
  "Assembly",
] as const;

export type EquipmentFleetFilter = (typeof EQUIPMENT_FLEET_FILTERS)[number];

export type EquipmentCategory =
  | "Prepress"
  | "Printing"
  | "Die Cutting"
  | "Surface Finishing"
  | "Board Book / Binding"
  | "Folding"
  | "Sewing"
  | "Perfect Binding"
  | "Case / Hardcover"
  | "Packaging"
  | "Custom Assembly";

export type EquipmentMachine = {
  id: string;
  name: string;
  model: string;
  maxSize: string;
  minSize: string;
  speed: string;
  monthlyCapacity: string;
  role: string;
  image: string;
  pdfPage: number;
  sourceLabel: string;
};

export type EquipmentFleetGroup = {
  id: string;
  category: EquipmentCategory;
  filter: Exclude<EquipmentFleetFilter, "All">;
  title: string;
  body: string;
  image: string;
  machines: readonly EquipmentMachine[];
};

const machineSourceLabel = (page: number) => `Dream Colour machine list, p. ${page}`;

export const EQUIPMENT_FLEET_GROUPS = [
  {
    id: "prepress",
    category: "Prepress",
    filter: "Prepress",
    title: "Prepress control and proofing",
    body: "CTP plate output, wet proofing and paper plotter checks keep colour, layout and imposition questions visible before the job reaches press.",
    image: equipmentPrepressImage,
    machines: [
      {
        id: "ctp-trendsetter-800al",
        name: "CTP plate machine",
        model: "Trendsetter 800AL",
        maxSize: "1030 x 770 / 800 mm",
        minSize: "267 x 215 mm",
        speed: "40 sheets/h",
        monthlyCapacity: "7,200 sheets/month",
        role: "Plate output for controlled print preparation and repeatable press starts.",
        image: equipmentPrepressImage,
        pdfPage: 4,
        sourceLabel: machineSourceLabel(4),
      },
      {
        id: "kodak-800al-plate",
        name: "Kodak 800AL plate machine",
        model: "Kodak 800AL",
        maxSize: "838 x 1143 mm",
        minSize: "267 x 215 mm",
        speed: "40 sheets/h",
        monthlyCapacity: "7,200 sheets/month",
        role: "Additional CTP plate capacity for publishing and packaging sheets.",
        image: equipmentPrepressImage,
        pdfPage: 4,
        sourceLabel: machineSourceLabel(4),
      },
      {
        id: "epson-p8080-proof",
        name: "Wet proof printer",
        model: "Epson P8080",
        maxSize: "1194 mm",
        minSize: "300 mm",
        speed: "5 sheets/h",
        monthlyCapacity: "1,250 sheets/month",
        role: "Wet proofing support for colour review before production runs.",
        image: equipmentPrepressImage,
        pdfPage: 4,
        sourceLabel: machineSourceLabel(4),
      },
    ],
  },
  {
    id: "printing",
    category: "Printing",
    filter: "Printing",
    title: "Heidelberg sheet-fed press fleet",
    body: "The Heidelberg 8C, 5C and 4C press fleet forms the high-speed print backbone for illustrated books, packaging sheets and repeat publishing programs.",
    image: equipmentHeidelbergPressImage,
    machines: [
      {
        id: "equipment-xl-106-8p",
        name: "Heidelberg 8C",
        model: "XL-106-8P",
        maxSize: "1060 x 752 mm",
        minSize: "410 x 480 mm",
        speed: "12K sheets/h",
        monthlyCapacity: "6.6M sheets/month",
        role: "Flagship 8-colour precision press for high-colour publishing sheets.",
        image: equipmentHeidelbergPressImage,
        pdfPage: 5,
        sourceLabel: machineSourceLabel(5),
      },
      {
        id: "equipment-xl-105-5l",
        name: "Heidelberg 5C",
        model: "XL-105-5+L",
        maxSize: "1050 x 750 mm",
        minSize: "340 x 480 mm",
        speed: "10K sheets/h",
        monthlyCapacity: "4.8M sheets/month",
        role: "Five-colour sheet-fed capacity with coating support.",
        image: equipmentHeidelbergPressImage,
        pdfPage: 5,
        sourceLabel: machineSourceLabel(5),
      },
      {
        id: "equipment-cx-102-4",
        name: "Heidelberg 4C",
        model: "CX-102-4",
        maxSize: "1040 x 720 mm",
        minSize: "340 x 480 mm",
        speed: "8K sheets/h",
        monthlyCapacity: "4.0M sheets/month",
        role: "Four-colour capacity for repeat publishing runs and stable sheet output.",
        image: equipmentHeidelbergPressImage,
        pdfPage: 5,
        sourceLabel: machineSourceLabel(5),
      },
    ],
  },
  {
    id: "die-cutting",
    category: "Die Cutting",
    filter: "Cutting",
    title: "Die cutting and sheet preparation",
    body: "Automatic die cutting and high-speed paper cutting support shaped pages, windows, packaging structures and clean sheet preparation.",
    image: equipmentDieCuttingImage,
    machines: [
      {
        id: "mk1050e-auto-die-cutting",
        name: "MK 1# auto die cutting",
        model: "MK1050E",
        maxSize: "1050 x 720 mm",
        minSize: "400 x 360 mm",
        speed: "5,000 sheets/h",
        monthlyCapacity: "2.7M sheets/month",
        role: "Automatic die cutting for shaped paper and packaging components.",
        image: equipmentDieCuttingImage,
        pdfPage: 6,
        sourceLabel: machineSourceLabel(6),
      },
      {
        id: "mk1020e-auto-die-cutting",
        name: "MK 2# auto die cutting",
        model: "MK1020E",
        maxSize: "1020 x 720 mm",
        minSize: "400 x 350 mm",
        speed: "5,000 sheets/h",
        monthlyCapacity: "2.7M sheets/month",
        role: "Second automatic die-cutting path for repeat production.",
        image: equipmentDieCuttingImage,
        pdfPage: 6,
        sourceLabel: machineSourceLabel(6),
      },
      {
        id: "polar-137-plus",
        name: "Paper cutting line",
        model: "POLAR 137 PLUS",
        maxSize: "1400 x 1370 mm",
        minSize: "100 x 1370 mm",
        speed: "25,000 sheets/h",
        monthlyCapacity: "15M sheets/month",
        role: "High-speed cutting support before binding and finishing stages.",
        image: equipmentDieCuttingImage,
        pdfPage: 6,
        sourceLabel: machineSourceLabel(6),
      },
    ],
  },
  {
    id: "surface-finishing",
    category: "Surface Finishing",
    filter: "Finishing",
    title: "Surface finishing and lamination",
    body: "UV, lamination, spot UV and card-binding equipment add protective surfaces and tactile finishing options before assembly.",
    image: equipmentSurfaceFinishingImage,
    machines: [
      {
        id: "uv1200",
        name: "XSL# UV",
        model: "UV1200",
        maxSize: "1020 x 700 mm",
        minSize: "500 x 350 mm",
        speed: "5,000 sheets/h",
        monthlyCapacity: "1.32M sheets/month",
        role: "UV finishing path for controlled surface effects.",
        image: equipmentSurfaceFinishingImage,
        pdfPage: 7,
        sourceLabel: machineSourceLabel(7),
      },
      {
        id: "zdfn-1000ay-lamination",
        name: "Lamination machine",
        model: "ZDFN-1000AY",
        maxSize: "880 x 1050 mm",
        minSize: "300 x 450 mm",
        speed: "3,000 sheets/h",
        monthlyCapacity: "8.25M sheets/month",
        role: "Gloss and matt lamination support for durable book and packaging surfaces.",
        image: equipmentSurfaceFinishingImage,
        pdfPage: 7,
        sourceLabel: machineSourceLabel(7),
      },
      {
        id: "spot-uv",
        name: "Spot UV",
        model: "Spot UV",
        maxSize: "Project based",
        minSize: "Project based",
        speed: "1,500 sheets/h",
        monthlyCapacity: "0.4M sheets/month",
        role: "Tactile and visual highlight finishing for premium surfaces.",
        image: equipmentSurfaceFinishingImage,
        pdfPage: 7,
        sourceLabel: machineSourceLabel(7),
      },
    ],
  },
  {
    id: "board-book-binding",
    category: "Board Book / Binding",
    filter: "Binding",
    title: "Board-book and spread binding",
    body: "Specialized spread binding, cover binding and paper cutting lines support board books, novelty formats and multi-spread structures.",
    image: equipmentBoardBookBindingImage,
    machines: [
      {
        id: "model12-spreads-binding",
        name: "SY 12 spreads binding",
        model: "MODEL12",
        maxSize: "540 x 375 mm",
        minSize: "150 x 110 mm",
        speed: "3,000 copies/h",
        monthlyCapacity: "1.5M copies/month",
        role: "High-volume board-book spread binding for repeatable structures.",
        image: equipmentBoardBookBindingImage,
        pdfPage: 8,
        sourceLabel: machineSourceLabel(8),
      },
      {
        id: "jy-ys-auto-2",
        name: "Two spreads binding",
        model: "JY-YS-AUTO-2",
        maxSize: "380 x 350 mm",
        minSize: "110 x 110 mm",
        speed: "2,800 sheets/h",
        monthlyCapacity: "0.75M sheets/month",
        role: "Two-spread binding support for compact board-book formats.",
        image: equipmentBoardBookBindingImage,
        pdfPage: 9,
        sourceLabel: machineSourceLabel(9),
      },
      {
        id: "sy-cover-binding",
        name: "SY cover binding",
        model: "AT3",
        maxSize: "430 x 305 mm",
        minSize: "130 x 125 mm",
        speed: "3,300 copies/h",
        monthlyCapacity: "1.5M copies/month",
        role: "Cover binding path for board-book and novelty book programs.",
        image: equipmentBoardBookBindingImage,
        pdfPage: 9,
        sourceLabel: machineSourceLabel(9),
      },
    ],
  },
  {
    id: "folding",
    category: "Folding",
    filter: "Binding",
    title: "Heidelberg folding lines",
    body: "Four Heidelberg rotary folding machines prepare folded signatures and components before sewing, binding and final assembly.",
    image: equipmentFoldingLineImage,
    machines: [
      {
        id: "khc78-folding-1",
        name: "Heidelberg Rotary 1# Folding machine",
        model: "KHC78",
        maxSize: "1200 x 780 mm",
        minSize: "220 x 140 mm",
        speed: "6,500 sheets/h",
        monthlyCapacity: "3.3M sheets/month",
        role: "High-speed folding line for large-format signatures.",
        image: equipmentFoldingLineImage,
        pdfPage: 10,
        sourceLabel: machineSourceLabel(10),
      },
      {
        id: "khc78-folding-4",
        name: "Heidelberg Rotary 4# Folding machine",
        model: "KHC78",
        maxSize: "1040 x 780 mm",
        minSize: "180 x 140 mm",
        speed: "6,000 sheets/h",
        monthlyCapacity: "3.0M sheets/month",
        role: "Additional folding capacity for publishing signatures and inserts.",
        image: equipmentFoldingLineImage,
        pdfPage: 10,
        sourceLabel: machineSourceLabel(10),
      },
    ],
  },
  {
    id: "sewing",
    category: "Sewing",
    filter: "Binding",
    title: "Section sewing",
    body: "Aster and HX section-sewing lines support durable book blocks for hardcovers, art books and long-life publishing programs.",
    image: equipmentSectionSewingImage,
    machines: [
      {
        id: "aster-220sa-1",
        name: "Aster 1# Section sewn",
        model: "220SA",
        maxSize: "320 x 420 mm",
        minSize: "90 x 150 mm",
        speed: "2,400 sheets/h",
        monthlyCapacity: "1.2M copies/month",
        role: "Section sewing for durable book blocks and premium binding programs.",
        image: equipmentSectionSewingImage,
        pdfPage: 11,
        sourceLabel: machineSourceLabel(11),
      },
      {
        id: "hx220-section-sewn",
        name: "HX 3# Section sewn",
        model: "HX220",
        maxSize: "320 x 420 mm",
        minSize: "75 x 120 mm",
        speed: "2,500 sheets/h",
        monthlyCapacity: "1.2M copies/month",
        role: "Additional section-sewing route for smaller book blocks.",
        image: equipmentSectionSewingImage,
        pdfPage: 11,
        sourceLabel: machineSourceLabel(11),
      },
    ],
  },
  {
    id: "perfect-binding",
    category: "Perfect Binding",
    filter: "Binding",
    title: "Perfect binding and trimming",
    body: "Martini binding and three-knife trimming connect clean book-block binding with final trim precision.",
    image: equipmentPerfectBindingImage,
    machines: [
      {
        id: "martini-3006-binding",
        name: "Martini Binding",
        model: "3006",
        maxSize: "300 x 430 mm",
        minSize: "110 x 140 mm",
        speed: "3,500 copies/h",
        monthlyCapacity: "1.8M copies/month",
        role: "Perfect binding path for softcover and book-block production.",
        image: equipmentPerfectBindingImage,
        pdfPage: 12,
        sourceLabel: machineSourceLabel(12),
      },
      {
        id: "martini-3670-trimmer",
        name: "Martini three-knife book trimmer",
        model: "3670",
        maxSize: "285 x 310 mm",
        minSize: "120 x 145 mm",
        speed: "3,500 copies/h",
        monthlyCapacity: "1.8M copies/month",
        role: "Three-knife trimming for clean final book dimensions.",
        image: equipmentPerfectBindingImage,
        pdfPage: 12,
        sourceLabel: machineSourceLabel(12),
      },
    ],
  },
  {
    id: "case-hardcover",
    category: "Case / Hardcover",
    filter: "Binding",
    title: "Case making and hardcover binding",
    body: "Case machines and hardback binding equipment support hardcover, coffee-table, religious and book-plus-packaging programs.",
    image: equipmentCaseHardcoverImage,
    machines: [
      {
        id: "hy-de-55-case-1",
        name: "HYX1# Case machine",
        model: "HY-DE-55",
        maxSize: "680 x 370 mm",
        minSize: "170 x 105 mm",
        speed: "3,000 copies/h",
        monthlyCapacity: "1.32M copies/month",
        role: "Automated case-making path for hardcover and premium presentation formats.",
        image: equipmentCaseHardcoverImage,
        pdfPage: 13,
        sourceLabel: machineSourceLabel(13),
      },
      {
        id: "hx680-hardback",
        name: "Hardback binding machine",
        model: "HX680",
        maxSize: "285 x 385 x 90 mm",
        minSize: "100 x 100 x 2 mm",
        speed: "3,600 copies/h",
        monthlyCapacity: "1.2M copies/month",
        role: "Hardback binding route for premium hardcover production.",
        image: equipmentCaseHardcoverImage,
        pdfPage: 14,
        sourceLabel: machineSourceLabel(14),
      },
    ],
  },
  {
    id: "packaging",
    category: "Packaging",
    filter: "Packaging",
    title: "Packaging, cartons and box gluing",
    body: "Carton, box-gluing and sealing equipment supports book-plus-packaging, retail sets and export-ready finishing.",
    image: equipmentPackagingLineImage,
    machines: [
      {
        id: "carton-q-dyl-01",
        name: "Carton machine",
        model: "Q_DYL 01",
        maxSize: "360 x 260 mm",
        minSize: "240 x 130 mm",
        speed: "350 copies/h",
        monthlyCapacity: "200K copies/month",
        role: "Carton production for book-plus-packaging and retail programs.",
        image: equipmentPackagingLineImage,
        pdfPage: 16,
        sourceLabel: machineSourceLabel(16),
      },
      {
        id: "box-gluing-yja-700",
        name: "YJA# box gluing",
        model: "YJA-700",
        maxSize: "650 x 600 mm",
        minSize: "70 x 60 mm",
        speed: "1,300 copies/h",
        monthlyCapacity: "700K copies/month",
        role: "Box-gluing path for packaging structures and presentation sets.",
        image: equipmentPackagingLineImage,
        pdfPage: 17,
        sourceLabel: machineSourceLabel(17),
      },
      {
        id: "cfz-6050-7550-sealing",
        name: "Auto carton sealing machine",
        model: "CFZ-6050/7550",
        maxSize: "600 x 500 x 500 mm",
        minSize: "200 x 150 x 150 mm",
        speed: "45 cartons/h",
        monthlyCapacity: "25K cartons/month",
        role: "Carton sealing support for packed export programs.",
        image: equipmentPackagingLineImage,
        pdfPage: 19,
        sourceLabel: machineSourceLabel(19),
      },
    ],
  },
  {
    id: "custom-assembly",
    category: "Custom Assembly",
    filter: "Assembly",
    title: "Custom automated assembly",
    body: "Five adapted assembly lines automate repeat gluing, feeding and locating steps for board books, novelty formats and paper components.",
    image: equipmentCustomAssemblyImage,
    machines: AUTOMATED_ASSEMBLY_LINES.map((line) => ({
      id: `equipment-${line.id}`,
      name: `${line.line} custom assembly`,
      model: line.model,
      maxSize: line.maxSize,
      minSize: line.minSize,
      speed: line.speed,
      monthlyCapacity: line.monthlyCapacity,
      role: line.role,
      image: equipmentCustomAssemblyImage,
      pdfPage: 18,
      sourceLabel: machineSourceLabel(18),
    })),
  },
] as const satisfies readonly EquipmentFleetGroup[];

export const EDGE_PRINTING_FEATURES = [
  {
    id: "sprayed",
    title: "Sprayed edges",
    body: "Controlled sprayed-edge production for adult trade bestsellers, fantasy editions and premium retail programs.",
  },
  {
    id: "gilded",
    title: "Gilded and metallic edges",
    body: "A finishing route for collector editions, religious publishing and gift-led book formats that need a premium edge.",
  },
  {
    id: "illustrated",
    title: "Multi-colour edge designs",
    body: "Designed edge artwork can turn a closed book block into part of the cover experience.",
  },
] as const;

export const ADVANCED_EQUIPMENT_FEATURES = [
  {
    id: "edge-printing",
    eyebrow: "Advanced edge printing",
    title: "Sprayed, gilded and illustrated edges for special editions.",
    body: "To meet demand from adult bestsellers, fantasy collector editions and religious publishing, Dream Colour reserves an automated edge-finishing path for sprayed, gilded and multi-colour artwork on closed book blocks. The 2025 investment plan lists spray-edge capacity at 3,000 books per day.",
    stat: "3,000/day",
    statLabel: "spray-edge capacity listed in 2025 investment plan",
  },
  {
    id: "hardcover-lines",
    eyebrow: "Hardcover and case work",
    title: "Automated case-making and hardback binding paths.",
    body: "Case machines, hardback binding equipment and three-knife trimming support premium hardcovers, coffee table books, religious editions and book-plus-packaging programs.",
    stat: "1.2M/month",
    statLabel: "hardback binding capacity from machine list",
  },
  {
    id: "clean-campus",
    eyebrow: "Clean facility scale",
    title: "A 24,000 sqm campus prepared for compliance-led production.",
    body: "Wide clean aisles, inspection checkpoints and organized production areas support demanding international publishers and future machinery photography.",
    stat: "24,000 sqm",
    statLabel: "Dapeng New District facility",
  },
] as const;

export const PROTOTYPING_STATS = [
  {
    value: "24-48h",
    label: "working white dummy target",
    note: "Custom structural mock-ups can move quickly before mass production decisions are locked.",
  },
  {
    value: "7",
    label: "master dummy artisans",
    note: "Skilled makers measure, cut, fold and hand-bind early structures against tight schedules.",
  },
  {
    value: "2",
    label: "senior paper engineers",
    note: "Paper engineers review die-cut guides, mechanisms, material risks and production feasibility.",
  },
] as const;

export const CRAFT_FEATURES = [
  {
    id: "dummy-room",
    title: "The dummy room runs ahead of production.",
    body: "Seven skilled dummy makers and two paper engineers turn concepts into physical white dummies quickly, helping clients see risk before it reaches the line.",
  },
  {
    id: "midday-rest",
    title: "Rest is part of quality control.",
    body: "After a communal hot lunch, the midday rest tradition gives operators, inspectors and office teams a proper reset before the afternoon shift.",
  },
  {
    id: "human-handoff",
    title: "Kind communication keeps complex work steady.",
    body: "CSR desks, engineers and production leads keep questions visible so overseas publishers feel supported during tight schedules.",
  },
] as const;

export const MALAYSIA_PARTNER = {
  eyebrow: "Malaysia manufacturing partner",
  title: "Supply-chain resilience: a China-Malaysia manufacturing cooperation model.",
  body: "Dream Colour's main manufacturing base remains in Shenzhen Dapeng, with Malaysia positioned as a partner route for publishers who need production choices outside mainland China. The model is framed around supply-chain resilience, regional production options and quality alignment with the Dapeng engineering and inspection team.",
  points: [
    "Main engineering and planning anchor remains the Dapeng campus.",
    "Malaysia is presented as an additional regional production choice, not a replacement claim.",
    "Project routing, quality checks and compliance evidence are confirmed brief by brief.",
  ],
  mediaLabel: "Malaysia facility and production floor",
} as const;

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
  "Luxury Slipcases",
  "Custom Packaging",
  "Advent Calendars",
  "Puzzle & Game Sets",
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
  {
    title: "Luxury slipcases",
    category: "Luxury Slipcases",
    description:
      "Premium slipcase programs for special editions, collector sets and high-value retail presentation.",
    image: packagingImage,
    source: SOURCE_LINKS.services,
  },
  {
    title: "Custom packaging",
    category: "Custom Packaging",
    description:
      "Rigid boxes, display structures and book-plus-packaging systems reviewed as one finished product.",
    image: workBoxset,
    source: SOURCE_LINKS.services,
  },
  {
    title: "Advent calendars",
    category: "Advent Calendars",
    description:
      "Multi-door seasonal formats that combine paper engineering, packing control and gift-led presentation.",
    image: workNoveltyBooks,
    source: SOURCE_LINKS.services,
  },
  {
    title: "Puzzle and game sets",
    category: "Puzzle & Game Sets",
    description:
      "Book, puzzle, card and activity sets built around durable components and clear assembly planning.",
    image: samplesImage,
    source: SOURCE_LINKS.services,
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
  "Luxury slipcases",
  "Custom packaging",
  "Advent calendars",
  "Puzzle and game sets",
  "Coffee table art books",
  "Religious editions",
  "Sprayed-edge trade titles",
  "Gift sets",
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
