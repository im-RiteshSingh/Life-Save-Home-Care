export type Category = "home" | "ambulance" | "specialized";
export type ImageKey = "nursing" | "elderly" | "icu" | "physio" | "ambulance" | "train" | "air" | "doctor" | "blood" | "tracheostomy" | "wound" | "ryles" | "foley" | "vaccination" | "bedridden" | "postop" | "cancer" | "paralysis" | "dementia";
export type Faq = { q: string; a: string };

export type Service = {
  cities?: string[];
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

  whenRecommended?: { title: string; text: string }[];
  careProcess?: { title: string; text: string }[];
  familyPreparation?: string[];
  importantSafety?: { title: string; text: string }[];

  faqs: Faq[];
  related: string[];
};

const HOME_STEPS = [
  { title: "Contact Life Save Home Care", text: "Call, WhatsApp or send the booking form with the patient's basic details." },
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

const SPECIALIZED_IMAGES: Record<string, ImageKey> = {
  "tracheostomy-care-at-home": "tracheostomy",
  "wound-dressing-at-home": "wound",
  "ryles-tube-feeding-at-home": "ryles",
  "foley-catheterization-at-home": "foley",
  "vaccination-at-home": "vaccination",
  "bedridden-care-at-home": "bedridden",
  "post-operative-care-at-home": "postop",
  "cancer-care-at-home": "cancer",
  "paralysis-care-at-home": "paralysis",
  "dementia-care-at-home": "dementia",
};

const SPECIALIZED_DETAILS: Record<
  string,
  Partial<
    Pick<
      Service,
      | "h1"
      | "short"
      | "intro"
      | "metaTitle"
      | "metaDescription"
      | "whoNeeds"
      | "provides"
      | "included"
      | "notIncluded"
      | "whenRecommended"
      | "careProcess"
      | "familyPreparation"
      | "importantSafety"
      | "faqs"
    >
  >
> = {


"tracheostomy-care-at-home": {
  h1: "Tracheostomy Care at Home in Patna",

  short:
    "Tracheostomy care at home in Patna, including prescribed tube care, stoma hygiene, dressing assistance and nursing support.",

  intro:
    "A tracheostomy is a surgically created opening in the neck that connects to the windpipe through a tracheostomy tube. Patients may need a tracheostomy when they require assistance with maintaining an airway or breathing. After hospital discharge, some patients continue to need regular attention to their tracheostomy tube and the surrounding skin. Life Save Home Care helps families enquire about tracheostomy care at home in Patna. The type of assistance depends on the patient's medical condition, the treating doctor's instructions and the availability of appropriately trained healthcare professionals.",

  metaTitle:
    "Tracheostomy Care at Home in Patna | Life Save Home Care",

  metaDescription:
    "Enquire about tracheostomy care at home in Patna, including prescribed tube care, stoma hygiene, dressing assistance and nursing support.",

  whoNeeds: [
    "Patients recently discharged from hospital after a tracheostomy procedure.",
    "Patients who require ongoing attention to their tracheostomy tube.",
    "Patients needing prescribed stoma hygiene and dressing assistance.",
    "Patients with limited mobility who need help with their daily care routine.",
    "Families who need assistance following a hospital-provided tracheostomy care plan.",
  ],

  provides: [
    {
      title: "Tracheostomy Tube Care",
      text: "Assistance with routine tracheostomy tube care according to the treating doctor's instructions. Tube-related procedures must be performed only by appropriately trained professionals.",
    },
    {
      title: "Stoma and Surrounding Skin Hygiene",
      text: "Assistance with keeping the skin around the tracheostomy opening clean and observing the site for redness, irritation, unusual discharge or other changes.",
    },
    {
      title: "Dressing Assistance",
      text: "Support with prescribed dressing changes around the tracheostomy site, following appropriate hygiene precautions and the patient's care plan.",
    },
    {
      title: "Prescribed Suction Support",
      text: "Suction assistance when clinically indicated and prescribed, performed by appropriately trained staff using suitable equipment and precautions.",
    },
    {
      title: "Observation and Care Monitoring",
      text: "Observation for changes in breathing, secretions, comfort and the condition of the tracheostomy site. Concerning changes should be communicated to the treating medical team.",
    },
    {
      title: "Family Care Guidance",
      text: "Helping family members understand the agreed daily care routine, hygiene precautions and warning signs that require medical attention.",
    },
  ],


included: [
  "Routine tracheostomy tube care according to the prescribed care plan.",
  "Stoma hygiene and surrounding skin care.",
  "Dressing assistance when clinically required.",
  "Prescribed suction support by appropriately trained staff.",
  "Observation and communication of relevant changes to the family and treating medical team.",
],

  
  notIncluded: [
    "Emergency airway management or emergency hospital treatment.",
    "Surgical procedures or treatment requiring a hospital or specialist facility.",
    "Changes to the prescribed tracheostomy care plan without the treating doctor's approval.",
    "Tube changes or other procedures performed by staff who are not appropriately trained or authorized.",
    "Medicines, medical equipment and consumables unless specifically agreed as part of the service arrangement.",
  ],

  whenRecommended: [
    {
      title: "After Hospital Discharge",
      text: "Patients returning home after a tracheostomy procedure may need continued assistance with the care routine prescribed by their hospital team.",
    },
    {
      title: "Ongoing Tube Care Requirements",
      text: "Some patients need regular attention to their tracheostomy tube, stoma and surrounding skin.",
    },
    {
      title: "Limited Mobility",
      text: "Patients who are bedridden or have difficulty managing their daily care may need assistance from appropriately trained healthcare professionals.",
    },
    {
      title: "Family Support",
      text: "Families may need guidance and assistance in following the care instructions provided by the treating medical team.",
    },
  ],

  careProcess: [
    {
      title: "Initial Enquiry",
      text: "Families share the patient's condition, location and type of tracheostomy care required.",
    },
    {
      title: "Care Plan Review",
      text: "The available medical records, discharge summary and treating doctor's instructions are reviewed to understand the required support.",
    },
    {
      title: "Staff Coordination",
      text: "Appropriately trained staff and service availability are discussed based on the patient's care requirements.",
    },
    {
      title: "Home Care Arrangement",
      text: "If the arrangement is suitable and availability is confirmed, the care schedule and responsibilities are discussed with the family.",
    },
  ],

  familyPreparation: [
    "Recent hospital discharge summary and medical records.",
    "Treating doctor's prescription and tracheostomy care instructions.",
    "Details of the tracheostomy tube, including its type and size if available.",
    "List of current medicines and relevant medical history.",
    "Details of prescribed equipment and consumables available at home.",
    "Contact information for the treating doctor or hospital.",
  ],

  importantSafety: [
    {
      title: "Breathing Difficulty",
      text: "New or worsening difficulty in breathing requires immediate emergency medical attention.",
    },
    {
      title: "Suspected Tube Blockage or Displacement",
      text: "A blocked or displaced tracheostomy tube can become life-threatening. Seek emergency medical help immediately.",
    },
    {
      title: "Significant Bleeding",
      text: "Significant or unexplained bleeding around the tracheostomy site needs urgent medical assessment.",
    },
    {
      title: "Sudden Deterioration",
      text: "Blue lips, reduced responsiveness or sudden deterioration require emergency medical attention.",
    },
  ],

  

  faqs: [
    {
      q: "What is a tracheostomy?",
      a: "A tracheostomy is a surgically created opening in the neck into the windpipe. A tracheostomy tube is placed through this opening to help maintain the airway.",
    },
    {
      q: "Can tracheostomy care be arranged at home in Patna?",
      a: "Families can contact Life Save Home Care to enquire about tracheostomy care at home in Patna. The patient's medical needs, prescribed care plan, staff qualifications and current availability must be assessed and confirmed.",
    },
    {
      q: "What does tracheostomy care at home include?",
      a: "Depending on the prescribed care plan, assistance may include routine tube care, stoma hygiene, dressing assistance, prescribed suction support and observation of the patient's condition.",
    },
    {
      q: "Who should perform tracheostomy suctioning?",
      a: "Suctioning should only be performed when clinically indicated and by appropriately trained healthcare professionals following the treating doctor's instructions.",
    },
    {
      q: "How often should a tracheostomy tube be cleaned or changed?",
      a: "The care and replacement schedule depends on the tube type, the patient's condition and the manufacturer's and treating team's instructions. Families should follow the prescribed schedule and should not change it independently.",
    },
    {
      q: "Can a tracheostomy patient receive care at home after hospital discharge?",
      a: "Some patients can continue their prescribed care at home after discharge when the treating team considers it appropriate and the necessary equipment, trained support and emergency arrangements are available.",
    },
    {
      q: "What documents should families keep ready?",
      a: "Keep the latest discharge summary, prescription, tracheostomy tube details, care instructions and current medication list available when making an enquiry.",
    },
    {
      q: "What happens if the tracheostomy tube becomes blocked or displaced?",
      a: "A suspected blocked or displaced tube is an emergency. Seek immediate emergency medical assistance rather than waiting for a routine home-care visit.",
    },
    {
      q: "Does home tracheostomy care replace hospital treatment?",
      a: "No. Home care provides assistance with an agreed care plan. It does not replace emergency services, hospital treatment or follow-up with the treating doctor.",
    },
  ],
},



 
"wound-dressing-at-home": {
  h1: "Wound Dressing at Home in Patna",

  short:
    "Home wound dressing assistance in Patna for surgical wounds, bed sores and other wounds requiring prescribed care.",

  intro:
    "Life Save Home Care helps families enquire about wound dressing at home in Patna for patients recovering after surgery, living with bed sores or requiring ongoing wound care. Dressing requirements depend on the type of wound, its condition and the treating doctor's instructions. Appropriate wound assessment and dressing procedures should be carried out by qualified healthcare professionals.",

  metaTitle: "Wound Dressing at Home in Patna | Life Save Home Care",

  metaDescription:
    "Need wound dressing at home in Patna? Enquire about surgical wound care, bed sore dressing and prescribed nursing assistance.",

  whoNeeds: [
    "Patients recovering from surgery",
    "Bedridden patients requiring prescribed wound care",
    "Patients with bed sores or pressure injuries",
    "Patients with wounds requiring regular dressing changes",
    "Patients with diabetic wounds requiring clinician-directed dressing care",
    "Patients who have difficulty travelling for routine wound-care appointments",
  ],

  provides: [
    {
      title: "Post-Surgical Dressing",
      text: "Dressing assistance according to the surgeon's instructions and the prescribed wound-care plan.",
    },
    {
      title: "Bed Sore Dressing",
      text: "Support with prescribed dressing care for pressure injuries, based on wound assessment and clinical advice.",
    },
    {
      title: "Diabetic Wound Care",
      text: "Assistance with dressing arrangements for diabetic wounds according to the treating clinician's recommendations.",
    },
    {
      title: "Wound Observation",
      text: "Observation for changes such as redness, swelling, unusual discharge or worsening discomfort, with concerns referred to the treating team.",
    },
  ],

  included: [
    "Review of available wound-care instructions and prescriptions",
    "Observation of the wound before dressing, within the professional's scope of practice",
    "Cleaning and dressing assistance according to the prescribed wound-care plan",
    "Use of appropriate dressing materials as agreed during service coordination",
    "Observation for visible changes such as redness, swelling, discharge or bleeding",
    "Communication of relevant wound observations to the patient or family",
    "Guidance to family members about following the prescribed dressing schedule",
  ],

  notIncluded: [
    "Emergency treatment for severe bleeding, rapidly worsening infection or serious wound complications",
    "Surgical wound procedures or debridement unless separately assessed, prescribed and appropriately arranged",
    "Independent diagnosis of wound infections or other medical conditions",
    "Changes to the prescribed wound-care plan without approval from the treating clinician",
    "Prescription or independent administration of medicines",
    "Advanced wound procedures outside the assigned professional's qualifications and scope of practice",
    "Medicines, dressing materials and other consumables unless specifically agreed during service confirmation",
  ],

  whenRecommended: [
    {
      title: "After Surgery",
      text: "When a patient is discharged after surgery and the surgeon recommends continued wound dressing or observation at home.",
    },
    {
      title: "For Bed Sores and Pressure Injuries",
      text: "When a bedridden or mobility-limited patient requires regular dressing care according to a clinician's instructions.",
    },
    {
      title: "For Diabetic Wounds",
      text: "When a treating clinician has assessed the wound and prescribed a suitable dressing and follow-up plan.",
    },
    {
      title: "For Ongoing Wound Care",
      text: "When a wound requires repeated dressing changes and travelling to a healthcare facility is difficult for the patient.",
    },
  ],

  careProcess: [
    {
      title: "Initial Enquiry",
      text: "The family shares the patient's condition, wound type, location and current dressing requirements with Life Save Home Care.",
    },
    {
      title: "Review of Medical Instructions",
      text: "Available prescriptions, discharge instructions and wound-care recommendations are reviewed to understand the required support.",
    },
    {
      title: "Care Coordination",
      text: "The required professional, dressing procedure and material arrangements are discussed, subject to clinical suitability and availability.",
    },
    {
      title: "Home Dressing Arrangement",
      text: "After confirmation, the home visit is coordinated. Dressing care is provided according to the treating clinician's instructions and the professional's scope of practice.",
    },
    {
      title: "Observation and Follow-Up",
      text: "Relevant changes observed during care are communicated to the family, and concerns requiring medical review are referred to the treating team.",
    },
  ],

  familyPreparation: [
    "Keep the patient's prescription and discharge summary available.",
    "Share the wound-care instructions provided by the treating doctor.",
    "Inform the care coordinator about the wound's location and how long it has been present.",
    "Keep details of previous dressing materials or products available, if known.",
    "Keep prescribed dressing materials and consumables ready if their arrangement has not been confirmed.",
    "Share information about relevant medical conditions and current medicines.",
    "Keep the treating doctor's contact details available for clinical clarification.",
  ],

  importantSafety: [
    {
      title: "Signs of Possible Infection",
      text: "Increasing redness, warmth, swelling, pus-like discharge, worsening pain or fever may require prompt medical assessment.",
    },
    {
      title: "Uncontrolled or Significant Bleeding",
      text: "Seek emergency medical attention for heavy bleeding or bleeding that does not stop with appropriate first-aid measures.",
    },
    {
      title: "Worsening Wound Condition",
      text: "Rapid deterioration, spreading skin changes, severe pain or a sudden change in the wound should be assessed by a healthcare professional.",
    },
    {
      title: "Do Not Change the Dressing Plan Independently",
      text: "Follow the prescribed dressing material, cleaning instructions and change schedule. Do not apply unprescribed products or home remedies to the wound.",
    },
  ],

  faqs: [
    {
      q: "Can I arrange wound dressing at home in Patna?",
      a: "Yes, you can contact Life Save Home Care to enquire about home wound dressing. The type of wound, prescribed dressing and staff availability must be confirmed.",
    },
    {
      q: "Can surgical wounds be dressed at home?",
      a: "Some surgical wounds can receive dressing care at home when the surgeon considers it appropriate and provides the necessary instructions.",
    },
    {
      q: "Is wound dressing suitable for bed sores?",
      a: "Prescribed dressing assistance may be arranged for bed sores. The wound should be assessed by an appropriate healthcare professional.",
    },
    {
      q: "Can diabetic wounds receive dressing care at home?",
      a: "Home dressing assistance may be considered when the treating clinician has assessed the wound and provided a suitable care plan. Diabetic wounds may require timely medical review.",
    },
    {
      q: "How often should a wound dressing be changed?",
      a: "The frequency depends on the wound, dressing material and treating clinician's instructions. Follow the prescribed schedule rather than changing it independently.",
    },
    {
      q: "Are dressing materials included in the service?",
      a: "Material arrangements should be confirmed during enquiry. Keep the prescribed dressing materials available unless their supply has been specifically agreed.",
    },
    {
      q: "When should a wound receive urgent medical attention?",
      a: "Seek prompt medical attention for fever, rapidly spreading redness, severe pain, significant bleeding, worsening swelling or other concerning changes.",
    },
    {
      q: "Can bedridden patients receive wound dressing at home?",
      a: "Home dressing assistance may be arranged for bedridden patients when the wound-care requirements are suitable for home care and the necessary professional support is available.",
    },
  ],
},

  "ryles-tube-feeding-at-home": {
    h1: "Ryles Tube Feeding at Home in Patna",
    short:
      "Ryles tube feeding assistance at home in Patna according to prescribed feeding instructions and clinical guidance.",
    intro:
      "Life Save Home Care helps families enquire about Ryles tube, also called nasogastric tube, feeding support at home in Patna. Patients who cannot take sufficient nutrition orally may require feeding through a tube under medical supervision. Feeding schedules, prescribed nutrition, tube position checks and hygiene precautions must follow the treating healthcare professional's instructions.",
    metaTitle: "Ryles Tube Feeding at Home in Patna | Life Save Home Care",
    metaDescription:
      "Enquire about Ryles tube feeding at home in Patna, including prescribed feeding assistance, tube hygiene and nursing support.",
    whoNeeds: [
      "Patients unable to take adequate nutrition by mouth",
      "Patients prescribed nasogastric tube feeding",
      "Bedridden patients requiring feeding assistance",
      "Families needing support with a prescribed feeding routine",
    ],
    provides: [
      { title: "Prescribed Tube Feeding", text: "Feeding assistance according to the prescribed diet, schedule and instructions." },
      { title: "Tube Hygiene", text: "Support with routine hygiene and care of the feeding tube as instructed by the healthcare team." },
      { title: "Feeding Tolerance Observation", text: "Observation for discomfort, vomiting or other concerning symptoms during the agreed care routine." },
      { title: "Family Guidance", text: "Discussion of the prescribed feeding routine, hygiene precautions and when to seek medical advice." },
    ],
    faqs: [
      { q: "Is Ryles tube feeding support available at home in Patna?", a: "You can enquire about prescribed Ryles tube feeding assistance at home. The patient's condition and required staff qualifications must be reviewed before confirming arrangements." },
      { q: "What is a Ryles tube?", a: "A Ryles tube is a type of nasogastric tube that passes through the nose into the stomach and may be used for feeding when prescribed." },
      { q: "Who decides the feeding schedule?", a: "The treating doctor or qualified dietitian determines the feeding plan, prescribed nutrition and schedule." },
      { q: "Can family members receive feeding guidance?", a: "Families can discuss routine care and hygiene precautions with the treating healthcare team and appropriately trained staff." },
      { q: "What if the tube becomes displaced?", a: "Do not use a tube suspected of being displaced. Contact the treating medical team immediately for assessment." },
    ],
  },

  "foley-catheterization-at-home": {
    h1: "Foley Catheter Care at Home in Patna",
    short:
      "Foley catheter care and prescribed catheter-related nursing assistance at home in Patna.",
    intro:
      "Life Save Home Care helps families enquire about Foley catheter care at home in Patna for patients who require urinary catheter support. Depending on the prescribed care plan, assistance may include catheter hygiene, urine bag management and catheter-related nursing procedures performed by qualified staff. Catheter insertion or replacement must only be undertaken by appropriately qualified professionals when medically indicated.",
    metaTitle: "Foley Catheter Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Looking for Foley catheter care at home in Patna? Enquire about catheter hygiene, urine bag management and prescribed nursing assistance.",
    whoNeeds: [
      "Patients prescribed an indwelling urinary catheter",
      "Bedridden patients requiring catheter-related assistance",
      "Patients discharged from hospital with a catheter",
      "Families needing guidance about catheter hygiene and care",
    ],
    provides: [
      { title: "Catheter Hygiene", text: "Assistance with routine catheter hygiene and cleanliness according to clinical instructions." },
      { title: "Urine Bag Management", text: "Support with urine bag positioning, emptying and routine care as advised." },
      { title: "Catheter Replacement Enquiry", text: "Enquiries about catheter replacement or related procedures performed by qualified professionals when prescribed." },
      { title: "Observation for Warning Signs", text: "Attention to symptoms such as fever, pain, unusual urine appearance or reduced drainage, with concerns escalated to the treating team." },
    ],
    faqs: [
      { q: "Can Foley catheter care be arranged at home in Patna?", a: "You can enquire about catheter-related nursing support at home. The patient's condition, medical instructions and staff availability must be confirmed." },
      { q: "Who should insert or change a Foley catheter?", a: "Catheter insertion and replacement should be performed by appropriately qualified healthcare professionals when medically indicated." },
      { q: "How should a urine bag be positioned?", a: "Follow the healthcare professional's instructions. Generally, the drainage bag should remain below bladder level and should not touch the floor." },
      { q: "What are warning signs of a catheter problem?", a: "Fever, pain, blood in urine, leakage, blockage or reduced urine drainage should be reported promptly to the treating medical team." },
      { q: "Can catheter care be provided for bedridden patients?", a: "Catheter care may be included in a suitable home-care plan for bedridden patients, subject to medical advice and staff availability." },
    ],
  },

  
"vaccination-at-home": {
  h1: "Vaccination at Home in Patna",

  short:
    "Enquire about doctor-prescribed vaccination at home in Patna with appropriate administration and observation arrangements.",

  intro:
    "Life Save Home Care helps families enquire about vaccination at home in Patna when home administration is suitable and available. Vaccines should be prescribed or recommended by an appropriate healthcare professional and administered by qualified personnel following applicable storage, handling and safety requirements. Vaccine availability and patient eligibility should be confirmed before an appointment.",

  metaTitle: "Vaccination at Home in Patna | Life Save Home Care",

  metaDescription:
    "Enquire about vaccination at home in Patna, with doctor-guided vaccine administration, safety precautions and post-vaccination observation.",

  whoNeeds: [
    "Individuals advised to receive a specific vaccine",
    "Elderly people who find travel to a clinic difficult",
    "Patients whose medical team considers home vaccination appropriate",
    "Children and adults whose vaccination arrangements have been discussed with a healthcare professional",
    "Patients requiring vaccination according to a prescribed or recommended schedule",
    "Families enquiring about vaccination arrangements at home",
  ],

  provides: [
    {
      title: "Vaccination Enquiry",
      text: "Discuss the prescribed or recommended vaccine and confirm whether home administration can be arranged.",
    },
    {
      title: "Administration by Qualified Personnel",
      text: "Vaccines must be administered by appropriately qualified healthcare personnel following applicable guidelines.",
    },
    {
      title: "Post-Vaccination Observation",
      text: "Appropriate observation arrangements should follow the vaccine-specific guidance and healthcare professional's instructions.",
    },
    {
      title: "Vaccination Record",
      text: "Relevant vaccination details should be documented according to applicable clinical procedures.",
    },
  ],

  included: [
    "Initial discussion about the required or recommended vaccine",
    "Review of available prescription or vaccination recommendations",
    "Confirmation of patient details and relevant vaccination history",
    "Coordination of appropriately qualified healthcare personnel",
    "Confirmation of vaccine availability and suitable storage arrangements",
    "Vaccine administration when eligibility and arrangements are confirmed",
    "Post-vaccination observation according to applicable guidance",
    "Documentation of relevant vaccination details according to clinical procedures",
  ],

  notIncluded: [
    "Independent diagnosis or selection of vaccines without appropriate medical guidance",
    "Vaccination without confirming patient eligibility and relevant precautions",
    "Administration by unqualified or unauthorised personnel",
    "Use of vaccines with uncertain storage history or compromised handling conditions",
    "Emergency treatment for severe allergic reactions or other serious complications",
    "Guarantee of vaccine availability for every vaccine or appointment",
    "Medicines, vaccines or related consumables unless specifically confirmed during service coordination",
  ],

  whenRecommended: [
    {
      title: "When a Vaccine Has Been Recommended",
      text: "When a healthcare professional has recommended a specific vaccine and considers home administration appropriate.",
    },
    {
      title: "For Elderly Individuals",
      text: "When an older person has difficulty travelling to a vaccination centre and a suitable home arrangement is available.",
    },
    {
      title: "For Patients With Limited Mobility",
      text: "When a patient has mobility limitations and their healthcare professional considers vaccination at home suitable.",
    },
    {
      title: "For Planned Vaccination Schedules",
      text: "When families need help coordinating a scheduled vaccination after confirming the vaccine, eligibility and administration requirements.",
    },
  ],

  careProcess: [
    {
      title: "Initial Enquiry",
      text: "The family shares the patient's age, required vaccine, vaccination history and preferred appointment details.",
    },
    {
      title: "Medical Information Review",
      text: "The available prescription or recommendation and relevant patient information are reviewed to coordinate the appropriate arrangement.",
    },
    {
      title: "Vaccine and Staff Confirmation",
      text: "Vaccine availability, storage and handling requirements, qualified personnel and appointment suitability are confirmed before proceeding.",
    },
    {
      title: "Home Vaccination Arrangement",
      text: "Once arrangements are confirmed, vaccination is coordinated at home by appropriately qualified healthcare personnel.",
    },
    {
      title: "Observation and Documentation",
      text: "Post-vaccination observation follows applicable guidance, and relevant vaccination details are documented according to clinical procedures.",
    },
  ],

  familyPreparation: [
    "Keep the patient's prescription or vaccination recommendation available.",
    "Share the patient's correct age and relevant medical history.",
    "Keep previous vaccination records or an immunisation card available.",
    "Inform the healthcare professional about any previous vaccine reactions or known allergies.",
    "Share details of current medicines and relevant ongoing treatment.",
    "Inform the care coordinator if the patient currently has a fever or is unwell.",
    "Confirm which vaccine is required before the appointment.",
    "Keep the treating doctor's contact details available if clinical clarification is needed.",
  ],

  importantSafety: [
    {
      title: "Confirm Patient Eligibility",
      text: "Vaccine suitability depends on the patient's age, medical history, previous vaccination and applicable clinical recommendations. Eligibility should be assessed by an appropriate healthcare professional.",
    },
    {
      title: "Maintain Proper Vaccine Storage",
      text: "Vaccines require specific storage and temperature control. They should be handled according to the manufacturer's instructions and applicable immunisation guidelines.",
    },
    {
      title: "Inform About Previous Reactions",
      text: "Tell the administering healthcare professional about previous vaccine reactions, known allergies and relevant medical conditions before vaccination.",
    },
    {
      title: "Follow Post-Vaccination Observation Guidance",
      text: "Remain under observation for the period advised by the administering healthcare professional. Follow the instructions provided after vaccination.",
    },
    {
      title: "Recognise Serious Reactions",
      text: "Difficulty breathing, swelling of the face or throat, collapse or other signs of a severe allergic reaction require immediate emergency medical attention.",
    },
  ],

  faqs: [
    {
      q: "Can vaccination be arranged at home in Patna?",
      a: "You can enquire about home vaccination. Vaccine availability, patient eligibility and qualified staff must be confirmed before an appointment.",
    },
    {
      q: "Do I need a doctor's recommendation?",
      a: "Vaccine selection and suitability should be discussed with an appropriate healthcare professional, following applicable vaccination guidance.",
    },
    {
      q: "How should vaccines be stored?",
      a: "Vaccines require appropriate storage and temperature control according to the manufacturer's instructions and applicable guidelines.",
    },
    {
      q: "Is observation required after vaccination?",
      a: "Post-vaccination observation should follow the vaccine-specific guidance and the administering healthcare professional's instructions.",
    },
    {
      q: "What information should I share before booking?",
      a: "Share the patient's age, relevant medical history, previous vaccination details and the prescribed or recommended vaccine.",
    },
    {
      q: "Can elderly people receive vaccination at home?",
      a: "Home vaccination may be considered for elderly people when a healthcare professional considers it suitable and qualified personnel and appropriate arrangements are available.",
    },
    {
      q: "Can children receive vaccination at home?",
      a: "This depends on the child's age, vaccine requirements, clinical suitability and applicable vaccination guidelines. Confirm the arrangement with an appropriate healthcare professional.",
    },
    {
      q: "What happens if the patient has had a previous vaccine reaction?",
      a: "Inform the healthcare professional before vaccination. Previous reactions should be reviewed to determine whether the vaccine can be administered safely.",
    },
    {
      q: "What should I do if a serious reaction occurs after vaccination?",
      a: "Seek immediate emergency medical attention if the patient develops difficulty breathing, facial or throat swelling, collapse or other signs of a severe allergic reaction.",
    },
  ],
},

  "bedridden-care-at-home": {
    h1: "Bedridden Patient Care at Home in Patna",
    short:
      "Bedridden patient care at home in Patna, including daily assistance, hygiene, positioning and nursing support.",
    intro:
      "Life Save Home Care helps families arrange bedridden patient care at home in Patna for individuals who have limited mobility or cannot get out of bed independently. Depending on the patient's needs, support may include personal hygiene, comfortable positioning, feeding assistance, skin care and coordination with nursing or physiotherapy services. The care plan should reflect the patient's medical condition and the treating doctor's advice.",
    metaTitle: "Bedridden Patient Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Need bedridden patient care at home in Patna? Enquire about daily assistance, hygiene, positioning and nursing support for your loved one.",
    whoNeeds: [
      "Patients unable to get out of bed independently",
      "Elderly people with significant mobility limitations",
      "Patients recovering after major surgery or illness",
      "Individuals requiring assistance with everyday personal care",
    ],
    provides: [
      { title: "Personal Hygiene Assistance", text: "Support with bathing, grooming, changing clothes and other daily hygiene needs." },
      { title: "Positioning and Mobility Assistance", text: "Assistance with safe repositioning and movement according to the patient's condition and care plan." },
      { title: "Feeding Assistance", text: "Help with meals or prescribed feeding routines within the agreed care plan." },
      { title: "Skin and Pressure-Area Care", text: "Routine skin observation and positioning support to help reduce pressure injury risk." },
      { title: "Nursing and Physiotherapy Coordination", text: "Discussion of additional nursing or rehabilitation support when recommended by the treating team." },
    ],
    faqs: [
      { q: "Can bedridden patient care be arranged at home in Patna?", a: "You can contact Life Save Home Care to discuss daily care requirements and confirm suitable staff and service availability." },
      { q: "What does bedridden patient care include?", a: "Depending on the agreed plan, it may include hygiene, changing, positioning, feeding assistance and coordination of nursing support." },
      { q: "How can families help prevent bed sores?", a: "Follow the care team's repositioning, skin inspection, hygiene and pressure-relief recommendations. The plan should be tailored to the patient." },
      { q: "Can bedridden patients receive physiotherapy at home?", a: "Home physiotherapy may be considered when recommended by the treating medical team and assessed as suitable by a physiotherapist." },
      { q: "Can care be arranged for extended hours?", a: "Contact the team to discuss the hours of assistance required and confirm staffing availability." },
    ],
  },

  "post-operative-care-at-home": {
    h1: "Post-Operative Care at Home in Patna",
    short:
      "Post-operative care at home in Patna for recovery support, prescribed wound care and assistance with daily activities.",
    intro:
      "Life Save Home Care helps families enquire about post-operative care at home in Patna after a patient has been discharged from hospital. Recovery support may involve assistance with daily activities, prescribed medicines, wound-care arrangements, mobility and follow-up coordination. The services provided should follow the surgeon's discharge instructions and the patient's individual recovery plan.",
    metaTitle: "Post-Operative Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Explore post-operative care at home in Patna, including recovery assistance, prescribed wound care, mobility support and nursing coordination.",
    whoNeeds: [
      "Patients returning home after surgery",
      "People needing help with daily activities during recovery",
      "Patients requiring prescribed wound dressing assistance",
      "Older adults who need support after a surgical procedure",
    ],
    provides: [
      { title: "Recovery Assistance", text: "Support with agreed daily activities and comfort during the recovery period." },
      { title: "Prescribed Wound Care", text: "Coordination of dressing care according to the surgeon's instructions and staff qualifications." },
      { title: "Medication Assistance", text: "Support with prescribed medicines according to the discharge plan and professional scope of practice." },
      { title: "Mobility Support", text: "Assistance with safe movement and daily activities according to post-operative restrictions." },
      { title: "Follow-Up Coordination", text: "Help families keep track of follow-up appointments and instructions from the treating team." },
    ],
    faqs: [
      { q: "Is post-operative care available at home in Patna?", a: "You can enquire about home recovery support after surgery. The patient's discharge instructions, care needs and staff availability should be reviewed." },
      { q: "What support may be needed after surgery?", a: "Depending on the procedure, support may include daily activities, mobility assistance, prescribed wound care and medication assistance." },
      { q: "When can a patient return home after surgery?", a: "The decision must be made by the treating surgeon based on the patient's recovery and medical condition." },
      { q: "Can wound dressing be arranged after surgery?", a: "Prescribed wound dressing assistance may be arranged at home when appropriate staff are available and the surgeon's instructions are followed." },
      { q: "When should we contact the doctor after surgery?", a: "Contact the treating team for fever, worsening pain, wound changes, unusual bleeding, breathing difficulty or any warning signs listed in the discharge instructions." },
    ],
  },

  "cancer-care-at-home": {
    h1: "Cancer Care at Home in Patna",
    short:
      "Home-based supportive care for cancer patients in Patna, coordinated according to the oncologist's treatment plan.",
    intro:
      "Life Save Home Care helps families enquire about supportive cancer care at home in Patna for patients who need assistance with daily care and comfort. Depending on the patient's condition and the oncologist's recommendations, support may include nursing assistance, hygiene, nutrition-related support and coordination of medical follow-ups. Cancer treatment decisions and symptom management must remain under the treating oncology team's guidance.",
    metaTitle: "Cancer Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Enquire about cancer care at home in Patna, including supportive nursing, daily care and family assistance coordinated with the oncologist.",
    whoNeeds: [
      "Cancer patients needing assistance with daily activities",
      "Patients recovering at home between treatment visits",
      "Patients requiring prescribed nursing support",
      "Families seeking help with comfort and personal care",
    ],
    provides: [
      { title: "Supportive Nursing Care", text: "Nursing assistance according to the patient's condition and the oncologist's care plan." },
      { title: "Personal Hygiene and Comfort", text: "Help with daily hygiene, positioning and comfort-related needs." },
      { title: "Nutrition Support Coordination", text: "Assistance with following dietary instructions provided by the treating clinician or dietitian." },
      { title: "Family Communication", text: "Help families coordinate routine care needs and communicate concerns to the treating team." },
      { title: "Follow-Up Coordination", text: "Support with keeping track of medical appointments and prescribed care instructions." },
    ],
    faqs: [
      { q: "Can cancer care be arranged at home in Patna?", a: "You can enquire about supportive home care for cancer patients. The patient's medical needs and the oncologist's recommendations should guide the arrangements." },
      { q: "What support can a cancer patient receive at home?", a: "Depending on the care plan, support may include nursing assistance, hygiene, comfort care and help with everyday activities." },
      { q: "Does home care replace cancer treatment?", a: "No. Home care does not replace oncology consultations, prescribed cancer treatment or hospital care when required." },
      { q: "Can nursing assistance be arranged during cancer recovery?", a: "You can discuss nursing requirements with the team. The duties, staff qualifications and availability must be confirmed." },
      { q: "Who decides the patient's care plan?", a: "The treating oncologist and appropriate healthcare professionals should guide the patient's medical treatment and supportive care plan." },
    ],
  },

  "paralysis-care-at-home": {
    h1: "Paralysis Patient Care at Home in Patna",
    short:
      "Paralysis patient care at home in Patna, including daily assistance, mobility support and rehabilitation coordination.",
    intro:
      "Life Save Home Care helps families enquire about paralysis patient care at home in Patna for individuals who need support with mobility, personal care and daily activities. Depending on the patient's condition, assistance may include safe positioning, hygiene, mobility support and coordination with physiotherapy or nursing services. Rehabilitation should be guided by qualified professionals and the treating medical team's recommendations.",
    metaTitle: "Paralysis Patient Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Looking for paralysis care at home in Patna? Enquire about personal care, mobility assistance, nursing support and physiotherapy coordination.",
    whoNeeds: [
      "Patients with limited movement following paralysis",
      "People recovering after a stroke",
      "Patients requiring assistance with personal care and positioning",
      "Individuals needing support during rehabilitation at home",
    ],
    provides: [
      { title: "Daily Personal Care", text: "Assistance with hygiene, dressing, bathing and everyday activities according to the patient's needs." },
      { title: "Positioning Support", text: "Help with safe positioning and movement according to the care plan." },
      { title: "Mobility Assistance", text: "Support with transfers and movement when suitable and guided by the patient's rehabilitation plan." },
      { title: "Physiotherapy Coordination", text: "Coordination of home physiotherapy enquiries when recommended by the treating team." },
      { title: "Skin and Pressure-Area Care", text: "Routine care and observation to help reduce the risk of pressure injuries in patients with limited mobility." },
    ],
    faqs: [
      { q: "Can paralysis patient care be arranged at home in Patna?", a: "You can contact Life Save Home Care to discuss the patient's daily care needs and confirm suitable arrangements and availability." },
      { q: "What support may a paralysis patient need?", a: "Support may include hygiene, positioning, mobility assistance, nursing care and rehabilitation coordination depending on the patient's condition." },
      { q: "Can physiotherapy be provided at home?", a: "Home physiotherapy may be considered following assessment and recommendations from the treating medical team." },
      { q: "How can families help prevent pressure injuries?", a: "Follow professional advice about repositioning, skin checks, hygiene and pressure-relieving equipment." },
      { q: "Is home care suitable immediately after a stroke?", a: "The treating medical team must first assess the patient's stability and determine whether home care is appropriate." },
    ],
  },

  "dementia-care-at-home": {
    h1: "Dementia Care at Home in Patna",
    short:
      "Dementia care at home in Patna with daily routine assistance, companionship and family care coordination.",
    intro:
      "Life Save Home Care helps families enquire about dementia care at home in Patna for older adults and other individuals who need assistance with everyday routines. Support may include companionship, personal care, routine reminders and a familiar, structured environment. Care should be adapted to the person's abilities, safety needs and recommendations from their treating healthcare professionals.",
    metaTitle: "Dementia Care at Home in Patna | Life Save Home Care",
    metaDescription:
      "Explore dementia care at home in Patna, including daily routine assistance, companionship, personal care and family support.",
    whoNeeds: [
      "People living with dementia who need daily assistance",
      "Older adults requiring supervision and routine support",
      "Patients needing help with personal hygiene and daily activities",
      "Families seeking additional support for a loved one at home",
    ],
    provides: [
      { title: "Daily Routine Assistance", text: "Help with familiar daily activities and routines adapted to the individual's abilities." },
      { title: "Companionship", text: "Patient interaction and companionship to support everyday wellbeing." },
      { title: "Personal Care Assistance", text: "Support with hygiene, dressing, meals and other daily activities as agreed." },
      { title: "Safety Awareness", text: "Assistance with following family-agreed safety routines and communicating concerns." },
      { title: "Family Care Coordination", text: "Communication with family members about routine needs and notable changes that may require professional attention." },
    ],
    faqs: [
      { q: "Can dementia care be arranged at home in Patna?", a: "You can enquire about home support for a person living with dementia. Their daily needs, safety requirements and staff availability should be discussed." },
      { q: "What does dementia care at home involve?", a: "Depending on the agreed plan, it may include companionship, personal care, routine assistance and family communication." },
      { q: "Can a familiar routine help someone with dementia?", a: "A consistent and familiar routine may help support comfort and reduce confusion for some people. The approach should be adapted to the individual." },
      { q: "Does dementia care include medical treatment?", a: "Daily home support does not replace medical assessment, diagnosis or treatment by qualified healthcare professionals." },
      { q: "Can family members discuss changes in behaviour?", a: "Yes. Families should share relevant changes with the treating medical team and discuss care adjustments with the support team." },
    ],
  },
};



export const services: Service[] = [
  
    
  
{
  slug: "icu-setup-critical-care-at-home",
  name: "ICU Setup at Home",
  h1: "ICU Setup in Patna – Professional Critical Care Support at Home",
  category: "home",
  short:
    "Explore home ICU arrangements in Patna with patient beds, monitoring equipment, oxygen support and nursing assistance based on medical requirements.",
  intro:
    "Life Save Home Care helps families arrange ICU setup at home in Patna for patients who need selected medical equipment, close observation and nursing assistance outside a hospital. A home ICU arrangement may include a patient bed, air bed, cardiac monitor, oxygen supply, suction equipment, infusion machines and respiratory support equipment, depending on the patient's condition and the treating doctor's recommendations. Our team discusses the required equipment, staffing, room arrangements and care coordination with the family before confirming the service. Every setup should be planned according to an appropriate medical assessment and an agreed care plan.",
  metaTitle:
    "ICU Setup at Home in Patna | Critical Care Services",
  metaDescription:
    "Looking for ICU setup at home in Patna?  Life Save Home Care helps arrange home ICU equipment, oxygen support, patient monitoring and nursing care based on medical requirements.",
  image: "icu",
  icon: "HeartPulse",
  confirmed: true,

  whoNeeds: [
    "Patients being discharged from a hospital who may be suitable for continued care at home",
    "Patients who need prescribed oxygen support and regular observation",
    "Patients requiring respiratory support as advised by their treating doctor",
    "Bedridden patients who need nursing assistance and suitable patient-care equipment",
    "Patients recovering after major surgery when home care has been approved by the treating doctor",
    "Patients requiring assistance with prescribed monitoring and bedside care",
    "Families exploring home critical-care arrangements for an eligible patient",
  ],

  provides: [
    {
      title: "Patient Bed and Air Bed",
      text:
        "Patient beds and air beds can be arranged as part of the planned home-care setup to support positioning, bedside care and patient comfort.",
    },
    {
      title: "Cardiac Monitoring",
      text:
        "Cardiac monitoring equipment may be included to help observe selected vital parameters according to the patient's medical requirements and care plan.",
    },
    {
      title: "Oxygen Support",
      text:
        "Oxygen cylinders and related equipment may be arranged when prescribed or advised by the treating medical team. The required supply and arrangements must be confirmed before setup.",
    },
    {
      title: "Ventilator Support",
      text:
        "The brochure lists ICU ventilator equipment under the full ICU setup. Ventilator arrangements require medical assessment, appropriate equipment, trained support and confirmation of availability.",
    },
    {
      title: "BiPAP and CPAP Support",
      text:
        "BiPAP or CPAP equipment is listed under the semi-ICU setup. Suitability and use must follow the treating doctor's instructions.",
    },
    {
      title: "Suction Equipment",
      text:
        "A suction machine may be included where required for the patient's care plan. Its use should be handled by appropriately trained staff.",
    },
    {
      title: "Infusion and Syringe Pumps",
      text:
        "Infusion machines and syringe pumps may be considered when controlled administration is prescribed and the equipment is included in the confirmed arrangement.",
    },
    {
      title: "Monitoring and Diagnostic Devices",
      text:
        "The brochure lists manual BP machines, glucometers, pulse oximeters and nebulizers among the equipment used across different setup categories.",
    },
    {
      title: "Nursing and Bedside Assistance",
      text:
        "Nursing support and, where applicable, GDA assistance can be discussed according to the patient's condition, required care activities and confirmed staffing arrangements.",
    },
    {
      title: "Emergency Equipment",
      text:
        "The brochure lists emergency kits, Ambu bags and laryngoscopes among the equipment associated with its ICU arrangements. Equipment and trained personnel must be confirmed for the selected setup.",
    },
    {
      title: "Doctor and Physiotherapy Coordination",
      text:
        "Doctor visits and physiotherapy at home can be discussed separately according to the patient's medical requirements and service availability.",
    },
  ],

  options: [
    "Full ICU setup with ventilator and monitoring equipment, subject to assessment and availability",
    "Semi-ICU setup with BiPAP or CPAP equipment, subject to medical advice",
    "General ICU setup with selected monitoring and bedside-care equipment",
    "Home ICU equipment arrangements after hospital discharge",
    "Nursing support and bedside-care coordination",
    "Doctor visit and physiotherapy enquiries",
  ],

  included: [
    "Discussion of the patient's condition and care requirements",
    "Review of the treating doctor's recommendations and equipment requirements",
    "Planning for the patient bed and selected medical equipment",
    "Equipment arrangements specifically confirmed for the selected setup",
    "Nursing or other staffing arrangements as agreed and confirmed",
    "Discussion of room space, electrical access and equipment placement",
    "Coordination with the family regarding the agreed care plan",
  ],

  notIncluded: [
    "Emergency hospital treatment, surgery or hospital admission",
    "A guarantee of hospital-level intensive care facilities at home",
    "Equipment or services not specifically confirmed before booking",
    "Medicines and consumables unless agreed separately",
    "Diagnosis, prescriptions or treatment decisions outside the treating doctor's guidance",
    "Emergency response or ambulance availability beyond the arrangements specifically confirmed",
  ],

  steps: [
    {
      title: "Contact Our Team",
      text:
        "Call or WhatsApp Life Save Home Care and explain the patient's current condition, location and home-care requirements.",
    },
    {
      title: "Share Medical Information",
      text:
        "Keep the latest discharge summary, prescriptions, investigation reports and treating doctor's recommendations ready for discussion.",
    },
    {
      title: "Discuss the Required Setup",
      text:
        "Our team discusses the equipment, respiratory support, monitoring needs and nursing arrangements that may be required.",
    },
    {
      title: "Plan the Home Environment",
      text:
        "Discuss room space, electrical access, equipment placement and practical arrangements for patient care at home.",
    },
    {
      title: "Confirm Equipment and Staffing",
      text:
        "The selected equipment and staffing arrangements are confirmed according to the patient's needs and actual availability.",
    },
    {
      title: "Coordinate Home Care",
      text:
        "The agreed setup and care arrangements are coordinated with the family and should follow the treating doctor's instructions.",
    },
  ],

  preparation: [
    "Keep the latest hospital discharge summary, prescriptions and medical reports available.",
    "Share the treating doctor's recommendations for home care and required equipment.",
    "Arrange a clean, well-lit room with sufficient space around the patient bed.",
    "Discuss electrical connections and backup power requirements for the selected equipment.",
    "Keep the patient's current medication list and known allergies available.",
    "Ensure clear access for equipment movement and nursing staff.",
    "Keep emergency contact numbers and the treating doctor's details accessible.",
    "Discuss an appropriate hospital-transfer plan with the treating medical team.",
  ],

  faqs: [
    {
      q: "What is an ICU setup at home?",
      a:
        "An ICU setup at home is an arrangement of selected medical equipment and healthcare support in a patient's home. Depending on the patient's condition, it may include a patient bed, monitoring equipment, oxygen support, suction equipment and nursing assistance. It should only be arranged when the treating doctor considers home care appropriate.",
    },
    {
      q: "What types of home ICU setups are available?",
      a:
        "Our brochure describes Full ICU, Semi-ICU and General ICU setups. These differ in the equipment and support listed for each category. The appropriate arrangement depends on the patient's medical requirements and confirmed equipment availability.",
    },
    {
      q: "What equipment is available in a Full ICU setup?",
      a:
        "The brochure lists a patient bed and air bed, cardiac monitor, ICU ventilator, oxygen cylinders, infusion machines, suction machine, manual BP machine, glucometer, pulse oximeter, nebulizer, emergency kit, Ambu bag and laryngoscope. The actual equipment included must be confirmed before arranging the service.",
    },
    {
      q: "What is included in a Semi-ICU setup?",
      a:
        "The brochure lists a patient bed and air bed, cardiac monitor, BiPAP or CPAP machine, oxygen cylinders, infusion machines, suction machine, monitoring devices, wheelchair, emergency equipment and nursing and GDA support. The final arrangement depends on the patient's requirements and availability.",
    },
    {
      q: "What equipment is included in a General ICU setup?",
      a:
        "The brochure lists a patient bed and air bed, cardiac monitor, oxygen cylinder, suction machine, manual BP machine, glucometer, pulse oximeter, nebulizer, wheelchair and nursing support. Please confirm the selected equipment with our team.",
    },
    {
      q: "Can a ventilator be arranged at home?",
      a:
        "An ICU ventilator is listed in the Full ICU setup in our brochure. Ventilator support requires careful medical assessment, appropriate equipment, trained personnel and a clear plan from the treating doctor. Contact our team to discuss availability and suitability.",
    },
    {
      q: "Can BiPAP or CPAP equipment be arranged?",
      a:
        "BiPAP and CPAP equipment are listed under the Semi-ICU setup. Their use must be recommended by the treating doctor and arranged according to the patient's clinical requirements.",
    },
    {
      q: "Is nursing assistance available for home ICU patients?",
      a:
        "Nursing support is listed across the ICU setup categories in our brochure. The required staffing pattern, duties and availability should be discussed and confirmed before care begins.",
    },
    {
      q: "Can a doctor visit or physiotherapy be arranged at home?",
      a:
        "Doctor visits and physiotherapy at home are also listed in our service brochure. These can be discussed according to the patient's condition, doctor's advice and service availability.",
    },
    {
      q: "What should families prepare before an ICU setup?",
      a:
        "Families should keep medical reports and prescriptions ready, arrange a suitable room, discuss electrical and backup power requirements, and share the treating doctor's instructions with the care team.",
    },
    {
      q: "Is a home ICU a replacement for a hospital ICU?",
      a:
        "No. A home ICU arrangement cannot provide every facility available in a hospital intensive-care unit. Patients requiring emergency intervention, advanced hospital treatment or continuous hospital-level monitoring should receive appropriate hospital care.",
    },
    {
      q: "How can I arrange an ICU setup at home in Patna?",
      a:
        "Contact Life Save Home Care at +91 97717 79715 by phone or WhatsApp. Share the patient's medical requirements and treating doctor's recommendations so that the team can discuss suitable arrangements and confirm availability.",
    },
  ],

  related: [
    "nursing-care-at-home-patna",
    "doctor-visit-at-home-patna",
    "tracheostomy-care-at-home",
    "physiotherapy-at-home-patna",
    "ambulance-services-patna",
  ],
},

  
  {
    slug: "nursing-care-at-home-patna",
    name: "Nursing Care at Home",
    h1: "Professional Nursing Care at Home in Patna",
    category: "home",
    short:
      "Professional home nursing support for elderly patients, post-surgery recovery, chronic illnesses and bedridden patients.",
    intro:
      "Life Save Home Care helps families arrange nursing care at home in Patna for patients who need medical attention and day-to-day support. Whether your loved one is recovering after hospital discharge, managing a long-term illness or needs assistance while bedridden, we help you discuss suitable nursing arrangements based on the patient's condition and care requirements.",
    metaTitle:
      "Home Nursing Services in Patna | Life Save Home Care",
    metaDescription:
      "Life Save Home Care provides caring home nursing services in Patna, with trained nurses who support patients with daily medical needs, recovery and comfort at home.",
    image: "nursing",
    icon: "Stethoscope",
    confirmed: true,
    whoNeeds: [
      "Patients recovering after surgery or hospital discharge",
      "Elderly patients who need regular nursing assistance",
      "Bedridden patients requiring personal care and repositioning",
      "Patients living with chronic illnesses who need ongoing support",
      "Patients who require prescribed medication assistance and vital-sign monitoring",
      "Families seeking nursing support for doctor-recommended care at home",
    ],
    provides: [
      {
        title: "Vital Sign Monitoring",
        text:
          "Monitoring blood pressure, pulse, temperature, oxygen saturation and blood sugar when required and according to the care plan.",
      },
      {
        title: "Medication Assistance",
        text:
          "Support with prescribed medicines according to the treating doctor's instructions and the nurse's professional scope of practice.",
      },
      {
        title: "Post-Surgery Nursing Care",
        text:
          "Assistance with recovery routines, observation and wound-care needs according to the discharge instructions and prescribed care plan.",
      },
      {
        title: "Wound and Catheter Care",
        text:
          "Nursing assistance with wound dressings and catheter-related care when clinically appropriate and provided by qualified staff.",
      },
      {
        title: "Personal Hygiene and Bedside Care",
        text:
          "Help with bathing, changing clothes, toileting, comfortable positioning and skin care for patients who need bedside assistance.",
      },
      {
        title: "Elderly and Chronic Illness Support",
        text:
          "Regular care and observation for elderly patients and people living with long-term conditions, based on their individual needs.",
      },
      {
        title: "Bedridden Patient Care",
        text:
          "Assistance with daily routines, repositioning and pressure-area care to help reduce the risk of bed sores.",
      },
      {
        title: "Care Updates for Families",
        text:
          "Communication with family members about routine care and notable changes, with escalation to the treating medical team when needed.",
      },
    ],
    options: [
      "8-hour nursing care",
      "12-hour nursing care",
      "24-hour nursing care",
      "Post-surgery nursing care",
      "Elderly patient nursing care",
      "Bedridden patient care",
      "Critical care nursing enquiries",
    ],
    included: [
      "Discussion of the patient's condition and care requirements",
      "Nursing shift arrangements as agreed and confirmed",
      "Routine care records according to the agreed service",
      "Coordination regarding staffing changes when available",
      "Care assistance based on the confirmed care plan",
    ],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      {
        q: "How can I book nursing care at home in Patna?",
        a:
          "Call or WhatsApp Life Save Home Care at +91 9771779715. Share the patient's condition, location and preferred nursing shift so the team can discuss your requirements and confirm availability.",
      },
      {
        q: "What nursing shifts are available?",
        a:
          "You can enquire about 8-hour, 12-hour and 24-hour nursing arrangements. Actual availability depends on the patient's needs, location and staffing.",
      },
      {
        q: "Can I arrange a nurse for an elderly family member?",
        a:
          "Yes, you can enquire about home nursing support for elderly family members who need assistance with prescribed care, routine observation, personal hygiene or recovery.",
      },
      {
        q: "Is home nursing available for bedridden patients?",
        a:
          "You can discuss nursing support for bedridden patients, including personal hygiene, repositioning, skin care and other tasks included in the agreed care plan.",
      },
      {
        q: "Can I arrange nursing care after surgery?",
        a:
          "Yes, you can enquire about post-surgery nursing care at home. Share the discharge instructions and the treating doctor's recommendations so the required support can be discussed.",
      },
      {
        q: "How much does home nursing care cost in Patna?",
        a:
          "The cost depends on the nursing shift, duration, patient's care needs and staff requirements. Contact Life Save Home Care for a quote based on your specific requirements.",
      },
      {
        q: "Does home nursing replace hospital care?",
        a:
          "No. Home nursing is suitable only when the patient's condition can be safely managed at home. Patients who need emergency treatment or hospital-level intensive care should receive appropriate medical attention.",
      },
    ],
    related: [
      "icu-setup-critical-care-at-home",
      "physiotherapy-at-home-patna",
    ],
  },

    
  {
    slug: "elderly-care-at-home-patna",
    name: "Elderly Care at Home",
    h1: "Elderly Care at Home in Patna",
    category: "home",
    short:
      "Compassionate home care for senior citizens, including daily living assistance, companionship and support with personal care.",
    intro:
      "Life Save Home Care helps families enquire about elderly care at home in Patna. Support can be discussed for senior citizens who need assistance with daily activities, personal hygiene, mobility, companionship or coordination with family members. The care plan and staff availability should be confirmed according to the individual's needs.",
    metaTitle:
      "Elderly Care at Home in Patna | Senior Citizen Care – Life Save Home Care",
    metaDescription:
      "Looking for elderly care at home in Patna? Enquire about senior citizen support, personal care, mobility assistance and companionship with Life Save Home Care.",
    image: "elderly",
    icon: "HandHeart",
    confirmed: true,
    whoNeeds: [
      "Senior citizens who need help with daily activities",
      "Older adults who need assistance with personal hygiene and dressing",
      "Elderly people who need support with walking and mobility",
      "Senior citizens who may benefit from companionship and routine support",
      "Families seeking help coordinating an older family member's care at home",
    ],
    provides: [
      {
        title: "Daily Living Assistance",
        text: "Assistance with agreed daily activities, routines and personal comfort based on the person's needs.",
      },
      {
        title: "Personal Hygiene Support",
        text: "Help with bathing, dressing, grooming and toileting, according to the agreed care plan.",
      },
      {
        title: "Mobility Assistance",
        text: "Support with safe movement and everyday mobility, based on the person's abilities and care requirements.",
      },
      {
        title: "Companionship and Routine Support",
        text: "Friendly companionship and help maintaining daily routines and social engagement.",
      },
      {
        title: "Family Care Coordination",
        text: "Communication with family members about routine care needs and changes that may require professional attention.",
      },
    ],
    options: [
      "Daytime elderly care",
      "Personal care assistance",
      "Mobility and walking support",
      "Companionship and routine assistance",
      "Enquiry about extended care hours",
    ],
    included: [
      "Discussion of the senior citizen's needs",
      "Care arrangements as agreed and confirmed",
      "Routine assistance according to the agreed care plan",
    ],
    notIncluded: HOME_NOT_INCLUDED,
    faqs: [
      {
        q: "Do you provide elderly care at home in Patna?",
        a: "You can contact Life Save Home Care to discuss elderly care requirements in Patna. Staff availability and the suitable type of support must be confirmed.",
      },
      {
        q: "What help can an elderly caregiver provide?",
        a: "Depending on the agreed service, support may include daily living assistance, personal hygiene, mobility assistance and companionship. Medical or nursing tasks require appropriately qualified staff.",
      },
      {
        q: "Can I arrange care for an elderly person living alone?",
        a: "Contact us to discuss the person's daily needs, living arrangements and required hours of support. A suitable care arrangement must be confirmed before service begins.",
      },
      {
        q: "Can elderly care include nursing support?",
        a: "If medical or nursing care is required, enquire separately about nursing services. The required qualifications, care plan and staff availability should be confirmed.",
      },
      {
        q: "How much does elderly care at home cost?",
        a: "Charges depend on the type of support, care hours and individual requirements. Contact Life Save Home Care for a quotation.",
      },
    ],
    related: [
      "nursing-care-at-home-patna",
      "doctor-visit-at-home-patna",
      "physiotherapy-at-home-patna",
      "dementia-care-at-home",
    ],
  },

  
    {
  slug: "doctor-visit-at-home-patna",
  name: "Doctor Consultation at Home",
  h1: "Doctor Consultation at Home in Patna",

  category: "home",

  short:
    "Book a doctor visit at home in Patna for routine check-ups, elderly care and post-hospital follow-ups.",

  intro:
    "Life Save Home Care helps patients and families arrange doctor consultations at home in Patna. Whether an elderly family member has difficulty travelling, a patient needs a post-discharge follow-up, or you require a routine health assessment, we help you enquire about a suitable home visit based on your needs and doctor availability.",

  metaTitle:
    "Doctor Consultation at Home in Patna | Life Save Home Care",

  metaDescription:
    "Arrange a doctor consultation at home in Patna for elderly health check-ups, routine assessments and post-discharge follow-ups. Contact Life Save Home Care to enquire.",

  image: "doctor",
  icon: "UserRound",
  confirmed: true,

  whoNeeds: [
    "Elderly people who find travelling to a clinic difficult",
    "Bedridden patients who need a medical consultation at home",
    "Patients requiring follow-up after hospital discharge",
    "People seeking routine health assessments at home",
    "Families looking for convenient medical consultations for loved ones",
  ],

  provides: [
    {
      title: "General Physician Consultation",
      text:
        "Arrange a home visit for assessment of common health concerns and medical advice, subject to availability.",
    },
    {
      title: "Post-Discharge Follow-Up",
      text:
        "Follow-up consultations to review recovery after a hospital stay and discuss the next steps in care.",
    },
    {
      title: "Elderly Health Check-Ups",
      text:
        "Home consultations for senior citizens who may need assistance travelling to a clinic.",
    },
    {
      title: "Specialist Consultation Enquiry",
      text:
        "Tell us which specialist you need, and our team can check whether a home visit can be arranged.",
    },
  ],

  included: [
    "Doctor consultation at home, subject to availability",
    "Review of existing medical reports and prescriptions",
    "Medical advice and recommendations for further care",
  ],

  notIncluded: [
    "Emergency medical treatment",
    "Medicines, laboratory tests and additional procedures, which may incur separate charges",
    "Guaranteed diagnosis, treatment outcome or recovery",
  ],

  faqs: [
    {
      q: "Can I book a doctor consultation at home in Patna?",
      a:
        "Yes, you can contact Life Save Home Care to enquire about a doctor visit at home in Patna. Visits depend on your requirements and doctor availability.",
    },
    {
      q: "Can elderly or bedridden patients receive a home consultation?",
      a:
        "You can enquire about home consultations for elderly people, bedridden patients and others who find travelling difficult. Availability depends on the patient's needs and the doctor.",
    },
    {
      q: "Can I arrange a follow-up after hospital discharge?",
      a:
        "Yes, you can enquire about a follow-up consultation to review recovery and discuss further care after hospital discharge.",
    },
    {
      q: "Can I request a specialist doctor?",
      a:
        "Please tell us which specialty you require. Our team can check whether a suitable specialist home visit is available.",
    },
    {
      q: "When should I go to a hospital instead of booking a home visit?",
      a:
        "For chest pain, severe breathing difficulty, unconsciousness, severe bleeding or signs of stroke, seek emergency medical care immediately rather than waiting for a home consultation.",
    },
  ],

  related: [
    "nursing-care-at-home-patna",
    "blood-test-at-home-patna",
    "physiotherapy-at-home-patna",
  ],
},
  
  {
  slug: "physiotherapy-at-home-patna",
  name: "Physiotherapy at Home",
  h1: "Physiotherapy at Home in Patna – Expert Care at Your Doorstep",
  category: "home",
  short:
    "Personalised home physiotherapy for stroke recovery, post-surgery rehabilitation, joint pain, back pain and improved mobility.",

  intro:
    "Life Save Home Care provides physiotherapy at home in Patna for patients who need support with movement, strength, balance and everyday activities. Home sessions are planned according to the patient's condition, comfort and rehabilitation goals. Whether recovering after surgery, managing joint pain or working towards better mobility after a stroke, a physiotherapist can help create a suitable exercise plan following an initial assessment and medical advice.",

  metaTitle:
    "Physiotherapy at Home in Patna | Home Physiotherapy",

  metaDescription:
    "Get professional physiotherapy at home in Patna with Life Save Home Care. Receive personalised care to improve mobility, manage pain and support recovery at home.",

  image: "physio",
  icon: "Activity",
  confirmed: true,

  whoNeeds: [
    "Patients recovering from stroke or paralysis",
    "Patients needing rehabilitation after knee, hip or spine surgery",
    "People experiencing back, neck, muscle or joint pain",
    "Elderly people who need help with walking, balance or mobility",
    "Patients recovering from injuries or prolonged illness",
    "People who find travelling to a physiotherapy clinic difficult",
  ],

  provides: [
    {
      title: "Initial Physiotherapy Assessment",
      text: "Review of mobility, strength, balance, pain and rehabilitation goals to help plan appropriate sessions.",
    },
    {
      title: "Personalised Exercise Programme",
      text: "Exercises selected according to the patient's condition, abilities and stage of recovery.",
    },
    {
      title: "Stroke Rehabilitation Support",
      text: "Movement, balance and functional exercises as appropriate, following the treating doctor's recommendations.",
    },
    {
      title: "Post-Surgery Rehabilitation",
      text: "Guided rehabilitation exercises following procedures such as knee or hip surgery, according to medical advice.",
    },
    {
      title: "Pain and Mobility Management",
      text: "Suitable exercises and movement guidance for back pain, neck pain, joint stiffness and reduced mobility.",
    },
    {
      title: "Strength and Balance Training",
      text: "Exercises designed to support stability, walking and everyday activities where appropriate.",
    },
    {
      title: "Home Exercise Guidance",
      text: "Instructions for suitable exercises that patients or caregivers can practise between sessions.",
    },
    {
      title: "Progress Monitoring",
      text: "Periodic review of movement, exercise tolerance and rehabilitation goals, with adjustments when needed.",
    },
  ],

  options: [
    "Physiotherapy after surgery",
    "Stroke and neurological rehabilitation",
    "Orthopaedic physiotherapy",
    "Back and neck pain management",
    "Joint stiffness and mobility exercises",
    "Elderly mobility and balance training",
    "Injury recovery support",
    "Daily, alternate-day or weekly sessions, subject to assessment and availability",
  ],

  

  faqs: [
    {
      q: "Do you provide physiotherapy at home in Patna?",
      a: "Home physiotherapy can be arranged through Life Save Home Care in Patna, subject to service availability. Contact our team to discuss the patient's needs and arrange an assessment.",
    },
    {
      q: "Which conditions can benefit from home physiotherapy?",
      a: "Home physiotherapy may support rehabilitation after a stroke or surgery, recovery from certain injuries, management of joint stiffness and improvement in strength, balance and mobility. The appropriate treatment depends on an individual assessment.",
    },
    {
      q: "How many physiotherapy sessions will be required?",
      a: "The number of sessions depends on the patient's condition, goals and progress. A physiotherapist can recommend a suitable schedule after assessing the patient.",
    },
    {
      q: "Can physiotherapy help after a stroke?",
      a: "Physiotherapy is often an important part of stroke rehabilitation. Exercises may focus on movement, balance and everyday activities. Treatment should be tailored to the patient and coordinated with the treating medical team.",
    },
    {
      q: "Is home physiotherapy suitable for elderly patients?",
      a: "It may be suitable for older adults who need help with mobility, balance, strength or movement. The exercise plan should be adapted to their abilities and safety needs.",
    },
    {
      q: "What should we prepare before the physiotherapist arrives?",
      a: "Keep relevant medical reports, prescriptions and discharge summaries available. Prepare a clear, well-lit space for exercises and inform the physiotherapist about any pain, movement restrictions or recent surgery.",
    },
  ],

  related: ["nursing-care-at-home-patna"],
},
 {
  slug: "blood-test-at-home-patna",
  name: "Blood Test at Home",
  h1: "Blood Test at Home in Patna – Convenient Sample Collection",
  category: "home",

  short:
    "Convenient home blood sample collection for prescribed diagnostic tests, subject to availability.",

  intro:
    "Life Save Home Care makes healthcare more convenient with reliable blood test at home in Patna . We help arrange home blood sample collection for patients who prefer testing in the comfort of their homes. This service is especially helpful for senior citizens, bedridden patients, individuals recovering from illness and those who require regular health monitoring. From routine blood tests to doctor-prescribed investigations, our team helps coordinate sample collection based on test requirements and availability. Avoid unnecessary travel and make your health check-ups more convenient with Life Save Home Care.",

  metaTitle:
    "Blood Test at Home in Patna | Home Sample Collection – Life Save Home Care",

  metaDescription:
    "Looking for a blood test at home in Patna? Contact Life Save Home Care to arrange home blood sample collection for prescribed diagnostic tests, subject to availability.",

  image: "blood",
  icon: "TestTube",
  confirmed: true,

  whoNeeds: [
    "Elderly people who find travelling to a diagnostic centre difficult",
    "Bedridden patients who need diagnostic testing",
    "Patients requiring regular blood tests for health monitoring",
    "People recovering at home who need prescribed tests",
    "Busy individuals seeking convenient home sample collection",
  ],

  provides: [
    {
      title: "Home Blood Sample Collection",
      text: "Arrange blood sample collection at home, subject to service availability and the required test.",
    },
    {
      title: "Prescription-Based Testing",
      text: "Share the doctor's prescription or test list so the required collection arrangements can be confirmed.",
    },
    {
      title: "Collection Scheduling",
      text: "Coordinate a suitable collection time with the team, subject to availability.",
    },
    {
      title: "Test Preparation Guidance",
      text: "Check whether fasting or any other preparation is required for your prescribed tests before sample collection.",
    },
    {
      title: "Sample Handling",
      text: "Sample collection and handling should follow the applicable diagnostic laboratory procedures.",
    },
  ],

  options: [
    "Routine blood tests",
    "Blood sugar testing",
    "Complete blood count (CBC)",
    "Lipid profile",
    "Thyroid function tests",
    "Kidney and liver function tests",
    "Other doctor-prescribed blood tests, subject to availability",
  ],

  faqs: [
    {
      q: "Can I book a blood test at home in Patna?",
      a: "You can contact Life Save Home Care to enquire about home blood sample collection in Patna. Availability depends on the requested tests and collection arrangements.",
    },
    {
      q: "Which blood tests can be collected at home?",
      a: "Routine blood tests and other prescribed diagnostic tests may be available. Share your prescription or test list with the team to confirm which tests can be arranged.",
    },
    {
      q: "Do I need to fast before a blood test?",
      a: "Some blood tests require fasting, while others do not. Follow your doctor's or diagnostic laboratory's instructions for the specific tests prescribed to you.",
    },
    {
      q: "Is home blood sample collection suitable for elderly patients?",
      a: "Home sample collection can be convenient for elderly people and patients with limited mobility who find travelling to a diagnostic centre difficult, subject to availability.",
    },
    {
      q: "When will I receive my blood test reports?",
      a: "Report turnaround times depend on the tests and the diagnostic laboratory. Confirm the expected reporting time when arranging your collection.",
    },
    {
      q: "What information should I provide when booking?",
      a: "Share the patient's location in Patna, the doctor's prescription or required test list, and any preparation instructions you have received. The team can then confirm the available arrangements.",
    },
  ],

  related: [
    "doctor-visit-at-home-patna",
    "nursing-care-at-home-patna",
  ],
},
  {
  slug: "road-ambulance-patna",
  name: "Road Ambulance Service",
  h1: "24/7 Road Ambulance Service in Patna – ALS & Patient Transport",
  category: "ambulance",
  short:
    "24/7 road ambulance service in Patna for emergency transport, hospital transfers, and patient transportation with oxygen support when required.",
  intro:
    "Life Save Home Care provides 24/7 road ambulance booking services in Patna for patients who need assistance during transportation. Whether you need an ambulance for emergency hospital transport, a hospital-to-hospital transfer, or discharge from hospital to home, contact our team at any time. Share the patient's condition, pickup location, destination, and medical support requirements so we can help arrange a suitable ambulance.",

  metaTitle:
    "24/7 Road Ambulance Service in Patna | ALS Ambulance | Life Save Home Care",
  metaDescription:
    "Need a road ambulance in Patna? Contact Life Save Home Care 24/7 for emergency transport, hospital transfers, discharge-to-home journeys, and ALS ambulance enquiries. Call +91 9771779715.",

  image: "ambulance",
  icon: "Ambulance",
  confirmed: true,

  whoNeeds: [
    "Patients who need transportation between hospitals",
    "Patients being discharged from hospital and returning home",
    "Bedridden or mobility-limited patients who cannot travel comfortably by car",
    "Patients who require stretcher transport or oxygen support during travel",
    "Families arranging planned or outstation patient transfers",
    "Patients requiring ambulance booking assistance at any time of day or night",
  ],

  provides: [
    {
      title: "24/7 Road Ambulance Service",
      text: "Contact our team at any time to enquire about road ambulance arrangements in Patna. Ambulance type and dispatch availability should be confirmed when booking.",
    },
    {
      title: "Emergency Patient Transport",
      text: "Enquire about ambulance transport when a patient needs prompt medical attention. In a life-threatening emergency, call 112 or the appropriate local emergency service without delay.",
    },
    {
      title: "Hospital-to-Hospital Transfer",
      text: "Arrange road transport for patients moving between hospitals in Patna or to another destination, based on the patient's needs and confirmed availability.",
    },
    {
      title: "Hospital Discharge to Home",
      text: "Arrange transportation from hospital to home for patients who need assistance travelling after discharge, including stretcher transport where available.",
    },
    {
      title: "Oxygen Support",
      text: "Oxygen-equipped ambulance options may be available when required. Share the patient's oxygen needs during booking so the appropriate arrangements can be confirmed.",
    },
    {
      title: "ALS Ambulance Service",
      text: "For patients who may need Advanced Life Support during transport, discuss the patient's condition and medical support requirements with our team to confirm a suitable ambulance.",
    },
    {
      title: "Outstation Patient Transfers",
      text: "Enquire about longer-distance road ambulance journeys. Share the pickup location, destination, patient condition, and preferred travel time to confirm coverage and arrangements.",
    },
  ],

  steps: AMB_STEPS,
  preparation: AMB_PREP,

  faqs: [
    {
      q: "Is road ambulance service available 24/7 in Patna?",
      a: "Yes, road ambulance booking assistance is available 24/7. Call or WhatsApp +91 9771779715 with the pickup location, destination, patient's condition, and medical support requirements. Confirm the ambulance type and dispatch availability when booking.",
    },
    {
      q: "How do I book a road ambulance in Patna?",
      a: "Call or WhatsApp +91 9771779715 at any time. Share the pickup address, destination, patient's condition, preferred timing, and any stretcher or oxygen requirements.",
    },
    {
      q: "Do you provide ALS ambulance services in Patna?",
      a: "You can enquire about Advanced Life Support ambulance arrangements. Share the patient's condition and required medical support so our team can confirm availability and suitability.",
    },
    {
      q: "Can I arrange an ambulance for hospital discharge?",
      a: "Yes, you can enquire about transport from hospital to home. Mention the patient's mobility, whether stretcher transport is required, the destination, and the preferred pickup time.",
    },
    {
      q: "Is oxygen support available in a road ambulance?",
      a: "Oxygen-equipped ambulance options may be available. Tell the team about the patient's oxygen requirements when booking so availability can be confirmed.",
    },
    {
      q: "Can I book a road ambulance for an outstation transfer?",
      a: "Outstation transport can be enquired about. Provide the pickup location, destination, patient's condition, and preferred travel time so coverage and arrangements can be confirmed.",
    },
    {
      q: "What details should I provide when booking?",
      a: "Provide the patient's condition, pickup and drop-off addresses, contact number, preferred timing, mobility needs, and any oxygen or medical-support requirements.",
    },
    {
      q: "What should I do in a life-threatening emergency?",
      a: "Call 112 or the appropriate local emergency service immediately. Do not delay emergency medical care while waiting for a private ambulance arrangement.",
    },
  ],

  related: [
    "train-ambulance-patna",
    "air-ambulance-patna",
    "icu-setup-critical-care-at-home",
    "nursing-care-at-home-patna",
  ],
},
  
  {
  slug: "train-ambulance-patna",
  name: "Train Ambulance Service",
  h1: "Train Ambulance Service in Patna – Across India",
  category: "ambulance",
  short:
    "Train ambulance transfer arrangements from Patna and across India, planned around the route and patient's medical needs.",
  intro:
    "Life Save Home Care provides 24/7 enquiry and booking assistance for train ambulance services Patna. We help families understand long-distance patient transfer arrangements, including travel routes, preferred dates, railway connectivity and medical support requirements. Our team assists with enquiries for major cities across India, subject to route availability, patient suitability and confirmed arrangements. Before departure, families should consult the treating doctor and confirm all travel, medical assistance and ambulance arrangements to ensure a properly planned patient transfer.",

  metaTitle:
    "Train Ambulance Service in Patna | Life Save Home Care",
  metaDescription:
    "Enquire 24/7 about train ambulance services in Patna, including Delhi, Mumbai, Hyderabad, Kolkata and more. Call +91 9771779715.",

  image: "train",
  icon: "TrainFront",
  confirmed: true,

  whoNeeds: [
    "Patients whose treating doctor considers rail travel suitable",
    "Patients requiring long-distance transfers between cities",
    "Families arranging travel to another city for medical treatment",
    "Patients who need assistance planning medical support during rail travel",
    "Families looking for train ambulance transfer options across India",
  ],

  provides: [
    {
      title: "24/7 Booking Assistance",
      text: "Contact our team at any time to discuss your train ambulance requirements, destination, preferred travel date, and patient condition.",
    },
    {
      title: "Long-Distance Patient Transfer",
      text: "Discuss rail-based patient transfer options for longer journeys when the treating doctor considers train travel appropriate.",
    },
    {
      title: "Pan-India City Coverage",
      text: "Enquire about train ambulance transfers involving cities across India. Routes, railway availability, and medical support must be confirmed for each journey.",
    },
    {
      title: "Route and Travel Planning",
      text: "Share the pickup city, destination, and preferred date so suitable rail routes and travel arrangements can be discussed.",
    },
    {
      title: "Medical Support Planning",
      text: "Discuss the patient's condition, mobility, and support requirements with the treating doctor and our team before finalising the journey.",
    },
    {
      title: "Transfer Coordination",
      text: "Discuss coordination for pickup, railway station transfers, the train journey, and arrival at the destination, subject to confirmed arrangements.",
    },
  ],

  cities: [
    "Amritsar",
    "Hyderabad",
    "Mumbai",
    "Raipur",
    "Ahmedabad",
    "Prayagraj (Allahabad)",
    "Bengaluru (Bangalore)",
    "Belgaum",
    "Bhavnagar",
    "Bhopal",
    "Bhubaneswar",
    "Chandigarh",
    "Chennai",
    "Kochi (Cochin)",
    "Coimbatore",
    "Delhi",
    "Dibrugarh",
    "Durgapur",
    "Rajkot",
    "Vellore",
    "Guwahati",
    "Hubli",
    "Indore",
    "Jabalpur",
    "Jaipur",
    "Jamshedpur",
    "Nagpur",
    "Patna",
    "Darbhanga",
    "Goa",
    "Ranchi",
    "Siliguri",
    "Srinagar",
    "Thiruvananthapuram (Trivandrum)",
    "Udaipur",
    "Varanasi",
    "Visakhapatnam (Vishakhapatnam)",
    "Gangtok",
    "Kolkata",
    "Pune",
  ],

  steps: AMB_STEPS,
  preparation: AMB_PREP,

  faqs: [
    {
      q: "Is train ambulance booking assistance available 24/7?",
      a: "Yes, you can contact Life Save Home Care 24/7 to enquire about train ambulance arrangements. Call or WhatsApp +91 9771779715. Actual routes, railway availability, and medical support must be confirmed.",
    },
    {
      q: "Which cities do you serve for train ambulance transfers?",
      a: "We accept enquiries for train ambulance transfers involving cities such as Patna, Delhi, Mumbai, Hyderabad, Kolkata, Bengaluru, Chennai, Jaipur, and other listed cities across India. Confirm the specific route and arrangements with our team.",
    },
    {
      q: "Can I arrange a train ambulance from one state to another?",
      a: "You can enquire about intercity and interstate transfers. Arrangements depend on the route, railway availability, the patient's condition, and required medical support.",
    },
    {
      q: "Is train ambulance transport suitable for every patient?",
      a: "No. Rail travel may not be suitable for every patient. The treating doctor should assess the patient's fitness to travel and advise on the required medical support.",
    },
    {
      q: "How much does a train ambulance transfer cost?",
      a: "The cost depends on the route, travel date, patient requirements, and agreed services. Request a quote and confirm all charges before booking.",
    },
    {
      q: "How do I book a train ambulance?",
      a: "Call or WhatsApp +91 9771779715 with the pickup city, destination, preferred travel date, patient's condition, and medical support requirements.",
    },
  ],

  related: [
    "road-ambulance-patna",
    "air-ambulance-patna",
    "icu-setup-critical-care-at-home",
    "nursing-care-at-home-patna",
  ],
},
 
{
  slug: "air-ambulance-patna",
  name: "Air Ambulance Service",
  h1: "Air Ambulance Service in Patna",
  category: "ambulance",
  short:
    "Long-distance patient transfers by air, planned according to medical needs and flight availability.",
  intro:
    "Contact Life Save Home Care to enquire about Air Ambulance Services in Patna for patients who need medical support during long-distance transfers. Whether the transfer is to or from Patna, arrangements are planned according to the patient's medical condition, the treating doctor's advice, destination, flight availability and medical assistance required during travel. Our team helps families understand the transfer process, discuss their requirements and confirm the proposed arrangements. Contact Life Save Home Care to request details and a quotation before booking.",
  metaTitle: "Air Ambulance Service in Patna | Life Save Home Care",
  metaDescription:
    "Need air ambulance services in Patna? Life Save Home Care is here to help with timely ambulance assistance. Call 9771779715 and request a quick callback within 5 seconds.",
  image: "air",
  icon: "Plane",
  confirmed: true,

  whoNeeds: [
    "Patients whose treating doctor recommends transfer by air.",
    "Patients who may need transfer to a hospital in another city for further treatment.",
    "Families arranging long-distance transfers for patients who require medical support during travel.",
    "Patients whose condition and travel requirements need assessment before an air transfer.",
  ],

  provides: [
    {
      title: "Patient Transfer Planning",
      text:
        "Share the patient's current location, destination, medical condition and proposed transfer date so the requirements can be discussed.",
    },
    {
      title: "Flight and Route Availability",
      text:
        "Check the proposed route, flight availability and required approvals before confirming the transfer.",
    },
    {
      title: "Medical Support Coordination",
      text:
        "Discuss the medical team, equipment and monitoring required according to the patient's condition.",
    },
    {
      title: "Ground Ambulance Coordination",
      text:
        "Confirm whether ground ambulance transfers are needed between the hospital, airport and receiving facility.",
    },
    {
      title: "Cost and Arrangement Confirmation",
      text:
        "Request a quotation and confirm the agreed services, travel arrangements and charges before booking.",
    },
  ],

  steps: AMB_STEPS,

  preparation: AMB_PREP,

  faqs: [
    {
      q: "How can I book an air ambulance in Patna?",
      a:
        "Contact Life Save Home Care by phone or WhatsApp with the patient's current location, destination, medical condition and preferred transfer date. Flight availability, medical requirements and arrangements must be confirmed before booking.",
    },
    {
      q: "Can an air ambulance transfer a patient to another city?",
      a:
        "You can enquire about transfers from Patna to other cities in India. The proposed route, flight availability, medical suitability and receiving hospital arrangements must be confirmed.",
    },
    {
      q: "Is an air ambulance available immediately?",
      a:
        "Availability and departure timing depend on the route, flight arrangements, medical suitability and required approvals. Do not delay emergency medical care while waiting for a transfer.",
    },
    {
      q: "Is a medical team provided during the flight?",
      a:
        "The medical team and equipment required depend on the patient's condition and the agreed transfer arrangements. Confirm the available support before booking.",
    },
    {
      q: "How much does an air ambulance cost?",
      a:
        "The cost depends on the route, flight availability, patient condition, medical support and any ground ambulance transfers. Contact us for a quotation and confirm the inclusions and charges before booking.",
    },
    {
      q: "What information is required for an enquiry?",
      a:
        "Please share the patient's current hospital or location, destination hospital, medical condition, preferred date and the medical support recommended by the treating doctor.",
    },
  ],

  related: ["road-ambulance-patna", "train-ambulance-patna"],
},


  // Specialized
  ...(
    [
      ["tracheostomy-care-at-home", "Tracheostomy Care at Home", "Wind", "Routine tracheostomy tube care, cleaning and suction support at home.", ["Tube and stoma cleaning", "Suction support", "Dressing change", "Family guidance on safe care"], ["icu-setup-critical-care-at-home", "nursing-care-at-home-patna", "ambulance-services-patna"]],
      ["wound-dressing-at-home", "Wound Dressing at Home", "Bandage", "Clean, regular wound dressing at home after surgery or injury.", ["Post-surgical wound dressing", "Bed sore dressing", "Diabetic wound care as advised", "Watching for signs of infection"], ["nursing-care-at-home-patna", "post-operative-care-at-home", "bedridden-care-at-home"]],
      ["ryles-tube-feeding-at-home", "Ryles Tube Feeding at Home", "Droplet", "Safe Ryles (nasogastric) tube feeding support at home.", ["Feeding as per diet advice", "Tube care and hygiene", "Monitoring for discomfort", "Family guidance"], ["nursing-care-at-home-patna", "bedridden-care-at-home", "elderly-care-at-home-patna"]],
      ["foley-catheterization-at-home", "Foley Catheterization at Home", "Syringe", "Catheter insertion, change and care by nursing staff at home.", ["Catheter change as advised", "Catheter hygiene", "Urine bag management", "Watching for infection signs"], ["nursing-care-at-home-patna", "bedridden-care-at-home", "elderly-care-at-home-patna"]],
      ["vaccination-at-home", "Vaccination at Home", "ShieldPlus", "Vaccine administration at home as prescribed by a doctor.", ["Vaccine given as prescribed", "Observation after the dose", "Record keeping"], ["doctor-visit-at-home-patna", "nursing-care-at-home-patna"]],
      ["bedridden-care-at-home", "Bedridden Care at Home", "Bed", "Complete daily care for bedridden patients at home.", ["Positioning to prevent bed sores", "Hygiene and changing", "Feeding support", "Vital monitoring"], ["nursing-care-at-home-patna", "patient-care-at-home", "wound-dressing-at-home", "physiotherapy-at-home-patna"]],
      ["post-operative-care-at-home", "Post Operative Care at Home", "ClipboardCheck", "Recovery support at home after surgery.", ["Wound care and dressing", "Medicines as prescribed", "Mobility help", "Physiotherapy coordination"], ["nursing-care-at-home-patna", "physiotherapy-at-home-patna", "wound-dressing-at-home", "icu-setup-critical-care-at-home"]],
      ["cancer-care-at-home", "Cancer Care at Home", "Ribbon", "Comfort-focused nursing support at home for cancer patients.", ["Nursing support as per oncologist's plan", "Comfort and hygiene care", "Nutrition support", "Family support"], ["nursing-care-at-home-patna", "doctor-visit-at-home-patna", "patient-care-at-home"]],
      ["paralysis-care-at-home", "Paralysis Care at Home", "Accessibility", "Daily care and rehabilitation support for paralysis patients.", ["Positioning and hygiene", "Physiotherapy coordination", "Mobility support", "Bed sore prevention"], ["physiotherapy-at-home-patna", "bedridden-care-at-home", "nursing-care-at-home-patna"]],
      ["dementia-care-at-home", "Dementia Care at Home", "Brain", "Patient, compassionate daily support for people living with dementia.", ["Daily routine support", "Safety supervision", "Medication reminders", "Companionship"], ["elderly-care-at-home-patna", "patient-care-at-home", "nursing-care-at-home-patna"]],
    ] as [string, string, string, string, string[], string[]][]

  ).map(([slug, name, icon, short, provides, related]): Service => {
    const details = SPECIALIZED_DETAILS[slug];

    return {
      slug,
      name,
      h1: details?.h1 ?? `${name} in Patna`,
      category: "specialized",
      short: details?.short ?? short,
      intro:
        details?.intro ??
        `${short} Life Save Home Care helps families discuss suitable home-care arrangements in Patna according to the treating doctor's advice and service availability.`,
      metaTitle:
        details?.metaTitle ?? `${name} in Patna | Life Save Home Care`,
      metaDescription:
        details?.metaDescription ??
        `${short} Contact Life Save Home Care to discuss service availability in Patna.`,
      image: SPECIALIZED_IMAGES[slug] ?? "nursing",
      icon,
      confirmed: true,
      whoNeeds: details?.whoNeeds ?? [
        "Patients advised this care by their treating doctor",
        "Families who need appropriate support at home",
      ],
     provides: details?.provides ?? provides.map((p) => ({
  title: p,
  text: "Support is arranged according to the treating doctor's advice and the confirmed care plan.",
})),

...(details?.included
  ? { included: details.included }
  : {}),

notIncluded: details?.notIncluded ?? HOME_NOT_INCLUDED,

...(details?.whenRecommended
  ? { whenRecommended: details.whenRecommended }
  : {}),

...(details?.careProcess
  ? { careProcess: details.careProcess }
  : {}),

...(details?.familyPreparation
  ? { familyPreparation: details.familyPreparation }
  : {}),

...(details?.importantSafety
  ? { importantSafety: details.importantSafety }
  : {}),

faqs: details?.faqs ?? [],
      related: related.filter(
        (slug) =>
          ![
            "elderly-care-at-home-patna",
            "patient-care-at-home",
            "ambulance-services-patna",
          ].includes(slug),
      ),
    };
  }),
];
export const homeSteps = HOME_STEPS;
export const homePrep = HOME_PREP;

export function getService(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

export const byCategory = (c: Category) => services.filter((s) => s.category === c);
