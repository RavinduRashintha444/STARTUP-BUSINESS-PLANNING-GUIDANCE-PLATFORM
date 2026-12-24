import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const SEED_SERVICE_PROVIDERS = [
  {
    id: "creative-hub",
    name: "CreativeHub Agency",
    tagline: "Logos and brand kits",
    initials: "CH",
    logoBg: "#8e8e93",
    categories: ["Graphic design", "Content", "Service", "Products"],
    businessTypes: ["Products", "Services"],
    about:
      "CreativeHub Agency specializes in building distinctive, memorable brand identities and high-converting visual assets for early-stage and growing startups across Sri Lanka.",
    services: [
      {
        title: "Branding and design",
        description:
          "Comprehensive visual systems, brand voice guidelines, and typography palettes.",
      },
      {
        title: "Logos and brand kits",
        description:
          "Custom vector logos, social media templates, business cards, and packaging mockups.",
      },
    ],
    contacts: {
      email: "hello@creativehub.lk",
      phone: "+94 11 234 5678",
      whatsapp: "+94 77 123 4567",
      facebook: "facebook.com/creativehublk",
      location: "Colombo 03, Sri Lanka",
    },
  },
  {
    id: "byteworks-studio",
    name: "ByteWorks Studio",
    tagline: "Social media marketing",
    initials: "BW",
    logoBg: "#8e8e93",
    categories: ["Web development", "Service", "Products"],
    businessTypes: ["Products", "Services"],
    about:
      "ByteWorks Studio helps startups leverage performance marketing, custom web platforms, and organic social growth to achieve repeatable customer acquisition.",
    services: [
      {
        title: "Social media marketing",
        description:
          "Paid social campaign management, creative ad copywriting, and conversion tracking.",
      },
      {
        title: "Web development",
        description:
          "Fast, responsive web applications and landing pages tailored for startups.",
      },
    ],
    contacts: {
      email: "contact@byteworks.io",
      phone: "+94 11 456 7890",
      whatsapp: "+94 71 987 6543",
      facebook: "facebook.com/byteworksstudio",
      location: "Kandy & Colombo, Sri Lanka",
    },
  },
  {
    id: "island-media-solutions",
    name: "Island Media Solutions",
    tagline: "Branding and design",
    initials: "IM",
    logoBg: "#8e8e93",
    categories: ["Content", "Service", "Products"],
    businessTypes: ["Products", "Services"],
    about:
      "Island Media Solutions is a creative production house crafting authentic stories, photography, video campaigns, and brand experiences for forward-thinking enterprises.",
    services: [
      {
        title: "Content production",
        description:
          "Product photography, video ads, testimonials, and copy tailored for Sri Lankan markets.",
      },
      {
        title: "Branding and design",
        description:
          "End-to-end launch kits, packaging design, and promotional materials.",
      },
    ],
    contacts: {
      email: "info@islandmedia.lk",
      phone: "+94 11 876 5432",
      whatsapp: "+94 76 543 2109",
      facebook: "facebook.com/islandmediasolutions",
      location: "Colombo 07, Sri Lanka",
    },
  },
  {
    id: "apex-digital",
    name: "Apex Digital Marketing",
    tagline: "Performance marketing and SEO",
    initials: "AD",
    logoBg: "#8e8e93",
    categories: ["Web development", "Content", "Service"],
    businessTypes: ["Products", "Services"],
    about:
      "Apex Digital Marketing is a data-driven growth agency helping startups optimize search rankings, customer conversion funnels, and paid advertising ROI.",
    services: [
      {
        title: "Search engine optimisation",
        description:
          "Technical SEO audits, keyword ranking strategies, and local business listing optimizations.",
      },
      {
        title: "Paid search campaigns",
        description:
          "Google Ads, retargeting display networks, and high-intent customer acquisition.",
      },
    ],
    contacts: {
      email: "hello@apexdigital.lk",
      phone: "+94 11 345 6789",
      whatsapp: "+94 77 345 6789",
      facebook: "facebook.com/apexdigitallk",
      location: "Colombo 04, Sri Lanka",
    },
  },
  {
    id: "pulse-pr",
    name: "Pulse PR & Communications",
    tagline: "Public relations and media reach",
    initials: "PR",
    logoBg: "#8e8e93",
    categories: ["Content", "Service"],
    businessTypes: ["Products", "Services"],
    about:
      "Pulse PR connects emerging startups with mainstream tech publications, industry podcasts, and premier influencer partners across South Asia.",
    services: [
      {
        title: "Press & Media Releases",
        description:
          "Media outreach, launch announcements, and executive thought leadership articles.",
      },
      {
        title: "Influencer Partnerships",
        description:
          "Vetted creator collaborations, product reviews, and brand ambassadorships.",
      },
    ],
    contacts: {
      email: "press@pulsecomms.lk",
      phone: "+94 11 567 8901",
      whatsapp: "+94 71 567 8901",
      facebook: "facebook.com/pulseprlk",
      location: "Colombo 02, Sri Lanka",
    },
  },
  {
    id: "spark-studios",
    name: "Spark Studios LK",
    tagline: "Product photography and creative design",
    initials: "SS",
    logoBg: "#8e8e93",
    categories: ["Graphic design", "Content", "Products"],
    businessTypes: ["Products", "Services"],
    about:
      "Spark Studios crafts high-impact product photography, 3D renderings, and packaging visuals tailored for e-commerce stores and retail displays.",
    services: [
      {
        title: "E-Commerce Photography",
        description:
          "High-resolution studio photography on clean backgrounds and lifestyle settings.",
      },
      {
        title: "Packaging & Print Design",
        description:
          "Retail box packaging, labels, unboxing inserts, and point-of-sale collateral.",
      },
    ],
    contacts: {
      email: "studio@sparkstudios.lk",
      phone: "+94 11 678 9012",
      whatsapp: "+94 76 678 9012",
      facebook: "facebook.com/sparkstudioslk",
      location: "Rajagiriya, Sri Lanka",
    },
  },
  {
    id: "kandy-pack-print",
    name: "Kandy Pack & Print",
    tagline: "Packaging design for local products",
    initials: "KP",
    logoBg: "#9b6a3d",
    categories: ["Graphic design"],
    businessTypes: ["Products"],
    about:
      "Kandy Pack & Print helps food, tea, and craft product makers create clear, shelf-ready packaging for shops and online orders.",
    services: [
      { title: "Product packaging", description: "Label layouts, box artwork, and print-ready files for local products." },
      { title: "Retail displays", description: "Small counter displays and point-of-sale materials for shops." },
    ],
    contacts: { email: "design@kandypack.lk", phone: "+94 81 222 4100", whatsapp: "+94 77 410 2200", location: "Kandy, Sri Lanka" },
  },
  {
    id: "colombo-brand-studio",
    name: "Colombo Brand Studio",
    tagline: "Brand identity for growing businesses",
    initials: "CB",
    logoBg: "#6c70a5",
    categories: ["Graphic design"],
    businessTypes: ["Services"],
    about:
      "Colombo Brand Studio works with service businesses on practical identities, social templates, and clear customer-facing materials.",
    services: [
      { title: "Brand identity", description: "Logo systems, color palettes, and brand guidelines for small businesses." },
      { title: "Campaign design", description: "Social posts, flyers, and promotional graphics for launches and offers." },
    ],
    contacts: { email: "hello@colombobrand.lk", phone: "+94 11 289 4400", whatsapp: "+94 76 440 2890", location: "Colombo 05, Sri Lanka" },
  },
  {
    id: "ceylon-pantry-media",
    name: "Ceylon Pantry Media",
    tagline: "Product stories for food and tea brands",
    initials: "CP",
    logoBg: "#9b7040",
    categories: ["Content"],
    businessTypes: ["Products"],
    about:
      "Ceylon Pantry Media creates useful product content for makers of packaged foods, tea, spices, and other consumer goods.",
    services: [
      { title: "Product photography", description: "Catalog and lifestyle photos for product pages and social channels." },
      { title: "Product copy", description: "Descriptions and short stories that explain ingredients, benefits, and use." },
    ],
    contacts: { email: "studio@ceylonpantry.lk", phone: "+94 81 238 5100", whatsapp: "+94 71 510 2380", location: "Peradeniya, Sri Lanka" },
  },
  {
    id: "storyline-content-co",
    name: "Storyline Content Co.",
    tagline: "Content planning and production",
    initials: "SC",
    logoBg: "#4f8790",
    categories: ["Content"],
    businessTypes: ["Services"],
    about:
      "Storyline Content Co. helps service firms plan and produce helpful articles, short videos, and email content for their customers.",
    services: [
      { title: "Content calendar", description: "Monthly themes and practical publishing plans for small teams." },
      { title: "Video and writing", description: "Short-form video, articles, and customer stories for owned channels." },
    ],
    contacts: { email: "hello@storylinecontent.lk", phone: "+94 11 234 9090", whatsapp: "+94 77 909 2340", location: "Colombo 06, Sri Lanka" },
  },
  {
    id: "cartwise-digital",
    name: "Cartwise Digital",
    tagline: "Online stores for product businesses",
    initials: "CD",
    logoBg: "#557f68",
    categories: ["Web development"],
    businessTypes: ["Products"],
    about:
      "Cartwise Digital builds straightforward online stores for product businesses that need searchable catalogs and local payment options.",
    services: [
      { title: "E-commerce websites", description: "Product catalogs, cart flows, and mobile-friendly storefronts." },
      { title: "Store analytics", description: "Conversion tracking and reporting for product pages and checkout." },
    ],
    contacts: { email: "build@cartwise.lk", phone: "+94 11 220 7810", whatsapp: "+94 75 781 2200", location: "Colombo 03, Sri Lanka" },
  },
  {
    id: "island-web-works",
    name: "Island Web Works",
    tagline: "Websites for professional services",
    initials: "IW",
    logoBg: "#5b6f9c",
    categories: ["Web development"],
    businessTypes: ["Services"],
    about:
      "Island Web Works creates accessible websites for consultants, clinics, and local service providers, with clear contact and booking paths.",
    services: [
      { title: "Business websites", description: "Fast websites with service pages, lead forms, and mobile layouts." },
      { title: "Booking integration", description: "Appointment request and calendar integrations for service teams." },
    ],
    contacts: { email: "hello@islandwebworks.lk", phone: "+94 91 223 7810", whatsapp: "+94 77 781 2230", location: "Galle, Sri Lanka" },
  },
  {
    id: "marketreach-guides",
    name: "MarketReach Guides",
    tagline: "Market research for product launches",
    initials: "MG",
    logoBg: "#a16448",
    categories: ["Service"],
    businessTypes: ["Products"],
    about:
      "MarketReach Guides helps product businesses understand customer needs, compare competitors, and choose practical launch channels.",
    services: [
      { title: "Customer interviews", description: "Structured interviews and summaries that highlight buying needs." },
      { title: "Competitor review", description: "A concise review of local alternatives, offers, and customer messages." },
    ],
    contacts: { email: "research@marketreach.lk", phone: "+94 11 267 8120", whatsapp: "+94 76 812 2670", location: "Colombo 08, Sri Lanka" },
  },
  {
    id: "growthpath-consultancy",
    name: "GrowthPath Consultancy",
    tagline: "Marketing support for service teams",
    initials: "GC",
    logoBg: "#6d8654",
    categories: ["Service"],
    businessTypes: ["Services"],
    about:
      "GrowthPath Consultancy supports service businesses with customer journey reviews, referral planning, and practical campaign measurement.",
    services: [
      { title: "Customer journey review", description: "Identify how prospects find, compare, and choose a service." },
      { title: "Campaign measurement", description: "Simple goals and reports to track enquiries and customer retention." },
    ],
    contacts: { email: "team@growthpath.lk", phone: "+94 11 291 6040", whatsapp: "+94 71 604 2910", location: "Nugegoda, Sri Lanka" },
  },
  {
    id: "brightpath-digital-studio",
    name: "BrightPath Digital Studio",
    tagline: "Search, social, and video campaigns",
    initials: "BP",
    logoBg: "#47789a",
    categories: ["Content", "Web development", "Service"],
    businessTypes: ["Products", "Services"],
    about:
      "BrightPath Digital Studio helps growing businesses connect local search, social content, and short video campaigns to measurable enquiries.",
    services: [
      { title: "Search campaign setup", description: "Local SEO, search advertising, and enquiry tracking for focused markets." },
      { title: "Social and video content", description: "Short-form campaign content for Facebook, Instagram, TikTok, and YouTube." },
    ],
    contacts: { email: "hello@brightpath.lk", phone: "+94 11 276 8350", whatsapp: "+94 77 835 2760", location: "Colombo 05, Sri Lanka" },
  },
];

async function main() {
  for (const provider of SEED_SERVICE_PROVIDERS) {
    await prisma.serviceProvider.upsert({
      where: { id: provider.id },
      update: {
        name: provider.name,
        tagline: provider.tagline,
        initials: provider.initials,
        logoBg: provider.logoBg,
        categories: provider.categories,
        businessTypes: provider.businessTypes,
        about: provider.about,
        services: provider.services,
        contacts: provider.contacts,
      },
      create: provider,
    });
  }
  console.log(`Seeded ${SEED_SERVICE_PROVIDERS.length} service providers.`);
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
