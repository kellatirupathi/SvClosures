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
    summary: 'Polypropylene screw caps for bottles and containers with a secure, reusable seal.',
    specs: ['Neck sizes: 18mm – 38mm', 'Single & multi-start threads', 'Custom colours available'],
    industries: ['Pharma', 'Food', 'Beverage'],
  },
  {
    id: 'tamper-evident',
    name: 'Tamper-Evident Closures',
    summary: 'Closures with a breakaway band that visibly indicates first-opening for safety.',
    specs: ['Pilfer-proof band', 'EPE / foam liners', 'Compliant for food & pharma'],
    industries: ['Pharma', 'Food'],
  },
  {
    id: 'dispensing',
    name: 'Dispensing Caps',
    summary: 'Flip-top and disc-top dispensing closures for controlled, mess-free pouring.',
    specs: ['Flip-top / disc-top', 'Leak-resistant valve', 'Ergonomic one-hand use'],
    industries: ['Personal Care', 'Food'],
  },
  {
    id: 'cr-caps',
    name: 'Child-Resistant Caps',
    summary: 'Push-and-turn closures engineered to meet child-resistance safety standards.',
    specs: ['Push & turn mechanism', 'Senior-friendly opening', 'Liner options'],
    industries: ['Pharma', 'Chemicals'],
  },
  {
    id: 'induction-liners',
    name: 'Induction Seal Liners',
    summary: 'Heat-seal liners that create a hermetic, tamper-proof barrier for freshness.',
    specs: ['Foam-backed foil', 'Wide diameter range', 'Long shelf-life protection'],
    industries: ['Food', 'Pharma', 'Chemicals'],
  },
  {
    id: 'custom',
    name: 'Custom Closures',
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
  { id: 'g1', label: 'Production Floor', category: 'Facility' },
  { id: 'g2', label: 'Injection Moulding Line', category: 'Machinery' },
  { id: 'g3', label: 'PP Screw Caps', category: 'Products' },
  { id: 'g4', label: 'Tamper-Evident Closures', category: 'Products' },
  { id: 'g5', label: 'Quality Lab', category: 'Facility' },
  { id: 'g6', label: 'Tooling Workshop', category: 'Machinery' },
  { id: 'g7', label: 'Dispensing Caps', category: 'Products' },
  { id: 'g8', label: 'Warehouse & Dispatch', category: 'Facility' },
  { id: 'g9', label: 'QC Inspection', category: 'Team' },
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
