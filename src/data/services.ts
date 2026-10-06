export type Category = "home" | "ambulance" | "specialized";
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
    name: "ICU Setup & Critical Care at Home",
    h1: "ICU Setup & Critical Care at Home in Patna",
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
    related: ["home-nursing-care-patna", "tracheostomy-care-at-home", "ambulance-services-patna", "doctor-visit-at-home-patna", "post-operative-care-at-home"],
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
    related: ["elderly-care-at-home-patna", "bedridden-care-at-home", "post-operative-care-at-home", "icu-setup-critical-care-at-home", "physiotherapy-at-home-patna"],
  },
  {
    slug: "doctor-visit-at-home-patna",
    name: "Doctor Visit at Home",
    h1: "Doctor Visit at Home in Patna",
    category: "home",
    short: "Doctor consultations at home for routine check-ups and follow-ups.",
    intro:
      "For patients who find it difficult to travel, we arrange doctor visits at home in Patna for routine assessments, post-discharge follow-ups and elderly health check-ups.",
    metaTitle: "Doctor Visit at Home in Patna | Home Consultation – Life Save",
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
    related: ["home-nursing-care-patna", "elderly-care-at-home-patna", "blood-test-at-home-patna", "physiotherapy-at-home-patna"],
  },
  {
    slug: "elderly-care-at-home-patna",
    name: "Elderly Care at Home",
    h1: "Elderly Care at Home in Patna",
    category: "home",
    short: "Dignified daily support and health care for senior family members.",
    intro:
      "Our elderly care service supports senior citizens in Patna to live safely and comfortably at home, with help in daily activities, medicines, mobility and regular health monitoring.",
    metaTitle: "Elderly Care at Home in Patna | Senior Care – Life Save Home Care",
    metaDescription:
      "Elderly care at home in Patna: daily living help, medication reminders, mobility support and nursing for senior citizens. Call Life Save Home Care.",
    image: "nursing",
    icon: "HandHeart",
    confirmed: true,
    whoNeeds: ["Seniors living alone or with working children", "Elderly people with limited mobility", "Seniors with memory concerns", "Older adults recovering from illness"],
    provides: [
      { title: "Daily living assistance", text: "Help with bathing, dressing, feeding and toileting." },
      { title: "Medication reminders", text: "Making sure medicines are taken on time." },
      { title: "Mobility & fall prevention", text: "Support while walking and simple home safety tips." },
      { title: "Companionship", text: "Friendly company, conversation and routine." },
      { title: "Health monitoring", text: "Regular checks of vitals and reporting changes to family." },
      { title: "Coordination", text: "Help arranging doctor visits and physiotherapy when required." },
    ],
    options: ["Day care shift", "Night care shift", "24-hour care"],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      { q: "What does elderly care at home include?", a: "It typically includes help with daily activities, medicines, mobility, hygiene and companionship. Nursing support can be added if needed." },
      { q: "Can you care for a parent with dementia?", a: "Yes, we provide support for dementia patients at home. Please share their condition so we can suggest a suitable caregiver." },
      { q: "Do you send updates to family living outside Patna?", a: "Yes, families can stay updated over phone or WhatsApp." },
    ],
    related: ["home-nursing-care-patna", "dementia-care-at-home", "physiotherapy-at-home-patna", "doctor-visit-at-home-patna", "bedridden-care-at-home"],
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
    related: ["paralysis-care-at-home", "elderly-care-at-home-patna", "post-operative-care-at-home", "home-nursing-care-patna"],
  },
  {
    slug: "patient-care-at-home",
    name: "Patient Care at Home",
    h1: "Patient Care at Home in Patna",
    category: "home",
    short: "Trained caregivers for daily patient support and comfort at home.",
    intro:
      "Patient care at home covers non-clinical daily support — feeding, hygiene, positioning and companionship — so that families get dependable help while the patient recovers in Patna.",
    metaTitle: "Patient Care at Home in Patna | Caregiver – Life Save Home Care",
    metaDescription:
      "Patient care at home in Patna with trained caregivers for feeding, hygiene, positioning and daily support. Call or WhatsApp Life Save Home Care.",
    image: "nursing",
    icon: "Bed",
    confirmed: true,
    whoNeeds: ["Bedridden or partly mobile patients", "Patients recovering at home after discharge", "Families who need daily help with care"],
    provides: [
      { title: "Personal hygiene", text: "Sponge bath, oral care, changing and grooming." },
      { title: "Feeding support", text: "Help with meals as per diet advice." },
      { title: "Positioning", text: "Regular turning to help prevent bed sores." },
      { title: "Mobility help", text: "Support for sitting, standing and short walks." },
    ],
    options: ["12-hour care", "24-hour care"],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      { q: "What is the difference between a nurse and a patient caregiver?", a: "A nurse handles clinical tasks like injections and dressings. A caregiver helps with daily living. We can suggest which is suitable." },
      { q: "Can I change the shift later?", a: "Yes, please tell us and we will try to adjust as per availability." },
    ],
    related: ["attendant-care-at-home", "bedridden-care-at-home", "home-nursing-care-patna", "elderly-care-at-home-patna"],
  },
  {
    slug: "attendant-care-at-home",
    name: "GDA / Attendant Care at Home",
    h1: "GDA & Attendant Care at Home in Patna",
    category: "home",
    short: "General duty attendants for daily patient assistance.",
    intro:
      "A general duty attendant (GDA) helps with routine care such as hygiene, feeding and mobility. Please contact us to confirm current availability for your area in Patna.",
    metaTitle: "Attendant Care at Home in Patna | GDA – Life Save Home Care",
    metaDescription:
      "Enquire about GDA and attendant care at home in Patna for daily patient assistance. Contact Life Save Home Care to check availability.",
    image: "nursing",
    icon: "Users",
    confirmed: false,
    whoNeeds: ["Patients needing help with daily activities", "Families needing a trained helper at home"],
    provides: [
      { title: "Daily assistance", text: "Help with hygiene, feeding and toileting." },
      { title: "Mobility support", text: "Help with moving, sitting and walking." },
    ],
    faqs: [{ q: "Is attendant care available now?", a: "Please call or WhatsApp us to confirm availability for your location and dates." }],
    related: ["patient-care-at-home", "elderly-care-at-home-patna", "home-nursing-care-patna"],
  },
  {
    slug: "blood-test-at-home-patna",
    name: "Blood Test at Home",
    h1: "Blood Test & Sample Collection at Home in Patna",
    category: "home",
    short: "Diagnostic sample collection at home — enquire for availability.",
    intro:
      "We are preparing to offer diagnostic sample collection at home for patients in Patna. Please contact us to check whether it can be arranged for your requirement.",
    metaTitle: "Blood Test at Home in Patna | Sample Collection – Life Save",
    metaDescription:
      "Enquire about blood test and diagnostic sample collection at home in Patna. Contact Life Save Home Care to check availability.",
    image: "nursing",
    icon: "TestTube",
    confirmed: false,
    whoNeeds: ["Elderly and bedridden patients", "Patients needing regular monitoring tests"],
    provides: [{ title: "Sample collection", text: "Collection at home, subject to availability." }],
    faqs: [{ q: "Is blood test at home available?", a: "Please contact us to confirm whether sample collection can be arranged for you." }],
    related: ["doctor-visit-at-home-patna", "home-nursing-care-patna"],
  },
  {
    slug: "post-hospitalization-care",
    name: "Post-Hospitalization Care",
    h1: "Post-Hospitalization Care at Home in Patna",
    category: "home",
    short: "Support for a safe transition from hospital to home.",
    intro:
      "Coming home after a hospital stay can be stressful. We help families in Patna plan the move home with nursing, equipment and ambulance support, as advised by the treating doctor.",
    metaTitle: "Post-Hospitalization Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Post-hospitalization care at home in Patna: nursing, discharge-to-home transport and recovery support. Call Life Save Home Care.",
    image: "icu",
    icon: "Home",
    confirmed: true,
    whoNeeds: ["Patients discharged after surgery or illness", "Families unsure how to manage care at home"],
    provides: [
      { title: "Discharge transport", text: "Ambulance from hospital to home when required." },
      { title: "Nursing at home", text: "Nursing shifts as advised in the discharge summary." },
      { title: "Follow-up support", text: "Doctor visit and physiotherapy coordination." },
    ],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [{ q: "Can you arrange everything on the day of discharge?", a: "Please contact us as early as possible so we can plan transport and care, subject to availability." }],
    related: ["home-nursing-care-patna", "road-ambulance-patna", "post-operative-care-at-home", "physiotherapy-at-home-patna"],
  },
  {
    slug: "medical-equipment-rental",
    name: "Medical Equipment Rental",
    h1: "Medical Equipment for Home Care in Patna",
    category: "home",
    short: "Hospital bed, oxygen and other equipment — coming soon.",
    intro:
      "Medical equipment rental is a planned service. For now, equipment needed as part of our ICU or nursing care can be discussed when you book.",
    metaTitle: "Medical Equipment Rental in Patna (Coming Soon) | Life Save",
    metaDescription:
      "Medical equipment rental for home care in Patna is coming soon. Contact Life Save Home Care to discuss equipment needed with care services.",
    image: "icu",
    icon: "Package",
    confirmed: false,
    whoNeeds: ["Families setting up care at home"],
    provides: [{ title: "Coming soon", text: "Contact us to discuss equipment with ICU or nursing services." }],
    faqs: [{ q: "Can I rent equipment now?", a: "Equipment linked to our care services can be discussed. Standalone rental is coming soon." }],
    related: ["icu-setup-critical-care-at-home", "home-nursing-care-patna"],
  },

  // Ambulance
  {
    slug: "road-ambulance-patna",
    name: "Road Ambulance",
    h1: "Road Ambulance Service in Patna",
    category: "ambulance",
    short: "Ambulance for emergencies, hospital transfers and discharge-to-home trips.",
    intro:
      "We arrange road ambulances in Patna for patient transport — hospital-to-hospital transfers, discharge to home, and emergency movement to a hospital.",
    metaTitle: "Road Ambulance in Patna | 24/7 Ambulance Service – Life Save",
    metaDescription:
      "Book a road ambulance in Patna for emergencies, hospital transfers and discharge-to-home transport. Call +91 9771779715.",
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
    related: ["train-ambulance", "air-ambulance", "icu-setup-critical-care-at-home", "home-nursing-care-patna"],
  },
  {
    slug: "train-ambulance",
    name: "Train Ambulance",
    h1: "Train Ambulance Service from Patna",
    category: "ambulance",
    short: "Long-distance patient transfer by train with medical support.",
    intro:
      "For long-distance transfers where air travel is not needed or not possible, we help families arrange train ambulance support from Patna — including ground ambulance to and from stations.",
    metaTitle: "Train Ambulance from Patna | Patient Transfer by Train – Life Save",
    metaDescription:
      "Arrange a train ambulance from Patna with medical escort and ground ambulance coordination. Call Life Save Home Care for details.",
    image: "ambulance",
    icon: "TrainFront",
    confirmed: true,
    whoNeeds: ["Patients travelling to another city for treatment", "Stable patients who need a stretcher and medical escort", "Families wanting a lower-cost alternative to air transfer"],
    provides: [
      { title: "Journey planning", text: "Guidance on tickets, documents and timing." },
      { title: "Medical escort", text: "Escort and oxygen support as advised for the journey." },
      { title: "Station transfers", text: "Ground ambulance at the starting and ending stations." },
    ],
    steps: AMB_STEPS,
    preparation: [...AMB_PREP, "Ask the treating doctor for a fitness-to-travel note."],
    faqs: [
      { q: "Do you arrange train ambulance services?", a: "Yes, we help arrange train ambulance transfers from Patna, subject to train and staff availability." },
      { q: "Is train ambulance suitable for every patient?", a: "No. The treating doctor should confirm that the patient is stable enough for a long journey." },
    ],
    related: ["road-ambulance-patna", "air-ambulance", "icu-setup-critical-care-at-home"],
  },
  {
    slug: "air-ambulance",
    name: "Air Ambulance",
    h1: "Air Ambulance Service from Patna",
    category: "ambulance",
    short: "Fastest long-distance transfer with medical support, coordinated end-to-end.",
    intro:
      "When time and distance matter, we help families coordinate air ambulance transfers from Patna to other cities — including ground ambulance to and from the airport.",
    metaTitle: "Air Ambulance from Patna | Medical Air Transfer – Life Save",
    metaDescription:
      "Coordinate an air ambulance from Patna with bed-to-bed ground transfers. Call Life Save Home Care on +91 9771779715.",
    image: "ambulance",
    icon: "Plane",
    confirmed: true,
    whoNeeds: ["Critical patients needing treatment in another city", "Transfers where long road or train travel is unsuitable"],
    provides: [
      { title: "Coordination", text: "Help arranging the flight, medical team and paperwork." },
      { title: "Ground transfers", text: "Ambulance between hospital and airport at both ends." },
    ],
    steps: AMB_STEPS,
    preparation: [...AMB_PREP, "Keep ID proofs for the patient and travelling attendant."],
    faqs: [
      { q: "Do you arrange air ambulance services?", a: "Yes, we help coordinate air ambulance transfers. Availability and cost depend on the route and patient condition." },
      { q: "How much does an air ambulance cost?", a: "Cost varies with distance, aircraft and medical needs. Contact us for a quote." },
    ],
    related: ["road-ambulance-patna", "train-ambulance", "icu-setup-critical-care-at-home"],
  },

  // Specialized
  ...(
    [
      ["tracheostomy-care-at-home", "Tracheostomy Care at Home", "Wind", "Routine tracheostomy tube care, cleaning and suction support at home.", ["Tube and stoma cleaning", "Suction support", "Dressing change", "Family guidance on safe care"], ["icu-setup-critical-care-at-home", "home-nursing-care-patna", "ambulance-services-patna"]],
      ["wound-dressing-at-home", "Wound Dressing at Home", "Bandage", "Clean, regular wound dressing at home after surgery or injury.", ["Post-surgical wound dressing", "Bed sore dressing", "Diabetic wound care as advised", "Watching for signs of infection"], ["home-nursing-care-patna", "post-operative-care-at-home", "bedridden-care-at-home"]],
      ["ryles-tube-feeding-at-home", "Ryles Tube Feeding at Home", "Droplet", "Safe Ryles (nasogastric) tube feeding support at home.", ["Feeding as per diet advice", "Tube care and hygiene", "Monitoring for discomfort", "Family guidance"], ["home-nursing-care-patna", "bedridden-care-at-home", "elderly-care-at-home-patna"]],
      ["foley-catheterization-at-home", "Foley Catheterization at Home", "Syringe", "Catheter insertion, change and care by nursing staff at home.", ["Catheter change as advised", "Catheter hygiene", "Urine bag management", "Watching for infection signs"], ["home-nursing-care-patna", "bedridden-care-at-home", "elderly-care-at-home-patna"]],
      ["vaccination-at-home", "Vaccination at Home", "ShieldPlus", "Vaccine administration at home as prescribed by a doctor.", ["Vaccine given as prescribed", "Observation after the dose", "Record keeping"], ["doctor-visit-at-home-patna", "home-nursing-care-patna"]],
      ["bedridden-care-at-home", "Bedridden Care at Home", "Bed", "Complete daily care for bedridden patients at home.", ["Positioning to prevent bed sores", "Hygiene and changing", "Feeding support", "Vital monitoring"], ["home-nursing-care-patna", "patient-care-at-home", "wound-dressing-at-home", "physiotherapy-at-home-patna"]],
      ["post-operative-care-at-home", "Post Operative Care at Home", "ClipboardCheck", "Recovery support at home after surgery.", ["Wound care and dressing", "Medicines as prescribed", "Mobility help", "Physiotherapy coordination"], ["home-nursing-care-patna", "physiotherapy-at-home-patna", "wound-dressing-at-home", "icu-setup-critical-care-at-home"]],
      ["cancer-care-at-home", "Cancer Care at Home", "Ribbon", "Comfort-focused nursing support at home for cancer patients.", ["Nursing support as per oncologist's plan", "Comfort and hygiene care", "Nutrition support", "Family support"], ["home-nursing-care-patna", "doctor-visit-at-home-patna", "patient-care-at-home"]],
      ["paralysis-care-at-home", "Paralysis Care at Home", "Accessibility", "Daily care and rehabilitation support for paralysis patients.", ["Positioning and hygiene", "Physiotherapy coordination", "Mobility support", "Bed sore prevention"], ["physiotherapy-at-home-patna", "bedridden-care-at-home", "home-nursing-care-patna"]],
      ["dementia-care-at-home", "Dementia Care at Home", "Brain", "Patient, calm daily support for people living with dementia.", ["Daily routine support", "Safety supervision", "Medication reminders", "Companionship"], ["elderly-care-at-home-patna", "patient-care-at-home", "home-nursing-care-patna"]],
    ] as [string, string, string, string, string[], string[]][]
  ).map(([slug, name, icon, short, provides, related]): Service => ({
    slug,
    name,
    h1: `${name} in Patna`,
    category: "specialized",
    short,
    intro: `${short} Life Save Home Care provides this service for patients in Patna as part of our home nursing support, following the treating doctor's advice.`,
    metaTitle: `${name} in Patna | Life Save Home Care`,
    metaDescription: `${short} Book ${name.toLowerCase()} in Patna — call or WhatsApp Life Save Home Care on +91 9771779715.`,
    image: slug === "paralysis-care-at-home" ? "physio" : "nursing",
    icon,
    confirmed: true,
    whoNeeds: [
      "Patients advised this care by their treating doctor",
      "Families who prefer care at home instead of repeated hospital visits",
      "Elderly or bedridden patients in Patna",
    ],
    provides: provides.map((p) => ({ title: p, text: "Provided by trained staff as per the care plan." })),
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      { q: `Do you provide ${name.toLowerCase()} in Patna?`, a: `Yes. Contact us with the patient's details and the doctor's advice, and we will coordinate ${name.toLowerCase()} at home.` },
      { q: "How much does it cost?", a: "Charges depend on frequency and the patient's needs. Call or WhatsApp us for a quote." },
      { q: "Is this a replacement for hospital care?", a: "No. Home care supports patients who are stable. In an emergency, go to the nearest hospital." },
    ],
    related,
  })),
];

export const homeSteps = HOME_STEPS;
export const homePrep = HOME_PREP;

export function getService(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

export const byCategory = (c: Category) => services.filter((s) => s.category === c);
