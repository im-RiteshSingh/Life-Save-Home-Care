export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  sections: { h: string; p: string[] }[];
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "how-to-choose-home-nursing-service-patna",
    title: "How to Choose the Right Home Nursing Service in Patna",
    description: "A practical checklist for families in Patna comparing home nursing options — what to ask, what to prepare and what to expect.",
    date: "2026-10-01",
    sections: [
      { h: "Start with the doctor's advice", p: ["Before calling any agency, note what the treating doctor has recommended — the type of care, how many hours a day, and for how long. This helps you explain the requirement clearly and compare options fairly."] },
      { h: "Questions worth asking", p: ["Which shifts are available (8, 12 or 24 hours)? What tasks will the nurse handle, and what is outside their role? How is a replacement arranged if the nurse is unwell? How will the family receive updates?", "A good provider will answer these plainly and tell you if something cannot be arranged."] },
      { h: "Prepare the home", p: ["Keep a clean space near the bed, the latest prescription and discharge summary, and a list of medicines and allergies. Share the treating doctor's number so the nurse knows whom to contact."] },
      { h: "Know when hospital care is needed", p: ["Home nursing supports stable patients. Sudden breathing difficulty, chest pain, unconsciousness or heavy bleeding need hospital care immediately — call emergency services without delay."] },
    ],
    related: ["nursing-care-at-home-patna", "doctor-visit-at-home-patna", "physiotherapy-at-home-patna"],
  },
  {
    slug: "icu-setup-at-home-what-families-should-know",
    title: "ICU Setup at Home: What Families Should Know",
    description: "When home ICU care may be suitable, what equipment is usually involved and how families can plan safely with the treating doctor.",
    date: "2026-09-24",
    sections: [
      { h: "When is home ICU care considered?", p: ["Home ICU-style care is usually considered for patients who are stable but still need close monitoring — often after a long hospital stay. The decision should always be made with the treating doctor."] },
      { h: "Equipment that may be needed", p: ["Depending on the condition, a setup may include a hospital bed, patient monitor, oxygen support and suction. Not every patient needs every item; the doctor's advice decides the setup."] },
      { h: "Have an escalation plan", p: ["Agree in advance which hospital the patient would go to if their condition changes, and keep an ambulance contact handy. A clear plan reduces panic in a stressful moment."] },
    ],
    related: ["icu-setup-critical-care-at-home", "nursing-care-at-home-patna", "road-ambulance-patna"],
  },
  {
    slug: "road-vs-train-vs-air-ambulance",
    title: "Road Ambulance vs Train Ambulance vs Air Ambulance",
    description: "How families can think about distance, patient condition, time and cost when choosing a patient transfer option from Patna.",
    date: "2026-09-15",
    sections: [
      { h: "Road ambulance", p: ["Best suited to transfers within Patna and nearby cities, hospital-to-hospital moves and discharge to home. It is usually the simplest option to arrange."] },
      { h: "Train ambulance", p: ["For long distances with a stable patient, a train transfer with a medical escort and ground ambulance at both stations can be a practical middle path."] },
      { h: "Air ambulance", p: ["When time is critical or a long land journey is unsuitable, an air ambulance is the fastest option. It needs more coordination and generally costs more."] },
      { h: "Let the doctor guide you", p: ["The treating doctor should confirm that the patient is fit for the chosen mode of travel. Share the doctor's advice with the transfer provider."] },
    ],
    related: ["road-ambulance-patna", "icu-setup-critical-care-at-home"],
  },
];
