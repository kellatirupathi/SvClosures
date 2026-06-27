/**
 * SINGLE SOURCE OF TRUTH for all site content.
 *
 * ⚠️  TEAM NOTE (Discovery / Week 1):
 * The fields below contain reasonable, industry-accurate placeholders for a
 * closures-manufacturing company. During Discovery, replace every value marked
 * with "TODO" using the real brief collected from the Sv Closures POC.
 * Do NOT ship placeholder product content — evaluation weights content
 * accuracy at 30%.
 */

export const company = {
  name: 'Sv Closures',
  legalName: 'Sv Closures',
  tagline: 'Precision Closures & Sealing Solutions',
  shortPitch:
    'A Hyderabad-based manufacturer of high-quality closures, caps and sealing solutions trusted by B2B clients across pharma, food, beverage and industrial sectors.',
  foundedYear: 2015, // TODO: confirm with POC
  city: 'Hyderabad',
  state: 'Telangana',
  country: 'India',

  // Contact — TODO: confirm all with POC
  phone: '+91 00000 00000',
  phoneHref: '+910000000000',
  whatsapp: '910000000000', // digits only, country code, no +
  email: 'sales@svclosures.com',
  adminEmail: 'sales@svclosures.com', // inquiry form destination
  address: 'Industrial Area, Hyderabad, Telangana, India',

  // Formspree form ID — TODO: create form at https://formspree.io and paste ID (e.g. "xayzabcd")
  formspreeId: 'YOUR_FORM_ID',

  // Google Maps embed query (place name or full address)
  mapsQuery: 'Hyderabad, Telangana, India',

  socials: {
    linkedin: '', // TODO
    instagram: '', // TODO
  },
}

/**
 * IMAGE LIBRARY — license-clear Unsplash photos (free to use, no attribution
 * required). These are real manufacturing / packaging / closure images chosen
 * to fit Sv Closures.
 *
 * ⚠️  TEAM NOTE: During Discovery, replace these URLs with the client's OWN
 * factory, product and team photos. Either paste their hosted URLs here, or
 * drop files in /public/gallery and reference them as "/gallery/your-file.jpg".
 * Everything reads from THIS object, so you only edit in one place.
 *
 * URL params (?w=...&q=80&auto=format&fit=crop) keep payloads small for fast
 * sub-3s loads. Do not remove them.
 */
const ux = (id, w = 900, h = 700) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const images = {
  // Hero / facility
  heroProduct: ux('1605000797499-95a51c5269ae', 800, 800), // bottles with caps on line
  facility: ux('1581092160562-40aa08e78837', 900, 700), // industrial facility worker
  productionLine: ux('1565043666747-69f6646db940', 900, 700), // factory production line
  qcLab: ux('1530124566582-a618bc2615dc', 900, 700), // inspection / lab

  // Products (closures / caps / bottles)
  ppCaps: ux('1622597467836-f3285f2131b8', 800, 600), // plastic bottle caps
  tamperEvident: ux('1606787366850-de6330128bfc', 800, 600), // sealed bottles
  dispensing: ux('1556228578-8c89e6adf883', 800, 600), // dispensing / cosmetic bottles
  crCaps: ux('1584308666744-24d5c474f2ae', 800, 600), // pharma bottles
  inductionLiners: ux('1607619056574-7b8d3ee536b2', 800, 600), // foil / packaging
  customClosures: ux('1581093588401-fbb62a02f120', 800, 600), // moulding / engineering

  // Gallery extras
  warehouse: ux('1553413077-190dd305871c', 800, 800), // warehouse dispatch
  tooling: ux('1567789884554-0b844b597180', 800, 800), // tooling / machinery
  team: ux('1581094794329-c8112a89af12', 800, 800), // engineers inspecting
}

export const stats = [
  { value: '10+', label: 'Years of manufacturing' },
  { value: '500M+', label: 'Closures produced annually' },
  { value: '100+', label: 'B2B clients served' },
  { value: '99.5%', label: 'On-time delivery' },
]

export const strengths = [
  {
    icon: 'precision',
    title: 'Precision Engineering',
    text: 'Tight-tolerance moulding ensures a leak-proof, consistent seal on every unit.',
  },
  {
    icon: 'quality',
    title: 'Quality Assured',
    text: 'Documented QC at every stage — incoming material, in-process and final inspection.',
  },
  {
    icon: 'capacity',
    title: 'Scalable Capacity',
    text: 'High-volume production lines built to handle large, repeat B2B orders reliably.',
  },
  {
    icon: 'delivery',
    title: 'Dependable Supply',
    text: 'Disciplined planning and inventory keep your production lines never waiting.',
  },
]

export const products = [
  {
    id: 'pp-caps',
    name: 'PP Screw Caps',
    image: images.ppCaps,
    summary: 'Polypropylene screw caps for bottles and containers with a secure, reusable seal.',
    specs: ['Neck sizes: 18mm – 38mm', 'Single & multi-start threads', 'Custom colours available'],
    industries: ['Pharma', 'Food', 'Beverage'],
  },
  {
    id: 'tamper-evident',
    name: 'Tamper-Evident Closures',
    image: images.tamperEvident,
    summary: 'Closures with a breakaway band that visibly indicates first-opening for safety.',
    specs: ['Pilfer-proof band', 'EPE / foam liners', 'Compliant for food & pharma'],
    industries: ['Pharma', 'Food'],
  },
  {
    id: 'dispensing',
    name: 'Dispensing Caps',
    image: images.dispensing,
    summary: 'Flip-top and disc-top dispensing closures for controlled, mess-free pouring.',
    specs: ['Flip-top / disc-top', 'Leak-resistant valve', 'Ergonomic one-hand use'],
    industries: ['Personal Care', 'Food'],
  },
  {
    id: 'cr-caps',
    name: 'Child-Resistant Caps',
    image: images.crCaps,
    summary: 'Push-and-turn closures engineered to meet child-resistance safety standards.',
    specs: ['Push & turn mechanism', 'Senior-friendly opening', 'Liner options'],
    industries: ['Pharma', 'Chemicals'],
  },
  {
    id: 'induction-liners',
    name: 'Induction Seal Liners',
    image: images.inductionLiners,
    summary: 'Heat-seal liners that create a hermetic, tamper-proof barrier for freshness.',
    specs: ['Foam-backed foil', 'Wide diameter range', 'Long shelf-life protection'],
    industries: ['Food', 'Pharma', 'Chemicals'],
  },
  {
    id: 'custom',
    name: 'Custom Closures',
    image: images.customClosures,
    summary: 'Bespoke closure design and tooling developed to your exact specification.',
    specs: ['In-house tooling support', 'Material consultation', 'Prototype to production'],
    industries: ['All sectors'],
  },
]

export const capabilities = [
  {
    title: 'Injection Moulding',
    text: 'Modern injection-moulding machines run high-cavity tooling for consistent, high-output production of closures and caps.',
  },
  {
    title: 'In-House Tooling',
    text: 'Tooling and mould-maintenance support shorten lead times and keep production quality stable over long runs.',
  },
  {
    title: 'Quality Control',
    text: 'Dimensional checks, torque testing and seal-integrity inspection at every stage, with traceable batch records.',
  },
  {
    title: 'Material Expertise',
    text: 'Food-grade and pharma-grade PP/PE compounds, with guidance on the right resin for your application.',
  },
  {
    title: 'High-Volume Capacity',
    text: 'Multiple production lines deliver large, repeatable order volumes with reliable turnaround.',
  },
  {
    title: 'Custom Development',
    text: 'From concept and prototyping to full production — we partner on new closure designs end to end.',
  },
]

export const qcSteps = [
  { step: '01', title: 'Incoming Material', text: 'Every batch of resin is verified against specification before it enters production.' },
  { step: '02', title: 'In-Process Checks', text: 'Operators monitor dimensions and weight continuously throughout each run.' },
  { step: '03', title: 'Torque & Seal Test', text: 'Application and removal torque plus seal integrity are sample-tested per lot.' },
  { step: '04', title: 'Final Inspection', text: 'Finished closures are inspected and documented before packing and dispatch.' },
]

export const certifications = [
  // TODO: confirm real certifications with POC. Remove any not held.
  { name: 'ISO 9001', note: 'Quality Management (target / in progress)' },
  { name: 'Food-Grade Materials', note: 'FSSAI-compliant resins' },
  { name: 'GMP-Aligned', note: 'For pharma-sector closures' },
]

// Gallery uses category labels; swap placeholder gradients for real photos in /public/gallery
export const galleryItems = [
  { id: 'g1', label: 'Production Floor', category: 'Facility', image: images.facility },
  { id: 'g2', label: 'Injection Moulding Line', category: 'Machinery', image: images.productionLine },
  { id: 'g3', label: 'PP Screw Caps', category: 'Products', image: images.ppCaps },
  { id: 'g4', label: 'Tamper-Evident Closures', category: 'Products', image: images.tamperEvident },
  { id: 'g5', label: 'Quality Lab', category: 'Facility', image: images.qcLab },
  { id: 'g6', label: 'Tooling Workshop', category: 'Machinery', image: images.tooling },
  { id: 'g7', label: 'Dispensing Caps', category: 'Products', image: images.dispensing },
  { id: 'g8', label: 'Warehouse & Dispatch', category: 'Facility', image: images.warehouse },
  { id: 'g9', label: 'QC Inspection', category: 'Team', image: images.team },
]

export const galleryCategories = ['All', 'Facility', 'Machinery', 'Products', 'Team']

export const industriesServed = [
  'Pharmaceuticals',
  'Food & Beverage',
  'Personal Care',
  'Chemicals',
  'Agro & Lubricants',
  'Cosmetics',
]
