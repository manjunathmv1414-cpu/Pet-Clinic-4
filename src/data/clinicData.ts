import heroVetDogImg from '../assets/images/hero_vet_golden_retriever_1795256772808.jpg';
import aboutCatCareImg from '../assets/images/about_clinic_cat_care_1795256762475.jpg';
import diagnosticsLabImg from '../assets/images/service_diagnostics_lab_1795256762556.jpg';
import doctorElenaImg from '../assets/images/doctor_elena_vance_1795256771200.jpg';
import doctorMarcusImg from '../assets/images/doctor_marcus_chen_1795256780840.jpg';
import doctorNiaImg from '../assets/images/doctor_amara_okafor_1795257525095.jpg';
import facilityReceptionImg from '../assets/images/facility_reception_lounge_1795256762067.jpg';
import facilityConsultImg from '../assets/images/facility_consultation_suite_1795256929370.jpg';
import puppyCheckupImg from '../assets/images/pet_wellness_puppy_checkup_1795256775052.jpg';
import seniorLabradorImg from '../assets/images/pet_senior_care_labrador_1795256793399.jpg';

export const CLINIC_IMAGES = {
  heroVetDog: heroVetDogImg,
  aboutCatCare: aboutCatCareImg,
  diagnosticsLab: diagnosticsLabImg,
  doctorElena: doctorElenaImg,
  doctorMarcus: doctorMarcusImg,
  doctorNia: doctorNiaImg,
  facilityReception: facilityReceptionImg,
  facilityConsult: facilityConsultImg,
  puppyCheckup: puppyCheckupImg,
  seniorLabrador: seniorLabradorImg,
} as const;

export const CLINIC_INFO = {
  brandName: 'Oakwood Veterinary Studio',
  shortName: 'Oakwood Vet',
  tagline: 'The Modern Pet Wellness Studio — Where Science Meets Compassion.',
  phoneDisplay: '+1 (555) 238-4910',
  phoneHref: 'tel:+15552384910',
  whatsappHref: 'https://wa.me/15552384910?text=Hello%20Oakwood%20Veterinary%20Studio%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
  email: 'care@oakwoodvetstudio.com',
  addressLine1: '418 Linden Grove Avenue, Suite 100',
  addressLine2: 'Brookside Quarter, Portland, OR 97205',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 5:00 PM' },
    { days: 'Sunday', time: 'Closed (After-Hours Referral Active)' },
  ],
  urgentCareNote:
    'Same-day urgent veterinary consultations are reserved daily during operating hours (Mon–Fri 8:00 AM – 7:00 PM, Sat 9:00 AM – 5:00 PM). Please call ahead so our clinical team can prepare a triage suite before you arrive.',
  afterHoursPartner: {
    name: 'Pacific Northwest 24-Hour Veterinary Emergency Hospital',
    phoneDisplay: '+1 (555) 902-2400',
    phoneHref: 'tel:+15559022400',
    distance: '12 minutes from Oakwood Veterinary Studio',
  },
} as const;

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  category: 'Preventive & Wellness' | 'Diagnostics & Medicine' | 'Surgery & Dental' | 'Urgent Care';
  shortDescription: string;
  fullSummary: string;
  image: string;
  imageAlt: string;
  visitDuration: string;
  idealFor: string;
  whatToExpect: string[];
  signsToWatch: string[];
  preparationTips: string[];
  leadDoctorSlug: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'general-veterinary-consultation',
    number: '01',
    title: 'General Veterinary Consultation',
    category: 'Preventive & Wellness',
    shortDescription:
      'Unhurried nose-to-tail physical examinations with 30-minute appointment slots designed to answer every question clearly.',
    fullSummary:
      'Every meaningful care plan begins with listening. Our general consultations give your dog or cat time to settle in a calm, low-noise suite while your veterinarian conducts a comprehensive head-to-tail physical assessment, reviews lifestyle and behaviour, and walks you through transparent next steps.',
    image: CLINIC_IMAGES.heroVetDog,
    imageAlt: 'Veterinarian calmly examining a golden retriever in a sunlit oak consultation suite',
    visitDuration: '30–40 minutes',
    idealFor: 'New pets, annual health reviews, subtle behaviour changes, or second opinions',
    whatToExpect: [
      'Calm, unhurried room acclimatisation with warm mats and species-specific pheromones.',
      'Full cardiopulmonary, ocular, auricular, oral, dermatological, and musculoskeletal check.',
      'Body condition scoring, weight trend tracking, and individualised nutrition review.',
      'Written plain-language visit summary and clear cost transparency before any treatment.',
    ],
    signsToWatch: [
      'Gradual changes in appetite, water intake, or sleeping patterns',
      'Mild lethargy, stiffness after rest, or reluctance to climb stairs',
      'New skin lumps, ear scratching, or persistent bad breath',
      'Occasional digestive upset lasting more than 24 hours',
    ],
    preparationTips: [
      'Bring any prior vaccination records or current medications and supplements.',
      'Note when symptoms started and capture a short video if behaviour occurs intermittently at home.',
      'For cats, place a familiar blanket inside the carrier 24 hours before the visit.',
    ],
    leadDoctorSlug: 'elena-vance',
  },
  {
    slug: 'vaccination-preventive-care',
    number: '02',
    title: 'Vaccination & Preventive Care',
    category: 'Preventive & Wellness',
    shortDescription:
      'Evidence-based immunisation schedules and parasite protection tailored to your pet’s age, travel habits, and local exposure.',
    fullSummary:
      'We avoid one-size-fits-all vaccine protocols. Following current veterinary immunisation guidelines, we assess core and lifestyle vaccines alongside year-round heartworm, flea, tick, and intestinal parasite prevention so your pet stays protected without unnecessary interventions.',
    image: CLINIC_IMAGES.puppyCheckup,
    imageAlt: 'French bulldog puppy calmly receiving a gentle stethoscope wellness checkup',
    visitDuration: '25–30 minutes',
    idealFor: 'Puppies, kittens, adult boosters, and pets preparing for boarding or travel',
    whatToExpect: [
      'Pre-vaccination physical examination to ensure your pet is completely healthy before immunisation.',
      'Tailored core and lifestyle vaccine schedule based on outdoor access, parks, and boarding plans.',
      'Digital vaccination record and gentle reminder schedule for upcoming boosters.',
      'Microchipping and parasite screening integrated seamlessly into wellness visits.',
    ],
    signsToWatch: [
      'New puppies or kittens between 6 and 16 weeks needing their primary vaccine series',
      'Lapsed annual or triennial boosters before daycare, grooming, or travel',
      'Seasonal tick exposure after hikes or woodland walks',
    ],
    preparationTips: [
      'Bring breeder, shelter, or previous clinic vaccination certificates.',
      'Let us know if your pet has ever had mild soreness or a reaction after a past vaccine.',
    ],
    leadDoctorSlug: 'elena-vance',
  },
  {
    slug: 'pet-diagnostics-laboratory',
    number: '03',
    title: 'Pet Diagnostics & Laboratory Services',
    category: 'Diagnostics & Medicine',
    shortDescription:
      'In-house hematology, biochemistry, digital radiography, and point-of-care ultrasound for faster, calmer clinical answers.',
    fullSummary:
      'Waiting days for critical health answers creates unnecessary anxiety. Our dedicated glass-walled diagnostic suite houses rapid blood chemistry analysers, digital low-dose radiography, and quiet point-of-care ultrasound so our doctors can diagnose accurately and begin targeted care promptly.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Modern veterinary digital radiography, ultrasound, and in-house blood chemistry laboratory',
    visitDuration: '30–60 minutes (same-day in-house results)',
    idealFor: 'Unexplained illness, pre-anaesthetic safety screening, senior baselines, and chronic monitoring',
    whatToExpect: [
      'Gentle blood or urine sample collection using fine-gauge low-discomfort techniques.',
      'In-house CBC, organ chemistry, electrolyte, and urinalysis results typically within 20 minutes.',
      'Digital X-rays and abdominal ultrasound reviewed alongside you on high-resolution screens.',
      'Seamless coordination with board-certified radiologists and reference labs when specialist review adds value.',
    ],
    signsToWatch: [
      'Increased thirst or frequent urination',
      'Unexplained weight loss, recurring vomiting, or prolonged fatigue',
      'Coughing, exercise intolerance, or subtle limping',
    ],
    preparationTips: [
      'Ask our team if an 8-hour morning fast is recommended prior to blood chemistry or ultrasound.',
      'Fresh water should always remain available unless specifically instructed otherwise.',
    ],
    leadDoctorSlug: 'marcus-chen',
  },
  {
    slug: 'dental-care',
    number: '04',
    title: 'Dental Care',
    category: 'Surgery & Dental',
    shortDescription:
      'Comprehensive oral exams, ultrasonic scaling, polishing, and digital dental radiography to protect comfort and organ health.',
    fullSummary:
      'Periodontal disease affects the majority of adult dogs and cats quietly beneath the gumline. Our dental care pairs gentle preventive guidance at home with thorough professional cleanings under carefully monitored anaesthesia, complete with full-mouth dental X-rays.',
    image: CLINIC_IMAGES.facilityConsult,
    imageAlt: 'Sunlit modern veterinary suite prepared for gentle oral health examinations',
    visitDuration: '15-minute oral checkup / Day procedure for full dental care',
    idealFor: 'Bad breath, tartar buildup, red gums, fractured teeth, and annual adult oral maintenance',
    whatToExpect: [
      'Detailed awake oral grading and transparent treatment plan before scheduling any procedure.',
      'Pre-anaesthetic blood screening and individualised pain management protocols.',
      'Full-mouth digital dental radiographs to evaluate roots invisible to the naked eye.',
      'Ultrasonic scaling, subgingival cleaning, polishing, and a personalised home-care brushing guide.',
    ],
    signsToWatch: [
      'Persistent halitosis (bad breath) or brownish tartar along the gumline',
      'Chewing on one side, dropping kibble, or pawing at the mouth',
      'Red, swollen, or bleeding gums and excessive drooling',
    ],
    preparationTips: [
      'For scheduled dental procedures, follow our written overnight fasting instructions carefully.',
      'Plan a quiet evening at home with soft food after discharge.',
    ],
    leadDoctorSlug: 'marcus-chen',
  },
  {
    slug: 'surgical-procedures',
    number: '05',
    title: 'Surgical Procedures',
    category: 'Surgery & Dental',
    shortDescription:
      'Soft-tissue surgeries, spay and neuter care, and lump removals performed with dedicated anaesthetic monitoring and warming support.',
    fullSummary:
      'From routine spay and neuter procedures to mass removals and soft-tissue surgery, patient safety and pain control guide every step. Every surgical patient receives individualised pre-op screening, continuous multiparameter monitoring, active warming, and calm nurse-led recovery.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Spotless modern veterinary clinical suite built for safe monitoring and diagnostics',
    visitDuration: 'Day admission with structured discharge consultation',
    idealFor: 'Spay & neuter, benign or diagnostic mass removals, wound repair, and soft-tissue procedures',
    whatToExpect: [
      'Pre-surgical consultation reviewing procedure goals, recovery timeline, and transparent estimates.',
      'Dedicated veterinary nurse monitoring heart rate, oxygen saturation, blood pressure, and temperature.',
      'Multimodal pain relief before, during, and after surgery for a calm, comfortable wake-up.',
      'Progress call once your pet is awake plus complimentary post-op incision checks.',
    ],
    signsToWatch: [
      'New or growing skin masses requiring evaluation or removal',
      'Scheduled spay/neuter consultation aligned with breed and maturity guidelines',
      'Deep lacerations or soft-tissue injuries needing sterile closure',
    ],
    preparationTips: [
      'Withhold food after midnight before morning surgery unless instructed otherwise for young puppies or kittens.',
      'Prepare a quiet, warm recovery space away from stairs at home.',
    ],
    leadDoctorSlug: 'marcus-chen',
  },
  {
    slug: 'dermatology-skin-care',
    number: '06',
    title: 'Dermatology & Skin Care',
    category: 'Diagnostics & Medicine',
    shortDescription:
      'Targeted diagnosis and relief for seasonal allergies, chronic ear infections, itchy skin, and coat disorders.',
    fullSummary:
      'Persistent itching, licking, and recurring ear flare-ups disrupt daily life for pets and families alike. Rather than masking symptoms temporarily, we use in-house skin cytology, ear video-otoscopy, and structured allergy workups to identify root causes and deliver lasting comfort.',
    image: CLINIC_IMAGES.aboutCatCare,
    imageAlt: 'Veterinarian gently soothing and inspecting a relaxed ginger cat’s coat',
    visitDuration: '35–45 minutes',
    idealFor: 'Chronic scratching, paw licking, recurring ear infections, hair loss, and food sensitivities',
    whatToExpect: [
      'Thorough coat, skin, paw-pad, and ear canal inspection with gentle cytology swabs.',
      'Same-visit microscopic evaluation for yeast, bacteria, or skin mites.',
      'Structured dietary elimination plans, targeted itch-relief therapies, and medicated bathing guidance.',
      'Long-term seasonal flare prevention plan tailored to local pollen cycles.',
    ],
    signsToWatch: [
      'Frequent head shaking, dark ear discharge, or odour from the ears',
      'Compulsive paw chewing, belly redness, or hot spots',
      'Flaky skin, thinning coat, or recurring seasonal itching',
    ],
    preparationTips: [
      'Avoid bathing your pet or cleaning their ears for 48 hours prior to the dermatology visit so samples remain accurate.',
      'Bring a full list of foods, treats, and flavoured chewables your pet eats.',
    ],
    leadDoctorSlug: 'nia-sharma',
  },
  {
    slug: 'pet-nutrition-wellness',
    number: '07',
    title: 'Pet Nutrition & Wellness',
    category: 'Preventive & Wellness',
    shortDescription:
      'Clinical nutrition counselling for healthy growth, sustainable weight management, kidney support, and sensitive digestion.',
    fullSummary:
      'Nutrition shapes longevity, joint comfort, immunity, and energy at every life stage. Our nutrition consultations cut through confusing pet-food marketing with evidence-based calorie planning, therapeutic diet guidance, and gentle follow-ups that fit your household routine.',
    image: CLINIC_IMAGES.puppyCheckup,
    imageAlt: 'Healthy young French bulldog puppy sitting comfortably on a woven mat',
    visitDuration: '30 minutes',
    idealFor: 'Weight management, puppy/kitten growth, food intolerances, and medical diet transitions',
    whatToExpect: [
      'Body condition and muscle condition scoring beyond the number on the scale.',
      'Exact daily caloric targets calculated for your pet’s breed, metabolism, and activity level.',
      'Evaluation of current diets, supplements, and treat allowances.',
      'Step-by-step transition calendar to protect sensitive stomachs.',
    ],
    signsToWatch: [
      'Gradual weight gain or difficulty feeling ribs gently through the coat',
      'Dull coat, intermittent loose stools, or picky eating habits',
      'Recent medical diagnosis (renal, urinary, cardiac, or gastrointestinal) benefiting from therapeutic nutrition',
    ],
    preparationTips: [
      'Take a photo of your current food bag’s ingredient panel and calorie statement (kcal/cup or kcal/can).',
      'Measure how much food and how many treats your pet receives in a typical day.',
    ],
    leadDoctorSlug: 'nia-sharma',
  },
  {
    slug: 'senior-pet-care',
    number: '08',
    title: 'Senior Pet Care',
    category: 'Preventive & Wellness',
    shortDescription:
      'Proactive twice-yearly wellness checks, arthritis comfort plans, and organ monitoring for dogs and cats in their golden years.',
    fullSummary:
      'Age is not a disease—and subtle discomfort doesn’t have to be accepted as "just slowing down." Our Senior Care programme focuses on early detection, gentle joint and mobility therapy, blood pressure checks, and cognitive support to preserve joy and comfort throughout your pet’s later years.',
    image: CLINIC_IMAGES.seniorLabrador,
    imageAlt: 'Serene senior chocolate labrador resting peacefully beside its owner in warm afternoon light',
    visitDuration: '40–45 minutes',
    idealFor: 'Dogs over 7 years (giant breeds over 5) and cats over 8 years',
    whatToExpect: [
      'Extended low-stress exam on floor-level orthopaedic mats for stiff joints.',
      'Comprehensive senior blood panel, thyroid check, urinalysis, and quiet blood pressure reading.',
      'Individualised osteoarthritis pain-management plan, home-environment adjustments, and mobility scoring.',
      'Compassionate quality-of-life guidance and continuous partner communication.',
    ],
    signsToWatch: [
      'Hesitation jumping onto sofas, into cars, or climbing stairs',
      'Night-time restlessness, confusion, or increased vocalisation',
      'Changes in vision, hearing, thirst, or muscle mass along the spine',
    ],
    preparationTips: [
      'Short videos of your pet walking or rising from sleep at home help us evaluate subtle mobility changes.',
      'Bring a fresh morning urine sample if advised when booking.',
    ],
    leadDoctorSlug: 'elena-vance',
  },
  {
    slug: 'urgent-veterinary-assistance',
    number: '09',
    title: 'Urgent Veterinary Assistance',
    category: 'Urgent Care',
    shortDescription:
      'Reserved same-day triage slots during clinic hours for sudden illness, minor injuries, allergic reactions, and unexpected pain.',
    fullSummary:
      'When your pet is suddenly unwell, knowing where to turn matters. We reserve dedicated urgent-care appointment windows Monday through Saturday so established and new patients receive rapid triage, stabilisation, in-house diagnostics, and clear care—or seamless transfer to our 24-hour emergency hospital partner if overnight intensive care is required.',
    image: CLINIC_IMAGES.facilityReception,
    imageAlt: 'Calm, welcoming Oakwood Veterinary Studio reception desk ready for urgent check-ins',
    visitDuration: 'Priority triage upon arrival',
    idealFor: 'Acute vomiting, sudden lameness, minor wounds, eye squinting, allergic swelling, or toxin ingestion',
    whatToExpect: [
      'Immediate phone guidance before you travel so our team prepares an exam suite.',
      'Rapid clinical triage assessing vital signs, hydration, and pain relief first.',
      'Same-visit digital X-rays, ultrasound, or bloodwork as clinically indicated.',
      'Direct doctor-to-doctor handover if referral to a 24-hour ICU facility is the safest choice.',
    ],
    signsToWatch: [
      'Repeated vomiting, acute diarrhoea, or inability to keep water down',
      'Sudden limping, lacerations, bitten paws, or acute eye squinting',
      'Facial swelling, hives, sudden lethargy, or suspected ingestion of chocolate, grapes, or plants',
    ],
    preparationTips: [
      'Call +1 (555) 238-4910 immediately before departing so we can confirm urgent triage readiness.',
      'Bring any packaging or plant sample if toxin ingestion is suspected.',
    ],
    leadDoctorSlug: 'marcus-chen',
  },
];

export interface DoctorProfile {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  specialisation: string;
  experienceSummary: string;
  image: string;
  imageAlt: string;
  shortBio: string;
  fullBio: string[];
  education: string[];
  clinicalInterests: string[];
  consultingDays: string;
  languages: string[];
}

export const DOCTORS: DoctorProfile[] = [
  {
    slug: 'elena-vance',
    name: 'Dr. Elena Vance',
    credentials: 'DVM',
    role: 'Medical Director & Lead Veterinarian',
    specialisation: 'Preventive Medicine, Internal Medicine & Senior Care',
    experienceSummary: '11 years in small-animal clinical practice',
    image: CLINIC_IMAGES.doctorElena,
    imageAlt: 'Portrait of Dr. Elena Vance, DVM in a navy clinical coat in the sunlit clinic hallway',
    shortBio:
      'Focused on unhurried preventive medicine, gentle senior-pet comfort plans, and transparent conversations that empower pet parents.',
    fullBio: [
      'Dr. Elena Vance founded Oakwood Veterinary Studio with a simple clinical conviction: pets receive better medical outcomes when examinations feel calm, unhurried, and respectful of their emotional comfort.',
      'Over eleven years in companion-animal practice, Dr. Vance has developed deep clinical focus in internal medicine diagnostics, preventive life-stage planning, and multimodal arthritis care for ageing dogs and cats.',
      'Pet parents frequently note her habit of sitting down on the consultation floor mat with shy dogs and sketching clear care timelines so families leave feeling informed rather than overwhelmed.',
    ],
    education: [
      'Doctor of Veterinary Medicine (DVM), Oregon State University Carlson College of Veterinary Medicine',
      'Fear Free Certified Veterinary Professional (Small Animal)',
      'Member, American Veterinary Medical Association (AVMA)',
    ],
    clinicalInterests: [
      'Preventive Life-Stage Healthcare',
      'Canine & Feline Internal Medicine',
      'Senior Mobility & Pain Management',
      'Low-Stress Clinical Handling',
    ],
    consultingDays: 'Monday, Tuesday, Thursday, Friday',
    languages: ['English', 'Spanish'],
  },
  {
    slug: 'marcus-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'DVM',
    role: 'Senior Veterinarian — Surgery, Dentistry & Diagnostics',
    specialisation: 'Soft-Tissue Surgery, Veterinary Dentistry & Diagnostic Imaging',
    experienceSummary: '13 years in small-animal surgery and diagnostic care',
    image: CLINIC_IMAGES.doctorMarcus,
    imageAlt: 'Portrait of Dr. Marcus Chen, DVM wearing dark emerald surgical scrubs in the studio',
    shortBio:
      'Combines meticulous surgical technique, point-of-care ultrasound imaging, and modern pain-relief protocols for safe procedures and swift recoveries.',
    fullBio: [
      'Dr. Marcus Chen leads our surgical, dental, and diagnostic imaging programmes. Known for his calm precision and thoughtful communication, he walks families through radiographs and surgical plans image by image.',
      'Before joining Oakwood Veterinary Studio, Dr. Chen spent over a decade managing complex soft-tissue procedures, dental radiography cases, and daytime urgent triage in multi-doctor small-animal hospitals.',
      'His clinical priority is safety through preparation—combining pre-anaesthetic diagnostics, tailored analgesia, and attentive nurse-led recovery for every surgical and dental patient.',
    ],
    education: [
      'Doctor of Veterinary Medicine (DVM), University of California, Davis',
      'Continuing Clinical Training in Abdominal Ultrasonography & Veterinary Dentistry',
      'Member, American Animal Hospital Association (AAHA) Professional Community',
    ],
    clinicalInterests: [
      'Soft-Tissue Surgery & Mass Removals',
      'Comprehensive Dental Care & Oral Radiography',
      'Abdominal Ultrasound & In-House Diagnostics',
      'Urgent Triage & Acute Care Stabilisation',
    ],
    consultingDays: 'Monday, Wednesday, Thursday, Saturday',
    languages: ['English', 'Mandarin'],
  },
  {
    slug: 'nia-sharma',
    name: 'Dr. Nia Sharma',
    credentials: 'DVM',
    role: 'Associate Veterinarian — Feline Medicine & Dermatology',
    specialisation: 'Feline Medicine, Dermatology & Clinical Nutrition',
    experienceSummary: '8 years in feline-friendly medicine and dermatology',
    image: CLINIC_IMAGES.doctorNia,
    imageAlt: 'Portrait of Dr. Nia Sharma, DVM smiling warmly inside a sunlit feline consultation room',
    shortBio:
      'Dedicated to calm feline healthcare, lasting relief for allergic skin and ear conditions, and practical evidence-based pet nutrition.',
    fullBio: [
      'Dr. Nia Sharma brings specialised warmth and patience to feline medicine and dermatological care. Recognising how easily cats mask discomfort and experience clinic stress, she helped design our quiet feline consultation protocols from the ground up.',
      'In addition to feline wellness and chronic kidney support, Dr. Sharma enjoys untangling persistent skin allergies, ear flare-ups, and sensitive-stomach nutrition cases with clear, step-by-step plans.',
      'Outside the studio, she shares her home with two rescue tabby cats and enjoys mentoring pet parents on stress-free carrier training and home dental habits.',
    ],
    education: [
      'Doctor of Veterinary Medicine (DVM), Cornell University College of Veterinary Medicine',
      'Cat Friendly Veterinarian Certificate, American Association of Feline Practitioners (AAFP)',
      'Member, American Veterinary Medical Association (AVMA)',
    ],
    clinicalInterests: [
      'Feline-Friendly Preventive & Internal Medicine',
      'Canine & Feline Dermatology and Allergy Relief',
      'Evidence-Based Pet Nutrition & Weight Wellness',
      'Puppy & Kitten Early Socialisation Guidance',
    ],
    consultingDays: 'Tuesday, Wednesday, Friday, Saturday',
    languages: ['English', 'Hindi'],
  },
];

export interface FacilitySpace {
  id: string;
  name: string;
  area: 'Reception & Waiting' | 'Consultation Suites' | 'Diagnostics & Lab' | 'Treatment & Recovery';
  caption: string;
  description: string;
  comfortFeatures: string[];
  image: string;
  imageAlt: string;
}

export const FACILITIES: FacilitySpace[] = [
  {
    id: 'reception-lounge',
    name: 'Sunlit Reception & Separated Waiting Alcoves',
    area: 'Reception & Waiting',
    caption: 'Calm hospitality instead of noisy, crowded waiting rooms.',
    description:
      'Our reception lounge features acoustic limewash walls, curved oak architecture, and sightline-separated alcoves so nervous dogs and quiet cat carriers never feel boxed in upon arrival.',
    comfortFeatures: [
      'Elevated carrier shelves away from floor traffic',
      'Acoustic ceiling baffling and natural daylight',
      'Direct garden-view quiet check-in',
    ],
    image: CLINIC_IMAGES.facilityReception,
    imageAlt: 'Sunlit boutique veterinary reception lounge with fluted oak desk and emerald velvet nooks',
  },
  {
    id: 'consultation-suites',
    name: 'Low-Stress Consultation Suites',
    area: 'Consultation Suites',
    caption: 'Warm wood tones, soft comfort mats, and unhurried space.',
    description:
      'Each examination room replaces cold clinical glare with filtered daylight, non-slip padded exam surfaces, and floor-level cushions so large or senior dogs can be examined wherever they feel safest.',
    comfortFeatures: [
      'Height-adjustable quiet hydraulic exam tables',
      'Non-slip thermal comfort mats & floor exam cushions',
      'Dedicated wall displays for reviewing X-rays together',
    ],
    image: CLINIC_IMAGES.facilityConsult,
    imageAlt: 'Modern sunlit veterinary consultation room with oak cabinetry and soft comfort mat',
  },
  {
    id: 'feline-sanctuary',
    name: 'Quiet Feline Examination Lounge',
    area: 'Consultation Suites',
    caption: 'A dog-free acoustic zone designed around feline calm.',
    description:
      'Cats process unfamiliar scents and sounds intensely. Our feline room remains free of canine traffic, diffused with calming feline pheromones, warm linen mats, and gentle low lighting.',
    comfortFeatures: [
      'Dog-free wing with soft-close doors',
      'Warmed linen blankets and quiet examination scale',
      'Unrushed carrier-base examination approach',
    ],
    image: CLINIC_IMAGES.aboutCatCare,
    imageAlt: 'Relaxed ginger cat resting calmly on a linen mat beside a gentle veterinarian',
  },
  {
    id: 'diagnostics-bay',
    name: 'In-House Diagnostics & Imaging Suite',
    area: 'Diagnostics & Lab',
    caption: 'Digital radiography, ultrasound, and blood chemistry under one roof.',
    description:
      'Enclosed behind quiet acoustic glass, our diagnostic wing combines digital low-dose X-ray, point-of-care ultrasound, microscopy, and rapid blood chemistry analysers for same-visit clarity.',
    comfortFeatures: [
      'Low-dose digital radiography with padded positioning cushions',
      'Point-of-care abdominal and thoracic ultrasound',
      'In-house hematology, biochemistry, and cytology bay',
    ],
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Glass-walled veterinary diagnostic room with digital ultrasound, X-ray, and lab bench',
  },
  {
    id: 'puppy-wellness-corner',
    name: 'Preventive Wellness & Nutrition Room',
    area: 'Consultation Suites',
    caption: 'Positive first visits that build lifelong confidence.',
    description:
      'Designed for puppies, kittens, and nutrition check-ins, this sunny suite stocks gentle treats, soft woven mats, and visual growth-tracking guides so young pets associate vet visits with warmth.',
    comfortFeatures: [
      'Positive-reinforcement greeting protocol',
      'Digital precision puppy & kitten growth scales',
      'Interactive nutrition and preventive care guides',
    ],
    image: CLINIC_IMAGES.puppyCheckup,
    imageAlt: 'Happy French bulldog puppy resting on a soft woven mat during a gentle checkup',
  },
  {
    id: 'senior-comfort-recovery',
    name: 'Senior Mobility & Quiet Recovery Suite',
    area: 'Treatment & Recovery',
    caption: 'Gentle warmth, orthopaedic bedding, and continuous monitoring.',
    description:
      'Whether supporting a senior pet through a mobility review or monitoring a patient after dental care, our recovery area pairs heated orthopaedic bedding with direct nurse sightlines.',
    comfortFeatures: [
      'Active warm-air patient blankets and orthopaedic mats',
      'Continuous vital-sign telemetry during recovery',
      'Quiet dimmable lighting for restful wake-ups',
    ],
    image: CLINIC_IMAGES.seniorLabrador,
    imageAlt: 'Senior chocolate labrador resting comfortably on warm bedding beside its owner',
  },
];

export interface CareStory {
  id: string;
  quote: string;
  ownerName: string;
  petDetails: string;
  serviceUsed: string;
  outcomeSummary: string;
  image: string;
  imageAlt: string;
  platformLabel: string;
}

export const CARE_STORIES: CareStory[] = [
  {
    id: 'story-barnaby',
    quote:
      'Our golden retriever used to tremble at the front door of every clinic. At Oakwood, Dr. Vance sat on the floor mat with him for five minutes before lifting a stethoscope. We left with clear bloodwork results the same afternoon and a dog who happily wagged his tail on the way out.',
    ownerName: 'Hannah & David K.',
    petDetails: 'Barnaby · 8-year-old Golden Retriever',
    serviceUsed: 'Senior Pet Care & In-House Diagnostics',
    outcomeSummary: 'Identified early joint stiffness and started a gentle mobility plan within one visit.',
    image: CLINIC_IMAGES.heroVetDog,
    imageAlt: 'Golden retriever smiling calmly during a veterinary checkup',
    platformLabel: 'Verified Clinic Client Feedback',
  },
  {
    id: 'story-milo',
    quote:
      'Milo had recurring skin flare-ups for nearly a year. Dr. Sharma checked a skin sample right away, walked us through a structured food trial without overwhelming us, and checked in two weeks later. His coat is soft again and he finally sleeps through the night without scratching.',
    ownerName: 'Priya M.',
    petDetails: 'Milo · 4-year-old Ginger Tabby',
    serviceUsed: 'Dermatology & Feline Medicine',
    outcomeSummary: 'Resolved chronic ear and coat itching through targeted cytology and nutrition care.',
    image: CLINIC_IMAGES.aboutCatCare,
    imageAlt: 'Relaxed ginger tabby cat resting peacefully on a linen mat',
    platformLabel: 'Verified Clinic Client Feedback',
  },
  {
    id: 'story-olive',
    quote:
      'Bringing home our first French bulldog puppy came with a hundred questions. The team gave us a clear vaccination calendar, realistic nutrition portions, and never rushed us out of the room. Every follow-up feels like visiting trusted family doctors.',
    ownerName: 'Marcus & Elena R.',
    petDetails: 'Olive · 5-month-old French Bulldog',
    serviceUsed: 'Puppy Vaccination & Nutrition Wellness',
    outcomeSummary: 'Completed primary immunisation series with calm, fear-free positive visits.',
    image: CLINIC_IMAGES.puppyCheckup,
    imageAlt: 'French bulldog puppy sitting attentively during a gentle wellness exam',
    platformLabel: 'Verified Clinic Client Feedback',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | 'Vaccinations'
    | 'Nutrition'
    | 'Dental Hygiene'
    | 'Senior Wellness'
    | 'Preventive Care'
    | 'Seasonal Care'
    | 'Grooming & Skin'
    | 'Pet Health';
  publishedDate: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  reviewerSlug: string;
  keyTakeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'complete-puppy-and-kitten-vaccination-roadmap',
    title: 'A Calm Guide to Puppy & Kitten Vaccination Schedules',
    category: 'Vaccinations',
    publishedDate: 'November 12, 2026',
    readTime: '5 min read',
    excerpt:
      'Understand why early boosters happen every three to four weeks, which vaccines are core versus lifestyle-based, and how to make first visits positive.',
    image: CLINIC_IMAGES.puppyCheckup,
    imageAlt: 'Young French bulldog puppy during a calm vaccination checkup',
    reviewerSlug: 'elena-vance',
    keyTakeaways: [
      'Maternal antibodies naturally fade between 6 and 16 weeks, which is why spaced boosters build reliable immunity.',
      'Core vaccines protect every dog or cat regardless of lifestyle; non-core vaccines depend on parks, travel, or boarding.',
      'Pair early appointments with soft treats and short calm greetings to prevent lifelong clinic anxiety.',
    ],
    sections: [
      {
        heading: 'Why Young Pets Need a Series of Boosters',
        paragraphs: [
          'Newborn puppies and kittens receive protective antibodies through their mother’s first milk. While helpful in early weeks, those maternal antibodies gradually fade at slightly different times for each animal—and while present, they can block a single vaccine from creating lasting protection.',
          'Spacing primary vaccines three to four weeks apart until 16 weeks of age ensures your pet builds strong, independent immunity as soon as maternal protection steps aside.',
        ],
      },
      {
        heading: 'Core vs. Lifestyle Protection',
        paragraphs: [
          'Core vaccines guard against widespread, serious illnesses such as rabies, distemper, parvovirus, and adenovirus in dogs, or panleukopenia, herpesvirus, and calicivirus in cats. Every pet benefits from core protection.',
          'Lifestyle vaccines—such as Bordetella for social dogs visiting grooming salons or leptospirosis for pets exploring damp woodland trails—are selected collaboratively based on where your pet actually spends time.',
        ],
      },
      {
        heading: 'Making the First Clinic Visit Positive',
        paragraphs: [
          'Bring your pet’s favourite small soft treats and avoid scheduling vaccines immediately after a stressful event. At Oakwood, we allow extra settling time so your puppy or kitten remembers gentle voices and warmth rather than rushing.',
        ],
      },
    ],
  },
  {
    slug: 'reading-dog-and-cat-nutrition-labels-clearly',
    title: 'How to Evaluate Dog & Cat Nutrition Beyond the Front of the Bag',
    category: 'Nutrition',
    publishedDate: 'November 4, 2026',
    readTime: '6 min read',
    excerpt:
      'Learn what nutritional adequacy statements, calorie density, and life-stage formulation really tell you about your pet’s daily bowl.',
    image: CLINIC_IMAGES.aboutCatCare,
    imageAlt: 'Healthy ginger cat relaxing with a veterinarian in a sunlit room',
    reviewerSlug: 'nia-sharma',
    keyTakeaways: [
      'Look for an AAFCO nutritional adequacy statement matching your pet’s exact life stage (growth vs. adult maintenance).',
      'Calorie density varies widely between diets—measuring by gram weight or verified kcal/cup prevents gradual weight gain.',
      'Keep treats under 10% of total daily calories to avoid unbalancing essential minerals.',
    ],
    sections: [
      {
        heading: 'Why Marketing Claims Can Mislead',
        paragraphs: [
          'Words like "holistic" or "gourmet" carry no clinical definition in pet nutrition. What matters most is complete, balanced bioavailability—meaning your pet’s body can actually absorb the protein, essential fatty acids, taurine, and micronutrients inside each meal.',
          'Always check the fine print on the side or back panel for a complete-and-balanced nutritional adequacy statement formulated for your pet’s specific life stage.',
        ],
      },
      {
        heading: 'Portion Precision & Body Condition',
        paragraphs: [
          'Feeding charts printed on pet food bags offer broad starting averages and frequently overestimate calories for indoor, neutered pets. Checking your pet’s rib cover and waist tuck monthly is far more reliable than guessing.',
          'When transitioning to a new diet, blend gradually over 7 to 10 days—starting with 25% new food—to keep gut flora settled.',
        ],
      },
    ],
  },
  {
    slug: 'subtle-signs-of-dental-discomfort-in-pets',
    title: 'Five Quiet Signs Your Pet Needs a Veterinary Dental Check',
    category: 'Dental Hygiene',
    publishedDate: 'October 26, 2026',
    readTime: '4 min read',
    excerpt:
      'Dogs and cats rarely stop eating when a tooth aches. Spot the subtle everyday clues of periodontal disease before pain escalates.',
    image: CLINIC_IMAGES.facilityConsult,
    imageAlt: 'Modern veterinary consultation room set up for oral health examinations',
    reviewerSlug: 'marcus-chen',
    keyTakeaways: [
      'Persistent "doggy breath" is an early indicator of bacterial plaque under the gumline—not a normal pet trait.',
      'Most dental pathology sits below the gums where only digital dental radiography can reveal root infections.',
      'Daily enzymatic brushing remains the single most effective home habit between professional cleanings.',
    ],
    sections: [
      {
        heading: 'Why Pets Hide Oral Pain',
        paragraphs: [
          'Instinct drives both dogs and cats to keep eating even with fractured teeth or deep gum inflammation. Instead of refusing meals outright, they often shift kibble to one side, gulp pieces whole, or suddenly prefer softer textures.',
        ],
      },
      {
        heading: 'What to Watch at Home',
        paragraphs: [
          'Noticeable odour, yellow-brown tartar along the back molars, a thin red line along the gum margin, pawing gently at the cheek, or reluctance to play tug are all signals worth an awake oral checkup.',
          'Early preventive scaling protects not only oral comfort but also reduces chronic bacterial strain on the heart, liver, and kidneys.',
        ],
      },
    ],
  },
  {
    slug: 'supporting-comfort-and-mobility-in-senior-dogs',
    title: 'Supporting Comfort, Mobility & Joy in Senior Dogs and Cats',
    category: 'Senior Wellness',
    publishedDate: 'October 18, 2026',
    readTime: '5 min read',
    excerpt:
      'Simple home adjustments, twice-yearly baseline bloodwork, and modern joint comfort therapies that help older companions thrive.',
    image: CLINIC_IMAGES.seniorLabrador,
    imageAlt: 'Senior chocolate labrador resting gently beside its pet parent',
    reviewerSlug: 'elena-vance',
    keyTakeaways: [
      'Schedule wellness exams every six months once dogs reach age 7 (5 for giant breeds) and cats reach age 8.',
      'Non-slip rugs, raised bowls, and gentle consistent walks protect ageing joints dramatically.',
      'Early blood pressure and kidney screening catch manageable shifts before noticeable symptoms appear.',
    ],
    sections: [
      {
        heading: 'Slowing Down Is Often Treatable Discomfort',
        paragraphs: [
          'Many loving owners assume stiffness after naps or hesitating at the bottom of the stairs is simply normal ageing. In reality, osteoarthritis and low-grade joint inflammation are remarkably common—and very responsive to modern multimodal care.',
        ],
      },
      {
        heading: 'Small Home Tweaks That Make a Daily Difference',
        paragraphs: [
          'Placing runners over slippery timber or tile floors, offering low-entry litter trays for senior cats, and maintaining a lean body weight reduce joint strain immediately. Combined with twice-yearly senior blood panels, these small steps add comfortable, engaged years together.',
        ],
      },
    ],
  },
  {
    slug: 'seasonal-allergies-skin-and-coat-hygiene',
    title: 'Seasonal Itching & Skin Hygiene: How to Soothe Sensitive Coats',
    category: 'Grooming & Skin',
    publishedDate: 'October 9, 2026',
    readTime: '5 min read',
    excerpt:
      'Why paws and ears flare up when pollen rises, and practical wiping, bathing, and veterinary cytology habits that restore calm skin.',
    image: CLINIC_IMAGES.heroVetDog,
    imageAlt: 'Golden retriever with a healthy glowing coat during a consultation',
    reviewerSlug: 'nia-sharma',
    keyTakeaways: [
      'Wiping paws and bellies with a damp cloth after outdoor walks removes surface pollen before pets lick it.',
      'Use pH-balanced veterinary shampoos rather than human products, which strip protective skin lipids.',
      'Recurring ear redness warrants microscopic cytology so the exact organism is treated properly.',
    ],
    sections: [
      {
        heading: 'Understanding Environmental Skin Flares',
        paragraphs: [
          'Unlike humans who sneeze during pollen season, allergic dogs and cats typically absorb environmental allergens through their skin barrier—leading to red paws, chin bumps, belly licking, or warm itchy ears.',
        ],
      },
      {
        heading: 'Gentle Preventive Grooming Habits',
        paragraphs: [
          'Regular brushing distributes natural oils and lets you catch burrs, ticks, or dry patches early. Keep ear canals dry after swimming or baths, and reach out early if scratching persists past 48 hours so minor irritation never turns into a secondary skin infection.',
        ],
      },
    ],
  },
  {
    slug: 'why-annual-preventive-checkups-matter-when-pets-seem-healthy',
    title: 'Why Preventive Check-Ups Matter Most When Your Pet Seems Healthy',
    category: 'Preventive Care',
    publishedDate: 'September 29, 2026',
    readTime: '4 min read',
    excerpt:
      'Baseline health metrics recorded during calm wellness visits allow veterinarians to spot subtle changes years earlier.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Modern in-house veterinary laboratory and imaging suite',
    reviewerSlug: 'marcus-chen',
    keyTakeaways: [
      'A healthy baseline blood panel defines what is truly normal for your individual pet.',
      'Heart murmurs, subtle weight trends, and early dental tartar are easiest to manage when caught silently.',
      'Preventive care consistently reduces both medical stress and unexpected emergency costs.',
    ],
    sections: [
      {
        heading: 'The Power of Individual Baselines',
        paragraphs: [
          'Reference laboratory ranges cover broad populations of animals. Recording your pet’s personal baseline chemistry, weight, and heart rhythm during healthy years helps your doctor detect even modest upward or downward shifts early.',
        ],
      },
      {
        heading: 'Calm Visits Build Lifelong Trust',
        paragraphs: [
          'When a pet only visits the clinic during illness or injury, every car ride feels frightening. Routine positive wellness visits keep the clinic familiar and calm.',
        ],
      },
    ],
  },
  {
    slug: 'seasonal-pet-safety-autumn-and-winter-checklist',
    title: 'Autumn & Winter Pet Safety: Paws, Plants & Cold-Weather Care',
    category: 'Seasonal Care',
    publishedDate: 'September 18, 2026',
    readTime: '4 min read',
    excerpt:
      'From de-icing salts and damp-weather joint stiffness to festive household hazards, prepare your home for cooler months.',
    image: CLINIC_IMAGES.facilityReception,
    imageAlt: 'Warm sunlit veterinary reception space designed for seasonal comfort',
    reviewerSlug: 'elena-vance',
    keyTakeaways: [
      'Rinse paws after walking on salted pavements to prevent dry cracking and stomach upset from licking.',
      'Keep holiday lilies (especially toxic to cats), grapes, raisins, xylitol, and dark chocolate strictly out of reach.',
      'Year-round flea and parasite prevention matters even in cooler months because indoor heating keeps life cycles active.',
    ],
    sections: [
      {
        heading: 'Protecting Paws and Joints in Damp Weather',
        paragraphs: [
          'Cooler mornings can amplify joint stiffness in older dogs, while wet pavement grit irritates delicate paw pads. Brief warm-up walks and towel-drying between toes keep winter outings safe and enjoyable.',
        ],
      },
      {
        heading: 'Common Seasonal Household Hazards',
        paragraphs: [
          'Antifreeze spills, scented essential oil diffusers around cats, and festive baked goods containing raisins or artificial sweeteners are among the most common autumn and winter urgent-care visits. Keeping our urgent-care phone number saved provides peace of mind.',
        ],
      },
    ],
  },
  {
    slug: 'common-pet-health-concerns-when-to-call-same-day',
    title: 'Common Pet Health Concerns: When to Monitor vs. Call Same-Day',
    category: 'Pet Health',
    publishedDate: 'September 5, 2026',
    readTime: '5 min read',
    excerpt:
      'A practical decision guide for pet parents navigating sudden tummy upsets, eye squinting, limping, or quiet lethargy.',
    image: CLINIC_IMAGES.facilityConsult,
    imageAlt: 'Veterinarian examining a small terrier gently on a padded exam table',
    reviewerSlug: 'marcus-chen',
    keyTakeaways: [
      'Eye squinting, urinary straining (especially in male cats), and breathing difficulty always warrant prompt veterinary assessment.',
      'Isolated mild soft stool in an otherwise bright adult dog can often be discussed by phone first.',
      'Never administer human painkillers such as ibuprofen or acetaminophen—they are severely toxic to pets.',
    ],
    sections: [
      {
        heading: 'Symptoms That Deserve Prompt Same-Day Care',
        paragraphs: [
          'Call us immediately if your pet shows laboured breathing, pale gums, repeated unproductive retching, inability to pass urine, sudden eye squinting, collapse, or suspected toxin exposure.',
        ],
      },
      {
        heading: 'Why Guessing With Human Medications Is Risky',
        paragraphs: [
          'Dogs and cats metabolise common household medications completely differently than humans. Even a single over-the-counter pain tablet can cause serious kidney or liver injury. Calling our clinical desk for guidance is always safer and faster.',
        ],
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  category: 'First Visits' | 'Preventive Care' | 'Diagnostics & Surgery' | 'Appointments & Urgent Care';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'First Visits',
    question: 'What should I bring to my pet’s first appointment at Oakwood Veterinary Studio?',
    answer:
      'Please bring any prior medical or vaccination records, a list of current foods and medications, and your pet’s favourite small treats if they have no dietary restrictions. Dogs should arrive on a secure lead, and cats travel most calmly in a sturdy carrier draped with a familiar light towel.',
  },
  {
    id: 'faq-2',
    category: 'First Visits',
    question: 'How do you help anxious dogs or shy cats feel comfortable?',
    answer:
      'We schedule generous 30-minute consultation windows, maintain separated waiting alcoves and a dog-free feline suite, use warm non-slip mats and calming pheromones, and move at your pet’s pace—including floor-level examinations whenever helpful.',
  },
  {
    id: 'faq-3',
    category: 'Preventive Care',
    question: 'How often should my adult dog or cat have a wellness examination?',
    answer:
      'Healthy adult pets benefit from a thorough annual physical examination and preventive review. Once dogs reach 7 years (or 5 years for giant breeds) and cats reach 8 years, we recommend twice-yearly senior wellness checks to spot subtle changes early.',
  },
  {
    id: 'faq-4',
    category: 'Preventive Care',
    question: 'Do indoor-only cats still need vaccinations and check-ups?',
    answer:
      'Yes. Indoor cats still benefit from core vaccines (including rabies where required and respiratory protection), dental exams, weight checks, and subtle organ monitoring—because cats instinctively hide early signs of discomfort remarkably well.',
  },
  {
    id: 'faq-5',
    category: 'Diagnostics & Surgery',
    question: 'How quickly will I receive in-house bloodwork and imaging results?',
    answer:
      'Our in-house hematology, organ chemistry, and urinalysis panels are typically ready within 20 minutes during your visit. Digital X-rays and point-of-care ultrasound findings are reviewed with you on-screen the same day; external reference lab panels usually return within 24–72 hours.',
  },
  {
    id: 'faq-6',
    category: 'Diagnostics & Surgery',
    question: 'How do you keep pets safe during dental or surgical anaesthesia?',
    answer:
      'Every anaesthetic patient receives a physical exam, recommended pre-anaesthetic blood screening, individualised medication dosing, active warming blankets, multimodal pain relief, and continuous dedicated veterinary nurse monitoring from induction through full awake recovery.',
  },
  {
    id: 'faq-7',
    category: 'Appointments & Urgent Care',
    question: 'Do you offer 24/7 emergency care?',
    answer:
      'We provide reserved same-day urgent veterinary consultations during our regular studio hours (Monday–Friday 8:00 AM – 7:00 PM, Saturday 9:00 AM – 5:00 PM). For overnight, Sunday, or critical ICU emergencies, we partner directly with Pacific Northwest 24-Hour Veterinary Emergency Hospital (+1 555-902-2400) and share full medical records seamlessly.',
  },
  {
    id: 'faq-8',
    category: 'Appointments & Urgent Care',
    question: 'Will I know estimated costs before diagnostics or treatments proceed?',
    answer:
      'Always. We provide a clear, itemised written treatment plan and discuss every option transparently before performing diagnostics, dental procedures, or surgery—with zero pressure and zero hidden fees.',
  },
];
