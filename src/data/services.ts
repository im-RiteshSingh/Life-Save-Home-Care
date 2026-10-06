export type Category = "home" | "ambulance";
export type ImageKey = "nursing" | "icu" | "physio" | "ambulance";
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  h1: string;
  category: Category;
  short: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  image: ImageKey;
  icon: string;
  /** false = shown as "Enquire for availability" — not yet confirmed as a regular service */
  confirmed: boolean;
  whoNeeds: string[];
  provides: { title: string; text: string }[];
  options?: string[];
  included?: string[];
  notIncluded?: string[];
  steps?: { title: string; text: string }[];
  preparation?: string[];
  faqs: Faq[];
  related: string[];
};

const HOME_STEPS = [
  { title: "Contact Life Save", text: "Call, WhatsApp or send the booking form with the patient's basic details." },
  { title: "Tell us the requirement", text: "Share the current condition, doctor's advice and the kind of support you need." },
  { title: "Care assessment", text: "Our team discusses the requirement and suggests a suitable care plan and shift pattern." },
  { title: "Staff coordination", text: "We coordinate suitable staff and any equipment, and confirm the start date with you." },
  { title: "Care begins at home", text: "Care starts at your home according to the agreed plan and the treating doctor's guidance." },
  { title: "Ongoing support", text: "We stay in touch with the family for updates, changes and follow-up needs." },
];

const AMB_STEPS = [
  { title: "Call or WhatsApp", text: "Share pickup location, destination and the patient's present condition." },
  { title: "Requirement check", text: "We understand whether oxygen, a stretcher or medical escort is needed." },
  { title: "Arrangement", text: "We arrange the suitable vehicle or transfer option, subject to availability." },
  { title: "Transfer", text: "The patient is moved with the agreed support to the destination." },
];

const HOME_PREP = [
  "Keep the latest prescription, discharge summary and reports ready.",
  "Share a list of current medicines and known allergies.",
  "Keep a clean, well-lit space near the patient's bed.",
  "Note down the treating doctor's contact number.",
];

const AMB_PREP = [
  "Keep the patient's medical file, reports and ID documents together.",
  "Confirm the receiving hospital or destination address in advance.",
  "Inform us about oxygen, suction or other support the patient is using.",
  "Have one family member ready to travel with the patient where allowed.",
];

const HOME_NOT_INCLUDED = [
  "Emergency hospital treatment or surgery",
  "Medicines and consumables (unless agreed separately)",
  "Diagnosis or treatment outside the treating doctor's advice",
];

export const services: Service[] = [
  {
    slug: "icu-setup-critical-care-at-home",
    name: "ICU Setup at Home",
    h1: "ICU Setup at Home in Patna",
    category: "home",
    short: "Critical care support at home with monitoring equipment and trained staff.",
    intro:
      "When a patient needs close monitoring but the doctor agrees that home care is suitable, we help families arrange a home ICU-style setup in Patna — with the required equipment, nursing support and coordination with the treating doctor.",
    metaTitle: "ICU Setup at Home in Patna | Critical Care at Home – Life Save",
    metaDescription:
      "Arrange ICU setup and critical care at home in Patna with monitoring equipment, nursing support and doctor coordination. Call Life Save Home Care.",
    image: "icu",
    icon: "HeartPulse",
    confirmed: true,
    whoNeeds: [
      "Patients discharged from hospital who still need close monitoring",
      "Long-term bedridden patients with oxygen or tracheostomy needs",
      "Elderly patients whose doctor advises critical care at home",
      "Families wanting a loved one to recover in familiar surroundings",
    ],
    provides: [
      { title: "Monitoring setup", text: "Patient monitor, oxygen support and other equipment as advised by the doctor." },
      { title: "Nursing & monitoring", text: "Nursing staff to watch vitals, give care as prescribed and keep records." },
      { title: "Oxygen & suction support", text: "Oxygen concentrator or cylinder and suction support where required." },
      { title: "Tracheostomy support", text: "Routine tracheostomy care by trained nursing staff." },
      { title: "Doctor coordination", text: "Regular updates to the treating doctor and doctor visits when needed." },
      { title: "Emergency escalation", text: "A clear plan for hospital transfer and ambulance support if the condition changes." },
    ],
    options: ["Basic home ICU", "Ventilator-support setup (on doctor's advice)", "Post-surgery critical care", "Elderly critical care", "Short-term critical care"],
    included: ["Requirement discussion with family", "Equipment arrangement as agreed", "Nursing shifts as agreed", "Family guidance on daily care"],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      { q: "Do you provide ICU setup at home in Patna?", a: "Yes. We help arrange an ICU-style setup at home when the treating doctor considers home care suitable. The exact equipment and staffing depend on the patient's condition." },
      { q: "Is home ICU the same as a hospital ICU?", a: "No. Home ICU care supports stable patients who need monitoring. Patients who need emergency procedures or intensive hospital treatment should remain in, or be moved to, a hospital." },
      { q: "How much does ICU setup at home cost?", a: "Cost depends on equipment, the number of nursing shifts and duration. Call or WhatsApp us for a quote based on your requirement." },
    ],
    related: ["home-nursing-care-patna", "doctor-visit-at-home-patna"],
  },
  {
    slug: "home-nursing-care-patna",
    name: "Nursing Care at Home",
    h1: "Home Nursing Care Services in Patna",
    category: "home",
    short: "Nurses at home for post-surgery, chronic illness and daily health needs.",
    intro:
      "Our home nursing service brings nursing staff to your home in Patna for patients who need regular medical attention — after surgery, during long illness, or for elderly family members who need daily support.",
    metaTitle: "Home Nursing Care in Patna | Nurse at Home – Life Save Home Care",
    metaDescription:
      "Book home nursing care in Patna: 8, 12 and 24-hour nursing shifts for post-surgery, elderly and bedridden patients. Call or WhatsApp Life Save Home Care.",
    image: "nursing",
    icon: "Stethoscope",
    confirmed: true,
    whoNeeds: [
      "Patients recovering after surgery or hospital discharge",
      "Bedridden patients needing regular nursing attention",
      "People living with chronic conditions",
      "Elderly family members needing medication and vital checks",
    ],
    provides: [
      { title: "Vital monitoring", text: "Regular checks of BP, pulse, temperature, oxygen and sugar levels as advised." },
      { title: "Medication support", text: "Giving medicines on time as per the prescription." },
      { title: "Wound & catheter care", text: "Dressing, catheter care and related nursing procedures." },
      { title: "Personal hygiene", text: "Help with bathing, changing and positioning to prevent bed sores." },
      { title: "Chronic disease support", text: "Day-to-day support for diabetes, heart and lung conditions." },
      { title: "Family updates", text: "Keeping the family and treating doctor informed about progress." },
    ],
    options: ["24-hour nursing care", "12-hour nursing care", "8-hour nursing care", "Post-surgery nursing", "Bedridden patient nursing", "Critical care nursing"],
    included: ["Care plan discussion", "Nursing shift as agreed", "Daily care record", "Replacement coordination when needed"],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      { q: "How can I book a home nurse in Patna?", a: "Call or WhatsApp us on +91 9771779715, or use the booking form. Share the patient's condition and the shift you need, and we will coordinate the next steps." },
      { q: "Which nursing shifts are available?", a: "We generally arrange 8-hour, 12-hour and 24-hour shifts. Availability depends on the requirement and location." },
      { q: "Can the nurse stay at our home?", a: "For 24-hour care, live-in arrangements can be discussed. Please share your requirement so we can confirm." },
    ],
    related: ["icu-setup-critical-care-at-home", "physiotherapy-at-home-patna"],
  },
  {
    slug: "doctor-visit-at-home-patna",
    name: "Doctor Consultation at Home",
    h1: "Doctor Consultation at Home in Patna",
    category: "home",
    short: "Doctor consultations at home for routine check-ups and follow-ups.",
    intro:
      "For patients who find it difficult to travel, we arrange doctor visits at home in Patna for routine assessments, post-discharge follow-ups and elderly health check-ups.",
    metaTitle: "Doctor Consultation at Home in Patna | Home Consultation – Life Save",
    metaDescription:
      "Arrange a doctor visit at home in Patna for elderly check-ups, post-discharge follow-ups and routine consultations. Call Life Save Home Care.",
    image: "nursing",
    icon: "UserRound",
    confirmed: true,
    whoNeeds: ["Elderly people who find travel difficult", "Bedridden patients", "Patients needing post-discharge follow-up", "Families wanting a routine health check at home"],
    provides: [
      { title: "General physician visit", text: "Consultation at home for common health concerns." },
      { title: "Post-discharge follow-up", text: "Review of recovery after a hospital stay." },
      { title: "Elderly health consultation", text: "Routine check-ups for senior family members." },
      { title: "Specialist opinion", text: "Specialist visits can be enquired about, subject to availability." },
    ],
    included: ["Consultation at home", "Review of existing reports", "Advice on next steps"],
    notIncluded: ["Emergency treatment", "Medicines and tests (charged separately)", "Guaranteed diagnosis or outcome"],
    faqs: [
      { q: "Do you provide doctor visits at home?", a: "Yes, we arrange doctor visits at home in Patna, subject to doctor availability." },
      { q: "When should I go to a hospital instead?", a: "For chest pain, breathing difficulty, unconsciousness, severe bleeding or stroke signs, go to the nearest hospital or call emergency services immediately." },
      { q: "Can I book a specialist?", a: "Please tell us the specialty you need and we will let you know whether a home visit can be arranged." },
    ],
    related: ["home-nursing-care-patna", "blood-test-at-home-patna", "physiotherapy-at-home-patna"],
  },
  {
    slug: "physiotherapy-at-home-patna",
    name: "Physiotherapy at Home",
    h1: "Physiotherapy at Home in Patna",
    category: "home",
    short: "Personalised home rehab for stroke, surgery, injury and chronic pain.",
    intro:
      "Home physiotherapy helps patients in Patna regain strength and mobility without travelling to a clinic. Sessions are planned after an initial assessment and adjusted as the patient progresses.",
    metaTitle: "Physiotherapy at Home in Patna | Home Physio – Life Save Home Care",
    metaDescription:
      "Book physiotherapy at home in Patna for stroke recovery, post-surgery rehab, joint and back pain and elderly mobility. Call Life Save Home Care.",
    image: "physio",
    icon: "Activity",
    confirmed: true,
    whoNeeds: ["Stroke and paralysis patients", "Patients after knee, hip or spine surgery", "People with back, neck or joint pain", "Elderly people with reduced mobility"],
    provides: [
      { title: "Initial assessment", text: "Understanding the condition, pain and mobility goals." },
      { title: "Personal exercise plan", text: "Exercises planned for the patient's condition and stage." },
      { title: "Mobility & balance training", text: "Safe walking, transfers and balance work." },
      { title: "Strengthening", text: "Gradual strengthening to support daily activities." },
      { title: "Home exercise guidance", text: "Simple exercises the family can help with between sessions." },
      { title: "Progress tracking", text: "Regular review and updates to the plan." },
    ],
    options: ["Post-surgery physiotherapy", "Stroke rehabilitation", "Orthopaedic physiotherapy", "Back & neck pain", "Elderly mobility", "Daily, alternate-day or weekly sessions"],
    notIncluded: ["Surgical or medical treatment", "Guaranteed recovery timelines"],
    faqs: [
      { q: "Do you provide physiotherapy at home in Patna?", a: "Yes. A physiotherapist visits your home and sessions are planned after an initial assessment." },
      { q: "How many sessions will be needed?", a: "It depends on the condition and progress. The physiotherapist will suggest a plan after assessment." },
      { q: "Can physiotherapy help after a stroke?", a: "Physiotherapy is commonly part of stroke rehabilitation. Progress varies for each patient and should follow the treating doctor's advice." },
    ],
    related: ["home-nursing-care-patna"],
  },
  {
    slug: "blood-test-at-home-patna",
    name: "Blood Test at Home",
    h1: "Blood Test & Sample Collection at Home in Patna",
    category: "home",
    short: "Blood sample collection at home for prescribed diagnostic tests.",
    intro:
      "We arrange blood sample collection at home in Patna for patients who find it difficult to travel. Contact us with the prescribed tests to confirm arrangements.",
    metaTitle: "Blood Test at Home in Patna | Sample Collection – Life Save",
    metaDescription:
      "Book blood test and diagnostic sample collection at home in Patna. Contact Life Save Home Care to check availability.",
    image: "nursing",
    icon: "TestTube",
    confirmed: true,
    whoNeeds: ["Elderly and bedridden patients", "Patients needing regular monitoring tests"],
    provides: [{ title: "Sample collection", text: "Collection at home, subject to availability." }],
    faqs: [{ q: "Is blood test at home available?", a: "Please contact us to confirm whether sample collection can be arranged for you." }],
    related: ["doctor-visit-at-home-patna", "home-nursing-care-patna"],
  },
  {
    slug: "road-ambulance-patna",
    name: "ALS Ambulance Service",
    h1: "ALS Ambulance Service in Patna",
    category: "ambulance",
    short: "Advanced Life Support ambulance for emergencies and hospital transfers.",
    intro:
      "We arrange ALS (Advanced Life Support) ambulance services in Patna for patient transport — hospital-to-hospital transfers, discharge to home, and emergency movement to a hospital.",
    metaTitle: "ALS Ambulance in Patna | 24/7 Ambulance Service – Life Save",
    metaDescription:
      "Book an ALS ambulance in Patna for emergencies, hospital transfers and discharge-to-home transport. Call +91 9771779715.",
    image: "ambulance",
    icon: "Ambulance",
    confirmed: true,
    whoNeeds: ["Patients needing transfer between hospitals", "Patients going home after discharge", "Bedridden patients who cannot travel by car"],
    provides: [
      { title: "Emergency transport", text: "Moving a patient to the nearest suitable hospital." },
      { title: "Hospital-to-hospital transfer", text: "Transfers within Patna and outstation, as arranged." },
      { title: "Discharge to home", text: "Safe transport from hospital to home on a stretcher." },
      { title: "Oxygen support", text: "Oxygen-equipped vehicle where required." },
    ],
    steps: AMB_STEPS,
    preparation: AMB_PREP,
    faqs: [
      { q: "How can I book an ambulance in Patna?", a: "Call or WhatsApp +91 9771779715 with the pickup location, destination and patient condition." },
      { q: "Do you provide outstation road ambulance?", a: "Outstation transfers can be enquired about. Please share the destination so we can confirm." },
      { q: "What should I do in a life-threatening emergency?", a: "Call us and also call the national emergency number 112 if needed. Do not delay hospital care." },
    ],
    related: ["icu-setup-critical-care-at-home", "home-nursing-care-patna"],
  },
];
export const homeSteps = HOME_STEPS;
export const homePrep = HOME_PREP;

export function getService(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

export const byCategory = (c: Category) => services.filter((s) => s.category === c);
