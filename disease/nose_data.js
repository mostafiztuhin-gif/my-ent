/* ---------------- DISEASE CONTENT (structured). Only CSOM filled in as a working example. ---------------- */
// সিঙ্গেল ইমেজ এবং মাল্টিপল ইমেজ  এর কোড//
//image: "images/xyz.jpg",
//imageCaption: "...",

//images: [
//  { src: "images/xyz1.jpg", caption: "..." },
//  { src: "images/xyz2.jpg", caption: "..." }
//]
//---------------------------//


var entData = window.entData || {};
entData.Nose = [
  { chapter: "Nose & para nasal sinus diseases", diseases: ["Rhinitis", "Allergic & Vasomotor Rhinitis", "Atrophic Rhinitis", "Nasal Polyp", "Ethmoidal Polyp & Antrochoanal Polyp", "Rhinosporidiosis", "Sinusitis", "Epistaxis"] },
  { chapter: "Nasal septal diseases ", diseases: [ "DNS", "Septal perforation", "Septal hematoma", "Septal abscess", "Nasal synechia", "Fracture Nasal bones and Septum"] }
];
window.entData = entData;

var entCatMeta = window.entCatMeta || {};
entCatMeta.Nose = { sub: "2 chapters" };
window.entCatMeta = entCatMeta;

var entDiseaseContent = window.entDiseaseContent || {};
Object.assign(entDiseaseContent, {

"Rhinitis": {
disease:"Rhinitis",
definition:"<b>Rhinitis</b> is defined as inflammation of the nasal mucosal lining characterized by one or more of the following symptoms: nasal congestion, rhinorrhoea, sneezing and nasal itching.",
anatomy:"Nasal Cavity::: The nasal cavity is lined predominantly by respiratory mucosa consisting of pseudostratified ciliated columnar epithelium with goblet cells.<br>Mucociliary Function::: Cilia and mucus help filter, humidify and clear inhaled particles and microorganisms.<br>Vascular Supply::: The rich vascular supply of the nasal mucosa, particularly the turbinates, contributes to regulation of nasal airway resistance and mucosal congestion.",
classification:[
"According to Severity  & Duration:::",
"Acute Rhinitis:: Usually lasts 7 days to ≤4 weeks.",
"Subacute Rhinitis:: Lasts 4–12 weeks.",
"Recurrent Acute Rhinitis:: ≥4 episodes per year.",
"Chronic Rhinitis:: Symptoms persist for ≥12 weeks.",
"According to Infection:::",
"Infected Rhinitis:: <br>🔹Viral rhinitis  <br>🔹Bacterial rhinitis.",
"Non-infected Rhinitis::<br>🔹Allergic rhinitis<br>🔹Non allergic rhinitis - Vasomotor rhinitis",
"Other forms of non-allergic rhinitis:::🔹Drug-induced rhinitis:: e.g. neostigmine. Contraceptive pills.<br>🔹Rhinitis of pregnancy:: Due to hormonal changes. <br>🔹Honeymoon rhinitis::<br>🔹Emotional rhinitis:: due to several emotional stimuli.<br>🔹Rhinitis due to hypothyroidism:: Predominance of parasympathetic activity.<br>🔹Non air-flow rhinitis:: Seen in patients of laryngoectomy and tracheostomy.",
],
factors:[
"Previous or recurrent nasal infection.",
"Chronic sinusitis.",
"Chronic irritation by dust, smoke or cigarette smoking.",
"Nasal obstruction.",
"Allergen exposure.",
"Environmental irritants.",
"Vasomotor or autonomic nasal hyperreactivity.",
"Endocrine or metabolic factors.",
"Prolonged use of topical nasal decongestants."
],
causes:[
"Viral::: 🔹Rhinovirus - commonest cause. <br> 🔹Adenovirus<br>🔹Influenza virus, <br>🔹Parainfluenza virus, <br>🔹Coronavirus and <br>🔹Respiratory syncytial virus.",
"Bacterial::: 🔹Streptococcus, <br>🔹Pneumococcus.<br>🔹Staphylococcus.",
"Specific Infective Causes::: 🔹Treponema pallidum; 🔹Mycobacterium tuberculosis; 🔹Mycobacterium leprae; 🔹Rhinosporidium seeberi;<br>🔹Klebsiella rhinoscleromatis;",
"Irritative::: 🔹Dust, <br>🔹Smoke <br> 🔹Irritating gases such as ammonia, formalin and acid fumes.",
"Allergic::: 🔹Inhalant allergens - pollens, mould spores, house-dust mites and animal allergens.",
"Non-allergic::: 🔹Physical,<br> 🔹Environmental, <br>🔹Hormonal, <br>🔹Drug-related <br>🔹Neurovascular factors.",
],
pathology:[
"Common pathogenesis:::", 
"Infective/Non infective causes  of the nasal mucosa produces",
"FLOW_ARROW", 
"Acute generalized hyperaemia of nasal mucosa",
"FLOW_ARROW",
"Mucosal oedema",
"FLOW_ARROW",
"Engorgement of the secretory gland and goblet cells",
"FLOW_ARROW",
"Increased secretion from glands and goblet cells.",
"Pathogenesis of Specific rhinitis:::",
"Hypertrophic Rhinitis::<br>Persistent inflammation produces thickening of the mucosa, submucosa, seromucinous glands, periosteum and underlying bone due to recurrent nasal infections or chronic irritation of nasal mucosa.",
"Atrophic Rhinitis:: <br>Atrophy of nasal mucosa and turbinate bones occurs with squamous metaplasia, atrophy of seromucinous glands and vascular changes.",
"Allergic Rhinitis:: <br>IgE-mediated inflammation produces mast-cell mediator release followed by an early and late inflammatory response.",
"Vasomotor Rhinitis:: <br>Abnormal neurovascular regulation produces vasodilatation, turbinate engorgement and excessive glandular secretion."
],
symptoms:[
"Nasal congestion or obstruction.",
"Rhinorrhoea.",
"Sneezing.",
"Nasal itching.",
"Postnasal discharge.",
"Headache or heaviness of head may occur.",
"Reduced sense of smell may occur.",
"Acute Infectious Rhinitis::: Low-grade fever and general constitutional symptoms may occur.",
"Allergic Rhinitis::: Paroxysmal sneezing, watery rhinorrhoea, nasal itching and nasal obstruction.",
"Vasomotor Rhinitis::: Paroxysmal sneezing, profuse watery rhinorrhoea and nasal obstruction."
],
signs:[
"Congested or oedematous nasal mucosa.",
"Nasal discharge may be watery, mucoid or mucopurulent depending on the cause.",
"Hypertrophy of the turbinates may occur in chronic rhinitis.",
"Acute Viral Rhinitis::: Generalized hyperaemia and oedema of the nasal mucosa.",
"Chronic Simple Rhinitis::: Swollen turbinates that pit on pressure and shrink with a vasoconstrictor.",
"Hypertrophic Rhinitis::: Turbinates are enlarged, firm and do not pit easily; they show little response to vasoconstrictors.",
"Allergic Rhinitis::: Pale oedematous mucosa with thin watery or mucoid discharge."
],
investigations:[
"Clinical Assessment::: Detailed history and examination are <b>sufficient</b> for most uncomplicated cases.",
"Anterior Rhinoscopy::: Assesses mucosal colour, oedema, discharge, crusting and turbinate changes.",
"Nasal Endoscopy::: Useful in persistent, unilateral, severe or atypical disease.",
"Allergy Testing::: Skin-prick testing or serum-specific IgE when allergic rhinitis is suspected.",
"Nasal Smear::: May demonstrate eosinophils in allergic rhinitis.",
"CT PNS:: <br>Not routinely required for uncomplicated rhinitis; useful when chronic rhinosinusitis, structural disease or another sinonasal pathology is suspected.",
"Microbiological Testing:: <br>Reserved for selected cases of suspected specific or unusual infection."
],
treatment:{
conservative:[
"Treatment of the underlying cause.",
"Saline nasal irrigation.",
"Intranasal corticosteroids when indicated.",
"Intranasal or oral antihistamines when indicated.",
"Short-term topical nasal decongestants when appropriate.",
"Avoidance of relevant allergens and irritants.",
"Acute Viral Rhinitis::: Adequate fluids, analgesics and symptomatic treatment.",
"Bacterial Rhinitis::: Appropriate antibiotic therapy when bacterial infection is clinically established or strongly suspected.",
"Chronic Simple Rhinitis::: Treatment of predisposing factors and saline nasal irrigation.",
"Rhinitis Medicamentosa::: Withdrawal of topical nasal decongestants with appropriate medical treatment."
],
surgical:[
"Surgery is <b>not routinely required</b> for uncomplicated rhinitis.",
"Turbinoplasty / Turbinate Reduction::: May be considered for persistent turbinate-related nasal obstruction despite appropriate medical treatment.",
"<b>Turbinate reduction</b> may be done by<br>🔹Liner cauterisation. <br>🔹Submucosal diathermy.<br>🔹Cryosurgery of turbinates.<br>🔹Partial or total turbinectomy.<br>🔹Submucous resection of turbinates bone.<br> 🔹Laser.",
]
},
advice:[
"Avoid cigarette smoke, dust and other known nasal irritants.",
"Avoid identified allergens when relevant.",
"Use saline nasal irrigation when appropriate.",
"Avoid prolonged unsupervised use of topical nasal decongestants.",
],
complications:[
"Common::: Persistent nasal obstruction and impaired quality of life.",
"Sinonasal::: Rhinosinusitis may occur, particularly with persistent nasal inflammation.",
"Ear::: Eustachian tube dysfunction or otitis media may occur in some patients.",
"Lower Respiratory Tract::: Cough and lower respiratory tract complications may occur with some infectious forms.",
"Allergic Rhinitis::: Nasal polyps, recurrent sinusitis, serous otitis media and bronchial asthma may be associated."
],
differentialDiagnosis:[
"Rhinosinusitis.",
"Deviated nasal septum.",
"Inferior turbinate hypertrophy.",
"Nasal polyp.",
"Foreign body.",
"Rhinosporidiosis.",
"Sinonasal tumour.",
"CSF rhinorrhoea in persistent unilateral watery nasal discharge."
],
vivaQuestions:[
"What is rhinitis?",
"What are the symptoms of rhinitis?",
"Classify rhinitis according to duration.",
"Classify rhinitis according to infection and allergy.",
"What is the commonest cause of acute viral rhinitis?",
"What are the common causes of chronic rhinitis?",
"What is the difference between chronic simple and hypertrophic rhinitis?",
"What are the important investigations in rhinitis?",
"What are the common complications of rhinitis?",
"When is surgery indicated in rhinitis?"
],
// Rhinitis
seq: [
`A 22-year-old man presents with nasal obstruction, sneezing, watery nasal discharge, sore throat and low-grade fever for 2 days. Several of his family members have similar complaints.
a) What is your diagnosis?
b) Name the causative agent and mode of transmission.
c) Describe the stages of this disease.
d) Write down the management and complications.`
],

saq: [
`Rhinitis:
a) Classify rhinitis.
b) Mention 4 complications of acute rhinitis (acute coryza).`
],

mcq: [
  {
    q: "Acute rhinitis (acute coryza)",
    options: [
      { text: "Rhinovirus is the commonest causative agent", answer: true },
      { text: "Stage of watery discharge is followed by stage of mucopurulent discharge", answer: true },
      { text: "Antibiotics are routinely required", answer: false },
      { text: "Prolonged use of topical nasal decongestants can cause rhinitis medicamentosa", answer: true },
      { text: "It is transmitted mainly by the faeco-oral route", answer: false }
    ],
    explanation: "Acute coryza:: caused mainly by rhinoviruses and spread by droplets. It is self-limiting, so treatment is symptomatic. Antibiotics are needed only for secondary bacterial infection. Prolonged topical decongestants cause rhinitis medicamentosa."
  }
],

sba: [
  {
    q: "Commonest causative agent of acute coryza (common cold) is",
    options: ["Streptococcus pneumoniae", "Rhinovirus", "Influenza virus", "Staphylococcus aureus"],
    answer: 1,
    explanation: "Rhinovirus:: is responsible for most cases of the common cold. Bacteria cause secondary infection."
  }
],

},

"Allergic & Vasomotor Rhinitis": {
disease:"Allergic Rhinitis & Vasomotor Rhinitis",
definition:"<b>Allergic Rhinitis</b>: IgE-mediated inflammation of the nasal mucosa following exposure to an allergen, characterized by sneezing, nasal itching, rhinorrhoea and nasal obstruction.<br><b>Vasomotor Rhinitis</b>: A form of non-allergic rhinitis caused by abnormal neurovascular regulation of the nasal mucosa, producing nasal obstruction and/or rhinorrhoea without an identifiable allergic cause.",
anatomy:"Nasal Cavity::: The nasal cavity is lined predominantly by <b>pseudostratified ciliated columnar</b> respiratory epithelium with goblet cells.<br>Turbinates::: The inferior and middle turbinates contain a <b>rich vascular network</b> that contributes to regulation of nasal airway resistance.<br>Mucociliary Function::: Cilia and mucus help <b>filter, humidify and clear inhaled particles and microorganisms.</b><br>Vascular & Glandular Response::: Vasodilatation and increased <b>glandular secretion</b> contribute to nasal congestion and rhinorrhoea.",
classification:[
"Allergic Rhinitis:::",
"According to duration::<br> 🔹Intermittent allergic rhinitis<br>🔹Persistent allergic rhinitis",
"Clinically::<br>🔹<u>Seasonal allergic rhinitis</u> - Symptoms appear in or around a particular season. <br>🔹<u>Perennial allergic rhinitis</u> - Symptoms are present throughout the year.",
"According to clinical allergic response:::",
"Acute or early phase::  Within 5-30 min. Due to release of vasoactive amines like histamine.",
"Late or delayed phase:: 2-8 hours after exposure to allergen without additional exposure. Due to infiltration of inflammatory cells eosinophils, neutrophils, basophil, monocytes and CD4+ T cells at the site of antigen deposition. ",
"Vasomotor Rhinitis:::🔹Non-allergic rhinitis with predominantly nasal obstruction<br>🔹Non-allergic rhinitis with predominantly rhinorrhoea"
],
factors:[
"Allergic Rhinitis::: Family history of atopy, exposure to relevant allergens, environmental pollution and occupational exposure.",
"Vasomotor Rhinitis::: Temperature or humidity changes, cold air, strong odours, smoke, air pollution, spicy food, alcohol and hormonal changes.",
],
causes:[
"Allergic Rhinitis:::🔹House-dust mites<br>🔹Pollens<br>🔹Mould spores<br>🔹Animal dander<br>🔹Occupational allergens",
"Vasomotor Rhinitis:::🔹Temperature changes<br>🔹Cold air<br>🔹Strong odours or perfumes<br>🔹Cigarette smoke and air pollutants<br>🔹Spicy food<br>🔹Alcohol<br>🔹Hormonal factors<br>🔹Emotion<br>🔹Certain medications",
],
pathology:[
"Allergic Rhinitis:::",
"Allergen exposure",
"FLOW_ARROW",
"IgE-mediated sensitization",
"FLOW_ARROW",
"Allergen cross-linking of IgE on mast cells",
"FLOW_ARROW",
"Mast-cell mediator release (Histamine, ECF-A, Prostaglandin, Leukotrienes, Thromboxane A, etc)",
"FLOW_ARROW",
"Vasodilatation + increased vascular permeability + glandular secretion",
"FLOW_ARROW",
"Early-phase symptoms",
"FLOW_ARROW",
"Late-phase inflammatory response",
"Vasomotor Rhinitis:::",
"Parasympathetic stimulation/non-specific stimuli e.g. change in temperature, humidity/Emotional changes",
"FLOW_ARROW",
"Abnormal neurovascular regulation of nasal mucosa",
"FLOW_ARROW",
"Excessive vasodilatation and/or glandular secretion",
"FLOW_ARROW",
"Turbinate engorgement + increased nasal secretion",
"FLOW_ARROW",
"Nasal obstruction and/or rhinorrhoea"
],
symptoms:[
"Allergic Rhinitis:::🔹Paroxysmal sneezing (predominant), <br>🔹Nasal itching, <br>🔹Watery rhinorrhoea and <br>🔹Nasal obstruction,<br>🔹Ocular itching, watering and redness may occur.",
"Vasomotor Rhinitis::: 🔹Nasal obstruction and profuse watery rhinorrhoea (predominant).",
"Common::: 🔹Postnasal drips <br>🔹Reduced sense of smell,<br>🔹Sleep disorder "
],
signs:[
"Allergic Rhinitis::: 🔹Pale, oedematous nasal mucosa with thin watery or mucoid discharge.<br>🔹Inferior turbinate hypertrophy may be present.<br>🔹Allergic salute, nasal crease and allergic facies may occur, particularly in children.",
"Vasomotor Rhinitis::: 🔹Nasal mucosal congestion with variable turbinate enlargement.<br>🔹Mucosal appearance is generally less characteristic than in allergic rhinitis.",
"Common::: 🔹Nasal obstruction may be bilateral or alternating."
],
investigations:[
"Clinical Assessment::: Detailed history and nasal examination are usually sufficient to suspect the diagnosis.",
"Anterior Rhinoscopy::: Assesses mucosal colour, oedema, discharge and turbinate enlargement.",
"Nasal Endoscopy::: Useful in persistent, severe, unilateral or atypical symptoms and to exclude structural disease.",
"Allergy Testing::: Skin-prick testing or serum-specific IgE is indicated when allergic rhinitis is suspected and identifying the allergen will influence management.",
"Nasal Smear::: Eosinophils may be increased in allergic rhinitis but nasal cytology is not routinely required.",
"CT PNS::: Not routinely required; consider when chronic rhinosinusitis, structural disease or another sinonasal disorder is suspected.",
"Vasomotor Rhinitis::: There is no specific routine laboratory test; diagnosis is mainly clinical after excluding allergic and other causes."
],
treatment:{
conservative:[
"Allergic Rhinitis:::🔹Allergen avoidance and environmental control <br>🔹Intranasal corticosteroids spray<br> 🔹Intranasal H1-antihistamines spray <br>🔹Fixed intranasal antihistamine + corticosteroid combination spray<br>🔹Allergen immunotherapy for selected patients.",
"Vasomotor Rhinitis::: 🔹Avoidance of identified non-specific triggers.<br>🔹Saline nasal irrigation.<br>🔹Intranasal corticosteroids when congestion is prominent.<br>🔹Intranasal ipratropium when rhinorrhoea is the predominant symptom.",
"Common::: 🔹Topical nasal decongestants (short-term use.)<br>🔹Oral H1-antihistamines"
],
surgical:[
"Allergic Rhinitis::: Surgery is not routinely required.",
"Vasomotor Rhinitis::: Surgery may be considered for persistent turbinate-related obstruction despite appropriate medical treatment.<br>🔹Turbinoplasty / Turbinate Reduction.",
"Sectioning of parasympathetic secretomotor fibers to nose <b>(Vidian neurectomy)</b>"
]
},
advice:[
"Allergic Rhinitis::: 🔹Identify and avoid clinically relevant allergens <br>🔹Reduce exposure to house-dust mite, mould and animal allergens ",
"Vasomotor Rhinitis::: 🔹Avoid known nonspecific triggers such as smoke, strong odours, cold air and spicy food. <br>🔹Psychological factors should be removed",
"Common::: 🔹Avoid cigarette smoke and other nasal irritants.<br>🔹Use saline nasal irrigation when needed<br>🔹Avoid prolonged use of topical nasal decongestants.",
],
complications:[
"Allergic Rhinitis:::🔹Recurrent rhinosinusitis <br>🔹Eustachian tube dysfunction<br> 🔹Otitis media with effusion🔹<br>🔹Bronchial asthma<br> 🔹Nasal polyps",
"Vasomotor Rhinitis::: Persistent nasal obstruction, rhinorrhoea and impaired quality of life."
],
differentialDiagnosis:[
"Acute or chronic rhinosinusitis.",
"Deviated nasal septum.",
"Inferior turbinate hypertrophy.",
"Nasal polyps.",
"Rhinitis medicamentosa.",
"Occupational rhinitis.",
"Non-allergic rhinitis.",
"Foreign body.",
"Sinonasal tumour.",
"CSF rhinorrhoea in persistent unilateral watery nasal discharge."
],
table: {
  title: "Allergic Rhinitis vs Vasomotor Rhinitis",
  headers: ["Feature", "Allergic Rhinitis", "Vasomotor Rhinitis"],
  rows: [
    ["Definition", "IgE-mediated inflammation of the nasal mucosa following exposure to an allergen", "Non-allergic rhinitis caused by abnormal neurovascular regulation of the nasal mucosa"],
    ["Underlying mechanism", "Type I hypersensitivity reaction with IgE-mediated mast-cell activation", "Abnormal autonomic/neurovascular response without an identifiable IgE-mediated allergy"],
    ["Common triggers", "Pollens, house-dust mites, moulds, animal dander and occupational allergens", "Cold air, temperature changes, strong odours, smoke, air pollution, spicy food and alcohol"],
    ["Family history", "Atopy or allergic disorders may be present", "Usually no significant history of atopy"],
    ["Seasonality", "Often seasonal or perennial depending on the allergen", "Usually non-seasonal"],
    ["Sneezing", "Prominent; often paroxysmal", "May occur but usually less prominent"],
    ["Nasal itching", "Characteristic and common", "Usually absent or mild"],
    ["Rhinorrhoea", "Usually watery", "Often profuse and watery"],
    ["Nasal obstruction", "Common", "Common; may be the predominant symptom"],
    ["Ocular symptoms", "Common: itching, watering and redness", "Usually absent"],
    ["Nasal mucosa", "Typically pale and oedematous", "Usually congested or oedematous but without the characteristic pale allergic appearance"],
    ["Allergy testing", "Skin-prick test or serum-specific IgE may identify the relevant allergen", "Usually negative"],
    ["Nasal eosinophils", "May be increased", "Usually not a prominent feature"],
    ["Response to antihistamines", "Usually good, particularly for sneezing and itching", "Variable; intranasal antihistamines may still provide benefit"],
    ["Intranasal corticosteroids", "Important first-line treatment for persistent or troublesome nasal symptoms", "May be useful, particularly when nasal obstruction is prominent"],
    ["Intranasal ipratropium", "Usually not required for the main symptoms", "Particularly useful when watery rhinorrhoea is predominant"],
    ["Allergen immunotherapy", "May be indicated in selected patients with confirmed clinically relevant allergy", "Not indicated"],
    ["Surgery", "Not routinely required; may be considered for associated structural obstruction", "May be considered for refractory turbinate-related obstruction or selected cases"],
    ["Key distinguishing feature", "Symptoms are related to specific allergens with evidence of IgE-mediated sensitization", "Symptoms are triggered by nonspecific stimuli without evidence of IgE-mediated allergy"]
  ]
},
vivaQuestions:[
"What is allergic rhinitis?",
"What is vasomotor rhinitis?",
"What is the basic difference between allergic and vasomotor rhinitis?",
"What are the common allergens causing allergic rhinitis?",
"What are the common triggers of vasomotor rhinitis?",
"What is the pathogenesis of allergic rhinitis?",
"What are the typical findings on anterior rhinoscopy in allergic rhinitis?",
"What investigations confirm an allergic cause?",
"What is the role of intranasal corticosteroids in allergic rhinitis?",
"When is intranasal ipratropium useful?",
"When is surgery considered in vasomotor rhinitis?"
],
// Allergic & vasomotor rhinitis
// Allergic & vasomotor rhinitis
seq: [
`A 20-year-old girl presents with recurrent attacks of sneezing, watery nasal discharge, nasal obstruction and itching of the nose and eyes for 1 year, mainly in the early morning and on exposure to dust. On examination, the nasal mucosa is pale and bluish and the inferior turbinates are swollen.
a) What is your diagnosis?
b) Describe the pathogenesis (type of hypersensitivity).
c) Write down the investigations.
d) Write down the management.`,

`A 40-year-old man presents with intermittent nasal obstruction alternating between the two sides, watery nasal discharge and sneezing, triggered by sudden changes of temperature, strong odours and emotional stress. There is no history of allergy, and nasal smear shows no eosinophils.
a) What is your diagnosis?
b) Describe the pathogenesis.
c) Mention 3 differences from allergic rhinitis.
d) Write down the management.`
],

saq: [
`Allergic rhinitis:
a) Classify allergic rhinitis.
b) Mention 3 complications of allergic rhinitis.`,

`Vasomotor rhinitis:
a) Define vasomotor rhinitis.
b) Mention 4 precipitating factors.
c) Mention 2 surgical procedures for refractory cases.`
],

mcq: [
  {
    q: "Allergic rhinitis",
    options: [
      { text: "It is a type I (IgE mediated) hypersensitivity reaction", answer: true },
      { text: "Eosinophils are increased in nasal smear", answer: true },
      { text: "Nasal mucosa is red and inflamed with purulent discharge", answer: false },
      { text: "Intranasal corticosteroid is effective in treatment", answer: true },
      { text: "Antibiotics are the mainstay of treatment", answer: false }
    ],
    explanation: "Allergic rhinitis:: type I hypersensitivity. The mucosa is pale, bluish and boggy, with watery discharge and nasal smear eosinophilia. Treatment is allergen avoidance, antihistamines and intranasal corticosteroids. Antibiotics are not indicated."
  },
  {
    q: "Vasomotor rhinitis",
    options: [
      { text: "Autonomic imbalance with parasympathetic overactivity is involved", answer: true },
      { text: "Nasal smear shows eosinophilia", answer: false },
      { text: "Skin prick test is negative", answer: true },
      { text: "Attacks are triggered by temperature change and emotional stress", answer: true },
      { text: "It is a type I hypersensitivity reaction", answer: false }
    ],
    explanation: "Vasomotor rhinitis:: a non-allergic, non-infective rhinitis due to autonomic imbalance of the nasal mucosa. Skin tests and serum IgE are normal, and there is no eosinophilia. Triggers include temperature change, strong smells, emotional stress and certain drugs."
  }
],

sba: [
  {
    q: "Most effective single drug for persistent allergic rhinitis is",
    options: ["Oral decongestant", "Topical decongestant", "Intranasal corticosteroid", "Systemic antibiotic"],
    answer: 2,
    explanation: "Intranasal corticosteroid:: reduces mucosal inflammation and controls sneezing, discharge and obstruction. Topical decongestants should not be used for long periods."
  },
  {
    q: "Vasomotor rhinitis differs from allergic rhinitis because in vasomotor rhinitis",
    options: ["Skin prick test is positive", "Nasal smear shows eosinophilia", "Serum IgE is raised", "No evidence of allergy or infection is found"],
    answer: 3,
    explanation: "Vasomotor rhinitis:: diagnosed by exclusion of allergic and infective causes. Skin tests, IgE and nasal smear eosinophils are normal."
  }
],


practicalTreatment:
`Rx  (Symptomatic)
     # Tab Fexo 120 mg
         ০+০+১ - ১ মাস
     # Flonasin nasal spray 
        ১ চাপ ২ নাকে ২বার  - ১ মাস 
   ------
  প্রয়োজনে আরো দেয়া যেতে পারে 
     # Tab Cortan 10 mg 
        ২+০+২ - ৫ দিন 
        ১+১+১ - ৩ দিন 
        ১+০+১ - ২ দিন
       ( ভরা পেটে)
     # Tab Aeron 10 mg
         ০+০+১ -  ১ মাস  
     # Tab Maxpro 20 mg
         ১+০+১ - ১ মাস
         ( গ্যাস্ট্রিকের সমস্যা থাকলে) 
Advice: 
   # লবণ পানি দিয়ে নাক পরিষ্কার করবেন।
   # ঠান্ডা ও ধুলাবালি লাগাবেন না।
   # মাস্ক ব্যবহার করবেন।`,
},

"Atrophic Rhinitis": {
disease:"Atrophic Rhinitis",
image: "images/atr.jpg",
  imageCaption: "Crusts of Atrophic rhinitis",
extraImages: [
 { section: "Signs", position: "after", src: "images/atr1.jpg", caption: "Normal CT PNS" },
{ section: "Investigations", position: "before", src: "images/atr2.jpg", caption: "Atrophic Nasal structures" },
],
definition:"<b>Atrophic Rhinitis</b> is a chronic nasal disorder characterized by <b>progressive atrophy of the nasal mucosa and underlying bone</b>, resulting in a roomy nasal cavity, dryness and formation of thick, foul-smelling crusts <b>(ozena)</b>.<br>Synonyms:::🔹<b>Ozena</b><br>🔹<b>Dry rhinitis</b>",
epidemiology:[
"Commoner in <b>developing and tropical countries.</b>",
"Usually affects <b>young and middle-aged</b> adults.",
"More common in <b>females</b> in primary atrophic rhinitis.",
],
anatomy:"Nasal Cavity::: The nasal cavity is lined by respiratory mucosa containing <b>ciliated columnar epithelium</b>, goblet cells and seromucinous glands.<br>Turbinates::: The inferior and middle turbinates normally occupy part of the nasal cavity and help <b>regulate airflow, humidification and mucociliary clearance</b>.<br>Vascular Supply::: The rich vascular supply of the nasal mucosa contributes to <b>warming and humidification of inspired air</b>.",
classification:[
"Primary Atrophic Rhinitis::: Occurs without an identifiable preceding local destructive condition and is also known as <b>Ozena</b> when associated with characteristic fetid crusting.",
"Secondary Atrophic Rhinitis:::Atrophy resulting from <br>🔹previous surgery, <br>🔹trauma, <br>🔹chronic infection, <br>🔹granulomatous diseases, <br>🔹radiation <br>🔹other local/systemic causes."
],
causes:[
"Primary::: 🔹Exact cause is unknown and is probably multifactorial.",
"Possible Primary Factors::: 🔹Genetic predisposition:: Autosomal dominant inheritance,<br> 🔹Endocrine/hormonal factors:: Worsening during menstruation and pregnancy,<br>🔹Nutritional deficiency:: Anemia, hypolipoproteinaemia, vitamin A deficiency,<br>🔹Autoimmune mechanisms::,<br>🔹Vascular:: Sympathetic overactivity,<br>🔹Environmental factors::, <br>🔹Chronic bacterial colonization.",
"Secondary::: 🔹Previous nasal surgery or excessive turbinate resection, <br>🔹trauma,<br>🔹chronic rhinosinusitis,<br>🔹radiation therapy,<br>🔹destructive nasal disease.",
"Granulomatous Diseases::<br>🔹Tuberculosis, <br>🔹Leprosy, <br>🔹Syphilis, <br>🔹Granulomatosis with polyangiitis,<br>🔹Sarcoidosis.",
"Environmental:: Dry and dusty environments may aggravate nasal dryness and crust formation.",
],
organisms:[
"Associated Organism::: <b>Klebsiella ozaenae</b> is  almost 100% associated with primary Atrophic rhinitis ",
"Other organisms::: 🔹Staphylococcus aureus,<br>🔹Pseudomonas aeruginosa,<br>🔹Proteus mirabilis <br>🔹Escherichia coli,<br>🔹Mixed organisms may be isolated.",
"The role of <b>bacteria</b> as a primary cause remains uncertain; they may act as secondary colonizers or contribute to the disease process."
],
pathology:[
"Primary Pathogenesis::: Exact mechanism remains uncertain.",
"Chronic mucosal inflammation / vascular and epithelial changes",
"FLOW_ARROW",
"Atrophy of nasal mucosa and seromucinous glands",
"FLOW_ARROW",
"Loss of cilia + impaired mucociliary clearance",
"FLOW_ARROW",
"Reduced mucosal secretion and increased nasal dryness",
"FLOW_ARROW",
"Crust formation",
"FLOW_ARROW",
"Secondary bacterial colonization and decomposition of crusts",
"FLOW_ARROW",
"Foul-smelling odour (Ozena)",
"Underlying Bone::: Atrophy and resorption of the turbinate bones may occur, producing a wide or roomy nasal cavity.",
"Histology::: 🔹Squamous metaplasia, <br>🔹Chronic inflammatory cell infiltration, <br>🔹Atrophy of seromucinous glands and <br>🔹Vascular changes may be seen."
],
symptoms:[
"Nasal dryness.",
"Thick crust formation.",
"Foul-smelling nasal discharge or odour.",
"Nasal obstruction despite a roomy nasal cavity.",
"Epistaxis, especially during attempted removal of crusts.",
"Reduced or absent sense of smell (hyposmia/anosmia).",
"Cacosmia may occur.",
"Headache or facial discomfort may occur.",
"Patient may be unaware of the foul odour because of anosmia."
],
signs:[
"Anterior Rhinoscopy:::",
"Roomy nasal cavity.",
"Thick, dry, greenish or brownish crusts.",
"Foul odour from the nose.",
"Atrophic nasal mucosa.",
"Atrophy of the turbinates, particularly the inferior and middle turbinates.",
"Wide nasal passages with apparently adequate or excessive space.",
"Bleeding may occur after removal of crusts.",
"Posterior pharyngeal wall may show dryness and crusting in advanced disease."
],
investigations:[
"Nasal Endoscopy::: Demonstrates the extent of mucosal atrophy, crusting, turbinate atrophy and associated disease.",
"Nasal Culture::: May identify <b>Klebsiella ozaenae</b> or other secondary organisms.",
"X-ray PNS (OM View):::🔹Lateral bowing of the nasal walls, <br>🔹Reduced or absent turbinates, <br>🔹Hypoplastic maxillary sinuses.",
"CT PNS::: 🔹Shows enlarged nasal cavities, <br>🔹Turbinate atrophy and associated sinus disease; useful particularly in secondary disease or before surgery.",
"Biopsy::: Not routinely required, but may be useful when granulomatous disease, neoplasia or another specific cause is suspected.",
"Laboratory Tests::: CBC, iron studies and selected nutritional or autoimmune investigations may be considered when clinically indicated."
],
treatment:{
conservative:[
"Goals of treatment::: 🔹Minimize crusting and debris, <br>🔹Restore nasal hydration",
"Minimize crusting and debris:::",
"Regular nasal irrigation / nasal douching:: to remove crusts & it can be done by <br>🔹Sodium bicarbonate saline solution, <br>🔹Mixture of sodium carbonate, sodium biborate in normal water,<br>🔹Gentamycin 80mg in 1L of normal saline to eliminate purulent discharge and colonization of odor producing bacteria ,<br>🔹Potassium iodide mixed with normal saline which liquefies nasal secretion.",
"Restore nasal hydration:::",
"Topical nasal moisturizers and emollients:: glycerine, mineral oil, or menthol mixed with paraffin.",
"25% glucose in glycerine:: Inhibits the growth of proteolytic organisms which are responsible for foul smell.",
"Humidification and adequate hydration.",
"Topical or systemic antibiotic::<br>🔹Aminoglycoside<br>🔹Streptomycin<br>🔹Floroquinoline.",
"Systemic streptomycin:: reducing crusting and odour & also effective against Klebsiella organisms.",
"Culture-directed antimicrobial therapy when appropriate.",
"Vasodilator:: to increase blood flow",
"Oestradiol spray:: increase vascularity of nasal mucosa and regeneration of seromucinous glands.",
"Placental extract:: injected submucosally.",
"Correction of nutritional deficiencies when present.",
"Avoid antihistamines::: It aggravate nasal dryness."
],
surgical:[
"Young's Operation::",
"Modified Young's Operation::",
"Endoscopic medialization of the lateral nasal wall.",
"Submucosal implantation:: to Narrow nasal cavity by<br> 🔹Autograft bone, dermofat, cartilage,<br>🔹Foreign materials include silicon, silastic, acrylic, teflon,",
"Turbinate reconstruction or augmentation in selected secondary cases."
]
},
advice:[
"Regular nasal irrigation is important for removal of crusts.",
"Avoid forceful removal of crusts because it may cause epistaxis and mucosal trauma.",
"Maintain adequate hydration and environmental humidification.",
"Avoid cigarette smoke, dust and other nasal irritants.",
"Treat associated chronic sinus disease and other underlying conditions.",
"Regular ENT follow-up may be required in persistent or severe disease."
],
complications:[
"Local::: Recurrent epistaxis, secondary infection and persistent nasal crusting.",
"Sinonasal::: Chronic rhinosinusitis and associated sinus disease.",
"Pharyngeal::: Pharyngitis sicca may occur.",
"Ocular::: Chronic dacryocystitis", 
"Ear:::Eustachian tube dysfunction",
"Late::: 🔹Septal perforation or external nasal deformity,<br>🔹Myiasis (maggot infestation) may occur in neglected cases."
],
differentialDiagnosis:[
"Rhinitis sicca.",
"Rhinitis caseosa",
"Rhinitis medicamentosa.",
"Chronic crusting rhinitis.",
"Secondary atrophic rhinitis.",
"Granulomatous diseases of the nose.",
"Rhinoscleroma.",
"Chronic invasive fungal disease.",
"Sinonasal malignancy."
],
vivaQuestions:[
"What is atrophic rhinitis?",
"What is Ozena?",
"What are the two main types of atrophic rhinitis?",
"What is the characteristic triad of primary atrophic rhinitis?",
"Which organism is classically associated with Ozena?",
"What are the important pathological changes in atrophic rhinitis?",
"Why does the patient with Ozena often complain of nasal obstruction despite a roomy nasal cavity?",
"What are the important investigations for atrophic rhinitis?",
"What is the conservative treatment of atrophic rhinitis?",
"What are the surgical procedures used for atrophic rhinitis?",
"Why antihistamine is contraindicated in atrophic Rhinitis?"
],
// Atrophic rhinitis
seq: [
`A 16-year-old girl presents with foul-smelling nasal discharge, crusting and nasal obstruction for 2 years. Her relatives complain of a bad odour from her, but she herself cannot smell it. On examination, the nasal cavities are wide and filled with greenish crusts, and the turbinates are atrophic.
a) What is your diagnosis?
b) Write down the aetiology.
c) Write down the clinical features.
d) Write down the management.`
],

saq: [
`Atrophic rhinitis (ozaena):
a) Why is it called ozaena?
b) Why does the patient not complain of the bad smell?
c) Mention 3 complications of atrophic rhinitis.`
],

mcq: [
  {
    q: "Primary atrophic rhinitis",
    options: [
      { text: "It is commoner in young females", answer: true },
      { text: "Klebsiella ozaenae is commonly isolated from the nose", answer: true },
      { text: "The nasal cavity is abnormally narrow", answer: false },
      { text: "Foul-smelling greenish crusts are present", answer: true },
      { text: "The patient herself complains of the bad smell", answer: false }
    ],
    explanation: "Atrophic rhinitis:: the nasal cavity is wide with atrophic mucosa and turbinates, filled with foul-smelling crusts. The patient has anosmia because of atrophy of olfactory mucosa, so relatives complain. Klebsiella ozaenae is commonly isolated."
  }
],

sba: [
  {
    q: "Organism commonly isolated in primary atrophic rhinitis is",
    options: ["Klebsiella ozaenae", "Pseudomonas aeruginosa", "Staphylococcus aureus", "Haemophilus influenzae"],
    answer: 0,
    explanation: "Klebsiella ozaenae:: is the organism commonly found in the crusts, though its exact role is uncertain."
  }
],

},

"Nasal Polyp": {
disease:"Nasal Polyp",
image: "images/polyp.jpg",
  imageCaption: "Nasal polyp",
extraImages: [
 { section: "Histology", position: "after", src: "images/eth2.jpg", caption: "Ethmoidal polyp" },
 { section: "Classification", position: "before", src: "images/antro3.jpg", caption: "Antrochoanal polyp" },
 { section: "Pathology", position: "before", src: "images/spor.jpg", caption: "Nasal Rhinosporidiosis" }
],
definition:[
"The term polyp derived from Latin word *Polypous* (many footed) ",
"Defined as simple sagging down of oedematous hypertrophic mucosa of nose or paranasal sinuses and maybe unilateral or bilateral. ",
"Nasal polyps are commonly associated with chronic rhinosinusitis. <b>(CRSwNP Phenotype)</b> ",
],
classification:[
"Simple / Inflammatory Polyps::: The main clinically important types are ethmoidal polyps and antrochoanal polyps.",
"Ethmoidal Polyp::<br> Usually multiple and bilateral; arises from the mucosa of the ethmoid region and commonly presents in adults.",
"Antrochoanal Polyp::<br> Usually solitary and unilateral; arises from the maxillary antrum and extends through the ostium into the nasal cavity and choana.",
"Fungal polyp::: Rhinosporidiosis", 
"Malignant polyp::: Squamous cell carcinoma, <br>Sarcoma, <br>Olfactory neuroblastoma. etc"
],
pathology:[
"Repeated Inflammation::: Recurrent infection and inflammatory/allergic processes produce persistent inflammation of the sinonasal mucosa.",
"FLOW_ARROW",
"Mucosal Oedema::: Inflammatory changes increase vascular permeability, causing accumulation of extracellular fluid in the submucosa.",
"FLOW_ARROW",
"Submucosal Oedema::: The submucosa develops large intercellular spaces filled with serous fluid.",
"FLOW_ARROW",
"Polypoidal Change::: Progressive oedematous swelling causes the mucosa to sag and project into the nasal cavity or sinus.",
"FLOW_ARROW",
"Chronic Inflammation::: Persistent inflammation may lead to epithelial and stromal remodelling with fibrosis."
],
histology:"Epithelium::: Usually lined by <b>pseudostratified ciliated columnar epithelium.</b><br>Basement Membrane::: Thickening of the epithelial basement membrane may be present.<br>Stroma::: Characteristically oedematous with abundant extracellular fluid.<br>Inflammatory Cells::: Eosinophils are prominent in many nasal polyps, particularly in type 2 inflammatory disease; neutrophils may predominate in other inflammatory patterns.<br>Nerve Endings::: Few nerve endings are present, contributing to the relative insensitivity of the polyp to touch.<br>Other Changes::: Goblet-cell hyperplasia, inflammatory-cell infiltration and variable fibrosis may occur."
},

"Ethmoidal Polyp & Antrochoanal Polyp": {
disease:"Ethmoidal Polyp & Antrochoanal Polyp",
image: "images/polyp.jpg",
  imageCaption: "Nasal polyp",
extraImages: [
 { section: "Definition", position: "after", src: "images/eth.jpg", caption: "Ethmoidal polyp" },
{ section: "Epidemiology", position: "before", src: "images/antro.jpg", caption: "Antrochoanal polyp" },
 { section: "Anatomy / physiology", position: "before", src: "images/eth2.jpg", caption: "Ethmoidal polyp" },
{ section: "Anatomy / physiology", position: "after", src: "images/antro2.jpg", caption: "Antrochoanal polyp" },
],
definition:[
"Nasal polyp defined as a simple sagging down of oedematous hypertrophic mucosa of paranasal sinuses.", 
"This is benign inflammatory polypoidal lesions of the sinonasal mucosa.",
"Ethmoidal Polyp::: Usually arises from the ethmoidal sinuses and presents as multiple, often bilateral polyps in the nasal cavity. commonly associated with chronic rhinosinusitis.", "Antrochoanal Polyp::: A benign polypoid lesion arising from the maxillary antrum and extending through the maxillary ostium into the nasal cavity and choana. Usually solitary and unilateral.",
],
epidemiology:[
"Ethmoidal Polyp::: Commonly occurs in adults and affects both sexes.",
"Antrochoanal Polyp::: More common in children and young adults.",
],
anatomy:"Ethmoidal Polyp::: Commonly arises from the mucosa of the ethmoidal sinuse and may protrude into the nasal cavity, particularly through the middle meatus.<br>Antrochoanal Polyp::: Has three anatomical parts: <br>Antral Part:: arises within the maxillary antrum and is usually attached by a stalk. <br>Nasal Part:: extends through the maxillary ostium into the nasal cavity. <br>Choanal Part:: enlarges posteriorly and becomes rounded or globular within the choana.",
causes:[
"Ethmoidal Polyp::: 🔹Allergy, <br>🔹Chronic rhinosinusitis, <br>🔹Asthma, <br>🔹Aspirin-exacerbated respiratory disease, <br>🔹Cystic fibrosis<br>🔹Other chronic inflammatory sinonasal conditions. <br>🔹Allergic fungal rhinosinusitis and other inflammatory disorders may be associated.",
"Antrochoanal Polyp::: 🔹Chronic maxillary sinus inflammation and impaired maxillary sinus drainage may contribute.<br>🔹Allergy may coexist but is not considered a sufficient explanation for all cases."
],
pathology:[
"Common::: Persistent mucosal inflammation produces oedema and polypoidal expansion of the sinonasal mucosa.",
"Ethmoidal Polyp::: Arises from oedematous mucosa and progressively enlarges into the nasal cavity.",
"Antrochoanal Polyp::: Develops within the maxillary antrum and extends through the maxillary ostium into the nasal cavity and choana.",
"Histology::: Usually lined by <b>pseudostratified ciliated columnar epithelium.</b> over an oedematous inflammatory stroma with variable inflammatory-cell infiltration."
],
symptoms:[
"Common:::",
"Nasal obstruction.",
"Nasal discharge or rhinorrhoea.",
"Reduced sense of smell or anosmia.",
"Headache or facial pressure.",
"Postnasal discharge may occur.",
"Large polyps may cause snoring, mouth breathing, altered voice and a foreign-body sensation.",
"Ethmoidal Polyp::: Nasal obstruction is often bilateral and progressive; hyposmia or anosmia is common.",
"Antrochoanal Polyp::: Usually causes unilateral nasal obstruction and discharge."
],
signs:[
"Common:::",
"Smooth, pale, glistening, soft polypoidal mass.",
"Usually insensitive to touch.",
"Ethmoidal Polyp::: Multiple grape-like masses may be visible in the nasal cavity, commonly around the middle meatus.",
"Longstanding bilateral disease may cause broadening of the nose and increased intercanthal distance.",
"Antrochoanal Polyp::: A large posterior polyp may be seen on posterior rhinoscopy as a globular mass occupying the choana or extending into the oropharynx.",
"The exposed portion may appear pink and congested and may be mobile on probing."
],
investigations:[
"Diagnostic Nasal Endoscopy::: Defines the site, extent, laterality and origin of the polyp and helps differentiate other nasal masses.",
"X-ray of paranasal sinus (OM view):::",
"X-ray of soft tissue nasopharynx (lat view)::: for antrochoanal polyp to see the relationship of air column with polyp.",
"CT PNS::: Investigation of choice for defining sinonasal anatomy, sinus involvement, origin and extent, particularly before surgery.",
"Ethmoidal Polyp:: <br>CT may show bilateral ethmoidal and other sinonasal opacification.",
"Antrochoanal Polyp::<br> CT typically demonstrates a mass extending from the maxillary antrum through the maxillary ostium into the nasal cavity and choana.",
"Histopathological Examination::: Recommended when diagnosis is uncertain, the lesion is atypical or malignancy needs to be excluded.",
"Allergy Testing::: May be considered when clinically indicated.",
"Assessment for Associated Disease::: Consider evaluation for asthma, cystic fibrosis or aspirin-exacerbated respiratory disease when clinically indicated."
],
treatment:{
conservative:[
"Saline nasal irrigation.",
"Topical intranasal corticosteroids.",
"Antihistamines",
"Treatment of associated allergic rhinitis and chronic rhinosinusitis.",
"Short-course systemic corticosteroids in selected patients with extensive inflammatory nasal polyposis.",
"Antibiotics only when there is a documented or strongly suspected bacterial infection."
],
surgical:[
"Ethmoidal Polyp::: 🔹Functional Endoscopic Sinus Surgery (FESS).<br>- Endoscopic Polypectomy.<br>- Endoscopic Ethmoidectomy.<br>🔹Extra nasal Ethmoidectomy.<br>🔹Transantral Ethmoidectomy.",
"Antrochoanal Polyp::: 🔹Endoscopic Sinus Surgery with Maxillary Antrostomy.<br>🔹Endoscopic Polypectomy.<br>🔹Caldwell-Luc Operation in selected recurrent or difficult cases.",
]
},
prognosis:[
"Ethmoidal Polyp::: Recurrence is relatively common, particularly with persistent diffuse inflammatory disease.",
"Antrochoanal Polyp::: Complete treatment of the maxillary origin reduces recurrence."
],
advice:[
"Avoid cold and dust",
"Use prescribed intranasal corticosteroids regularly.",
"Regular saline nasal irrigation may improve sinonasal symptoms.",
"Avoid known allergic or environmental triggers.",
"Treat associated asthma and other modifying conditions appropriately.",
"Long-term follow-up may be required because recurrence can occur.",
],
complications:[
"Common:::🔹Persistent nasal obstruction and impaired quality of life.<br>🔹Smell disorder (Hyposmia or anosmia)",
"Ethmoidal Polyp::: 🔹Recurrence after treatment.<br>🔹Longstanding extensive disease may cause external nasal widening.",
"Antrochoanal Polyp::: 🔹Large lesions may cause marked posterior nasal obstruction, snoring and mouth breathing.<br>🔹Recurrence may occur if the maxillary component is inadequately treated.",
],
differentialDiagnosis:[
"Hypertrophied turbinate.",
"Rhinosporidiosis.",
"Nasopharyngeal angiofibroma.",
"Sinonasal malignancy.",
"Inverted papilloma.",
"Meningocele or encephalocele.",
"Antrochoanal Polyp::: Nasopharyngeal mass lesions.",
"Ethmoidal Polyp::: Other bilateral inflammatory sinonasal polyposis."
],
table: {
  title: "Ethmoidal Polyp vs Antrochoanal Polyp",
  headers: ["Feature", "Ethmoidal Polyp", "Antrochoanal Polyp"],
  rows: [
    ["Age", "Commonly seen in adults", "Commonly seen in children and young adults"],
    ["Sex", "Both sexes equally affected", "No marked sex predilection"],
    ["Origin", "Ethmoidal mucosa", "Maxillary antrum"],
    ["Number", "Usually multiple", "Usually solitary"],
    ["Laterality", "Usually bilateral", "Usually unilateral"],
    ["Common site", "Lateral nasal wall, especially middle meatus; uncinate process and bulla ethmoidalis", "Maxillary antrum extending through the ostium into the nasal cavity and choana"],
    ["Shape / Parts", "Multiple smooth, pale, grape-like masses", "Antral, nasal and choanal parts"],
    ["Common association", "Chronic rhinosinusitis, allergy, asthma and aspirin-exacerbated respiratory disease", "Chronic maxillary sinus inflammation"],
    ["Nasal obstruction", "Usually bilateral", "Usually unilateral"],
    ["Rhinoscopy", "Usually easily visible on anterior rhinoscopy", "May be difficult to see anteriorly; posterior component may be seen on posterior rhinoscopy"],
    ["Posterior extension", "Usually not a prominent feature", "Extends into the choana and may hang into the oropharynx"],
    ["CT PNS", "Often shows ethmoidal and other sinonasal disease, commonly bilateral", "Shows a mass extending from the maxillary antrum through the maxillary ostium into the nasal cavity and choana"],
    ["Recurrence", "Recurrence is relatively common", "Recurrence is less common when the maxillary component is completely treated"],
    ["Preferred surgery", "Functional Endoscopic Sinus Surgery (FESS) / endoscopic ethmoid surgery", "Endoscopic sinus surgery with maxillary antrostomy and removal of the polyp"],
    ["Classical surgery", "Polypectomy / ethmoidectomy", "Caldwell-Luc operation in selected recurrent cases"]
  ]
},
vivaQuestions:[
"What is a nasal polyp?",
"What are the two main types of simple inflammatory nasal polyps?",
"Differentiate ethmoidal polyp from antrochoanal polyp.",
"Where does an ethmoidal polyp commonly arise?",
"Where does an antrochoanal polyp arise?",
"What are the three parts of an antrochoanal polyp?",
"Why is an antrochoanal polyp usually unilateral?",
"What are the important investigations for nasal polyps?",
"What is the preferred surgical treatment for ethmoidal polyps?",
"What is the preferred treatment for an antrochoanal polyp?",
"Can the Caldwell luc operation be done at all ages?"
],
// Ethmoidal & antrochoanal polyp
seq: [
`A 30-year-old man presents with bilateral nasal obstruction, watery nasal discharge, sneezing and loss of smell for 2 years. On anterior rhinoscopy, multiple pale, smooth, grape-like translucent masses are seen in both nasal cavities. They are insensitive to touch and do not bleed easily.
a) What is your diagnosis?
b) Write down the aetiology.
c) Write down the investigations.
d) Write down the management.`,

`A 12-year-old boy presents with left-sided nasal obstruction, mucoid discharge and mouth breathing for 6 months. On examination, a single smooth, greyish mass is seen in the left nasal cavity, and a similar mass is seen hanging behind the soft palate in the oropharynx.
a) What is your diagnosis?
b) Write down the aetiology.
c) Mention 3 differences from ethmoidal polyp.
d) Write down the management.`
],

saq: [
`Ethmoidal polyp:
a) Mention 4 conditions associated with nasal polyp.
b) Mention 3 complications of ethmoidal polyp.`,

`Antrochoanal polyp:
a) What is Killian's polyp?
b) Mention 3 parts of this polyp.
c) Write down the treatment.`
],

mcq: [
  {
    q: "Ethmoidal polyp",
    options: [
      { text: "It is usually bilateral and multiple", answer: true },
      { text: "It is pale, smooth and grape-like in appearance", answer: true },
      { text: "It is highly sensitive to touch and bleeds easily", answer: false },
      { text: "It is associated with asthma and aspirin sensitivity (Samter's triad)", answer: true },
      { text: "Recurrence is rare after polypectomy", answer: false }
    ],
    explanation: "Ethmoidal polyp:: multiple, bilateral, pale, translucent and insensitive, and it does not bleed on touch. It is associated with allergy, chronic sinusitis, asthma and aspirin sensitivity. Recurrence is common unless the underlying cause and ethmoidal disease are treated."
  },
  {
    q: "Antrochoanal polyp",
    options: [
      { text: "It arises from the maxillary sinus", answer: true },
      { text: "It is usually single and unilateral", answer: true },
      { text: "It is commoner in the elderly", answer: false },
      { text: "Its choanal part may be seen hanging behind the soft palate", answer: true },
      { text: "It is usually bilateral and multiple", answer: false }
    ],
    explanation: "Antrochoanal polyp (Killian's polyp):: single, unilateral, arises from the maxillary sinus and passes through the ostium into the middle meatus and choana. It is commoner in children and young adults."
  }
],

sba: [
  {
    q: "The triad of nasal polyp, asthma and aspirin sensitivity is known as",
    options: ["Kartagener's triad", "Samter's triad", "Plummer-Vinson triad", "Charcot's triad"],
    answer: 1,
    explanation: "Samter's triad:: nasal polyp, bronchial asthma and aspirin intolerance."
  },
  {
    q: "Antrochoanal polyp most commonly arises from",
    options: ["Ethmoidal sinus", "Frontal sinus", "Sphenoid sinus", "Maxillary sinus"],
    answer: 3,
    explanation: "Maxillary sinus:: the polyp passes through the sinus ostium into the middle meatus and extends to the choana and nasopharynx."
  }
],


practicalTreatment:
`Rx  (Symptomatic)
     # Tab Fexo 120 mg
         ০+০+১ - ১ মাস
     # Metaspray
        ২ চাপ ২ নাকে প্রতি সকালে/রাতে  - ১ মাস ( প্রয়োজনে দুইবার )
     # Tab Cortan 10 mg
        ২+২+২ - ৫ দিন 
        ১+১+১ - ৫ দিন 
        ১+০+১ - ২ দিন
       ( ভরা পেটে)
     # Tab Napa extra 
         ১+১+১ - 
       ভরা পেটে মাথা ব্যাথা থাকলে
   ------
  প্রয়োজনে আরো দেয়া যেতে পারে 
     # Tab Aeron 10 mg
         ০+০+১ -  ১ মাস
     # Tab Cefotil plus 500 mg
         ১+০+১ - ৭ দিন 
         ( ইনফেকশন থাকলে)
     # Tab Maxpro 20 mg
         ১+০+১ - ১ মাস
         ( গ্যাস্ট্রিকের সমস্যা থাকলে)         
Advice: 
   # লবণ পানি দিয়ে নাক পরিষ্কার করবেন।
   # মেন্থল এর ভাপ নিবেন। 
     ১ গ্লাস ফুটন্ত পানিতে ১ দানা মেন্থল মিশিয়ে ভাপ নিবেন ২-৩ বার।
   # ঠান্ডা ও ধুলাবালি লাগাবেন না।`,
},

"Rhinosporidiosis": {
disease:"Rhinosporidiosis",
image: "images/spori.jpg",
  imageCaption: "Rhinosporidiosis",
extraImages: [
 { section: "Definition", position: "after", src: "images/spor.jpg", caption: "Nasal Rhinosporidiosis" },
{ section: "Epidemiology", position: "before", src: "images/spor1.jpg", caption: "Oral Rhinosporidiosis" },
 { section: "Anatomy / physiology", position: "before", src: "images/spor2.jpg", caption: "Life cycle of Rhinosporidium seeberi" },
],
definition:[
"A chronic granulomatous infectious disease caused by <b>Rhinosporidium seeberi</b>, characterized by a friable, highly vascular, polypoidal mucosal lesion, most commonly involving the nasal cavity and nasopharynx.",
"Other sites:: lips, palate, conjunctiva, epiglottis, larynx, trachea, bronchi, skin, vulva, vagina, hand & feet.",
],
epidemiology:[
"Endemic mainly in tropical and subtropical regions, particularly South Asia.",
"Commonly reported from India and Sri Lanka; cases also occur in other tropical regions.",
" 88 – 95% cases in India, Pakistan & Sri Lanka", 
 
"May occur at any age but is commonly seen in Age: 	20 – 40 yrs.", 
 
"Sex ratio- Male : Female 4 : 1, commonly seen in children and young adults.",
"Nasal - 78%, Nasopharyngeal - 16%, Mixed (nasopharyngeal, nasolacrimal), Bizarre (Conjunctival / Tarsal / Cutaneous) - rare",
],
anatomy:[
"Life cycle::: (1) Trophic stage. <br>(2) Development of sporangium. <br>(3) Production of endospores.",
"Mode of transmission:::",
"Bathing:: in infected water; infective spores enter via breached nasal mucosa.",
"Droplet infection:: by cattle dung dust.",
"Contact transmission:: contaminated fingernails are responsible for cutaneous lesions.",
"Hematogenous:: from other sites in infected patient.",
],
factors:[
"Repeated bathing or swimming in stagnant or slow-moving natural water or infected pond water.",
"Residence in endemic rural areas.",
"Trauma to exposed mucosa may facilitate implantation of the organism."
],
organisms:[
"Rhinosporidium seeberi::: An aquatic eukaryotic <b>protistan parasite</b> belonging to the class Mesomycetozoea.",
"Formerly classified as a fungus-like organism; current molecular evidence does not support classification as a true fungus.",
"The organism cannot be routinely cultured in conventional artificial media."
],
pathology:[
"Water Exposure::: Exposure to contaminated natural water is the principal epidemiological association.",
"FLOW_ARROW",
"Inoculation::: The organism is believed to enter through traumatized or exposed mucosa.",
"FLOW_ARROW",
"Granulomatous Inflammation::: Chronic granulomatous inflammation develops in the affected mucosa.",
"FLOW_ARROW",
"Spore Development::: The organism develops through trophic and sporangial stages within the tissue.",
"FLOW_ARROW",
"Mature Sporangium::: Large spherical sporangia containing numerous endospores develop within the polyp.",
"FLOW_ARROW",
"Endospore Release::: Mature sporangia release endospores into surrounding tissue or onto the mucosal surface.",
"FLOW_ARROW",
"Polyp Formation::: Progressive granulomatous inflammation and tissue proliferation produce a friable vascular polypoidal mass.",
"FLOW_ARROW",
"Recurrence::: Spillage of endospores during manipulation and incomplete removal of the lesion may contribute to recurrence."
],
symptoms:[
"Unilateral nasal obstruction.",
"Recurrent epistaxis.",
"Blood-stained nasal discharge.",
"Foreign-body sensation in the nose.",
"Progressive nasal mass.",
"Rhinorrhoea.",
"Postnasal discharge may occur.",
"Nasopharyngeal involvement may cause nasal obstruction, dysphagia or snoring.",
"Conjunctival involvement may cause a visible ocular mass, irritation or watering."
],
signs:[
"Anterior rhinoscopy:::",
"Red, friable, painless, polypoidal mass.",
"Characteristic strawberry-like appearance due to numerous yellow-white pin-point spots representing mature sporangia.",
"Bleeds easily on touch.",
"Usually attached to the nasal mucosa by a stalk or broad base.",
"Mass may extend into the nasopharynx or protrude through the nostril.",
"Multiple lesions may occur.",
"Regional lymphadenopathy is usually absent."
],
investigations:[
"Diagnostic Nasal Endoscopy::: Shows the site, extent and vascular polypoidal nature of the lesion.",
"Histopathology::: Diagnostic investigation. Demonstrates characteristic thick-walled sporangia containing numerous endospores in the granulomatous tissue.",
"Microscopic examination::: of nasal discharge shows different shape of sporangia with bursting spores",
"Haematoxylin and Eosin (H&E) Stain:: Demonstrates trophocytes, immature and mature sporangia and endospores.",
"Periodic Acid-Schiff (PAS):: Highlights the walls of the organism.",
"Mucicarmine Stain:: May highlight sporangial and endospore walls.",
"CT PNS::: Useful for extensive, deep, recurrent or atypical disease and for defining anatomical extent.",
"Culture::: Not routinely useful because Rhinosporidium seeberi is not readily cultivable.",
"PCR::: Mainly useful for research and taxonomic studies; not a routine standardized diagnostic test."
],
treatment:{
conservative:[
"Patient education regarding avoidance of exposure to contaminated natural water.",
"<b>Dapsone</b> may be considered as an adjunct in selected cases, particularly recurrent or disseminated disease, but evidence of efficacy is limited.<br>🔹100 mg OD for 1 year.<br>🔹Iron & Vitamin supplements."
],
surgical:[
"Complete Wide based excision of the mass with electrocauterization of the Base.",
"Endoscopic Excision.",
"Laser-Assisted Endoscopic Excision.",
"External Excision for selected extensive lesions."
]
},
advice:[
"Avoid bathing or swimming in stagnant or potentially contaminated natural water in endemic areas.",
"Do not attempt to avulse or manipulate the nasal mass because it is highly vascular and may bleed.",
"Long-term follow-up is advised because recurrence may occur.",
],
complications:[
"Local::: Secondary bacterial infection or ulceration.",
"Recurrence::: Recurrent disease may occur after excision.",
"Dissemination::: Rare spread to other mucosal or cutaneous sites and, very rarely, internal organs.",
"Airway::: Extensive nasopharyngeal or oropharyngeal disease may cause significant airway obstruction."
],
differentialDiagnosis:[
"Nasal polyp.",
"Foreign body.",
"Rhinosporidial-like granulomatous lesion.",
"Rhinoscleroma.",
"Leprosy.",
"Sinonasal papilloma.",
"Sinonasal malignancy.",
"Nasopharyngeal angiofibroma."
],
vivaQuestions:[
"What is rhinosporidiosis?",
"What is the causative organism?",
"What is the current taxonomic position of Rhinosporidium seeberi?",
"What is the commonest site of rhinosporidiosis?",
"What is the characteristic appearance of a rhinosporidial mass?",
"What do the yellow-white dots on the surface represent?",
"What is the diagnostic investigation of choice?",
"What are the characteristic histopathological findings?",
"How is rhinosporidiosis treated?",
"Why wide based excision and electrocauterization of the base done in surgical procedure?",
"Why does rhinosporidiosis commonly recur?"
],
// Rhinosporidiosis
seq: [
`A 28-year-old farmer from a rural area presents with right-sided nasal obstruction and recurrent mild epistaxis for 1 year. He regularly bathes in a village pond. On anterior rhinoscopy, a pink, friable, polypoid, strawberry-like mass with white dots on its surface is seen in the right nasal cavity.
a) What is your diagnosis?
b) Write down the aetiology and mode of infection.
c) How will you confirm the diagnosis?
d) Write down the management.`
],

saq: [
`Rhinosporidiosis:
a) Name the causative organism.
b) Mention 4 sites of involvement other than the nose.
c) Write down 2 measures to reduce recurrence.`
],

mcq: [
  {
    q: "Rhinosporidiosis",
    options: [
      { text: "It is caused by Rhinosporidium seeberi", answer: true },
      { text: "Infection is associated with bathing in stagnant water", answer: true },
      { text: "The mass is hard, stony and avascular", answer: false },
      { text: "Wide excision with cauterisation of the base is the treatment", answer: true },
      { text: "Recurrence is never seen after surgery", answer: false }
    ],
    explanation: "Rhinosporidiosis:: caused by Rhinosporidium seeberi and associated with contact with stagnant water. The mass is soft, friable, vascular and strawberry-like with white sporangia. Treatment is wide excision with cauterisation of the base, with dapsone to reduce recurrence."
  }
],

sba: [
  {
    q: "Causative organism of rhinosporidiosis is",
    options: ["Aspergillus fumigatus", "Candida albicans", "Rhinosporidium seeberi", "Mycobacterium leprae"],
    answer: 2,
    explanation: "Rhinosporidium seeberi:: histology shows thick-walled sporangia containing endospores in the submucosa."
  }
],

},

"Epistaxis": {
disease:"Epistaxis",
extraImages: [
{ section: "Epidemiology", position: "after", src: "images/epi2.jpg", caption:"Blood supply of nasal septum" },
{ section: "Classification", position: "before", src: "images/epi3.jpg", caption:"Bleeding sites" },
{ section: "Classification", position: "after", src: "images/epi1.jpg", caption:"Bleeding vessels" },
{ section: "Treatment", position: "before", src: "images/epi4.jpg", caption:"Trotter's method" },
{ section: "Treatment", position: "after", src: "images/epi5.jpg", caption:"Anterior nasal pack" },
{ section: "Advice", position: "before", src: "images/epi6.jpg", caption:"Posterior nasal pack" },
],
definition:"<b>Epistaxis</b> (nose bleed) is <b>bleeding from the nostril, nasal cavity or nasopharynx</b>. It is a Greek word meaning nose bleed. It is a <b>symptom as well as a sign</b>, not a disease in itself, and results from some local or systemic disorder. It is most often self-limited but can be serious and life-threatening.<br>Synonyms:::🔹<b>Nose bleed</b>",
epidemiology:[
"One of the <b>commonest ENT emergencies</b>; most people have at least one episode in their lifetime.",
"Shows a <b>bimodal age distribution</b>: children and young people (anterior bleeding) and older adults (posterior bleeding).",
"<b>Anterior epistaxis</b> is much more common than posterior epistaxis.",
"Commoner in <b>cold, dry weather</b> and at high altitude.",
"The <b>vast majority</b> of cases are idiopathic.",
"History::: 🔹<b>Hippocrates:</b> noted that holding pressure on the nose helps to stop bleeding,<br>🔹<b>Pilz (1869):</b> first to treat epistaxis surgically by arterial ligation,<br>🔹<b>Little (1879) and Kiesselbach (1884):</b> identified the anterior septal plexus as the commonest source of bleeding.",
],
anatomy:"Nasal septum blood supply:::Internal Carotid System:: Via the ophthalmic artery:<br>🔹Anterior ethmoidal artery,<br>🔹Posterior ethmoidal artery.<br>External Carotid System:: 🔹Sphenopalatine artery (major branch of the maxillary artery),<br>🔹Greater palatine artery,<br>🔹Superior labial branch of the facial artery,<br>🔹Infraorbital branch of the maxillary artery. <br>Kiesselbach's Plexus (Little's area)::: <b>Anteroinferior part of the nasal septum</b>. Formed by anastomosis of the <br>🔹Septal branch of the sphenopalatine artery,<br> 🔹Anterior ethmoidal artery, <br>🔹Septal branch of the superior labial artery and <br>🔹Greater palatine artery.<br> <b>Commonest site</b> of epistaxis and causes anterior epistaxis.<br>Woodruff's Plexus (Nasopharyngeal plexus)::: Lateral nasal wall below the <b>posterior end of the inferior turbinate</b> anastomoses between.<br> 🔹The sphenopalatine artery <br>🔹 Posterior pharyngeal artery. <br>Histologically it is <b>venous</b> in nature and is the <b>commonest site of posterior epistaxis</b>.",

classification:[
"According to Site::: 🔹<b>Anterior</b> epistaxis (below the middle turbinate),<br>🔹<b>Posterior</b> epistaxis (above or behind the middle turbinate).",
"According to Vessel::: 🔹<b>Arterial</b> epistaxis,<br>🔹<b>Venous</b> epistaxis.",
"According to Cause::: 🔹<b>Primary</b> (idiopathic),<br>🔹<b>Secondary</b> (local or systemic cause).",
"Common Bleeding Vessels::: 🔹<b>Little's area (80–90%):</b> Kiesselbach's arterial plexus; common in children,<br>🔹<b>Woodruff's plexus:</b> common in the elderly and hypertensives,<br>🔹<b>Retrocolumellar vein:</b> anterior to Little's area; common in adults,<br>🔹<b>Anterior ethmoidal artery:</b> above the middle turbinate,<br>🔹<b>Sphenopalatine artery:</b> posterior part of the lateral wall.",
"Bleeding Sites::: 🔹Septum: Little's area,<br>🔹Above the middle turbinate: ethmoidal vessels,<br>🔹Posterior: Woodruff's area,<br>🔹Posterior lateral wall: sphenopalatine artery,<br>🔹Generalized: bleeding disorder."
],
table: {
  title: "Arterial vs Venous Epistaxis",
  headers: ["Feature", "Arterial Epistaxis", "Venous Epistaxis"],
  rows: [
    ["Incidence", "Less common", "More common"],
    ["Severity", "Severe", "Less severe"],
    ["Common site", "Little's area", "Woodruff's plexus, retrocolumellar vein"],
    ["Age group", "More in young", "More in older"],
    ["Common cause", "Trauma", "Hypertension"],
    ["Duration", "Prolonged", "Short"],
    ["Nature of blood", "Bright red, spurting", "Dark red, steady ooze"]
  ]
},
table1: {
  title: "Anterior vs Posterior Epistaxis",
  headers: ["Feature", "Anterior Epistaxis", "Posterior Epistaxis"],
  rows: [
    ["Incidence", "More common", "Less common"],
    ["Localization of bleeding point", "Easy", "Difficult"],
    ["Common site", "Little's area", "Woodruff's plexus"],
    ["Age group", "Children and young (<18 yrs)", "Old (>40 yrs)"],
    ["Common cause", "Trauma", "Hypertension"],
    ["Presentation", "Blood comes out of the nostril, usually one side", "Blood flows into the throat; may be swallowed or vomited"],
    ["Severity", "Usually mild, controlled by pressure", "Often severe, difficult to control"],
    ["Treatment", "Anterior pack", "Posterior pack"]
  ]
},
causes:[
"Causes of Epistaxis::: 🔹<b>Local</b>, <br>🔹<b>Systemic</b>, <br>🔹<b>Idiopathic</b> (vast majority).",
"Congenital:: Hereditary haemorrhagic telangiectasia (Osler–Weber–Rendu disease).",
"Trauma::: 🔹Nose picking, <br>🔹Facial and skull bone fractures, <br>🔹Foreign body, <br>🔹Iatrogenic trauma, <br>🔹Hard blowing, violent sneeze.",
"Inflammatory::: 🔹Infective rhinitis.",
"Specific Inflammation:: 🔹Acute: Diphtheria, <br>🔹Chronic granulomatous: TB, leprosy, syphilis, rhinosporidiosis.",
"Non-specific Inflammation:: 🔹Viral: common cold, influenza, <br>🔹Bacterial: secondary bacterial rhinitis and sinusitis, <br>🔹Fungal rhinosinusitis, <br>🔹Atrophic rhinitis.",
"Physiological::: 🔹High altitude, <br>🔹Extreme cold or hot climate.",
"Neoplastic::: 🔹<b>Benign:</b> Juvenile angiofibroma, angioma of septum, capillary and cavernous haemangioma, <br>🔹<b>Malignant:</b> SCC, olfactory neuroblastoma, nasopharyngeal carcinoma.",
"Miscellaneous::: 🔹Deviated septum and spur, <br>🔹Rhinitis sicca, <br>🔹Spontaneous rupture of vessels, <br>🔹Rhinolith.",
"Systemic Causes::: ",
"Hypertension:: <b>Commonest</b> systemic cause.",
"Cardiac:: CCF, mitral stenosis.",
"Pulmonary:: COPD.",
"Hepatic:: Cirrhosis (vitamin K deficiency and coagulopathy).",
"Renal:: Nephritis.",
"Drugs:: Excessive use of salicylates, anticoagulants.",
"Coagulopathies:: 🔹Clotting disorders, <br>🔹Bleeding disorders, <br>🔹Agranulocytosis, <br>🔹Leukaemia, <br>🔹Vitamin K deficiency, <br>🔹Exanthematous fevers (e.g. dengue).",
"Hormonal:: 🔹Vicarious menstruation, <br>🔹Endometriosis, <br>🔹Granuloma gravidarum.",
"Idiopathic::: The <b>vast majority</b> of cases come under this category."
],
pathology:[
"Bleeding sites/causes::: 🔹Little's area (commonest),<br> 🔹Woodruff's plexus, <br>🔹Retrocolumellar vein,<br> 🔹Ethmoidal vessels and the<br> 🔹Sphenopalatine artery.",
"Mechanism of Bleeding::: Epistaxis occurs when the nasal mucosa and its vessels are damaged or fragile, or when the blood fails to clot.",
"Trauma, dryness, inflammation, tumour or hypertension",
"FLOW_ARROW",
"Damage or rupture of mucosal vessels",
"FLOW_ARROW",
"Bleeding from the nose or into the nasopharynx",
"FLOW_ARROW",
"Spontaneous stoppage by vasoconstriction and clot formation",
"FLOW_ARROW",
"Persistent bleeding if vessels are rigid, pressure is high or clotting is defective",
"Hypertension::: Atherosclerotic, rigid vessels fail to contract and the high pressure favours bleeding.",
"Dengue::: Thrombocytopenia and increased vascular permeability.",
"Anticoagulants and Salicylates::: Impair clotting or platelet function, so the bleeding is prolonged."
],
symptoms:[
"Bleeding from the nose, <b>unilateral or bilateral</b>.",
"Blood trickling into the throat, which may be swallowed or vomited (posterior bleeding).",
"Recurrent bleeding in hereditary haemorrhagic telangiectasia and bleeding disorders.",
"Symptoms of blood loss: giddiness, weakness, palpitation, fainting.",
"Associated nasal obstruction, headache or discharge may point to a local cause such as a tumour.",
"History of nose picking, trauma, hypertension or drug intake (anticoagulants, salicylates)."
],
signs:[
"General Examination:::",
"Pallor, tachycardia and hypotension in significant blood loss.",
"Raised blood pressure in hypertensive epistaxis.",
"Telangiectasia of lips, tongue and skin in hereditary haemorrhagic telangiectasia.",
"Bruises, petechiae or purpura in bleeding disorders.",
"Anterior and Posterior Rhinoscopy / Nasal Endoscopy:::",
"Bleeding point or clot, most often in <b>Little's area</b>.",
"Blood in the nasopharynx or posterior pharyngeal wall in posterior bleeding.",
"Deviated septum or spur, crusting, ulceration, foreign body or mass."
],
investigations:[
"Haematological::: Hb%, TC, DC, bleeding time, clotting time, platelet count and prothrombin time.",
"Blood Urea and Liver Function Tests::: To look for renal and hepatic causes.",
"Blood Grouping and Cross-matching::: If there is significant blood loss.",
"Radiology::: X-ray and CT scan of the nose, PNS and nasopharynx.",
"Diagnostic Nasal Endoscopy::: To identify the bleeding site.",
"ECG::: In older and hypertensive patients.",
"Other Investigations::: Depending on the possible cause."
],
treatment:{
conservative:[
"Principles of management::: 🔹Resuscitation (ABC), <br>🔹Identify the bleeding site, <br>🔹Stop the bleeding, <br>🔹Treat the cause",
"History:::",
"Previous bleeding episodes, onset, duration, frequency and amount of blood loss.",
"History of trauma, family history of bleeding, hypertension, hepatic disease, drug intake (anticoagulants) and other illness such as DM and CAD.",
"Assessment:::",
"Local examination:: Anterior and posterior rhinoscopy and diagnostic nasal endoscopy to <b>identify the bleeding site</b>.",
"General examination:: Measure blood pressure and vital signs and assess the condition and severity of the patient.",
"Systemic examination:: Respiratory, cardiovascular, haematological and renal.",
"First aid:::",
"ABC:: Airway, breathing and circulation.",
"Trotter's method:: Make the patient <b>sit up with the head bent forward</b> and pinch the nose for <b>5–10 minutes</b>, breathing through the open mouth. This prevents blood from pooling in the posterior pharynx, thereby avoiding nausea and airway obstruction.",
"Local pressure:: Gauze or cotton soaked in a topical decongestant applied to the septal area.",
"Ice packs.",
"Cauterization:::",
"Chemical cautery:: 🔹Silver nitrate sticks, <br>🔹Trichloroacetic acid (TCA), <br>🔹Chromic acid bead.",
"Electrocautery.",
"Vasoconstrictors / Anaesthetics:::",
"🔹4% or 10% xylocaine spray, <br>🔹4–5% cocaine, <br>🔹1% xylocaine with adrenaline, <br>🔹Oxymetazoline or xylometazoline.",
"Anterior nasal packing:::",
"Indication:: Bleeding not controlled by the above measures.",
"Procedure:: Pack the nasal cavity from <b>posterior to anterior</b> with ribbon gauze impregnated with petroleum jelly or an antibiotic ointment (e.g. polymyxin B, bacitracin, zinc, neomycin). Press each layer down firmly before inserting the next. Tape a gauze 'drip pad' over the nostrils and change it periodically.",
"Duration:: Usually at least <b>24–48 hours</b>, sometimes longer.",
"Posterior nasal packing:::",
"Indication:: Bleeding does not stop after anterior packing (posterior epistaxis).",
"Gauze pack:: Pass a catheter through the nostril, through the nasopharynx and out of the mouth. Secure a gauze pack to its end and pull it back so that the pack seats in the posterior choana, sealing the posterior nasal passage.",
"Foley's catheter / Epistaxis balloon:: Insert a Foley catheter (10–14 Fr) with a 30 mL balloon through the bleeding nostril until it is seen in the oropharynx. Inflate with about 10 mL of saline and withdraw gently to seat the balloon in the posterior nasal cavity. Pack the anterior nasal cavity and keep traction with a padded clamp placed beyond the nostril.",
"Duration:: <b>48–72 hours</b>. When a balloon is used, deflate it in a tapered fashion.",
"General treatment:::",
"🔹Reassurance and bed rest in sitting posture with back rest, <br>🔹Record pulse and blood pressure, <br>🔹Adequate sedation (diazepam), <br>🔹Analgesic, <br>🔹Antibiotics, <br>🔹Haemostatic injection (e.g. aminocaproic acid, tranexamic acid), <br>🔹Antihypertensive if hypertensive, <br>🔹IV fluids or blood transfusion for shock, <br>🔹Avoid hot, hard and spicy food, <br>🔹Treatment of the cause."
],
surgical:[
"Indications for surgical intervention::: 🔹Failure of medical treatment after <b>72 hours</b>, <br>🔹Nasal anatomy that prevents local treatment, <br>🔹Patient refusal of medical management, <br>🔹Initial haematocrit below 38% (males), <br>🔹Need for transfusion.",
"Arterial ligation:::",
"🔹Internal maxillary artery ligation, <br>🔹Anterior ethmoidal artery ligation, <br>🔹Posterior ethmoidal artery ligation, <br>🔹External carotid artery ligation, <br>🔹Transantral sphenopalatine artery ligation, <br>🔹Intraoral ligation of the maxillary artery.",
"Selective embolization:: By an interventional radiologist.",
"Other treatments for refractory epistaxis:::",
"🔹Septal surgery, <br>🔹Lasers, <br>🔹Greater palatine foramen block, <br>🔹Endoscopic cauterization, <br>🔹Endoscopic sphenopalatine artery ligation, <br>🔹Selective embolization by an interventional radiologist."
]
},
advice:[
"Do not pick the nose, and avoid hard nose blowing.",
"Sneeze with the mouth open.",
"Keep the nasal mucosa moist with saline spray or petroleum jelly in dry weather.",
"Control blood pressure regularly and take medicines as advised.",
"Use aspirin and anticoagulants only under medical supervision.",
"Avoid hot, hard and spicy food and strenuous activity during the recovery period.",
"Do not remove a nasal pack at home; return for review on the advised date.",
"If bleeding continues despite 10 minutes of firm pressure, go to the hospital at once."
],
complications:[
"Of Epistaxis::: 🔹Anaemia, <br>🔹Hypovolaemic shock, <br>🔹Aspiration of blood, <br>🔹Airway obstruction, <br>🔹Swallowed blood causing nausea, vomiting or melaena.",
"Of Nasal Packing::: 🔹Septal haematoma and abscess formation from traumatic packing, <br>🔹Sinusitis, <br>🔹Syncope during packing, <br>🔹Pressure necrosis from excessively tight packing, <br>🔹Toxic shock syndrome with prolonged packing.",
"Of Surgery or Embolization::: 🔹Failure and recurrence, <br>🔹Visual problems after ethmoidal artery ligation, <br>🔹Rarely stroke or facial pain after embolization."
],
differentialDiagnosis:[
"Haemoptysis (blood from the lungs).",
"Haematemesis (blood from the stomach).",
"Bleeding from the mouth, pharynx or larynx.",
"Blood from the nasopharynx or sinuses due to a tumour."
],
vivaQuestions:[
"What is epistaxis?",
"What is Little's area and what vessels form it?",
"What is Woodruff's area?",
"What are the common causes of epistaxis?",
"Name 5 local causes of epistaxis.",
"Name 5 drugs which can cause epistaxis.",
"What is the mechanism of epistaxis in dengue?",
"What is Trotter's method?",
"What are the principles of management of epistaxis?",
"What are the indications of anterior nasal packing (ANS)?",
"What are the complications of anterior nasal packing?",
"What are the indications of posterior nasal packing (PNS)?",
"What are the indications of surgical intervention in epistaxis?"
],
// Epistaxis
seq: [
`A 60-year-old hypertensive man presents to the emergency department with profuse bleeding from the right nostril for 40 minutes. The blood is also running down his throat and he feels giddy. His pulse is 112/min and his blood pressure is 170/100 mmHg.
a) What is your diagnosis?
b) Write down the causes of this condition.
c) Write down the first aid and general measures.
d) Write down the management if the bleeding continues.`
],

saq: [
`Epistaxis:
a) What is Little's area?
b) What is Woodruff's plexus?
c) Mention 3 local causes of epistaxis.`,

`Anterior nasal packing:
a) Mention 2 indications.
b) Mention 4 complications.
c) How long is the pack kept in place?`
],

mcq: [
  {
    q: "Epistaxis",
    options: [
      { text: "Little's area is the commonest site of bleeding", answer: true },
      { text: "Woodruff's plexus is the commonest site of posterior epistaxis", answer: true },
      { text: "Hypertension is the commonest systemic cause", answer: true },
      { text: "Anterior epistaxis is less common than posterior epistaxis", answer: false },
      { text: "The patient should lie flat with the head tilted backwards during first aid", answer: false }
    ],
    explanation: "Epistaxis:: Little's area (Kiesselbach's plexus) is the commonest site and anterior epistaxis is the commoner type. In Trotter's method the patient sits up with the head bent forward and pinches the nose for 5–10 minutes to prevent blood pooling in the pharynx."
  },
  {
    q: "Complications of anterior nasal packing",
    options: [
      { text: "Septal haematoma", answer: true },
      { text: "Sinusitis", answer: true },
      { text: "Pressure necrosis", answer: true },
      { text: "Toxic shock syndrome", answer: true },
      { text: "Hyperosmia", answer: false }
    ],
    explanation: "Nasal packing:: may cause septal haematoma or abscess, sinusitis, syncope, pressure necrosis and, with prolonged packing, toxic shock syndrome."
  }
],

sba: [
  {
    q: "The commonest site of anterior epistaxis is",
    options: ["Little's area", "Woodruff's plexus", "Sphenopalatine artery", "Posterior ethmoidal artery"],
    answer: 0,
    explanation: "Little's area:: (Kiesselbach's plexus) in the anteroinferior part of the nasal septum is the commonest site of epistaxis, especially in children."
  },
  {
    q: "The commonest systemic cause of epistaxis is",
    options: ["Hypertension", "Leukaemia", "Cirrhosis", "Mitral stenosis"],
    answer: 0,
    explanation: "Hypertension:: is the commonest systemic cause and is associated especially with posterior epistaxis in the elderly."
  }
],
},


"Sinusitis": {
disease:"Sinusitis (Rhinosinusitis)",
extraImages: [
 { section: "Anatomy / physiology", position: "before", src: "images/sin5.jpg", caption: "Anatomy of PNS" },
 { section: "Anatomy / physiology", position: "after", src: "images/sin4.jpg", caption: "Opening of sinuses" },
 { section: "Types", position: "before", src: "images/sin3.jpg", caption: "Viral sinusitis" },
 { section: "Types", position: "after", src: "images/sin2.jpg", caption: "Bacterial sinusitis" },
 { section: "Pathology", position: "before", src: "images/sin1.jpg", caption: "Pathology of sinusitis" },
{ section: "Treatment", position: "before", src: "images/ms1.jpg", caption: "X-ray PNS (OM View)" },

],
definition:[
"Inflammation of the sinus mucosa is called <b>sinusitis.</b>",
"As sinusitis is commonly associated with inflammation of the nasal mucosa, the term <b>rhinosinusitis</b> is preferred.",
"Usually presents with nasal obstruction or nasal discharge, with or without facial pain/pressure and reduction or loss of smell.",
"Maxillary sinus is most commonly involved, followed by ethmoid, frontal and sphenoid sinuses."
],
epidemiology:[
"Rhinosinusitis is a common condition following upper respiratory tract infection.",
"Maxillary sinus is commonly involved.",
"Acute rhinosinusitis is common and usually follows a viral upper respiratory infection.",
"Acute rhinosinusitis has an estimated annual prevalence of 6-15%.",
"Chronic rhinosinusitis affects approximately 5-12% of the general population."
],
anatomy:"Maxillary Sinus::: Largest paranasal sinus. It drains through the maxillary ostium into the middle meatus via the hiatus semilunaris. The ostium is located high on the medial wall, making drainage partly dependent on mucociliary clearance.<br>Frontal Sinus::: Drains through the frontal recess into the middle meatus, usually through the frontal sinus drainage pathway.<br>Ostiomeatal Complex::: Important drainage pathway for the frontal, maxillary and anterior ethmoidal sinuses. Obstruction causes impaired ventilation and mucociliary clearance.",
classification:[
"Acute Rhinosinusitis::: Symptoms lasting less than 4 weeks with complete resolution.",
"Subacute Rhinosinusitis::: Symptoms lasting 4-12 weeks.",
"Chronic Rhinosinusitis::: Symptoms lasting about 12 weeks or longer.",
"Recurrent Rhinosinusitis::: Four or more episodes per year with complete resolution between episodes."
],
type:[
"According to causative agent::: 🔹Viral rhinosinusitis; <br>🔹Bacterial rhinosinusitis.",
"According to number of sinuses involved::: Multisinusitis:: more than one sinus inflammed;<br> Pansinusitis:: all sinuses are inflammed",
"According to involved sinus::: 🔹Maxillary sinusitis; <br>🔹Frontal sinusitis; <br>🔹Ethmoidal sinusitis; <br>🔹Sphenoidal sinusitis.",
"According to severity::: 🔸ACUTE::<br>",
"Acute Rhinosinusitis (ARS):: Symptoms lasting less than 12 weeks.",
"Acute Viral Rhinosinusitis:: Usually associated with the common cold and symptoms typically improve within 10 days.",
"Acute Bacterial Rhinosinusitis (ABRS):: Symptoms persist without improvement for at least 10 days or worsen after initial improvement (double worsening).", 
"Recurrent Acute Rhinosinusitis:: Recurrent discrete episodes with complete resolution between episodes.<br>🔸CHRONIC::",
"Chronic Rhinosinusitis (CRS):: Symptoms persist for 12 weeks or longer with objective evidence of sinonasal inflammation.",
"Chronic Rhinosinusitis with Nasal Polyps (CRSwNP)::.",
"Chronic Rhinosinusitis without Nasal Polyps (CRSsNP)::.",
],
factors:[
"Local::: Obstruction to sinus ventilation and drainage due to deviated nasal septum, hypertrophic turbinates, nasal polyps, mucosal oedema or neoplasms.",
"Stasis of secretions associated with cystic fibrosis, enlarged adenoids and choanal atresia.",
"Previous attacks of sinusitis.",
"General::: Cold and wet environment.",
"Poor general health, nutritional deficiency and systemic disorders."
],
causes:[
"Viral upper respiratory tract infection.",
"Bacterial infection following viral rhinosinusitis.",
"Nasal obstruction and impaired sinus drainage.",
"Allergic rhinitis.",
"Nasal polyps.",
"Deviated nasal septum and other anatomical variations.",
"Dental infection, particularly in maxillary sinusitis.",
"Smoking and exposure to air pollutants.",
"Cystic fibrosis and primary ciliary dyskinesia.",
"Immunodeficiency.",
"Aspirin-exacerbated respiratory disease (AERD)."
],
organisms:[
"Acute viral::: 🔹Rhinovirus, <br>🔹Influenza virus, <br>🔹Parainfluenza virus and other respiratory viruses.",
"Acute bacterial::: 🔹Streptococcus pneumoniae and Haemophilus influenzae are important pathogens; <br>🔹Moraxella catarrhalis is also common, particularly in children <br> 🔹Staphylococcus aureus",
"Odontogenic Maxillary Sinusitis::: Often polymicrobial with anaerobic organisms and oral flora."
],
pathology:[
"Sinus Ostial Obstruction::: Mucosal oedema obstructs the sinus ostium and impairs ventilation and drainage.",
"FLOW_ARROW",
"Mucociliary Dysfunction::: Retained secretions promote inflammation and secondary bacterial infection.",
"FLOW_ARROW",
"Sinusitis:::",
"Maxillary Sinusitis:: <br>Mucosal oedema and retained secretions produce characteristic maxillary sinus tenderness and facial/dental symptoms.",
"Frontal Sinusitis:: <br>Obstruction of the frontal drainage pathway causes retained secretions and may predispose to orbital or intracranial complications.",
"Chronic Disease::: Persistent inflammation may cause mucosal thickening, polyposis and impaired sinus drainage."
],
symptoms:[
"Nasal obstruction or congestion.",
"Purulent or mucopurulent nasal discharge.",
"Postnasal drip.",
"Facial pain, pressure or fullness.",
"Reduced or loss of smell.",
"Headache or facial pain.",
"Maxillary Sinusitis::: Cheek pain or pressure, upper dental pain and pain that may increase with bending forward.",
"Frontal Sinusitis::: Frontal headache or pain, often worse on bending forward.",
"Fever and malaise may occur in acute bacterial disease.",
"Cough may occur, particularly with postnasal drainage."
],
signs:[
"Anterior rhinoscopy may show mucosal oedema and purulent nasal discharge.",
"Purulent discharge may be seen in the middle meatus.",
"Maxillary sinus tenderness over the cheek.",
"Frontal sinus tenderness over the forehead.",
"Postnasal mucopurulent discharge.",
"Nasal polyps may be present in chronic rhinosinusitis.",
"Fever may occur in acute infection.",
"Orbital or neurological signs suggest a complication."
],
investigations:[
"Clinical Diagnosis::: Acute rhinosinusitis is primarily diagnosed clinically.",
"Nasal Endoscopy::: Demonstrates middle-meatal purulent discharge, mucosal oedema, polyps and other sinonasal pathology.",
"CT Paranasal Sinuses::: Investigation of choice for chronic or complicated disease and for preoperative assessment; shows mucosal thickening, opacification or obstruction.",
"X-ray PNS::: <b>Waters/occipitomental view</b> is traditionally used for maxillary sinusitis; <br><b>Caldwell view</b> is useful for frontal and ethmoidal sinuses.",
"Transillumination Test::: Historically used for maxillary sinus disease but has limited diagnostic value.",
"Culture and Sensitivity::: Consider in refractory or complicated infection.",
"Dental Assessment::: Important when odontogenic maxillary sinusitis is suspected.",
"Allergy Testing::: Consider when allergic rhinitis or an allergic component is suspected.",
"Immune Evaluation::: Consider in recurrent or refractory disease with suspected immunodeficiency."
],
treatment:{
conservative:[
"Analgesics.",
"Saline nasal irrigation.",
"Topical intranasal corticosteroids.",
"Antibiotics for appropriate bacterial rhinosinusitis.",
"Topical nasal decongestants for short-term use.",
"Treatment of associated allergy and predisposing nasal disease.",
"Long-term saline irrigation and intranasal corticosteroids for chronic rhinosinusitis.",
"Short-course systemic corticosteroids may be considered in selected patients with chronic rhinosinusitis with nasal polyps."
],
surgical:[
"Maxillary sinusitis:::",
"Functional Endoscopic Sinus Surgery (FESS).",
"Maxillary Antrostomy.",
"Antral Puncture and Irrigation.",
"Caldwell-Luc Operation.",
"Frontal sinusitis:::",
"Functional Endoscopic Sinus Surgery (FESS).",
"Endoscopic Frontal Sinus Surgery.",
"Frontal Sinus Trephination.",
"External Frontoethmoidectomy."
]
},
advice:[
"Maintain adequate hydration.",
"Use saline nasal irrigation correctly.",
"Use intranasal corticosteroids regularly when prescribed.",
"Avoid smoking and second-hand smoke.",
"Treat associated allergic rhinitis and other predisposing conditions.",
"Do not use antibiotics routinely for uncomplicated viral rhinosinusitis.",
"Seek urgent medical attention if orbital swelling, visual disturbance, severe frontal headache, altered consciousness or neurological symptoms develop."
],
complications:[
"Acute Maxillary Sinusitis::: Osteitis or osteomyelitis of the maxilla; <br>Orbital cellulitis or abscess; <br>Progression to chronic sinusitis.",
"Frontal Sinusitis::: Orbital cellulitis; <br>Frontal bone osteomyelitis with fistula formation; <br>Meningitis; <br>Extradural abscess; <br>Frontal lobe abscess; <br>Fhronic frontal sinusitis.",
"Ethmoidal Sinusitis::: Orbital cellulitis or abscess; Visual deterioration; blindness; <br>Cavernous sinus thrombosis; <br>Meningitis; intracranial abscess.",
"Intracranial::: Meningitis, <br>Extradural abscess and Brain abscess."
],
differentialDiagnosis:[
"Allergic rhinitis.",
"Viral upper respiratory tract infection.",
"Cluster headache.",
"Migraine.",
"Tension-type headache.",
"Dental infection.",
"Temporomandibular joint disorder.",
"Trigeminal neuralgia.",
"Sinonasal neoplasm."
],
vivaQuestions:[
"Define rhinosinusitis.",
"What are the important symptoms of acute rhinosinusitis?",
"How do you differentiate viral rhinosinusitis from acute bacterial rhinosinusitis?",
"What is the diagnostic significance of symptoms persisting for 10 days without improvement?",
"What is the most important drainage pathway of the maxillary and frontal sinuses?",
"Why is maxillary sinusitis associated with dental pain?",
"What is the investigation of choice for chronic rhinosinusitis?",
"What are the common bacterial organisms causing acute bacterial rhinosinusitis?",
"What are the complications of frontal sinusitis?",
"What are the indications for functional endoscopic sinus surgery?"
],
// Maxillary sinusitis
seq: [
`A 30-year-old woman presents with pain and heaviness over the left cheek, nasal obstruction, purulent nasal discharge and fever for 5 days. The pain increases on bending forwards. There is tenderness over the left maxilla.
a) What is your diagnosis?
b) Write down the aetiology.
c) Write down the investigations.
d) Write down the management.`
],

saq: [
`Maxillary sinusitis:
a) Why is drainage of the maxillary sinus difficult?
b) Mention 4 complications of maxillary sinusitis.`
],

mcq: [
  {
    q: "Maxillary sinus and maxillary sinusitis",
    options: [
      { text: "The maxillary sinus opens into the middle meatus", answer: true },
      { text: "The ostium is situated at the floor of the sinus", answer: false },
      { text: "Infection of upper molar and premolar teeth may cause sinusitis", answer: true },
      { text: "Pain increases on bending forwards", answer: true },
      { text: "Transillumination shows increased brightness over the affected sinus", answer: false }
    ],
    explanation: "Maxillary sinus:: the ostium lies high on the medial wall and opens into the middle meatus (hiatus semilunaris), so drainage is against gravity. Dental infection can spread to the sinus. In sinusitis the affected side shows dull transillumination."
  }
],

sba: [
  {
    q: "Best X-ray view for demonstration of the maxillary sinuses is",
    options: ["Caldwell view", "Water's (occipitomental) view", "Towne's view", "Submentovertical view"],
    answer: 1,
    explanation: "Water's view:: shows the maxillary sinuses well, with clouding, fluid level or mucosal thickening in sinusitis. Caldwell view is best for frontal and ethmoidal sinuses."
  }
],

practicalTreatment:
`Rx  (Symptomatic)
     # Tab Cefotil plus 500 mg
         ১+০+১ - ৭ দিন 
     # Tab Axodin 120 mg
         ০+০+১ - ১ মাস
     # Rynex nasal drop .05%
        ৩/৪ ফোঁটা দুইবার দুই নাকে - ৫ দিন
     # Tab Napa extra 
         ১+১+১ - 
       ভরা পেটে মাথা ব্যাথা থাকলে
   ------
  প্রয়োজনে আরো দেয়া যেতে পারে 
     # Tab Aeron 10 mg
         ০+০+১ -  ১ মাস
     # Ava nasal spray 
         ২ চাপ ২ নাকে প্রতি সকালে  - ১ ফাইল
Advice: 
   # লবণ পানি দিয়ে নাক পরিষ্কার করবেন।
   # মেন্থল এর ভাপ নিবেন। 
     ১ গ্লাস ফুটন্ত পানিতে ১ দানা মেন্থল মিশিয়ে ভাপ নিবেন ২-৩ বার।
   # ঠান্ডা ও ধুলাবালি লাগাবেন না।
   # কুসুম গরম পানিতে লবণ মিশিয়ে গড়গড়া করবেন।`,
},

"DNS": {
  disease: "Deviated Nasal Septum (DNS)",
  extraImages: [
  { section: "Anatomy / physiology", position: "before", src: "images/nose.jpg", caption: "Nasal septum" },
  { section: "Classification / Types", position: "before", src: "images/dns.jpg", caption: "Types of DNS" }
],
  definition: "Deviation of the nasal septum from the midline, causing narrowing of one or both nasal cavities. It may be physiological or pathological and can lead to nasal obstruction and related sinonasal symptoms.",
  epidemiology: [
    "Very common condition; mild septal deviation is present in most adults",
    "Clinically significant deviation is more common in young adults",
    "Males are affected slightly more often due to a higher incidence of nasal trauma"
  ],
  anatomy: "Nasal septum is a muco-osteocartilaginous framework.<br>It consists of three parts:<br>Columellar Septum:::Formed by the columella containing the medial crura of the alar cartilages united by fibrous tissue and covered on both sides by skin.<br>Membranous Septum:::Consists of a double layer of skin with no bony or cartilaginous support. It lies between the columella and the caudal border of the septal cartilage.<br>Septum Proper:::It consists of<br>Cartilage::<br> - Septal cartilage anteriorly<br>Bones::<br> - Perpendicular plate of the ethmoid superiorly<br>- Vomer posteriorly<br>- Maxillary and palatine crests inferiorly.<br>It divides the nasal cavity into two passages and supports the external nose. (See figure above)",
  type: [
    "Anterior / caudal dislocation::: anterior portion of the septum Deviated to the right or left",
    "C-shaped deviation::: septum deviates to one side",
    "S-shaped deviation::: deviation to opposite sides at different levels",
    "Septal spur::: sharp angulated bony/cartilaginous projection, often at the junction of the vomer and septal cartilage",
    "Septal thickening::: localized thickened portion of the septum causing obstruction.(See figure above)"
  ],
  causes: [
    "Trauma::: - Accidental trauma<br>- Birth trauma",
  "Developmental errors::: - High-arched palate (often associated with adenoid hypertrophy)<br>- Cleft lip and cleft palate<br>- Dental defects<br>- Unequal growth between the skull base and palate",
  "Hereditary factors::: Familial predisposition may be present",
  "Secondary causes::: Tumour, nasal mass, or polyp in the opposite nasal cavity causing pressure deviation"
  ],
  pathology: [
    "Deviation narrows the nasal airway, increasing airflow resistance",
    "Mucosal contact points may produce headache or facial pain",
    "Impaired ventilation and drainage predispose to sinus disease and Eustachian tube dysfunction"
  ],
  symptoms: [
    "Nasal obstruction:: unilateral or bilateral, usually worse on the narrower side",
    "Nasal discharge:: recurrent or chronic",
    "Headache / facial pain:: due to contact with lateral wall (Sluder’s neuralgia)",
    "Epistaxis:: recurrent due to drying and crusting over the convex side",
    "Snoring or mouth breathing:: especially during sleep",
    "Reduced sense of smell:: occasionally present",
    "Recurrent sinusitis:: in patients with impaired sinus drainage"
  ],
  signs: [
    "Anterior rhinoscopy / nasal endoscopy:: deviated septum with narrowing of one nasal cavity",
    "Septal spur or thickening:: may be present",
    "Compensatory hypertrophy of the opposite inferior turbinate",
    "Crusting or contact points over the convex side"
  ],
  investigations: [
    "Anterior rhinoscopy::: initial assessment",
    "Diagnostic nasal endoscopy::: defines the site and severity of deviation and associated pathology",
    "X-Ray PNS (OM) view::: may be done when H/O sinusitis and trauma present.",
    "CT scan of nose and paranasal sinuses::: indicated when chronic rhinosinusitis, trauma, or surgical planning is suspected"
  ],
  treatment: {
    conservative: [
      "Observation if asymptomatic",
      "Saline nasal irrigation",
      "Intranasal corticosteroid spray when allergic rhinitis coexists",
      "Antihistamines and treatment of associated rhinitis where indicated"
    ],
    surgical: [
      "Septoplasty",
      "Submucous Resection (SMR) — selected cases only",
      "Septorhinoplasty — when external nasal deformity is also present"
    ]
  },
  advice: [
    "Avoid nasal trauma",
    "Treat allergic rhinitis and upper respiratory infections promptly",
    "Avoid habitual nose picking",
    "Seek medical review if persistent unilateral nasal obstruction, recurrent epistaxis, or recurrent sinusitis develops"
  ],
  complications: [
    "Chronic rhinosinusitis",
    "Recurrent epistaxis",
    "Mouth breathing with disturbed sleep",
    "Hypertrophy of the opposite inferior turbinate",
    "Eustachian tube dysfunction and recurrent otitis media (occasionally)"
  ],
  differentialDiagnosis: [
    "Inferior turbinate hypertrophy",
    "Allergic rhinitis",
    "Nasal polyp",
    "Adenoid hypertrophy",
    "Choanal atresia",
    "Nasal foreign body",
    "Sinonasal tumour"
  ],
  vivaQuestions: [
      "What is compensatory hypertrophy inferior turbinate?",
      "Tell mechanism of compensatory hypertrophy inferior turbinate.",
      "Why headache occurs in DNS patient?",
      "What are the common causes of DNS?",
      "What are the clinical features of DNS?",
      "What are the complications of untreated DNS?",
      "How do you examine a patient with DNS?",
      "What are the indications for septoplasty?"
 ],
practicalTreatment:
`Rx
   # Tab Fexo 120 mg
     ০+০+১ - ২০ দিন  খাবে। 
   # Afrin nasal drop.05%
     ৩ ফোটা x ৩ বার দুই নাকে - ৫ দিন
     (Symptomatic treatment)
 Advice: 
   # ধুলো বালি লাগাবেন না
   # মাস্ক পড়বেন
   # ঠান্ডা লাগাবেন না`,
},

"Septal hematoma": {
  disease: "Septal Hematoma",
  image: "images/hem.jpg",
  imageCaption: "Septal hematoma",
  definition: "A collection of blood between the septal cartilage or bone and its overlying mucoperichondrium / mucoperiosteum, usually following nasal trauma. It is an ENT emergency because untreated hematoma can lead to cartilage necrosis and saddle nose deformity.",
  causes: [
    "Trauma::: - Nasal injury (most common)<br>- Nasal fracture<br>- Sports injury<br>- Assault or road traffic accident",
    "Iatrogenic::: - Septal surgery (e.g. septoplasty, SMR)<br>- Nasal instrumentation",
    "Bleeding tendency::: - Anticoagulant therapy<br>- Coagulation disorders (less common)"
  ],
  symptoms: [
    "Nasal obstruction:: Usually bilateral and progressive",
    "Pain:: Nasal pain and tenderness",
    "Swelling:: Sense of fullness inside the nose",
    "Epistaxis:: May occur after trauma"
  ],
  signs: [
    "Anterior rhinoscopy::: Smooth, soft, fluctuant reddish or bluish swelling on one or both sides of the nasal septum",
    "Probe test::: Swelling is soft and fluctuant, unlike the firm septum of DNS",
    "External nose::: May show associated signs of nasal trauma"
  ],
  investigations: [
    "Clinical diagnosis::: Usually sufficient",
    "Anterior rhinoscopy or nasal endoscopy::: Confirms the hematoma",
    "CT scan of nose and paranasal sinuses::: If associated facial fracture or extensive trauma is suspected",
    "Blood tests::: CBC and coagulation profile when indicated"
  ],
  treatment: {
  surgical: [
    "This is urgent & ultimate treatment",
    "Small hematoma::: Aspiration with a wide-bore sterile needle",
    "Large hematoma::: Incision and drainage through a small anteroposterior incision parallel to the nasal floor",
    "Nasal packing::: Both nasal cavities are packed to prevent re-accumulation",
    "Septal quilting (through & through) sutures to prevent re-accumulation"
  ],
  conservative: [
      "Broad-spectrum antibiotics",
      "Analgesics",
      "Treat associated nasal fracture or underlying bleeding disorder if present"
    ]
},
  advice: [
    "Seek immediate ENT consultation after nasal trauma with persistent nasal blockage",
    "Complete the prescribed antibiotic course",
    "Attend follow-up to detect recurrence or septal abscess",
    "Avoid further nasal trauma during healing"
  ],
  complications: [
    "Septal abscess",
    "Septal cartilage necrosis",
    "Saddle nose deformity",
    "Septal perforation",
    "Facial cellulitis or, rarely, intracranial spread of infection"
  ],
  differentialDiagnosis: [
    "Deviated nasal septum (DNS)",
    "Septal abscess",
    "Inferior turbinate hypertrophy",
    "Nasal polyp",
    "Nasal tumour"
  ],
  vivaQuestions: [
  "Define septal hematoma.",
  "What is the commonest cause of septal hematoma?",
  "What are the clinical features of septal hematoma?",
  "Why is septal hematoma considered an ENT emergency?",
  "What are the complications of untreated septal hematoma?",
  "How is septal hematoma managed?"
]
},
"Septal abscess": {
  disease: "Septal Abscess",
  image: "images/abs.jpg",
  imageCaption: "Septal abscess",
  definition: "A collection of pus between the septal cartilage or bone and its overlying mucoperichondrium/mucoperiosteum. It usually develops from an infected septal hematoma and is an ENT emergency.",
  causes: [
    "Infected septal hematoma::: Most common cause",
    "Trauma::: - Nasal injury<br>- Nasal fracture",
    "Iatrogenic::: - Septal surgery (e.g. septoplasty, SMR)<br>- Nasal instrumentation",
    "Spread of infection::: From furunculosis, vestibulitis, sinusitis, or dental infection (rare)",
    "Immunocompromised state::: Diabetes mellitus or immunosuppression increases the risk"
  ],
  organisms: [
    "Staphylococcus aureus:: Most common",
    "Streptococcus species::",
    "Haemophilus influenzae:: Especially in children",
    "Anaerobic bacteria:: Occasionally in mixed infections"
  ],
  symptoms: [
    "Nasal obstruction:: Usually bilateral and severe",
    "Pain:: Severe throbbing nasal pain",
    "Fever:: Common",
    "Headache:: May be present",
    "Purulent nasal discharge:: Occasionally present"
  ],
  signs: [
  "Anterior rhinoscopy::: Bilateral smooth, red, tender, fluctuant septal swelling",
  "Tenderness::: Marked tenderness on palpation",
  "Fever::: May be associated",
  "External nose::: Swollen and tender in severe cases",
  "Submandibular lymph nodes::: Enlarged and tender"
],
investigations: [
  "Clinical diagnosis::: Usually sufficient",
  "Anterior rhinoscopy or nasal endoscopy::: Confirms the abscess",
  "Aspiration::: Confirms pus and allows culture and sensitivity",
  "CBC::: Leukocytosis is common",
  "CT scan of nose and paranasal sinuses::: If orbital, intracranial extension or facial trauma is suspected"
],
treatment: {
  surgical: [
    "Urgent incision and drainage",
    "Break all loculi and evacuate pus completely",
    "Nasal packing or septal quilting sutures to prevent re-accumulation",
    "Incision reopened daily for 2–3 days"
  ],
  conservative: [
    "Broad-spectrum antibiotics (later modified according to culture and sensitivity)",
    "Analgesics and antipyretics",
    "Control diabetes or other underlying immunocompromised conditions"
  ]
},
  advice: [
    "Complete the full course of antibiotics",
    "Attend regular follow-up to detect recurrence",
    "Seek immediate medical attention if swelling, fever, or nasal obstruction recurs",
    "Avoid nasal trauma during healing"
  ],
  complications: [
    "Septal cartilage necrosis",
    "Saddle nose deformity",
    "Septal perforation",
    "Facial cellulitis",
    "Orbital cellulitis",
    "Cavernous sinus thrombosis",
    "Intracranial infection (rare)"
  ],
  differentialDiagnosis: [
    "Septal hematoma",
    "Deviated nasal septum (DNS)",
    "Inferior turbinate hypertrophy",
    "Nasal polyp",
    "Nasal tumour"
  ],
  vivaQuestions: [
      "Why urgent treatment needed?",
       "Define septal abscess.",
  "What are the causes of septal abscess?",
  "What are the clinical features of septal abscess?",
  "What are the complications of untreated septal abscess?",
  "How is septal abscess diagnosed?",
  "What is the treatment of septal abscess?"
]
},
"Septal perforation": {
  disease: "Septal Perforation",
  image: "images/per.jpg",
  imageCaption: "Septal perforation",
  definition: "A defect or hole in the nasal septum involving both the cartilage/bone and the overlying mucosa, resulting in communication between the two nasal cavities.",
  causes: [
    "Trauma::: - Nose picking (most common)<br>- Nasal fracture<br>- Septal hematoma or abscess",
    "Iatrogenic::: - Septoplasty<br>- SMR<br>- Repeated nasal cautery",
    "Inflammatory diseases::: - Granulomatosis with polyangiitis (GPA)<br>- Sarcoidosis",
    "Infections::: - Tuberculosis<br>- Syphilis<br>- Leprosy",
    "Drugs and chemicals::: - Cocaine abuse<br>- Chronic use of intranasal vasoconstrictors or steroids<br>- Industrial chemicals",
    "Neoplasms::: Malignant nasal tumors (rare)"
  ],
  symptoms: [
    "Whistling sound:: During breathing (especially with small anterior perforations)",
    "Nasal obstruction:: Due to crusting",
    "Crusting:: Recurrent and large perforation",
    "Epistaxis:: Recurrent minor bleeding",
    "Nasal dryness:: Common",
    "Foul smell:: Occasionally present",
    "Large perforation:: May cause collapse of the nasal dorsum (saddle nose)"
  ],
  signs: [
    "Anterior rhinoscopy::: Visible perforation in the nasal septum",
    "Crusting::: Around the margins of the perforation",
    "Bleeding::: Fresh or dried blood may be present",
    "Large perforation::: Saddle nose deformity may be present"
  ],
  investigations: [
    "Clinical diagnosis::: Usually sufficient",
    "Anterior rhinoscopy or nasal endoscopy::: Determines the size and site of perforation",
    "CBC, ESR/CRP::: If inflammatory disease is suspected",
    "ANCA (Anti-Neutrophil Cytoplasmic Antibodies)::: If granulomatosis with polyangiitis is suspected",
    "VDRL/TPHA::: If syphilis is suspected",
    "Biopsy::: If malignancy or granulomatous disease is suspected"
  ],
  treatment: {
  surgical: [
     "Treatment depends on cause & size of septal perforation.", 
     "Small perforation::<br>- Closed by mucosal advancement flaps.",
     "Large perforation::<br>- to keep the nose crust free by<br>🔹Alkaline nasal douches<br>🔹Bland ointment application.<br>- AlloDerm.",
     "Septal button insertion in selected patients.",
     "Results of surgery is poor.",
     "A thin silastic button can be worn."
   ],
    conservative: [
      "Saline nasal irrigation",
      "Can worn Silastic obturator",
      "Lubricating nasal ointment or gel",
      "Treat the underlying cause",
      "Avoid nose picking and digital trauma"
    ]
  },
  advice: [
    "Avoid nose picking and nasal trauma",
    "Maintain nasal moisture with saline or lubricant",
    "Stop cocaine use and avoid nasal irritants",
    "Attend regular ENT follow-up if symptoms persist"
  ],
  complications: [
    "Persistent crusting",
    "Recurrent epistaxis",
    "Whistling during breathing",
    "Secondary infection",
    "Saddle nose deformity (large perforation)"
  ],
  differentialDiagnosis: [
    "Septal ulcer",
    "Septal hematoma",
    "Septal abscess",
    "Granulomatosis with polyangiitis (GPA)",
    "Nasal malignancy"
  ],
  vivaQuestions: [
  "Define septal perforation.",
  "What are the common causes of septal perforation?",
  "What are the symptoms of septal perforation?",
  "How is septal perforation diagnosed?",
  "What are the complications of septal perforation?",
  "What are the treatment options for septal perforation?"
]
},
"Nasal synechia": {
  disease: "Nasal Synechia",
  image: "images/syn.jpg",
  imageCaption: "Septal synechia",
  definition: "An abnormal fibrous adhesion between the nasal septum and the lateral nasal wall (usually the inferior or middle turbinate), resulting from healing of opposing injured mucosal surfaces.",
  causes: [
    "Surgery::: - Septoplasty<br>- SMR<br>- Functional Endoscopic Sinus Surgery (FESS)<br>- Turbinate surgery",
    "Trauma::: - Nasal injury<br>- Nasal packing or instrumentation",
    "Inflammation::: - Chronic rhinitis<br>- Chronic rhinosinusitis",
    "Infection::: Healing after nasal infection or ulceration"
  ],
  symptoms: [
    "Nasal obstruction:: Usually unilateral",
    "Difficulty in nasal breathing:: Persistent",
    "Nasal discharge:: Occasionally present",
    "Crusting:: Around the adhesion",
    "Reduced sense of smell:: Occasionally"
  ],
  signs: [
    "Anterior rhinoscopy::: Fibrous band connecting the nasal septum to the inferior or middle turbinate",
    "Nasal cavity::: Partial or complete obstruction at the site of adhesion",
    "Endoscopy::: Defines the site and extent of synechia"
  ],
  investigations: [
    "Clinical diagnosis::: Usually sufficient",
    "Anterior rhinoscopy::: Detects anterior synechia",
    "Diagnostic nasal endoscopy::: Gold standard for identifying the site and extent",
    "CT scan of nose and paranasal sinuses::: If associated sinonasal disease is suspected"
  ],
  treatment: {
    surgical: [
      "Division (lysis) / release of synechia",
      "Insertion of silastic sheet or nasal splint to prevent recurrence"
    ],
    conservative: [
      "Saline nasal irrigation",
      "Topical antibiotic or steroid ointment when indicated",
      "Regular postoperative nasal toileting"
    ]
  },
  advice: [
    "Avoid nasal trauma and nose picking",
    "Follow postoperative nasal care instructions",
    "Use saline irrigation as advised",
    "Attend follow-up to detect recurrence early"
  ],
  complications: [
    "Persistent nasal obstruction",
    "Recurrent synechia",
    "Chronic rhinosinusitis",
    "Difficulty in postoperative nasal examination"
  ],
  differentialDiagnosis: [
    "Deviated nasal septum (DNS)",
    "Inferior turbinate hypertrophy",
    "Nasal polyp",
    "Choanal atresia",
    "Nasal tumour"
  ],
  vivaQuestions: [
  "Define nasal synechia.",
  "What are the common causes of nasal synechia?",
  "What are the clinical features of nasal synechia?",
  "How is nasal synechia diagnosed?",
  "How can nasal synechia be prevented after nasal surgery?",
  "What are the treatment options for nasal synechia?"
]
},
"Fracture Nasal bones and Septum": {
  disease: "Fracture of Nasal Bones and Septum",
extraImages: [
  { section: "Classification / Types", position: "before", src: "images/dep.jpg", caption: "Depressed fracture" },
{ section: "Classification / Types", position: "before", src: "images/ang.jpg", caption: "Angulated fracture" },
{ section: "Classification / Types", position: "after", src: "images/jar.jpg", caption: "Jarjaway fracture" },
{ section: "Classification / Types", position: "after", src: "images/chev.jpg", caption: "Chevallet fracture" },
{ section: "Investigations", position: "after", src: "images/fra.jpg", caption: "Fracture nasal bone" },
{ section: "Treatment", position: "after", src: "images/wals.jpg", caption: "Walsham's forceps" },
 { section: "Treatment", position: "after", src: "images/asc.jpg", caption: "Asch's septum forcep" }
],
  definition: "A break in one or both nasal bones with or without fracture or displacement of the nasal septum, usually caused by trauma. It is the most common facial bone fracture.",
  epidemiology: [
    "Most common facial bone fracture",
    "Occurs most frequently in young adult males",
    "Common after sports injuries, assaults, road traffic accidents, and falls"
  ],
  anatomy: "The nasal skeleton consists of paired nasal bones, the frontal process of the maxilla, upper lateral cartilages, septal cartilage, perpendicular plate of the ethmoid, and vomer.<br>Support::: The nasal septum provides structural support to the external nose.<br>Blood supply::: Rich vascular supply predisposes to epistaxis and septal hematoma after trauma.",
  type: [
  "A. Nasal Bone Fractures:::",
  "Depressed fracture::<br> Due to frontal blow causing depression of the nasal bones",
  "Open-book fracture: Severe frontal blow causing outward displacement of both nasal bones with collapse of the septum",
  "Angulated fracture::<br> Due to lateral blow causing deviation of the nasal bridge with unilateral or bilateral nasal bone fracture; the septum may be buckled, displaced, or fractured",
 "B. Nasal Septal Fractures:::",
  "Jarjaway fracture::<br> Horizontal fracture caused by a frontal blow; starts just above the anterior nasal spine and extends posteriorly above the junction of the septal cartilage and vomer",
  "Chevallet fracture::<br> Vertical fracture caused by an upward blow from below; extends from the anterior nasal spine to the junction of the bony and cartilaginous dorsum",
  "Comminuted fracture::<br> Septum is crushed into multiple small fragments following severe trauma"
],
  causes: [
    "Road traffic accident::: Most common cause",
    "Assault:::  Trauma to nose from the front, side or below can result injuries to the bones & nasal septum",
    "Sports injury::: Contact sports",
    "Fall::: Domestic or occupational accidents"
  ],
  pathology: [
    "Fracture causes soft tissue edema, bleeding, and deformity",
    "Septal injury may lead to septal hematoma or septal abscess if untreated",
    "Healing with malalignment may result in permanent nasal deformity or airway obstruction"
  ],
  symptoms: [
    "Pain:: Immediately after injury",
    "Epistaxis:: Common",
    "Nasal swelling:: Develops rapidly",
    "Nasal deformity:: Crooked or depressed nose",
    "Nasal obstruction:: Due to edema, septal deviation, or hematoma",
    "Periorbital bruising:: May be present"
  ],
  signs: [
    "External nose::: Swelling, tenderness, deformity, or depression",
    "Crepitus::: May be felt over the fracture site",
    "Mobility::: Abnormal movement of fractured nasal bones",
    "Anterior rhinoscopy::: Septal deviation, laceration, or septal hematoma should be excluded",
    "Epistaxis::: Active or clotted blood may be present"
  ],
  investigations: [
    "Clinical diagnosis::: Usually sufficient",
    "Anterior rhinoscopy or nasal endoscopy::: Evaluate septal injury and septal hematoma",
    "CT scan of facial bones::: Indicated for complex facial trauma or suspected associated fractures",
    "X-ray nasal bones::: 🔹X-ray  Nose OM view/water’s view<br>🔹X-ray  Nose Lateral view<br>🔹X-ray  Nose Occlusal view<br>🔸 X-rays may or may not show fracture.<br>🔸 Diagnosis is best made on physical examination."
  ],
  treatment: {
    conservative: [
      "Ice packs",
      "Analgesics",
      "Control epistaxis if present",
      "Broad-spectrum antibiotics for open fractures when indicated"
    ],
    surgical: [
  "Simple fracture without displacement::: No surgical treatment required",
  "Fractures with displacement:::Closed reduction:: by firm digital pressure or by <br> <b>Walsham forceps:</b> Used for reduction of displaced nasal bone fracture.<br><b>Asch's forceps:</b>Used for reduction of septal fracture / deviation ",
  "Timing::: Best performed before edema develops or after edema subsides (usually 5–7 days after injury)",
  "Delayed presentation::: Reduction becomes difficult after 2 weeks"
],
  },
  advice: [
    "Seek ENT evaluation within 7-10 days after injury",
    "Avoid further nasal trauma",
    "Do not manipulate the nose",
    "Return immediately if nasal obstruction worsens or fever develops"
  ],
  complications: [
    "Persistent nasal deformity",
    "Deviated nasal septum (DNS)",
    "Septal hematoma",
    "Septal abscess",
    "Septal perforation",
    "Saddle nose deformity",
    "Chronic nasal obstruction",
    "Chronic rhinosinusitis"
  ],
  differentialDiagnosis: [
    "Nasal contusion",
    "Deviated nasal septum (DNS)",
    "Septal hematoma",
    "Septal abscess",
    "Nasal dislocation"
  ],
  vivaQuestions: [
  "Define fracture of the nasal septum.",
  "What are the common causes of nasal septal fracture?",
  "What are the clinical features of nasal septal fracture?",
  "How do you examine a patient with nasal septal fracture?",
  "What are the complications of untreated nasal septal fracture?",
  "What are the principles of management of nasal septal fracture?"
]
},
});
window.entDiseaseContent = entDiseaseContent;