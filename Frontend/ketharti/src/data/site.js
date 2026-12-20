// All editable content lives here.
export const company = {
  name: 'Ketharti Venture',
  email: 'info@kethartiventures.com',
  phone: '+91 99981 30623',
  whatsapp: '919998130623',
  address: ['At Sedrasan, Palanpur', 'Gujarat 385520', 'India'],
  hours: 'Monday to Saturday, 10:00 to 18:30 IST',
}

// Images: files in public/img. To use a real photo, drop it there and change the name.
export const img = (name) => window.__IMG?.[name] ?? `${import.meta.env.BASE_URL}img/${name}.jpg?v=4`

// Order matters: each category lights one arm of the logo mark.
export const categories = [
  {
    id: 'packaging', name: 'Packaging material', short: 'Packaging', image: 'jute',
    summary: 'Jute, corrugated and cotton packing that protects goods over long sea routes.',
    products: [
      { name: 'Jute sacks and bags', image: 'jute', detail: 'Plain or printed hessian for produce, coffee and retail.', pack: 'Bales of 500', moq: '5,000 pieces' },
      { name: 'Corrugated rolls', image: 'corrugated', detail: 'Two-ply flute rolls for wrapping and void protection.', pack: 'Wrapped rolls', moq: '1 x 20 ft container' },
      { name: 'Cotton pouches', image: 'cotton', detail: 'Drawstring pouches in natural or bleached cotton.', pack: 'Cartons of 1,000', moq: '3,000 pieces' },
    ],
  },
  {
    id: 'handicraft', name: 'Handicraft products', short: 'Handicraft', image: 'basket',
    summary: 'Woven, printed and beaten by hand in workshops across India.',
    products: [
      { name: 'Coiled grass baskets', image: 'basket', detail: 'Storage and table baskets with dyed band patterns.', pack: 'Nested in cartons', moq: '500 pieces' },
      { name: 'Block-printed textiles', image: 'blockprint', detail: 'Hand-stamped cotton by the metre or as table linen.', pack: 'Rolled, poly-lined', moq: '1,000 metres' },
      { name: 'Hammered brassware', image: 'brass', detail: 'Bowls, trays and vessels with a hand-beaten finish.', pack: 'Individually boxed', moq: '300 pieces' },
    ],
  },
  {
    id: 'biodegradable', name: 'Biodegradable products', short: 'Biodegradable', image: 'bamboo',
    summary: 'Tableware and everyday items made from leaf, bamboo and plant fibre.',
    products: [
      { name: 'Areca leaf plates', image: 'areca', detail: 'Pressed from fallen palm sheaths, round and square.', pack: 'Shrink packs of 25', moq: '20,000 pieces' },
      { name: 'Bamboo straws', image: 'bamboo', detail: 'Cut, cleaned and cured straws in set lengths.', pack: 'Boxes of 100', moq: '10,000 pieces' },
      { name: 'Cotton carry bags', image: 'cotton', detail: 'Reusable shopping bags, printed to order.', pack: 'Cartons of 250', moq: '3,000 pieces' },
    ],
  },
  {
    id: 'spices', name: 'Spices and foods', short: 'Spices', image: 'chilli',
    summary: 'Whole and ground spices, cleaned, graded and sealed for freshness.',
    products: [
      { name: 'Turmeric powder', image: 'turmeric', detail: 'Finely ground, with curcumin level stated per lot.', pack: '25 kg lined bags', moq: '1 tonne' },
      { name: 'Red chilli powder', image: 'chilli', detail: 'Mild to hot grades, matched to your sample.', pack: '25 kg lined bags', moq: '1 tonne' },
      { name: 'Cumin seed', image: 'cumin', detail: 'Machine-cleaned whole seed from Gujarat growing belts.', pack: '25 or 50 kg bags', moq: '1 tonne' },
      { name: 'Black pepper', image: 'pepper', detail: 'Whole berries sorted by size and density.', pack: '25 or 50 kg bags', moq: '1 tonne' },
      { name: 'Green cardamom', image: 'cardamom', detail: 'Graded by pod size and colour.', pack: '5 kg vacuum packs', moq: '200 kg' },
    ],
  },
  {
    id: 'agriculture', name: 'Agriculture products', short: 'Agriculture', image: 'wheat',
    summary: 'Grains, pulses and oilseeds sourced at harvest and packed to order.',
    products: [
      { name: 'Wheat', image: 'wheat', detail: 'Milling wheat, cleaned and moisture-checked.', pack: '50 kg bags or bulk', moq: '1 x 20 ft container' },
      { name: 'Rice', image: 'rice', detail: 'Long-grain basmati and non-basmati varieties.', pack: '5 to 50 kg bags', moq: '1 x 20 ft container' },
      { name: 'Chickpeas', image: 'chickpea', detail: 'Kabuli and desi types, sized by count.', pack: '25 or 50 kg bags', moq: '5 tonnes' },
      { name: 'Groundnuts', image: 'groundnut', detail: 'Java and bold kernels, hand-picked and selected.', pack: '25 or 50 kg bags', moq: '5 tonnes' },
    ],
  },
]

export const steps = [
  ['Enquiry', 'Tell us the product, quantity, packing and destination port.'],
  ['Sample', 'We send a sample and a written quotation for you to approve.'],
  ['Production', 'Your order is sourced, made and packed to the approved sample.'],
  ['Inspection', 'Goods are checked before loading, and you see photos of the lot.'],
  ['Shipment', 'We book freight and send the export documents for clearance.'],
]

export const documents = [
  ['Commercial invoice', 'The value, terms and parties of the sale.'],
  ['Packing list', 'Contents, weights and marks for every package.'],
  ['Bill of lading', 'The carrier’s receipt and title for sea cargo.'],
  ['Certificate of origin', 'Confirms the goods were produced in India.'],
  ['Phytosanitary certificate', 'Plant health clearance for farm produce and spices.'],
]
// sample answers: confirm before launch
export const faqs = [
  ['Can I order samples first?', 'Yes. We send a sample for approval before production. Courier charges are agreed with you beforehand.'],
  ['Can I mix products in one container?', 'In many cases, yes. Tell us the lines and quantities and we will confirm what can travel together.'],
  ['Which shipping terms do you quote?', 'Ask for FOB, CFR or CIF and name your destination port.'],
  ['Can you pack under my brand?', 'Send your artwork and pack sizes, and we will confirm what is possible for that product.'],
]

// Certificates page. For each one you actually hold: put the scan in public/certificates/,
// set `file` (e.g. 'certificates/iec.jpg') and `number`. DELETE the ones you do not hold.
export const certificates = [
  { id: 'iec', name: 'Import Export Code', short: 'IEC', issuer: 'Directorate General of Foreign Trade', about: 'The basic code an Indian business needs to export.', file: '', number: '' },
  { id: 'gst', name: 'GST registration', short: 'GST', issuer: 'Goods and Services Tax Department', about: 'Tax registration used on invoices and export filings.', file: '', number: '' },
  { id: 'udyam', name: 'Udyam registration', short: 'MSME', issuer: 'Ministry of MSME', about: 'Registration as a micro, small or medium enterprise.', file: '', number: '' },
  { id: 'fssai', name: 'FSSAI licence', short: 'FSSAI', issuer: 'Food Safety and Standards Authority of India', about: 'Licence for handling and exporting food products.', file: '', number: '' },
  { id: 'spices', name: 'Spice exporter registration', short: 'CRES', issuer: 'Spices Board India', about: 'Registration required to export spices.', file: '', number: '' },
  { id: 'apeda', name: 'APEDA membership', short: 'RCMC', issuer: 'Agricultural and Processed Food Products Export Development Authority', about: 'For exporting scheduled farm and processed food products.', file: '', number: '' },
]
