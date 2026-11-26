// Patient-education blog data for the Blogs page.
// Keep these field names aligned with the backend/API response.
// Supported content blocks: p, h2, h3, quote, tip, list.
// All articles are original patient-friendly educational drafts.
// Have clinical content reviewed by the hospital's doctor/dietitian before publishing.

const RAW_BLOGS = [
  {
    id: "1",
    slug: "carrot-benefits-nutrition-calories-vitamins-per-100g",
    featured: true,
    category: "Nutrition & Diet",
    title: "Carrot Benefits and Nutrition: Calories, Protein & Vitamins Per 100g",
    description:
      "Understand the nutrition in carrots, their potential health benefits, ways to include them in Indian meals and when certain patients should seek dietary advice.",
    image: "/images/blogs/v-carrot.webp",
    icon: "wellness",
    readTime: "7 min read",
    publishedAt: "2026-11-26",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "Carrots are an easy-to-find vegetable used in salads, sabzi, soups and many Indian dishes. They provide beta-carotene, dietary fibre and several vitamins while being relatively low in calories. They can be part of a balanced diet for most people, but no single food can prevent or cure a disease.",
      },
      { type: "h2", text: "Quick nutrition snapshot: raw carrot per 100g" },
      {
        type: "list",
        items: [
          "Energy: approximately 41 kcal",
          "Carbohydrates: approximately 9.6 g",
          "Dietary fibre: approximately 2.8 g",
          "Protein: approximately 0.9 g",
          "Total fat: approximately 0.2 g",
          "Vitamin A: approximately 835 mcg RAE, mainly from beta-carotene",
          "Vitamin C: approximately 5.9 mg",
          "Potassium: approximately 320 mg",
          "Vitamin K: approximately 13.2 mcg",
        ],
      },
      {
  type: "image",
  src: "/images/blogs/salad.jpg",
  alt: "Fresh carrot salad",
  caption: "A simple way to include carrots in everyday meals."
},
      {
        type: "p",
        text: "Values are approximate for raw carrots and can vary with variety, growing conditions, size and preparation. They are intended as a general nutrition guide, not as a personalised diet prescription.",
      },
      { type: "h2", text: "Potential health benefits of carrots" },
      { type: "h3", text: "1. Supports normal vision" },
      {
        type: "p",
        text: "Carrots contain beta-carotene, which the body can convert into vitamin A. Vitamin A is important for normal vision, particularly in low light, and for maintaining healthy surfaces of the eyes. Eating extra carrots will not correct every eyesight problem or remove the need for an eye examination.",
      },
      { type: "h3", text: "2. Adds fibre to your diet" },
      {
        type: "p",
        text: "The fibre in whole carrots adds bulk to stools and can support regular bowel movements as part of a fibre-rich diet. Increase fibre gradually and drink adequate fluids unless your doctor has advised a fluid restriction.",
      },
      { type: "h3", text: "3. Provides antioxidants" },
      {
        type: "p",
        text: "Beta-carotene and other plant compounds in carrots act as antioxidants. A varied diet containing different-coloured vegetables and fruits is a practical way to obtain a range of these nutrients.",
      },
      { type: "h3", text: "4. Can fit into a balanced eating plan" },
      {
        type: "p",
        text: "Whole carrots are relatively low in calories and can add colour, crunch and fibre to meals. They may be useful in a weight-management eating pattern when portions and the overall diet are considered.",
      },
      { type: "h2", text: "Raw carrot, cooked carrot or carrot juice?" },
      {
        type: "list",
        items: [
          "Raw carrot: convenient in salads and snacks; retains its natural fibre.",
          "Cooked carrot: easy to chew and use in sabzi, dal or soup. Cooking can make some carotenoids easier for the body to access.",
          "Carrot juice: contains nutrients but usually has much less fibre than the whole vegetable. Avoid adding extra sugar.",
        ],
      },
      { type: "h2", text: "Easy ways to include carrots in Indian meals" },
      {
        type: "list",
        items: [
          "Add grated carrot to a salad with cucumber, tomato and lemon.",
          "Mix chopped carrot into dal, khichdi or vegetable pulao.",
          "Prepare lightly cooked carrot sabzi with other seasonal vegetables.",
          "Add carrot to homemade soup without relying on cream or excess salt.",
        ],
      },
      { type: "h2", text: "Who may need individual dietary advice?" },
      {
        type: "p",
        text: "Most people can enjoy ordinary portions of carrots. People with advanced kidney disease or a prescribed potassium restriction should follow their renal diet plan. People taking warfarin should keep vitamin K intake reasonably consistent and should not make sudden major diet changes without discussing them with their clinician. People with diabetes may prefer whole carrots over large servings of juice because whole vegetables retain more fibre.",
      },
      {
        type: "tip",
        text: "A practical serving is a small bowl of carrot as part of a mixed meal. Your ideal portion depends on your total diet, medical conditions and any dietary restrictions given by your healthcare team.",
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "How much protein is present in 100g of carrot?" },
      {
        type: "p",
        text: "Raw carrot contains about 0.9g of protein per 100g, so it should not be counted as a major protein source. Include foods such as dal, beans, chana, milk, curd, eggs, fish, chicken, tofu or paneer according to your dietary preference.",
      },
      { type: "h3", text: "Are carrots suitable for people with diabetes?" },
      {
        type: "p",
        text: "Whole carrots can generally fit into a diabetes-friendly meal plan. Portion size and the overall meal matter. Unsweetened whole vegetables are usually a better everyday choice than large glasses of juice.",
      },
      { type: "h3", text: "Do carrots improve eyesight?" },
      {
        type: "p",
        text: "Vitamin A is essential for normal vision, and carrots provide beta-carotene. However, eating carrots does not correct refractive errors such as short-sightedness or replace prescribed glasses and eye care.",
      },
      {
        type: "tip",
        text: "This article is for general education and does not replace advice from your doctor or registered dietitian. If you have a medical condition or a prescribed diet, ask your care team about suitable portions.",
      },
    ],
  },
  {
    id: "2",
    slug: "understanding-blood-pressure-readings",
    featured: false,
    category: "Heart Health",
    title: "Understanding Blood Pressure Readings: What Do the Numbers Mean?",
    description:
      "Learn what systolic and diastolic blood pressure mean, how to measure BP correctly at home and when to seek medical help.",
    image: "/images/blogs/blood-pressure.webp",
    icon: "heart",
    readTime: "6 min read",
    publishedAt: "2026-11-20",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "Blood pressure is the force of blood pushing against the walls of your arteries. It is recorded as two numbers, for example 120/80 mmHg. High blood pressure often has no obvious symptoms, so measuring it is important even when you feel well.",
      },
      { type: "h2", text: "What do the two numbers mean?" },
      {
        type: "list",
        items: [
          "Systolic pressure (top number): pressure in the arteries when the heart contracts.",
          "Diastolic pressure (bottom number): pressure in the arteries when the heart relaxes between beats.",
          "mmHg: the unit used to record blood pressure.",
        ],
      },
      { type: "h2", text: "How to check blood pressure at home" },
      {
        type: "list",
        items: [
          "Avoid smoking, caffeine and exercise for at least 30 minutes before the reading.",
          "Empty your bladder and sit quietly for around five minutes.",
          "Sit with your back supported, feet flat on the floor and legs uncrossed.",
          "Use a correctly sized cuff on a bare upper arm; support the arm at heart level.",
          "Take two readings about one minute apart and record both.",
        ],
      },
      { type: "h2", text: "What can affect a BP reading?" },
      {
        type: "p",
        text: "Stress, pain, recent activity, caffeine, smoking, a full bladder, talking during measurement and an incorrectly fitted cuff can affect the result. A single reading does not usually establish a diagnosis; your clinician may review repeated readings and your overall health.",
      },
      { type: "h2", text: "Daily habits that support healthy blood pressure" },
      {
        type: "list",
        items: [
          "Limit excess salt and reduce frequent consumption of highly salted packaged foods.",
          "Eat a varied diet with vegetables, fruits, pulses and whole grains.",
          "Be physically active regularly, as advised for your health.",
          "Avoid tobacco and limit or avoid alcohol.",
          "Aim for a healthy weight and a regular sleep routine.",
          "Take prescribed medicines as directed; do not stop them because one reading is normal.",
        ],
      },
      { type: "h2", text: "When should you seek medical help?" },
      {
        type: "p",
        text: "Discuss repeatedly high readings with your doctor, even if you feel normal. If a reading is above 180 systolic and/or 120 diastolic, wait at least one minute and measure again. If it remains very high, contact a healthcare professional urgently. If very high BP occurs with chest pain, breathlessness, weakness, numbness, vision changes, confusion or difficulty speaking, seek emergency care immediately.",
      },
      {
        type: "tip",
        text: "Maintain a BP diary with the date, time, readings and medicines taken. Bring it to your appointment so your doctor can review the pattern.",
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Can high blood pressure occur without symptoms?" },
      {
        type: "p",
        text: "Yes. Many people with hypertension feel completely well. Regular measurement is the reliable way to identify it.",
      },
      { type: "h3", text: "Should I change my medicine if my BP becomes normal?" },
      {
        type: "p",
        text: "No. A normal reading may mean your treatment is working. Change or stop medicines only after speaking with the prescribing clinician.",
      },
    ],
  },
  {
    id: "3",
    slug: "diabetes-friendly-indian-meal-planning",
    featured: false,
    category: "Diabetes Care",
    title: "Diabetes-Friendly Indian Meal Planning: A Simple Plate Guide",
    description:
      "A practical guide to balancing vegetables, protein and carbohydrates in everyday Indian meals while keeping portions in mind.",
    image: "/images/blogs/diabetes-food.webp",
    icon: "wellness",
    readTime: "6 min read",
    publishedAt: "2026-11-14",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "Living with diabetes does not mean you must stop eating familiar Indian foods. The aim is to plan balanced meals, pay attention to portions and follow a routine that works with your medicines, activity and blood glucose targets.",
      },
      { type: "h2", text: "Build a balanced plate" },
      {
        type: "list",
        items: [
          "Half the plate: non-starchy vegetables such as लौकी, bhindi, beans, cabbage, cauliflower, cucumber or leafy greens.",
          "One quarter: protein foods such as dal, chana, rajma, eggs, fish, chicken, tofu or paneer.",
          "One quarter: carbohydrate foods such as roti, rice, millets or other grains, in a portion suited to your plan.",
          "Choose water or an unsweetened drink instead of sugary beverages.",
        ],
      },
      { type: "h2", text: "Understand carbohydrate portions" },
      {
        type: "p",
        text: "Roti, rice, poha, idli, bread, fruit, milk and many snacks contain carbohydrates. They can raise blood glucose, but they do not all need to be avoided. Your dietitian can help set portions based on your glucose readings, medicines, appetite and daily activity.",
      },
      { type: "h2", text: "Practical meal ideas" },
      {
        type: "list",
        items: [
          "Breakfast: vegetable dalia, besan chilla with curd, or eggs with a measured portion of whole-grain toast.",
          "Lunch: roti or a measured rice portion with dal, sabzi and salad.",
          "Snack: a whole fruit in an appropriate portion, unsalted nuts or plain curd.",
          "Dinner: vegetables with a protein source and a suitable portion of roti or another grain.",
        ],
      },
      { type: "h2", text: "Habits that can make glucose management easier" },
      {
        type: "list",
        items: [
          "Avoid regularly skipping meals, especially if you use insulin or medicines that can cause low blood sugar.",
          "Prefer whole fruit over fruit juice.",
          "Check food labels for added sugar, total carbohydrates and serving size.",
          "Take medicines as prescribed and monitor glucose as advised.",
          "Combine regular activity with adequate sleep.",
        ],
      },
      { type: "h2", text: "Recognise low blood sugar" },
      {
        type: "p",
        text: "Shaking, sweating, sudden hunger, palpitations, dizziness or confusion can be signs of low blood glucose. Follow the treatment plan provided by your diabetes team. Severe confusion, seizure or unconsciousness is an emergency; do not give food or drink by mouth to someone who is unconscious.",
      },
      {
        type: "tip",
        text: "There is no single meal plan for everyone with diabetes. Kidney disease, pregnancy, medicines, work schedule and glucose patterns can change your nutrition needs. Ask your doctor or dietitian for an individual plan.",
      },
    ],
  },
  {
    id: "4",
    slug: "fever-in-adults-home-care-and-warning-signs",
    featured: false,
    category: "Patient Care",
    title: "Fever in Adults: Home Care, Monitoring and Warning Signs",
    description:
      "Know how to monitor fever, stay hydrated, use medicines safely and recognise symptoms that need urgent medical assessment.",
    image: "/images/blogs/fever-care.webp",
    icon: "care",
    readTime: "5 min read",
    publishedAt: "2026-11-08",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "Fever is a rise in body temperature and is often part of the body's response to an infection. The cause may be mild or may need medical treatment. Temperature alone does not tell you how serious an illness is; age, symptoms and medical history also matter.",
      },
      { type: "h2", text: "How to monitor a fever" },
      {
        type: "list",
        items: [
          "Use a digital thermometer and follow its instructions.",
          "Record the temperature, time and method of measurement.",
          "Note other symptoms such as cough, sore throat, rash, vomiting, diarrhoea or pain.",
          "Keep track of fluid intake and urine output, especially in older adults.",
        ],
      },
      { type: "h2", text: "What you can do at home" },
      {
        type: "list",
        items: [
          "Rest and drink fluids regularly, unless you have been advised to restrict fluids.",
          "Wear comfortable, light clothing and keep the room comfortably ventilated.",
          "Eat light meals as tolerated.",
          "Use fever medicines only according to the label or a clinician's advice.",
          "Do not start antibiotics without a medical prescription.",
        ],
      },
      { type: "h2", text: "When should you contact a doctor?" },
      {
        type: "p",
        text: "Seek medical advice if fever is persistent, worsening, repeatedly returning, or accompanied by concerning symptoms. Contact a clinician earlier if the person is pregnant, elderly, immunocompromised, has a significant chronic illness, or is receiving cancer treatment.",
      },
      { type: "h2", text: "Warning signs that need urgent care" },
      {
        type: "list",
        items: [
          "Difficulty breathing, chest pain or bluish lips.",
          "New confusion, unusual drowsiness, fainting or a seizure.",
          "Severe headache with a stiff neck or sensitivity to light.",
          "A rash that does not fade when pressed, or rapidly worsening symptoms.",
          "Signs of dehydration such as very little urine, inability to keep fluids down or severe dizziness.",
        ],
      },
      {
        type: "tip",
        text: "Do not give aspirin to children or teenagers with a fever unless specifically directed by a specialist. For an infant younger than three months with a temperature of 38°C or higher, seek urgent medical assessment.",
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Does every fever need antibiotics?" },
      {
        type: "p",
        text: "No. Many fevers are caused by viral infections, for which antibiotics do not work. A clinician decides whether tests or antibiotics are needed after assessing the person.",
      },
      { type: "h3", text: "Should I take a cold bath to reduce fever?" },
      {
        type: "p",
        text: "Avoid ice-cold baths or alcohol rubs. They can cause discomfort or shivering. Use comfortable clothing and follow medical advice about fever relief.",
      },
    ],
  },
  {
    id: "5",
    slug: "heart-attack-warning-signs-and-emergency-response",
    featured: false,
    category: "Heart Health",
    title: "Heart Attack Warning Signs: What to Do in an Emergency",
    description:
      "Recognise common and less typical heart attack symptoms and learn why seeking emergency help quickly matters.",
    image: "/images/blogs/heart-attack-awareness.webp",
    icon: "heart",
    readTime: "6 min read",
    publishedAt: "2026-11-02",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "A heart attack happens when blood flow to part of the heart muscle is severely reduced or blocked. It is a medical emergency. Symptoms can be sudden and intense, but they may also begin slowly or feel mild.",
      },
      { type: "h2", text: "Common warning signs" },
      {
        type: "list",
        items: [
          "Pressure, tightness, heaviness, squeezing or pain in the centre of the chest.",
          "Pain or discomfort spreading to one or both arms, the back, neck, jaw or upper stomach.",
          "Shortness of breath, with or without chest discomfort.",
          "Cold sweating, nausea, light-headedness or unusual weakness.",
        ],
      },
      {
        type: "p",
        text: "Some people, including older adults and people with diabetes, may have less typical symptoms such as breathlessness, unusual tiredness, nausea or discomfort without obvious chest pain. Symptoms differ from person to person.",
      },
      { type: "h2", text: "What should you do?" },
      {
        type: "list",
        items: [
          "Call your local emergency medical service immediately; in India, dial 112 for emergency assistance.",
          "Do not drive yourself to the hospital if an ambulance is available.",
          "Stop activity and sit or rest while waiting for help.",
          "Follow instructions from the emergency operator or medical team.",
          "Do not delay care to try home remedies or wait for symptoms to disappear.",
        ],
      },
      { type: "h2", text: "Who may have a higher risk?" },
      {
        type: "p",
        text: "Risk can be influenced by high blood pressure, diabetes, high cholesterol, tobacco use, physical inactivity, certain family histories and age. Having one or more risk factors does not mean a heart attack will definitely occur, but it is a reason to discuss prevention with your doctor.",
      },
      { type: "h2", text: "How can you reduce cardiovascular risk?" },
      {
        type: "list",
        items: [
          "Attend recommended health checks and manage BP, blood glucose and cholesterol.",
          "Avoid tobacco in all forms.",
          "Choose a balanced diet and limit excess salt and highly processed foods.",
          "Build regular physical activity into your routine, with medical guidance if needed.",
          "Take prescribed medicines consistently and attend follow-up appointments.",
        ],
      },
      {
        type: "tip",
        text: "If you think someone may be having a heart attack, treat it as an emergency even if you are unsure. Quick medical assessment can save heart muscle and lives.",
      },
    ],
  },
  {
    id: "6",
    slug: "how-to-understand-your-blood-test-report",
    featured: false,
    category: "Diagnostics",
    title: "How to Understand Your Blood Test Report",
    description:
      "A patient-friendly introduction to reference ranges, common blood test terms and the questions to ask your doctor.",
    image: "/images/blogs/blood-test-report.webp",
    icon: "diagnostics",
    readTime: "6 min read",
    publishedAt: "2026-10-26",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "A laboratory report can contain unfamiliar terms, numbers and reference ranges. A result marked high or low does not automatically mean you have a disease. Your doctor interprets the report alongside your symptoms, examination, medicines and medical history.",
      },
      { type: "h2", text: "What is a reference range?" },
      {
        type: "p",
        text: "A reference range is a guide based on results from a particular population and laboratory method. Ranges can differ between laboratories and may vary with age, sex, pregnancy and other factors. A healthy person can sometimes have a result outside the range, while a result inside the range does not rule out every condition.",
      },
      { type: "h2", text: "Common tests you may see" },
      {
        type: "list",
        items: [
          "CBC (Complete Blood Count): measures components such as haemoglobin, red blood cells, white blood cells and platelets.",
          "Blood glucose or HbA1c: helps assess current or average blood glucose over time.",
          "Lipid profile: measures cholesterol and triglycerides to help assess cardiovascular risk.",
          "Kidney function tests: may include creatinine and estimated glomerular filtration rate (eGFR).",
          "Liver function tests: may include enzymes and proteins that help assess liver health.",
          "Thyroid tests: TSH and sometimes T3/T4 help assess thyroid function.",
        ],
      },
      { type: "h2", text: "Why preparation instructions matter" },
      {
        type: "p",
        text: "Some tests require fasting or specific timing, while many do not. Medicines, supplements, recent exercise, food and hydration can affect selected results. Follow the laboratory's instructions and tell the clinician about medicines and supplements; do not stop prescribed treatment on your own.",
      },
      { type: "h2", text: "Questions to ask your doctor" },
      {
        type: "list",
        items: [
          "What was this test intended to check?",
          "Which results need attention, and how important are they?",
          "Could my medicines, recent illness or food intake have affected the result?",
          "Do I need a repeat test or any additional investigation?",
          "What changes or treatment do you recommend, and when should I follow up?",
        ],
      },
      {
        type: "tip",
        text: "Keep previous reports and compare results only when the test method, units and laboratory context are understood. Avoid diagnosing yourself from a single flagged value.",
      },
    ],
  },
  {
    id: "7",
    slug: "ct-scan-and-mri-preparation-guide",
    featured: false,
    category: "Diagnostics",
    title: "CT Scan and MRI: How to Prepare for Your Imaging Test",
    description:
      "Know the basic differences between CT and MRI scans, what information to share and how to prepare safely for your appointment.",
    image: "/images/blogs/ct-mri-scan.webp",
    icon: "diagnostics",
    readTime: "6 min read",
    publishedAt: "2026-10-18",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "CT and MRI scans create detailed images that help doctors investigate symptoms and plan treatment. The right test depends on the body part, the clinical question and your medical history. Your doctor or imaging team will explain the test requested for you.",
      },
      { type: "h2", text: "CT scan and MRI: the basic difference" },
      {
        type: "list",
        items: [
          "CT scan: uses X-rays to create cross-sectional images. It is often quick and may be used to assess injuries, bones, lungs and many internal conditions.",
          "MRI: uses a strong magnetic field and radio waves, not ionising radiation. It is useful for detailed images of many soft tissues, joints, the brain and spine.",
        ],
      },
      { type: "h2", text: "Before your appointment" },
      {
        type: "list",
        items: [
          "Follow the exact instructions given by the imaging centre; fasting is required for some, but not all, scans.",
          "Tell the team if you are pregnant, may be pregnant or are breastfeeding.",
          "Share information about kidney problems, allergies or a previous reaction to contrast material.",
          "Bring previous scans, reports, prescriptions and your referral if available.",
          "Ask whether you should take your regular medicines as usual.",
        ],
      },
      { type: "h2", text: "Important MRI safety information" },
      {
        type: "p",
        text: "MRI uses a powerful magnet. Tell the imaging team about pacemakers, cochlear implants, aneurysm clips, metal fragments, implanted pumps, prior surgeries or any metal in your body. Do not enter the MRI room until staff have completed the safety screening.",
      },
      { type: "h2", text: "If contrast material is planned" },
      {
        type: "p",
        text: "Some CT and MRI examinations use contrast material to make certain structures easier to see. Inform the team about kidney disease, allergies and previous contrast reactions. The team will decide whether any blood tests or additional precautions are needed.",
      },
      { type: "h2", text: "During and after the scan" },
      {
        type: "p",
        text: "You may need to lie still for several minutes. MRI machines can be noisy, and staff can explain how they will communicate with you. After contrast, follow the team's instructions and tell them promptly if you feel unwell.",
      },
      {
        type: "tip",
        text: "Never hide an implant, pregnancy possibility or previous contrast reaction. Sharing accurate information helps the imaging team choose the safest approach.",
      },
    ],
  },
  {
    id: "8",
    slug: "prepare-for-your-doctor-consultation",
    featured: false,
    category: "Patient Care",
    title: "How to Prepare for Your Doctor Consultation",
    description:
      "A simple checklist to help you organise symptoms, medicines, previous reports and questions before meeting your doctor.",
    image: "/images/blogs/doctor-consultation.webp",
    icon: "care",
    readTime: "4 min read",
    publishedAt: "2026-10-10",
    author: "Golden Heart Hospital",
    authorRole: "Patient Education Team",
    content: [
      {
        type: "p",
        text: "A little preparation can help you make better use of your consultation. It can also help your doctor understand what has changed, what you have already tried and what matters most to you.",
      },
      { type: "h2", text: "Before you visit" },
      {
        type: "list",
        items: [
          "Write down your symptoms, when they started, how often they occur and what makes them better or worse.",
          "Prepare a list of all medicines, supplements and allergies.",
          "Bring previous prescriptions, test reports, scans and discharge summaries.",
          "Mention existing medical conditions and relevant family history.",
          "Carry your health documents and identification required by the hospital.",
        ],
      },
      { type: "h2", text: "Questions you can ask" },
      {
        type: "list",
        items: [
          "What could be causing my symptoms?",
          "Do I need tests, and what will they help identify?",
          "What are my treatment options and their possible side effects?",
          "How should I take my medicines?",
          "Which symptoms mean I should seek urgent help?",
          "When should I return for follow-up?",
        ],
      },
      { type: "h2", text: "During the consultation" },
      {
        type: "p",
        text: "Describe your concerns honestly, including symptoms that may feel embarrassing. Tell the doctor if you have difficulty following a treatment plan because of cost, timing or side effects. Ask for an explanation in simpler language if something is unclear.",
      },
      { type: "h2", text: "Before you leave" },
      {
        type: "list",
        items: [
          "Confirm the medicine name, dose, timing and duration.",
          "Understand whether you need fasting or other preparation for tests.",
          "Check the follow-up date and whom to contact if symptoms worsen.",
          "Make sure you understand the next step in your care.",
        ],
      },
      {
        type: "tip",
        text: "If you are helping a family member, ask the patient what they are comfortable sharing and involve them in decisions wherever possible.",
      },
    ],
  },
];

const formatDate = (iso) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

export const BLOGS = RAW_BLOGS.map((b) => ({
  ...b,
  dateLabel: b.dateLabel ?? formatDate(b.publishedAt),
}));
