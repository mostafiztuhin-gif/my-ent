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
entData.Throat = [
  { chapter: "Diseases of the Pharynx", diseases: ["Pharyngitis", "Tonsillitis", "Peritonsillar Abscess", "Anatomy of oesphagus", "Achalasia Cardia", "Carcinoma Oesophagus" ] },
  { chapter: "Diseases of the Larynx", diseases: ["Laryngitis", "Vocal Cord Nodules"] },
  { chapter: "Diseases of the Oral cavity", diseases: ["Anatomy of Salivary Glands", "Pleomorphic Adenoma of Parotid Gland", "Submandibular Sialoadenitis & Sialolithiasis", "Ranula"] }

];
window.entData = entData;

var entCatMeta = window.entCatMeta || {};
entCatMeta.Throat = { sub: "2 chapters" };
window.entCatMeta = entCatMeta;

var entDiseaseContent = window.entDiseaseContent || {};
Object.assign(entDiseaseContent, {
// disease content//

"Pharyngitis": {
disease:"Pharyngitis",
images: [
{ src: "images/ph1.jpg", caption: "Acute pharyngitis" },
{ src: "images/ph2.jpg", caption: "Chronic granular pharyngitis" }
],
extraImages: [
{ section: "Anatomy", position: "before", src: "images/ph3.jpg", caption:"Parts of Pharynx" },
{ section: "Anatomy", position: "after", src: "images/ph4.jpg", caption:"Waldeyer's ring" },
{ section: "Classification", position: "after", src: "images/ph5.jpg", caption:"Keratosis Pharyngis" },
{ section: "Complications", position: "before", src: "images/quin.jpg", caption:"Peritonsillar abscess (quinsy)" },
],
definition:"<b>Pharyngitis</b> is an acute or chronic inflammation of the mucous membrane, submucosa, and lymphoid structures of the <b>pharynx</b> (most commonly the oropharynx), typically presenting with <b>sore throat</b> and <b>odynophagia</b>.<br>Synonyms:::🔹<b>Sore throat</b><br>🔹<b>Acute pharyngotonsillitis</b> (when tonsils are concurrently involved)",
epidemiology:[
  "<b>70–90%</b> of acute pharyngitis cases in both adults and children are <b>viral</b> in origin.",
  "<b>Group A Beta-Haemolytic Streptococcus (GABHS / <i>Streptococcus pyogenes</i>)</b> accounts for <b>15–30%</b> of cases in children (peak age 5–15 years) and only <b>5–15%</b> in adults.",
  "Incidence peaks during <b>late winter and early spring</b>, spreading primarily via respiratory droplets and close contact.",
  "Chronic pharyngitis is predominantly seen in middle-aged adults exposed to persistent environmental irritants, smoking, or laryngopharyngeal reflux (LPR).",
  "Incubation period of GABHS pharyngitis is about 2–5 days. "
],
anatomy:[
  "Pharynx Divisions::: 🔹 <b>Nasopharynx</b> (behind nasal cavity), <b>Oropharynx</b> (behind oral cavity; commonest site), and <b>Hypopharynx / Laryngopharynx</b>.",
  "Waldeyer's Ring::: 🔹 Subepithelial lymphoid tissue ring at oropharyngeal isthmus comprising the <b>adenoids</b>, <b>tubal tonsils</b>, <b>palatine tonsils</b>, <b>lingual tonsils</b>, and <b>lateral pharyngeal bands</b>.<br>🔹 Acts as the first line of mucosal immune defence against inhaled and ingested pathogens.",
  "Mucosal Lining::: 🔹 Oropharynx is lined by <b>non-keratinized stratified squamous epithelium</b>, which resists mechanical friction from swallowing.<br>🔹 Rich sensory innervation via the <b>glossopharyngeal nerve (CN IX)</b> explains referred otalgia via Jacobson's nerve."
],
classification:[
  "By Duration::: 🔹 <b>Acute Pharyngitis:</b> Sudden onset lasting < 1–2 weeks (mostly infectious).<br>🔹 <b>Chronic Pharyngitis:</b> Persistent inflammation > 3 months (mostly non-infectious/irritative).",
  "By Aetiology (Acute)::: 🔹 <b>Viral</b> (70–90%),<br>🔹 <b>Bacterial</b> (10–30%, predominantly GABHS),<br>🔹 <b>Fungal</b> (<i>Candida albicans</i> — immunocompromised/steroid inhaler users),<br>🔹 <b>Non-infectious</b> (trauma, thermal/chemical burns, allergy).",
  "Morphological Types of Chronic Pharyngitis::: 🔹 <b>Chronic Catarrhal (Simple) Pharyngitis:</b> Mild congestion and mucosal thickening.<br>🔹 <b>Chronic Hypertrophic (Granular) Pharyngitis:</b> Hyperplasia of subepithelial lymphoid follicles on the posterior pharyngeal wall (<b>'granular pharyngitis'</b>) and hypertrophied lateral pharyngeal bands.<br>🔹 <b>Chronic Atrophic Pharyngitis:</b> Thin, dry mucosa with loss of glands.",
  "Brief Definitions — Acute Types:::",
  "Viral Pharyngitis:: The commonest type. Mild sore throat with cough, coryza and hoarseness. Self-limiting in about a week. No antibiotic is needed.",
  "Acute Streptococcal (GABHS) Pharyngitis:: Sudden sore throat with fever, tonsillopharyngeal erythema or exudate and tender anterior cervical nodes, usually in children aged 5–15 years. Needs an antibiotic to prevent rheumatic fever.",
  "Scarlet Fever:: GABHS pharyngitis with erythrogenic toxin, giving a fine sandpaper rash, strawberry tongue and circumoral pallor.",
  "Pharyngoconjunctival Fever:: Adenovirus infection with fever, pharyngitis and conjunctivitis; spreads in swimming pools and schools.",
  "Herpangina:: Coxsackie A virus infection in children (summer and autumn) with small vesicles and ulcers on the soft palate, anterior pillars and uvula.",
  "Infectious Mononucleosis Pharyngitis:: EBV infection with exudative pharyngotonsillitis, posterior cervical nodes, splenomegaly and atypical lymphocytes.",
  "Diphtheritic Pharyngitis:: <i>Corynebacterium diphtheriae</i> infection with a grey, adherent membrane that bleeds on removal, bull neck and toxaemia.",
  "Vincent's Angina (Acute Ulcerative Membranous Pharyngitis):: <i>Fusobacterium</i> and <i>Borrelia vincentii</i> infection with painful ulcers and a pseudomembrane on one tonsil or the gums, with foul breath.",
  "Candidal Pharyngitis (Oropharyngeal Candidiasis):: White curd-like patches that can be wiped off, in immunocompromised patients and steroid inhaler users.",
  "Gonococcal Pharyngitis:: <i>Neisseria gonorrhoeae</i> infection from oro-genital contact; often silent or mild.",
  "Acute Non-infectious Pharyngitis:: Caused by hot food, chemicals, trauma, allergy or irritant gases.",
  "Brief Definitions — Chronic Types:::",
  "Chronic Catarrhal Pharyngitis:: Persistent congestion and excess mucus of the pharyngeal mucosa without significant thickening.",
  "Chronic Hypertrophic (Granular) Pharyngitis:: Enlargement of lymphoid follicles on the posterior pharyngeal wall, seen as red nodules ('granules').",
  "Lateral Pharyngitis:: Hypertrophy of the lateral pharyngeal bands behind the posterior pillars, often after tonsillectomy or chronic infection.",
  "Chronic Atrophic Pharyngitis (Pharyngitis Sicca):: Thin, dry, glazed mucosa with crusts; usually follows atrophic rhinitis or long-standing mouth breathing.",
  "Chronic Specific Pharyngitis:: Pharyngeal involvement in tuberculosis, syphilis or leprosy.",
  "Keratosis Pharyngis::It is a benign condition characterized by horny excrescences on the surface of tonsils, pharyngeal wall or lingual tonsils.They appear as white or yellowish dots. These  excrescences are the result of hypertrophy and keratinization of epithelium. They are firmly adherent and cannot  be wiped off . There is no accompanying inflammation nor any constitutional symptoms and thus  can be easily differentiated from acute follicular tonsillitis.<br>The disease may show spontaneous regression and  may not require any specific treatment except for reassurance to the patient."
],
table: {
  title: "Viral Pharyngitis vs Bacterial (GABHS) Pharyngitis",
  headers: ["Feature", "Viral Pharyngitis", "Bacterial (GABHS) Pharyngitis"],
  rows: [
    ["Incidence", "70–90% of all cases", "15–30% in children; 5–15% in adults"],
    ["Onset & Fever", "Gradual onset; low-grade or absent fever", "Sudden onset; high fever (>38°C)"],
    ["Associated Symptoms", "Cough, coryza, hoarseness, conjunctivitis", "Absence of cough; headache, abdominal pain/vomiting in children"],
    ["Oropharynx", "Diffuse mild erythema; vesicles/ulcers (Coxsackie/HSV)", "Beefy-red pharynx, tonsillar exudates, palatal petechiae"],
    ["Lymph Nodes", "Absent or mild non-tender nodes", "Tender, enlarged anterior cervical (jugulodigastric) nodes"],
    ["Treatment", "Symptomatic only (no antibiotics)", "10-day Penicillin / Amoxicillin course + symptomatic care"]
  ]
},
table1: {
  title: "Chronic Hypertrophic (Granular) vs Atrophic Pharyngitis",
  headers: ["Feature", "Hypertrophic (Granular)", "Atrophic (Pharyngitis Sicca)"],
  rows: [
    ["Mucosa", "Thick, congested, red granules on the posterior wall", "Thin, dry, pale and glazed"],
    ["Lateral bands", "Hypertrophied", "Not hypertrophied"],
    ["Main symptom", "Hawking, foreign body sensation, morning cough", "Dryness of throat, crusts, cough"],
    ["Association", "Chronic sinusitis, post-nasal drip, smoking, voice abuse", "Atrophic rhinitis, mouth breathing"],
    ["Treatment", "Remove the cause; gargles; cautery of granules only if troublesome", "Humidification, saline, glycerine; treat atrophic rhinitis"]
  ]
},
causes:[
  "Infectious (Acute)::: Viral and bacterial pathogens transmitted via respiratory droplets.",
  "Non-Infectious / Chronic Causes:: 🔹<b>Persistent upper airway infection:</b> Chronic sinusitis with post-nasal drip (PND), chronic tonsillitis, dental sepsis.<br>🔹<b>Mouth breathing:</b> Nasal obstruction (DNS, polyps, adenoid hypertrophy) causing mucosal drying.<br>🔹<b>Environmental irritants:</b> Cigarette smoking, tobacco chewing, industrial dust, fumes, dry air.<br>🔹<b>Reflux disease:</b> Laryngopharyngeal reflux (LPR) / GERD.<br>🔹<b>Voice abuse:</b> Teachers, singers, hawkers."
],
factors:[
  "Predisposing / Risk Factors::: 🔹 Exposure to cold, dry air and seasonal weather changes,<br>🔹 Poor oral hygiene and malnutrition.<br>🔹 Immunosuppression (HIV, diabetes, chemotherapy, prolonged inhaled or systemic steroids),"
],
organisms:[
  "Viral Pathogens (Commonest)::: 🔹<b>Rhinovirus</b> (single commonest cause overall),<br>🔹<b>Adenovirus</b> (causes pharyngoconjunctival fever),<br>🔹<b>Coronavirus</b> (including SARS-CoV-2),<br>🔹<b>Influenza A & B</b> and <b>Parainfluenza viruses</b>,<br>🔹<b>Epstein-Barr Virus (EBV)</b> (infectious mononucleosis),<br>🔹<b>Coxsackievirus A</b> (herpangina, hand-foot-and-mouth disease),<br>🔹<b>Herpes Simplex Virus (HSV-1)</b>.",
  "Bacterial Pathogens::: 🔹<b><i>Streptococcus pyogenes</i> (Group A Beta-Haemolytic Streptococcus — GABHS)</b> — commonest bacterial cause,<br>🔹Group C and G Streptococci,<br>🔹<i>Corynebacterium diphtheriae</i> (diphtheritic pharyngitis),<br>🔹<i>Arcanobacterium haemolyticum</i> (scarlatiniform rash in adolescents),<br>🔹<i>Mycoplasma pneumoniae</i> and <i>Chlamydophila pneumoniae</i>,<br>🔹<i>Neisseria gonorrhoeae</i> (oro-genital contact),<br>🔹<i>Fusobacterium necrophorum</i> (associated with Lemierre's syndrome),<br>🔹<i>Borrelia vincentii</i> + <i>Fusobacterium</i> (Vincent's angina).",
  "Fungal::: 🔹<b><i>Candida albicans</i></b> (oropharyngeal candidiasis)."
],
pathology:[
  "Primary Pathogenesis::: Direct mucosal invasion by viruses/bacteria or toxin-mediated epithelial injury triggers local vasodilation and immune cell recruitment.",
  "Pathogen adherence to pharyngeal epithelium (e.g., M-protein and lipoteichoic acid in GABHS)",
  "FLOW_ARROW",
  "Release of inflammatory mediators (bradykinin, prostaglandins, cytokines)",
  "FLOW_ARROW",
  "Mucosal hyperaemia, oedema, and sensory nerve ending irritation (sore throat)",
  "FLOW_ARROW",
  "Polymorphonuclear leukocyte infiltration and fibrinous exudate formation (in bacterial cases)",
  "FLOW_ARROW",
  "Reactive lymphoid hyperplasia of Waldeyer's ring and anterior cervical lymphadenitis",
  "Chronic Pathology::: Persistent irritation leads to mucosal hypertrophy, hypersecretion of seromucinous glands, and hypertrophy of subepithelial lymphoid nodules on the posterior pharyngeal wall.",
  "Post-streptococcal Sequelae::: Antibodies to the streptococcal M protein cross-react with heart, joint and brain tissue (acute rheumatic fever), and immune complexes damage the glomeruli (post-streptococcal glomerulonephritis)."
],
symptoms:[
  "<b>Sore throat</b> (scratchiness, dryness, or raw sensation), which is the cardinal symptom.",
  "<b>Odynophagia</b> (painful swallowing) and mild dysphagia.",
  "<b>Fever, chills, and malaise</b> (typically high-grade >38°C in bacterial pharyngitis).",
  "<b>Referred otalgia</b> (via glossopharyngeal nerve).",
  "Viral prodrome (suggests viral aetiology): <b>coryza (rhinorrhoea), cough, hoarseness, conjunctivitis, or diarrhoea</b>.",
  "Chronic pharyngitis: Constant <b>hawking</b> (clearing throat), foreign body sensation (globus), and morning dry throat."
],
signs:[
  "Oropharyngeal Examination:::",
  "<b>Pharyngeal erythema</b> (fiery red posterior pharyngeal wall and pillars) and mucosal oedema.",
  "<b>Tonsillar enlargement and exudates</b> (yellowish-white patchy or confluent exudates).",
  "<b>Palatal petechiae</b> ('doughnut lesions' on soft palate — highly suggestive of GABHS).",
  "<b>Uvular oedema</b> and erythema.",
  "<b>Granular appearance:</b> Reddish lymphoid nodules on the posterior pharyngeal wall with hypertrophied lateral pharyngeal bands (in chronic granular pharyngitis).",
 "<b>Scarlatiniform rash</b> (sandpaper-like rash) and <b>strawberry tongue</b> in Scarlet fever (erythrogenic toxin of GABHS).",
  "Neck Examination:::",
  "<b>Tender, enlarged anterior cervical (jugulodigastric) lymph nodes</b>. (Posterior cervical lymphadenopathy + hepatosplenomegaly suggests EBV)."
],
investigations:[
  "Clinical Scoring (Modified Centor / McIsaac Score)::: Used to estimate probability of GABHS and guide testing/antibiotics:<br>🔹 Age 3–14 yrs (+1), 15–44 yrs (0), ≥45 yrs (-1)<br>🔹 Absence of cough (+1)<br>🔹 Tender anterior cervical lymphadenopathy (+1)<br>🔹 Tonsillar swelling or exudate (+1)<br>🔹 Temperature >38°C (+1)<br>🔹 <b>Interpretation:</b> Score ≤1 (no test/antibiotic); Score 2–3 (perform RADT/culture); Score ≥4 (high probability; test or consider empiric antibiotic).",
  "FeverPAIN Score (UK, NICE)::: One point each for <b>F</b>ever in the last 24 hours, <b>P</b>urulence, <b>A</b>ttending within 3 days, <b>I</b>nflamed tonsils, and <b>N</b>o cough or coryza. Score 0–1: no antibiotic; 2–3: consider delayed prescription; 4–5: consider immediate antibiotic.",
  "Rapid Antigen Detection Test (RADT)::: Detects GABHS cell wall carbohydrate antigen within minutes; <b>specificity >95%</b>, sensitivity ~80–85%.",
  "Throat Swab Culture::: <b>Gold standard</b> for confirming GABHS (90–95% sensitivity). Recommended in children/adolescents if RADT is negative.",
  "Blood Tests::: 🔹 <b>CBC:</b> Neutrophilic leukocytosis in bacterial infection; atypical lymphocytosis (>10%) in EBV.<br>🔹 <b>Monospot test / EBV serology:</b> If infectious mononucleosis is suspected.<br>🔹 <b>ASO titre:</b> Useful retrospectively for post-streptococcal sequelae, <b>not</b> for acute diagnosis.",
  "Specific Tests (When Indicated)::: <b>Albert stain / culture on Loeffler's serum</b> slope (if <b>diphtheria</b> suspected); flexible <b>nasopharyngolaryngoscopy</b> (in chronic pharyngitis to rule out LPR or malignancy).",
  "Do Not Test When::: <b>Clear viral features</b> (cough, rhinorrhoea, hoarseness, oral ulcers) are present."
],
treatment:{
conservative:[
  "Goals of treatment::: 🔹Relieve pain and fever, <br>🔹Eradicate GABHS (when confirmed) to prevent acute rheumatic fever and suppurative complications, <br>🔹Avoid unnecessary antibiotic resistance.",
  "General and symptomatic care (all patients):::",
  "Rest, plenty of fluids and a soft diet.",
  "Warm saline gargles and medicated lozenges or benzydamine gargle for local relief.",
  "Paracetamol or ibuprofen for pain and fever.",
  "Avoid aspirin in children::: Risk of Reye's syndrome.",
  "Corticosteroids::: Not recommended routinely in GABHS pharyngitis.",
  "Viral pharyngitis:::",
  "Symptomatic treatment only. <b>No antibiotics.</b>",
  "Bacterial (GABHS) pharyngitis — when to give antibiotics:::",
  "Give antibiotics only when GABHS is <b>confirmed</b> by RADT or culture (IDSA, CDC) or the score is high (Centor 3–4, FeverPAIN 4–5; NICE).",
  "Antibiotic of choice::: 🔹<b>Penicillin V:</b> Children 250 mg two or three times daily; adolescents and adults 250 mg four times daily or 500 mg twice daily, for <b>10 days</b>.<br>🔹<b>Amoxicillin:</b> 50 mg/kg once daily (maximum 1,000 mg) or 25 mg/kg twice daily for <b>10 days</b>.<br>🔹<b>Benzathine penicillin G:</b> Single IM dose (600,000 U if below 27 kg; 1,200,000 U if 27 kg or more), useful when compliance is doubtful.",
  "Why 10 days::: To eradicate GABHS and prevent acute rheumatic fever. (NICE UK allows 5–10 days of penicillin V.)",
  "Penicillin allergy (non-severe)::: First-generation cephalosporin, e.g. cephalexin or cefadroxil for 10 days.",
  "Severe penicillin allergy::: 🔹Clindamycin for 10 days,<br>🔹Azithromycin for 5 days,<br>🔹Clarithromycin for 10 days.",
  "Specific Types:::",
  "Candidal pharyngitis:: Nystatin suspension or fluconazole; treat the cause (rinse mouth after steroid inhaler).",
  "Diphtheria:: Isolation, diphtheria antitoxin and penicillin or erythromycin; watch the airway.",
  "Vincent's angina:: Penicillin with metronidazole, oral hygiene and mouthwash.",
  "Infectious mononucleosis:: Supportive care. Avoid ampicillin and amoxicillin (rash); steroids only for airway obstruction.",
  "Gonococcal pharyngitis:: Ceftriaxone as per current guidelines and treat contacts.",
  "Herpangina:: Supportive treatment (fluids, analgesics).",
  "Chronic pharyngitis:::",
  "Treat the cause::: 🔹Chronic sinusitis, chronic tonsillitis and dental sepsis,<br>🔹Nasal obstruction (mouth breathing),<br>🔹Reflux (PPI and lifestyle advice),<br>🔹Allergic rhinitis.",
  "Avoid irritants::: Stop smoking<br> Tobacco chewing<br>  Alcohol<br> Spicy food<br> Dry or dusty air.",
  "Local measures::: Warm saline gargles or Iodine gargles<br> Steam inhalation.",
  "Voice rest and voice training for voice abusers.",
  "Atrophic type::: Humidification, saline, glycerine and treatment of atrophic rhinitis."
],
surgical:[
"According to cause:::",
"Tonsillectomy:: For recurrent GABHS pharyngotonsillitis meeting the <b>Paradise criteria</b> (AAO-HNS 2019): 🔹At least 7 episodes in the past year, <br>🔹At least 5 episodes per year for 2 years, or <br>🔹At least 3 episodes per year for 3 years,<br>with a documented sore throat plus fever, tonsillar exudate, tender cervical nodes or a positive GABHS test.<br>🔹Adenoidectomy<br> 🔹Septoplasty<br>🔹Polypectomy <br> 🔹Sinus surgery to relieve mouth breathing and post-nasal drip<br>🔹Incision and drainage of peritonsillar or parapharyngeal abscess.",
  "Chronic granular pharyngitis::: Cautery of troublesome granules (chemical, electro- or cryocautery) is rarely needed."
]
},
advice:[
  "Complete the full antibiotic course (usually 10 days for GABHS) even when symptoms improve.",
  "Take plenty of fluids, rest and soft food.",
  "Do not share utensils, cups or towels; cover the mouth when coughing.",
  "Wash hands often. Replace the toothbrush after treatment.",
  "Quit smoking and avoid tobacco, alcohol and irritants.",
],
complications:[
  "Suppurative Complications::: 🔹Peritonsillar abscess (quinsy),<br>🔹Parapharyngeal and retropharyngeal abscess,<br>🔹Suppurative cervical lymphadenitis,<br>🔹Otitis media, sinusitis and mastoiditis",
  "Non-suppurative Complications (GABHS)::: 🔹<b>Acute rheumatic fever</b> (about 2–3 weeks after infection),<br>🔹<b>Post-streptococcal glomerulonephritis</b> (about 1–2 weeks after infection),<br>🔹Scarlet fever, reactive arthritis.",
  "Other::: Airway obstruction in diphtheria and infectious mononucleosis; toxic complications of diphtheria (myocarditis, neuropathy)."
],
differentialDiagnosis:[
  "Acute tonsillitis and acute pharyngotonsillitis.",
  "Infectious mononucleosis.",
  "Diphtheria.",
  "Vincent's angina.",
  "Herpangina and hand-foot-and-mouth disease.",
  "Oropharyngeal candidiasis.",
  "Peritonsillar abscess (trismus, uvular deviation).",
  "Epiglottitis and supraglottitis (severe pain, drooling, stridor).",
  "Agranulocytosis and leukaemia (ulcerative necrotic pharyngitis).",
  "Acute HIV infection.",
  "Laryngopharyngeal reflux and pharyngeal malignancy (for chronic symptoms)."
],
prognosis:[
  "Viral pharyngitis is self-limiting and usually settles within about a week.",
  "GABHS pharyngitis improves within 1–2 days of antibiotics, and treatment reduces the risk of rheumatic fever and suppurative complications.",
  "Chronic pharyngitis improves only when the cause is removed, and recurrence is common if irritants continue."
],
vivaQuestions:[
  "1. What is pharyngitis?",
  "2. What are the types of acute pharyngitis? Define each briefly.",
  "3. What are the types of chronic pharyngitis?",
  "4. What is the commonest cause of acute pharyngitis?",
  "5. What is the commonest bacterial cause of acute pharyngitis?",
  "6. What are the Centor criteria and how are they used?",
  "7. How do you confirm GABHS pharyngitis?",
  "8. What is the antibiotic of choice for GABHS pharyngitis and for how long?",
  "9. Why is a 10-day course of penicillin given?",
  "10. What is the treatment in a patient allergic to penicillin?",
  "11. What are the complications of GABHS pharyngitis?",
  "12. What are palatal petechiae and what do they suggest?",
  "13. What is herpangina?",
  "14. What are the features of diphtheritic pharyngitis?",
  "15. What is Vincent's angina?",
  "16. What is chronic granular pharyngitis and how is it treated?",
  "17. What are lateral pharyngeal bands?",
  "18. What is pharyngitis sicca?",
  "19. What are the indications of tonsillectomy in recurrent sore throat?",
  "20. Why should aspirin be avoided in children with a sore throat?"
],
// Pharyngitis
seq: [
`A 9-year-old boy presents with sudden severe sore throat, fever of 39°C, headache and vomiting for 2 days. He has no cough or running nose. On examination, the tonsils are enlarged with whitish exudate and there are tender enlarged jugulodigastric lymph nodes.
a) What is your diagnosis?
b) What are the causative organisms?
c) Write down the investigations.
d) Write down the management and complications.`,

`A 45-year-old male smoker, a teacher, complains of constant throat clearing, a foreign body sensation and dry throat in the morning for 8 months. On examination, there are red granules on the posterior pharyngeal wall.
a) What is your diagnosis?
b) Write down the causes.
c) Write down the differential diagnosis.
d) Write down the management.`
],

saq: [
`Centor criteria:
a) Name the criteria.
b) How do you interpret the score?
c) What is the role of the rapid antigen test?`,

`Acute streptococcal pharyngitis:
a) Mention the antibiotic of choice and the duration.
b) Mention 2 non-suppurative complications.
c) Mention 2 suppurative complications.`,

`Chronic pharyngitis:
a) Mention 3 types.
b) Mention 3 causes.
c) Mention 3 measures of treatment.`
],

mcq: [
  {
    q: "Acute pharyngitis",
    options: [
      { text: "Most cases are viral", answer: true },
      { text: "GABHS is the commonest bacterial cause", answer: true },
      { text: "Palatal petechiae suggest GABHS", answer: true },
      { text: "Cough and coryza favour a bacterial cause", answer: false },
      { text: "Antibiotics are routinely given for all sore throats", answer: false }
    ],
    explanation: "Acute pharyngitis:: Cough, coryza, hoarseness and oral ulcers suggest a viral cause, and antibiotics are not needed. Antibiotics are given when GABHS is confirmed or the score is high."
  },
  {
    q: "Group A streptococcal pharyngitis",
    options: [
      { text: "Penicillin V or amoxicillin for 10 days is the first-line treatment", answer: true },
      { text: "ASO titre is used for the acute diagnosis", answer: false },
      { text: "Rapid antigen detection test has high specificity", answer: true },
      { text: "Acute rheumatic fever can follow it", answer: true },
      { text: "Aspirin is advised in children for fever", answer: false }
    ],
    explanation: "GABHS:: ASO titre is useful only retrospectively. Aspirin is avoided in children because of Reye's syndrome."
  },
  {
    q: "Types of pharyngitis",
    options: [
      { text: "Herpangina is caused by Coxsackie A virus", answer: true },
      { text: "Pharyngoconjunctival fever is caused by adenovirus", answer: true },
      { text: "Diphtheria produces a grey adherent membrane that bleeds on removal", answer: true },
      { text: "Vincent's angina is caused by Fusobacterium and Borrelia vincentii", answer: true },
      { text: "Chronic granular pharyngitis is caused by atrophy of lymphoid follicles", answer: false }
    ],
    explanation: "Chronic granular pharyngitis:: is caused by hypertrophy (enlargement) of the subepithelial lymphoid follicles, not atrophy."
  }
],

sba: [
  {
    q: "The commonest single cause of acute pharyngitis is",
    options: ["Group A Streptococcus", "Rhinovirus", "Candida albicans", "Corynebacterium diphtheriae"],
    answer: 1,
    explanation: "Answer:: B. Rhinovirus<br>Viruses cause 70–90% of acute pharyngitis, and rhinovirus is the commonest."
  },
  {
    q: "The antibiotic of choice for confirmed GABHS pharyngitis is",
    options: ["Ciprofloxacin", "Penicillin V or amoxicillin for 10 days", "Metronidazole", "Gentamicin"],
    answer: 1,
    explanation: "Answer:: B. Penicillin V or amoxicillin for 10 days<br>This eradicates GABHS and prevents acute rheumatic fever."
  },
  {
    q: "Sandpaper-like rash with strawberry tongue after a sore throat is seen in",
    options: ["Herpangina", "Scarlet fever", "Diphtheria", "Infectious mononucleosis"],
    answer: 1,
    explanation: "Answer:: B. Scarlet fever<br>It is caused by the erythrogenic toxin of GABHS."
  },
  {
    q: "Vesicles and ulcers on the soft palate and anterior pillars in a child in summer are seen in",
    options: ["Herpangina", "Vincent's angina", "Candidiasis", "Gonococcal pharyngitis"],
    answer: 0,
    explanation: "Answer:: A. Herpangina<br>It is caused by Coxsackie A virus and is self-limiting."
  },
  {
    q: "Chronic hypertrophic (granular) pharyngitis is due to",
    options: ["Atrophy of mucous glands", "Hypertrophy of subepithelial lymphoid follicles", "Fungal infection", "Fibrosis of the constrictor muscles"],
    answer: 1,
    explanation: "Answer:: B. Hypertrophy of subepithelial lymphoid follicles<br>Red granules are seen on the posterior pharyngeal wall, with hypertrophied lateral bands."
  }
],
},

"Anatomy of oesphagus":{
disease:"Anatomy of oesphagus",
images: [
{ src: "images/eso4.jpg", caption: "Oesophagus" },
{ src: "images/eso5.jpg", caption: "Constriction level of oesophagus" },
{ src: "images/eso1.jpg", caption: "Parts, Constriction & Sphincter" },
{ src: "images/eso6.jpg", caption: "Muscle layer" }

],
extraImages: [
 { section: "Anatomy / Physiology", position: "before", src: "images/eso2.jpg", caption:"Muscle layer & innervation" },
{ section: "Anatomy / Physiology", position: "after", src: "images/eso3.jpg", caption:"Mechanism of swallowing" },
],
anatomy:[
"Oesophagus::: A muscular tube, <b>~25 cm long</b> and about 20 mm in diameter, connecting the pharynx to the stomach. Extends from the lower border of the cricoid cartilage (level of C6 vertebra) to the cardiac orifice of the stomach (level of T11 vertebra).",
"Parts of Oesophagus::: 🔹<b>Cervical part</b> (C6–T1/2) — 5 cm<br>🔹<b>Thoracic part</b> (T1/2–T10/11) — 20 cm<br>🔹<b>Abdominal part</b> (T10/11–T12) — 2–5 cm",
"Wall of the Oesophagus::: Four layers from inward to outward:<br>1. Mucous membrane<br>2. Submucosa<br>3. Muscular coat<br>4. Outer fibrous layer (adventitia/serosa)",
"Mucosa (innermost layer)::: 🔹<b>Epithelium</b> — non-keratinized stratified squamous epithelium<br>🔹<b>Lamina propria</b> — connective tissue with blood vessels and immune cells<br>🔹<b>Muscularis mucosae</b> — thin layer of smooth muscle",
"Submucosa::: Contains connective tissue, blood vessels, lymphatics, and submucosal glands that secrete mucus for lubrication.",
"Muscular Coat (Muscularis Externa)::: Composed of two layers:<br>🔹<b>Outer longitudinal muscle:</b> 🔹Muscle fibers run lengthwise along the esophagus.<br>🔹 Shortens the oesophagus during swallowing<br>🔹<b>Inner circular muscle:</b> 🔹Muscle fibers encircle the esophagus.<br>🔹Constricts the lumen and propels food downward<br>Muscle types & actions::<br>🔹Upper 1/3 — skeletal (voluntary) muscle<br>🔹Middle 1/3 — mixed skeletal and smooth muscle<br>🔹Lower 1/3 — smooth (involuntary) muscle",
"Outer Layer::: 🔹<b>Adventitia</b> — fibrous connective tissue (most of the oesophagus, no serosa)<br>🔹<b>Serosa</b> — peritoneal covering present only in the short abdominal part",
"Constrictions of the Oesophagus (from incisor teeth)::: 🔹<b>15 cm</b> — Cricopharyngeal sphincter (cricopharyngeus muscle, part of inferior constrictor, at C6)<br>🔹<b>25 cm</b> — Crossed by the aortic arch (T4)<br>🔹<b>28 cm</b> — Crossed by the left principal bronchus (T5)<br>🔹<b>40 cm</b> — Where the oesophagus pierces the diaphragm (T10)",
"Sphincters of Oesophagus:::",
"Upper Oesophageal Sphincter (UES):: A true sphincter formed by the cricopharyngeus muscle (part of inferior constrictor). Under conscious/voluntary control — active during breathing, eating, belching and vomiting; prevents food and secretions from entering the larynx.",
"Lower Oesophageal Sphincter (LES):: Not a true anatomical sphincter — a bundle of muscle at the gastro-oesophageal junction. Involuntary; when closed, prevents reflux of gastric contents. Closure is maintained by intrinsic muscle tone, the encircling right crus of the diaphragm, oblique gastric fibres, the thoracoabdominal pressure gradient, and the angle of the oesophagogastric junction.",
"Curvature::: Follows the curvature of the spine posteriorly, deviates left initially, returns to the midline in the posterior mediastinum, then curves left again as it crosses the descending thoracic aorta to pierce the diaphragm.",
"Blood Supply::: <b>Arterial:</b><br>🔹Cervical part — Inferior thyroid artery<br>🔹Thoracic part — Descending thoracic aorta<br>🔹Abdominal part — Left gastric artery<br><b>Venous drainage:</b><br>🔹Cervical part — Inferior thyroid vein<br>🔹Thoracic part — Azygos and hemiazygos veins<br>🔹Abdominal part — Left gastric vein<br>Note: The lower end of the oesophagus is an important site of porto-systemic anastomosis.",
"Lymphatic Drainage::: 🔹Cervical part — Lower deep cervical and paratracheal lymph nodes<br>🔹Thoracic part — Posterior mediastinal and tracheobronchial nodes<br>🔹Abdominal part — Left gastric nodes",
"Nerve Supply::: 🔹<b>Smooth muscle</b> (lower 2/3) — parasympathetic fibres from the vagus, synapsing in the submucosal (Meissner's) plexus and myenteric (Auerbach's) plexus<br>🔹<b>Striated muscle</b> (upper 1/3) — recurrent laryngeal nerve<br>🔹<b>Sympathetic supply</b> — from the sympathetic trunk",
"Physiology — Mechanism of Swallowing::: Swallowing moves food from the mouth to the stomach in three phases:",
"Oral phase (Voluntary):: Food is chewed, lubricated with saliva, and formed into a bolus by the tongue → bolus pushed into the oropharynx.",
"Pharyngeal phase (Involuntary):: Soft palate elevates and closes the nasopharynx → epiglottis covers the larynx, protecting the airway → UES relaxes → bolus enters the oesophagus.",
"Oesophageal phase (Involuntary):: Peristaltic waves propel the bolus downward → LES relaxes → bolus enters the stomach.",
],
},

"Achalasia Cardia": {
disease:"Achalasia Cardia",
image: "images/ach.jpg",
imageCaption: "Achalasia Cardia",
extraImages: [
 { section: "Pathology", position: "before", src: "images/eso2.jpg", caption:"Muscle layer & innervation" },
{ section: "Investigations", position: "before", src: "images/ach1.jpg", caption:"Dilated oesophagus with bird-beak narrowing" },
 { section: "Investigations", position: "after", src: "images/ach2.jpg", caption:"Dilated oesophagus with bird-beak narrowing" },
{ section: "Treatment", position: "after", src: "images/ach3.jpg", caption:"Heller's cardiomyotomy" },
],
definition:"<b>Achalasia Cardia</b> (Cardiospasm / Oesophagiectasia): A primary oesophageal motility disorder characterized by failure of relaxation of the lower oesophageal sphincter (LES) and loss of oesophageal peristalsis, resulting in functional obstruction at the gastro-oesophageal junction.",
epidemiology:[
"Uncommon disorder; annual incidence ~1 per 100,000.",
"Affects both sexes equally.",
"Typically presents in young to middle adulthood (20–50 years), though it can occur at any age."
],
anatomy:[
"Oesophageal muscular actions:::🔹Upper 1/3 — <b>skeletal (voluntary) muscle</b><br>🔹Middle 1/3 — <b>mixed skeletal and smooth muscle</b><br>🔹Lower 1/3 — <b>smooth (involuntary) muscle</b></b>",
"Sphincters of Oesophagus:::",
"Upper Oesophageal Sphincter (UES):: A true sphincter formed by the cricopharyngeus muscle (part of inferior constrictor). Under conscious/voluntary control — active during breathing, eating, belching and vomiting; prevents food and secretions from entering the larynx.",
"Lower Oesophageal Sphincter (LES):: Not a true anatomical sphincter — a bundle of muscle at the gastro-oesophageal junction. Involuntary; when closed, prevents reflux of gastric contents. Closure is maintained by intrinsic muscle tone, the encircling right crus of the diaphragm, oblique gastric fibres, the thoracoabdominal pressure gradient, and the angle of the oesophagogastric junction.",
"Nerve Supply::: 🔹<b>Smooth muscle</b> (lower 2/3) — parasympathetic fibres from the vagus, synapsing in the <b>submucosal (Meissner's) plexus</b> and <b>myenteric (Auerbach's) plexus</b><br>🔹<b>Striated muscle</b> (upper 1/3) — recurrent laryngeal nerve<br>🔹<b>Sympathetic supply</b> — from the sympathetic trunk",
"Mechanism of Swallowing::: Swallowing moves food from the mouth to the stomach in three phases:",
"Oral phase (Voluntary):: Food is chewed, lubricated with saliva, and formed into a bolus by the tongue → bolus pushed into the oropharynx.",
"Pharyngeal phase (Involuntary):: Soft palate elevates and closes the nasopharynx → epiglottis covers the larynx, protecting the airway → <b>UES relaxes </b>→ bolus enters the oesophagus.",
"Oesophageal phase (Involuntary):: Peristaltic waves propel the bolus downward → <b>LES relaxes</b> → bolus enters the stomach.",
],
classification:[
"By Aetiology:::",
"Primary (idiopathic) achalasia:: True achalasia with no identifiable cause — the classic form.",
"Secondary achalasia (Pseudoachalasia):: Achalasia-like picture from another cause — malignancy at the cardia/GE junction, or Chagas disease (Trypanosoma cruzi infection destroying myenteric ganglion cells).",
"Chicago Classification (by high-resolution manometry):::",
"Type I (classic):: Minimal oesophageal pressurization, absent contractility.",
"Type II:: Pan-oesophageal pressurization on ≥20% of swallows — best prognosis and best treatment response.",
"Type III (spastic):: Premature/spastic distal contractions — worst prognosis, often needs more aggressive treatment."
],
factors:[
"Exact aetiology unknown; risk factors and associations include:",
"Possible autoimmune predisposition (association with certain HLA subtypes).",
"Possible prior viral infection (e.g. Herpes simplex) triggering neuronal damage.",
"Chagas disease (endemic areas — Central/South America) as a recognised secondary cause.",
"Rarely familial; may coexist with Allgrove (triple-A) syndrome in children."
],
causes:[
"Exact cause is unknown:::", 
"Some proposed theories::",
"Degeneration of ganglion cells in the myenteric (Auerbach's) plexus .",
"Pinch cock action of the diaphragmatic cruras.",
"Selective loss of inhibitory neurons (producing NO/VIP) with relative preservation of excitatory cholinergic neurons.",
"Vagal nerve dysfunction which is the principal motor nerve of the oesophagus.",
"Possible autoimmune-mediated neuronal destruction, potentially triggered by viral infection.",
"Analogous to Hirschsprung's disease of the colon (congenital absence of ganglion cells) — though achalasia is acquired, not congenital."
],
pathology:[
"Degeneration/loss of ganglion cells in myenteric (Auerbach's) plexus",
"FLOW_ARROW",
"Selective loss of inhibitory (NO/VIP) neurons; excitatory cholinergic tone unopposed",
"FLOW_ARROW",
"LES fails to relax on swallowing + loss of coordinated peristalsis",
"FLOW_ARROW",
"Functional obstruction at gastro-oesophageal junction",
"FLOW_ARROW",
"Progressive proximal oesophageal dilatation, hypertrophy, and stasis",
"FLOW_ARROW",
"Food/saliva retention → mucosal inflammation, risk of aspiration and long-term malignant change"
],
symptoms:[
"Dysphagia:: Progressive and chronic; for both liquids and solids, especially more marked for liquids.",
"Regurgitation:: Of undigested food or saliva, often worse lying flat or at night.",
"Chest pain:: Retrosternal, non-cardiac, often related to meals.",
"Weight loss:: From reduced intake and malabsorption of swallowed food.",
"Heartburn:: Misleading - not true acid reflux.",
"Nocturnal cough or aspiration::  Especially when lying down.",
"Hiccups or belching:: From air trapping.",
"Halitosis (bad breath):: From stagnant food residue."
],
signs:[
"Dysphagia::: Both liquids and solids, especially more marked for liquids.",
"General::: Weight loss/malnutrition in advanced disease.",
"Chest X-ray::: Absent gastric air bubble; widened mediastinum; air-fluid level in a dilated oesophagus.",
"Barium swallow::: <b>'Bird-beak' or 'rat-tail'</b> smooth tapering at the cardia; fusiform dilatation of the oesophagus with fluid level; loss of fundal gas shadow.",
"Manometry::: Incomplete/absent LES relaxation; absent or abnormal peristalsis; elevated LES resting pressure.",
"Endoscopy::: Dilated oesophagus with retained food/saliva; mucosa may be inflamed or ulcerated; important to exclude malignancy (pseudoachalasia)."
],
investigations:[
"Barium swallow (screening test)::: Fusiform oesophageal dilatation with fluid level; smooth <b>'bird-beak'/'pencil-tip'</b> narrowing at the cardia; loss of gastric fundal gas shadow; contrast passes slowly into the stomach.",
"Oesophageal manometry (gold standard)::: Confirms diagnosis <b>absent/incomplete LES relaxation</b> on swallowing, elevated LES pressure, and absent peristalsis in the oesophageal body. High-resolution manometry also allows Chicago sub-typing (I–III).",
"Upper GI endoscopy::: Mandatory to <b>exclude malignancy/pseudoachalasia</b> and assess mucosa; may show retained food and a dilated, sometimes inflamed or ulcerated oesophagus.",
"CT chest/abdomen::: When pseudoachalasia from <b>malignancy is suspected</b> (e.g. rapid onset in an older patient, marked weight loss).",
"Eckardt symptom score::: Grades severity:: (dysphagia, regurgitation, chest pain, weight loss) — used to assess baseline severity and monitor treatment response."
],
treatment:{
conservative:[
"Calcium channel blockers:: (e.g. Nifedipine) — reduce LES pressure; used in early/mild disease or poor surgical candidates.",
"Nitrates:: (e.g. Isosorbide dinitrate) — similar role, limited long-term efficacy.",
"Botulinum toxin injection:: into the LES (endoscopic) — short-term symptom relief; suited to elderly or unfit-for-surgery patients as effect wanes over months."
],
surgical:[
"Pneumatic (balloon) dilatation:: Forcefully stretches the LES but may need repetition and also have risk of oesophageal perforation.",
"Peroral Endoscopic Myotomy (POEM):: Cuts the inner circular muscle of the LES",
"Heller's cardiomyotomy::, Usually combined with a partial fundoplication (Dor or Toupet) to reduce post-myotomy reflux.",
"Oesophagectomy:: Reserved for end-stage disease with megaoesophagus or failure of other treatments.",
]
},
prognosis:[
"Achalasia Cardia::: No definitive cure, but most patients achieve sustained symptom relief by reducing LES resistance but does not restore normal peristalsis or cure.",
"Chicago Type II::: Best treatment response and prognosis among the three manometric subtypes.",
"Chicago Type III (spastic)::: Poorest treatment response.",
"Pneumatic dilatation::: Good initial relief, but symptoms recur.",
"Heller's myotomy / POEM::: Excellent long-term symptom relief in most patients (~85–90%).",
"Long standing disease::: Increased risk of oesophageal squamous cell carcinoma."
],
advice:[
"Eat slowly and chew food thoroughly.",
"Sit upright while eating and avoid eating close to bedtime.",
"Elevate the head end of the bed to reduce nocturnal regurgitation/aspiration risk.",
"Take small, frequent meals; a softer or liquid-predominant diet may help swallowing.",
"Long-term regular follow-up is important — periodic manometry/endoscopy to monitor for complications and assess treatment response.",
"Be alert to warning symptoms (worsening dysphagia, weight loss, bleeding) as long-standing achalasia carries a raised risk of oesophageal cancer."
],
complications:[
"Aspiration pneumonia::: From regurgitated food/saliva, especially at night.",
"Stasis oesophagitis::: Mucosal inflammation/ulceration from retained food.",
"Megaoesophagus::: Massive dilatation and tortuosity in long-standing, untreated disease.",
"Oesophageal carcinoma::: Long-standing achalasia (≥15 years) carries a significantly increased risk, chiefly squamous cell carcinoma — regular surveillance is advised.",
"Perforation::: A recognised risk of pneumatic dilatation and, less commonly, POEM.",
"Post-treatment reflux oesophagitis::: After myotomy, particularly if fundoplication is omitted."
],
differentialDiagnosis:[
"Pseudoachalasia (secondary achalasia)::: Achalasia-like picture from malignancy at the cardia/GE junction; suspect with rapid-onset symptoms, older age, marked weight loss — endoscopy/CT mandatory to exclude.",
"Chagas disease::: T. cruzi destroys myenteric ganglion cells, producing an identical picture.",
"Diffuse oesophageal spasm::: Chest pain and dysphagia, but manometry shows simultaneous non-peristaltic contractions with normal LES relaxation.",
"Scleroderma (systemic sclerosis)::: Hypotensive/incompetent LES with reflux, unlike achalasia's failure of LES relaxation.",
"Peptic (GERD-related) oesophageal stricture::: Progressive dysphagia mainly for solids."
],
table: {
      title: "Achalasia Cardia vs Pseudoachalasia",
      headers: ["Feature", "Achalasia Cardia", "Pseudoachalasia"],
      rows: [
        ["Onset", "Gradual, over years", "Rapid (weeks–months)"],
        ["Age", "Usually young/middle-aged", "Usually older adult"],
        ["Weight loss", "Gradual", "Rapid and marked"],
        ["Cause", "Idiopathic — myenteric plexus degeneration", "Malignancy at cardia/GE junction, or Chagas disease"],
        ["Endoscopy/CT", "Dilated oesophagus, normal mucosa/GE junction", "Mass lesion or infiltration at GE junction"]
      ]
  },
glossary:["LES", "Myenteric plexus"],

vivaQuestions:[
"Define achalasia cardia.",
"What is the basic pathophysiology of achalasia?",
"What are the classic clinical features of achalasia?",
"What are the radiological (barium swallow) findings in achalasia?",
"What is the gold standard investigation for achalasia, and what does it show?",
"What is the Chicago Classification of achalasia?",
"What is pseudoachalasia and how is it differentiated from true achalasia?",
"What are the treatment options for achalasia — medical, endoscopic, and surgical?",
"What is Heller's myotomy, and why is it combined with fundoplication?",
"What are the complications of long-standing untreated achalasia?"
],
},

"Carcinoma Oesophagus": {
disease:"Carcinoma Oesophagus",
definition:"<b>Carcinoma Oesophagus:</b> A malignant tumour arising from the epithelial lining of the oesophagus. It is highly aggressive, often presents late, and carries a poor prognosis if not detected early.",
epidemiology:[
"7th most common cancer and 6th leading cause of cancer death worldwide.",
"High prevalence in Asia and parts of Africa ('oesophageal cancer belt').",
"More common in men than women.",
"Incidence increases with age, typically presenting in the 6th–7th decade."
],
extraImages: [
 { section: "Anatomy / Physiology", position: "before", src: "images/eso4.jpg", caption:"Oesophagus" },
{ section: "Anatomy / Physiology", position: "after", src: "images/eso1.jpg", caption:"Parts, Constriction & Sphincter" },
 { section: "Classification", position: "before", src: "images/ca_eso.jpg", caption:"Sites of Ca esophagus" },
 { section: "Investigations", position: "after", src: "images/ca_eso1.jpg", caption:"Ba swallow X-ray (Rat tail appearance)" },
{ section: "Treatment", position: "before", src: "images/ca_eso2.jpg", caption:"Ba swallow X-ray (Rat tail appearance)" },
{ section: "table1", position: "after", src: "images/ach1.jpg", caption:"Achalasia cardia (bird-beak narrowing)" },
],
anatomy:[
"Oesophagus::: A muscular tube, <b>~25 cm long</b> and about 20 mm in diameter, connecting the pharynx to the stomach. Extends from the lower border of the cricoid cartilage (level of C6 vertebra) to the cardiac orifice of the stomach (level of T11 vertebra).",
"Parts of Oesophagus::: 🔹<b>Cervical part</b> (C6–T1/2) — 5 cm<br>🔹<b>Thoracic part</b> (T1/2–T10/11) — 20 cm<br>🔹<b>Abdominal part</b> (T10/11–T12) — 2–5 cm",
"Wall of the Oesophagus::: Four layers from inward to outward:<br>1. Mucous membrane<br>2. Submucosa<br>3. Muscular coat<br>4. Outer fibrous layer (adventitia/serosa)",
"Mucosa (innermost layer)::: 🔹<b>Epithelium</b> — non-keratinized stratified squamous epithelium<br>🔹<b>Lamina propria</b> — connective tissue with blood vessels and immune cells<br>🔹<b>Muscularis mucosae</b> — thin layer of smooth muscle",
"Submucosa::: Contains connective tissue, blood vessels, lymphatics, and submucosal glands that secrete mucus for lubrication.",
"Muscular Coat (Muscularis Externa)::: Composed of two layers:<br>🔹<b>Outer longitudinal muscle:</b> 🔹Muscle fibers run lengthwise along the esophagus.<br>🔹 Shortens the oesophagus during swallowing<br>🔹<b>Inner circular muscle:</b> 🔹Muscle fibers encircle the esophagus.<br>🔹Constricts the lumen and propels food downward<br>Muscle types & actions::<br>🔹Upper 1/3 — skeletal (voluntary) muscle<br>🔹Middle 1/3 — mixed skeletal and smooth muscle<br>🔹Lower 1/3 — smooth (involuntary) muscle",
"Outer Layer::: 🔹<b>Adventitia</b> — fibrous connective tissue (most of the oesophagus, no serosa)<br>🔹<b>Serosa</b> — peritoneal covering present only in the short abdominal part",
"Sphincters of Oesophagus:::",
"Upper Oesophageal Sphincter (UES):: A true sphincter formed by the cricopharyngeus muscle (part of inferior constrictor). Under conscious/voluntary control — active during breathing, eating, belching and vomiting; prevents food and secretions from entering the larynx.",
"Lower Oesophageal Sphincter (LES):: Not a true anatomical sphincter — a bundle of muscle at the gastro-oesophageal junction. Involuntary; when closed, prevents reflux of gastric contents. Closure is maintained by intrinsic muscle tone, the encircling right crus of the diaphragm, oblique gastric fibres, the thoracoabdominal pressure gradient, and the angle of the oesophagogastric junction.",
"Nerve Supply::: 🔹<b>Smooth muscle</b> (lower 2/3) — parasympathetic fibres from the vagus, synapsing in the submucosal (Meissner's) plexus and myenteric (Auerbach's) plexus<br>🔹<b>Striated muscle</b> (upper 1/3) — recurrent laryngeal nerve<br>🔹<b>Sympathetic supply</b> — from the sympathetic trunk",
"Physiology — Mechanism of Swallowing::: Swallowing moves food from the mouth to the stomach in three phases:",
"Oral phase (Voluntary):: Food is chewed, lubricated with saliva, and formed into a bolus by the tongue → bolus pushed into the oropharynx.",
"Pharyngeal phase (Involuntary):: Soft palate elevates and closes the nasopharynx → epiglottis covers the larynx, protecting the airway → UES relaxes → bolus enters the oesophagus.",
"Oesophageal phase (Involuntary):: Peristaltic waves propel the bolus downward → LES relaxes → bolus enters the stomach.",
],
histology:[
"Squamous Cell Carcinoma (SCC)::: Keratin pearls and intercellular bridges seen microscopically; arises from the native squamous epithelium.",
"Adenocarcinoma::: Glandular formation on microscopy; arises from metaplastic columnar (Barrett's) epithelium."
],
classification:[
"By Site (relative incidence):::",
"Cervical oesophagus:: Upper 5% of cases.",
"Upper thoracic oesophagus:: ~20% of cases.",
"Middle thoracic oesophagus:: ~50% of cases — most common site overall.",
"Lower thoracic oesophagus / oesophagogastric junction:: ~25% of cases.",
"By Sex Predominance:::",
"Upper 1/3:: Female predominant.",
"Middle & lower 1/3:: Male predominant."
],
type:[
"Squamous Cell Carcinoma (SCC)::: ~93% of cases; typically arises in the upper and middle oesophagus.",
"Adenocarcinoma::: ~3%+ of cases and rising in incidence; typically arises in the lower third, from Barrett's oesophagus.",
"Others (rare):::🔹Small cell carcinoma, 🔹Adenosquamous carcinoma, 🔹Malignant melanoma, 🔹Lymphoma, 🔹Leiomyosarcoma."
],
factors:[
"Poor nutrition:: — low intake of fruits and vegetables.",
"Low socioeconomic status::.",
"Achalasia cardia (long-standing, untreated)::.",
"Caustic (corrosive) injury:: to the oesophagus.",
"Benign oesophageal stricture::.",
"Hiatus hernia::.",
"Obesity:: (particularly relevant to adenocarcinoma)."
],
causes:[
"Risk factors for Squamous Cell Carcinoma (SCC):::",
"Tobacco smoking and tobacco chewing.",
"Heavy alcohol consumption — synergistic effect with tobacco.",
"Hot beverages — chronic thermal mucosal injury.",
"Achalasia cardia, caustic strictures, and Plummer-Vinson syndrome are recognised predisposing conditions.",
"Risk factors for Adenocarcinoma:::",
"Gastro-oesophageal reflux disease (GERD) — chronic acid exposure.",
"<b>Barrett's oesophagus</b> — metaplastic change of the lower oesophageal mucosa from stratified squamous to simple columnar epithelium with goblet cells; the key premalignant lesion for adenocarcinoma.",
"Obesity, male sex, and smoking.",
"Low intake of fruits and vegetables."
],
pathology:[
"Chronic irritation (tobacco/alcohol/thermal) or chronic acid reflux",
"FLOW_ARROW",
"Dysplasia of the epithelium",
"FLOW_ARROW",
"Carcinoma in situ",
"FLOW_ARROW",
"Invasive carcinoma — SCC from native squamous epithelium; Adenocarcinoma from metaplastic (Barrett's) glandular epithelium",
"FLOW_ARROW",
"Tumour progressively invades the oesophageal wall layers (mucosa → submucosa → muscularis propria → adventitia → adjacent structures)",
"Spread:::",
"Direct:: Infiltrates the oesophageal wall and adjacent structures (trachea, aorta, pericardium).",
"Lymphatic:: To cervical, mediastinal, or coeliac lymph nodes.",
"Blood-borne:: To liver, lungs, brain, and bones."
],
symptoms:[
"Progressive dysphagia — classically solids before liquids; the hallmark symptom.",
"Weight loss.",
"Odynophagia (painful swallowing).",
"Hoarseness — from recurrent laryngeal nerve involvement.",
"Chest or back pain.",
"Regurgitation or cough — may indicate tracheo-oesophageal involvement.",
"Red Flag Symptoms::: 🔹Dysphagia persisting >3 weeks<br>🔹Unexplained weight loss<br>🔹Anaemia<br>🔹Persistent chest pain<br>🔹Background history of Barrett's oesophagus or GERD<br>🔹Haematemesis or melaena"
],
signs:[
"Often normal on examination in early disease.",
"Weight loss and cachexia in advanced disease.",
"Lymphadenopathy — particularly supraclavicular (Virchow's/Troisier's sign).",
"Hepatomegaly — suggests liver metastasis.",
"Hoarseness of voice — recurrent laryngeal nerve involvement."
],
investigations:[
"Upper GI Endoscopy::: Visualizes the tumour directly and allows assessment of extent.",
"Biopsy::: Confirms histological diagnosis (SCC vs adenocarcinoma vs other).",
"Barium swallow X-ray::: Outlines the site and length of narrowing — classic <b>'rat-tail' appearance</b> from irregular, shouldered narrowing of the lumen.",
"Bronchoscopy::: Evaluates tracheobronchial extension/invasion, particularly for mid/upper third tumours.",
"CT scan (chest/abdomen)::: For staging and detecting distant metastasis.",
"Endoscopic ultrasound (EUS)::: Assesses depth of tumour invasion and regional nodal involvement — most accurate for T-staging.",
"PET scan::: Detects distant metastases not seen on CT."
],
stages:[
"Grading (Histological Differentiation) — how closely tumour cells resemble normal oesophageal epithelium:::",
"Grade 1 (Well-differentiated):: Slow growth, better prognosis.",
"Grade 2 (Moderately differentiated):: Intermediate prognosis.",
"Grade 3 (Poorly differentiated):: Aggressive, worse prognosis.",
"Grade 4 (Undifferentiated):: Very aggressive, high metastatic potential.",
"TNM Staging (AJCC/UICC) — based on tumour depth, nodal involvement, and metastasis:::",
"T — Tumour depth:: 🔹Tis — Carcinoma in situ/high-grade dysplasia<br>🔹T1 — Invades lamina propria, muscularis mucosae, or submucosa<br>🔹T2 — Invades muscularis propria<br>🔹T3 — Invades adventitia<br>🔹T4a — Invades pleura, pericardium, or diaphragm (resectable)<br>🔹T4b — Invades aorta, vertebral body, or trachea (unresectable)",
"N — Regional lymph nodes:: 🔹N0 — No regional node metastasis<br>🔹N1 — 1–2 nodes<br>🔹N2 — 3–6 nodes<br>🔹N3 — ≥7 nodes",
"M — Distant metastasis:: 🔹M0 — No distant metastasis<br>🔹M1 — Distant metastasis present",
"Stage Grouping:::",
"Stage 0:: Tis, N0, M0.",
"Stage I:: T1–T2, N0, M0.",
"Stage II:: T2–T3, N0, M0, or T1–2 with N1.",
"Stage III:: T3–T4a, N1–N2, M0.",
"Stage IVA:: T4a, N3, M0 (or unresectable T4b, any N, M0).",
"Stage IVB:: Any T, any N, M1."
],
treatment:{
curative:[
"Radiotherapy:: — treatment of choice for upper two-thirds tumours, as surgery here is difficult due to proximity of great vessels and mediastinal nodal involvement.",
"Radical surgery (Oesophagectomy):: — preferred for lower one-third involvement; usually combined with adjuvant chemoradiotherapy.",
"Transhiatal Oesophagectomy:: — suitable for lower and middle third tumours.",
"Transthoracic Oesophagectomy:: (Ivor Lewis procedure) — allows good exposure for lymphadenectomy.",
"Three-field Oesophagectomy:: (McKeown procedure) — cervical, thoracic, and abdominal field lymphadenectomy.",
"Minimally Invasive Oesophagectomy (MIE):: — laparoscopic/thoracoscopic approach.",
"Reconstruction after resection:: — gastric pull-up (stomach) is the most common conduit; colon interposition used if the stomach is unsuitable.",
"Targeted therapy:: — used in advanced/metastatic or unresectable disease, based on molecular/genetic markers, often combined with chemotherapy: HER2 receptor inhibitors, EGFR inhibitors, VEGFR pathway inhibitors, PD-1/PD-L1 immunotherapy, FGFR inhibitors, MET inhibitors, PI3K/AKT/mTOR inhibitors."
],
palliative:[
"Oesophageal bypass surgery::.",
"Dilatation (bougies):: for symptomatic relief of dysphagia.",
"Oesophageal stent placement::.",
"Permanent gastrostomy:: or feeding jejunostomy for nutrition.",
"Endoscopic laser ablation:: to debulk the growth.",
"Palliative chemotherapy::."
]
},
advice:[
"Encourage smoking and alcohol cessation.",
"Nutritional support and dietitian referral — small, soft, calorie-dense meals; consider supplementary feeding.",
"Manage GERD symptoms and undergo surveillance endoscopy if Barrett's oesophagus is present.",
"Report worsening dysphagia, weight loss, or bleeding promptly.",
"Multidisciplinary follow-up (surgical, oncology, palliative care as appropriate) is essential for optimal outcome."
],
complications:[
"Complete dysphagia and malnutrition from progressive luminal obstruction.",
"Tracheo-oesophageal fistula — from direct tumour invasion into the airway.",
"Aspiration pneumonia.",
"Haemorrhage — from tumour erosion into adjacent vessels.",
"Distant metastasis — liver, lungs, bone, brain.",
"Post-surgical complications::: Anastomotic leak, anastomotic stricture, chylothorax, recurrent laryngeal nerve injury."
],
prognosis:[
"Overall prognosis is poor::: Five-year survival remains low, largely because most cases present at an advanced stage.",
"Stage at diagnosis::: The single most important prognostic factor — early-stage (Stage 0–I) disease has a considerably better outcome than locally advanced or metastatic disease.",
"Histological grade::: Well-differentiated tumours (Grade 1) carry a better prognosis than poorly differentiated/undifferentiated tumours (Grade 3–4).",
"Site::: Cervical and upper-third tumours generally have a worse prognosis due to difficulty achieving complete resection.",
"Early detection::: Surveillance in high-risk patients (e.g. Barrett's oesophagus) allows detection at a curable stage and significantly improves outcome."
],
differentialDiagnosis:[
"Achalasia cardia::: Progressive dysphagia for both solids and liquids from an early stage, with a long history — unlike the classically solid-first, rapidly progressive dysphagia of carcinoma.",
"Benign oesophageal stricture (peptic)::: History of chronic GERD, gradual-onset dysphagia, smooth tapering on barium swallow (vs irregular/shouldered narrowing in carcinoma).",
"Oesophageal web / Plummer-Vinson syndrome::: Dysphagia with iron-deficiency anaemia and glossitis, usually in the upper oesophagus.",
"Diffuse oesophageal spasm::: Intermittent dysphagia and chest pain, not progressive.",
"Extrinsic compression (mediastinal mass, vascular anomaly)::: Dysphagia from external compression rather than intraluminal growth."
],
table: {
      title: "Squamous Cell Carcinoma vs Adenocarcinoma of Oesophagus",
      headers: ["Feature", "Squamous Cell Carcinoma", "Adenocarcinoma"],
      rows: [
        ["Relative incidence", "~93%", "~3%+ (rising)"],
        ["Usual site", "Upper & middle third", "Lower third"],
        ["Main risk factors", "Tobacco, alcohol, hot beverages", "GERD, Barrett's oesophagus, obesity"],
        ["Precursor lesion", "Dysplasia of squamous epithelium", "Barrett's (columnar) metaplasia"],
        ["Histology", "Keratin pearls, intercellular bridges", "Glandular formation"]
      ]
  },
table1: {
      title: "Achalasia Cardia vs Carcinoma Oesophagus",
      headers: ["Feature", "Achalasia Cardia", "Carcinoma Oesophagus"],
      rows: [
        ["Age group", "Young to middle-aged (20–50 yrs)", "Older age (6th–7th decade)"],
        ["Dysphagia pattern", "For solids AND liquids from onset", "Progressive — solids first, then liquids"],
        ["Onset & course", "Gradual, over years", "Rapid, over weeks–months"],
        ["Weight loss", "Gradual", "Marked and rapid"],
        ["Regurgitation", "Common, of undigested food/saliva", "Occurs late, with obstruction"],
        ["Barium swallow", "Dilated oesophagus, smooth 'bird-beak' narrowing", "Irregular, shouldered 'rat-tail' narrowing"],
        ["Endoscopy", "Dilated oesophagus, normal mucosa, LES resistance felt", "Visible mass/ulceration; biopsy confirms malignancy"],
        ["Manometry", "Absent LES relaxation, aperistalsis (diagnostic)", "Usually normal (not a motility disorder)"],
        ["Relationship", "Long-standing achalasia is itself a risk factor for SCC", "May arise as a late complication of untreated achalasia"]
      ]
  },
glossary:["Barrett's Oesophagus", "TNM Staging", "Dysphagia", "Odynophagia", "LES"],
vivaQuestions:[
"What are the two main histological types of carcinoma oesophagus, and how do they differ in site and risk factors?",
"What is Barrett's oesophagus and why is it significant?",
"What are the risk factors for squamous cell carcinoma versus adenocarcinoma?",
"Describe the pathways of spread of carcinoma oesophagus.",
"What is the classic barium swallow finding in carcinoma oesophagus?",
"What investigation best assesses depth of tumour invasion?",
"Outline the TNM staging system for carcinoma oesophagus.",
"What are the red flag symptoms warranting urgent endoscopy?",
"What are the curative treatment options based on tumour location?",
"What are the palliative treatment options for advanced/unresectable disease?",
"Why is prognosis generally poor in carcinoma oesophagus?"
],
},


"Tonsillitis": {
disease:"Tonsillitis",
image: "images/ton2.jpg",
  imageCaption: "Follicular tonsillitis",
extraImages: [
 { section: "Epidemiology", position: "after", src: "images/ton5.jpg", caption:"Crypts of Tonsils" },
{ section: "Classification", position: "before", src: "images/ton4.jpg", caption:"Blood supply of Tonsils" },
{ section: "Type", position: "before", src: "images/ton1.jpg", caption:"Parenchymatous tonsillitis" },
{ section: "Complications", position: "before", src: "images/quin.jpg", caption:"Peritonsillar abscess" },
],
definition:"<b>Tonsillitis:</b> Inflammation of the palatine tonsils, usually caused by an infectious process.",
epidemiology:[
"Common in children and young adults.",
"Rarely occurs after 50 years."
],
anatomy:[
"Palatine Tonsil::: A paired lymphoid organ situated in the <b>tonsillar fossa</b> between the palatoglossal and palatopharyngeal arches.<br>Capsule::: The lateral surface is covered by a fibrous capsule separating the tonsil from the <b>Tonsillar bed</b>. There is loose areolar tissue between the capsule and tonsillar bed.<br>Crypts::: The medial surface contains numerous tonsillar crypts (12-15) lined by non keratinized stratified squamous epithelium.<br>Blood Supply::: The tonsil is supplied by five arteries:<br>🔹1. Tonsillar branch of facial artery. This is the main artery.<br>🔹2. Ascending pharyngeal artery from external carotid.<br>🔹3. Ascending palatine, a branch of facial artery.<br>🔹4. Dorsal linguae branches of lingual artery.<br>🔹5. Descending palatine branch of maxillary artery.<br>Tonsillar bed::: It is formed by<br> 🔹Superior constrictor muscles <br>🔹Styloglossus muscles.",
"Functions of Tonsils:::",
"They act as local guard against foreign intruders like viruses, bacteria and other antigens by two mechanisms:<br>1. Local immunity:: by B-cells and large lymphocytes. B-cells when stimulated produce antibodies.<br>2. Surveillance mechanism:: It identifies the intruder and alerts the body for wider response and then complex immune system of the body activated.",
],
classification:[
"According to Duration:::",
"Acute tonsillitis:: Sudden-onset inflammation of the tonsils, usually lasting several days with toxic features",
"Recurrent acute tonsillitis:: Repeated episodes of acute tonsillitis with symptom-free intervals.",
"Chronic tonsillitis:: Persistent or recurrent inflammation of the tonsils with chronic cryptic and inflammatory changes.",
"According to Cause:::",
"Viral tonsillitis.",
"Bacterial tonsillitis.",
"Specific tonsillitis."
],
type:[
"Acute tonsillitis:::",
"Acute catarrhal or superficial tonsillitis:: Here tonsillitis is a part of generalized pharyngitis and is mostly  seen in viral infections.",
"Acute follicular tonsillitis:: Infection spreads into the  crypts which become filled with purulent material and crypts shows as yellowish spots",
"Acute parenchymatous tonsillitis:: Here Tonsil is uniformly enlarged and  red.",
"Acute membranous tonsillitis:: Here exudation from the crypts coalesces to form a membrane on the surface of  tonsil.",
"Chronic Tonsillitis:::",
"Chronic Follicular Tonsillitis:: Here tonsillar crypts are full of infected cheesy material which shows as yellowish spots.",
"Chronic parenchymatous Tonsillitis:: Here Tonsils are very much enlarged due to lymphoid tissue hyperplasia.",
"Chronic Fibroid tonsillitis:: Here Tonsils are small but infected & fibrosed."
],
factors:[
"Chronic infection in sinuses or teeth.",
"Previous episodes of tonsillitis.",
"Poor oral hygiene.",
"Smoking and exposure to tobacco smoke.",
"Impaired host immunity may predispose to recurrent infection."
],
causes:[
"Viral::: 🔹Rhinovirus,<br> 🔹Adenovirus,<br> 🔹Influenza virus,<br> 🔹Parainfluenza virus,<br>🔹Coronavirus and Epstein–Barr virus.",
"Bacterial::: <b>Group A β-hemolytic Streptococcus (Streptococcus pyogenes)</b> is the most important bacterial cause.",
"Other Bacterial:::🔹Staphylococcus aureus,<br>🔹Haemophilus influenzae,<br> 🔹Streptococcus pneumoniae,<br> 🔹Moraxella catarrhalis, <br>🔹Anaerobes (e.g., in Vincent's angina — fusospirochetal)",
"Specific::: 🔹Corynebacterium diphtheriae, <br>🔹Fusobacterium necrophorum, <br>🔹Treponema pallidum may cause specific tonsillar disease."
],
pathology:[
"Acute Tonsillitis::: Infective agent reaches the tonsillar mucosa",
"FLOW_ARROW",
"Acute inflammatory response",
"FLOW_ARROW",
"Vascular dilatation + mucosal oedema",
"FLOW_ARROW",
"Tonsillar hyperaemia and enlargement",
"FLOW_ARROW",
"Crypt inflammation and epithelial exudation",
"FLOW_ARROW",
"Purulent exudate may collect in the crypts",
"FLOW_ARROW",
"Painful swallowing and systemic inflammatory symptoms.",
"Chronic Tonsillitis::: Repeated infection and persistent inflammation",
"FLOW_ARROW",
"Crypt enlargement and retention of epithelial debris",
"FLOW_ARROW",
"Fibrosis and chronic inflammatory changes",
"FLOW_ARROW",
"Cryptic tonsils with recurrent symptoms and halitosis."
],
symptoms:[
"Acute Tonsillitis:::", "Sudden severe sore throat",
"Odynophagia.",
"Fever and chills.",
"Malaise and fatigue.",
"Headache.",
"Referred otalgia may occur.",
"Chronic Tonsillitis:::", 
"Recurrent sore throat",
"Dysphagia",
"Halitosis", 
"Foreign-body sensation throat",
"Acute Viral Tonsillitis:::", 
"Sore throat",
"Cough, conjunctival irritation may present",
],
signs:[
"Acute Tonsillitis::: 🔹Tonsils are <b>red and swollen with yellowish spots</b> (acute follicular tonsillitis) or<br>🔹 <b>Whitish membrane</b> over tonsil (acute membranous  tonsillitis) or<br> <b>🔹Enlarged and congested</b> (acute parenchymatous tonsillitis)<br>🔹<b>Foetid breath & coated tongue</b>,<br> 🔹<b>Hyperaemia</b> of pillars, soft palate and uvula,<br>🔹<b>Palatal petechiae</b> may occur in streptococcal infection.<br>🔹<b>Jugulodigastric lymph nodes</b> enlarged and tender",
"Chronic Tonsillitis::: 🔹Tonsils are <b>swollen</b>, may with yellowish spots (chronic follicular tonsillitis) or<br>🔹 <b>Much enlarged</b> (chronic parenchymatous tonsillitis) or<br>🔹 <b>Frank pus or cheesy material</b> when pressure on the anterior pillar (chronic fibroid type).<br>🔹<b>Tonsilloliths</b> (calculus of the tonsil). May seen when crypt is blocked with retention of debris,<br> 🔹<b>Flushing of anterior pillars</b> compared to the rest of the  pharyngeal mucosa,<br> 🔹<b>Jugulodigastric lymph nodes</b> enlarged.",
],
investigations:[
"Clinical Assessment:::Most uncomplicated acute tonsillitis can be diagnosed clinically.",
"No investigations needed:::But we can do following tests when needed.",
"CBC (Complete Blood Count)::<br> - leukocytosis in bacterial infection.",
"Throat swab culture and sensitivity:: <br>- to identify causative organism (esp. Group A Streptococcus)",
"Rapid antigen detection test (RADT):: <br>- detects Group A Streptococcal antigen.",
"ASO titre (Anti-streptolysin O):: <br>- if suspecting post streptococcal complications (rheumatic fever, glomerulonephritis)",
"EBV Serology:: Consider when infectious mononucleosis is suspected.",
"ESR/CRP:: <br>- if systemic involvement or complications suspected",
"Centor criteria / McIsaac score::: - to guide need for antibiotics (Tonsillar exudate, tender anterior cervical lymphadenopathy, fever >38°C and absence of cough.)",
"For recurrent/chronic cases:::- Total and differential count::<br>- Urine routine examination:: (if suspecting nephritis)<br>- ECG:: (if suspecting rheumatic fever with carditis)<br>- Blood culture:: (if suspecting septicemia/complications like peritonsillar abscess)",
"Imaging:::- X-ray soft tissue neck (lateral view):: — if airway obstruction or retropharyngeal abscess suspected.<br>USG neck:: — for peritonsillar / parapharyngeal abscess evaluation.<br>CT scan neck with contrast:: — for deep neck space infection/abscess",
"Pre-tonsillectomy workup:::- Bleeding time, clotting time (BT/CT), or coagulation profile.<br>- Blood grouping and Rh typing",
],
treatment:{
conservative:[
"Rest, adequate oral fluids, and soft diet.",
"Paracetamol or NSAIDs (e.g. Ibuprofen) for pain and fever.",
"Warm saline gargles and antiseptic lozenges for symptomatic throat care.",
"Acute Tonsillitis::: Broad spectrum antibiotic — Oral / injectable (if not orally improved)<br> 🔹Ceforoxim-clavulanate,<br> 🔹Cefixime, <br>🔹Ceftriaxon etc.",
"Chronic Tonsillitis::: Antibiotic therapy<br>🔹Penicillin V or Amoxicillin, 10-day course, first line.<br>🔹Erythromycin or Azithromycin as alternative and penicillin allergy.<br>🔹Amoxicillin-clavulanat etc",
"Acute Viral Tonsillitis::: Supportive treatment only; antibiotics not routinely indicated.",
"Severe dehydration or systemic illness::: Hospital admission with IV fluids and supportive care."
],
surgical:[
"Tonsillectomy::: 🔹When chronic tonsillitis unresponsive to Conservative treatment.<br> 🔹Recurrent acute tonsillitis<br> (≥7 episodes/year, or 5 episodes/year for 2 years, or 3 episodes/year for 3 years.) <b>(Paradise criteria</b>)",
"Techniques::: 🔹Dissection method, <br>🔹Electrocautery/diathermy,<br>🔹Coblation,<br> 🔹Laser."
]
},
advice:[
"Complete the full course of antibiotics if prescribed, even if symptoms improve early.",
"Maintain adequate hydration and take soft, non-irritating food during acute illness.",
"Avoid hot, spicy, or hard foods that may irritate the throat.",
"Practice good oral hygiene; warm saline gargles help reduce discomfort.",
"Avoid smoking and secondhand smoke exposure, which can worsen throat irritation.",
"Rest and limit strenuous activity until fever and acute symptoms resolve.",
"Household/close contacts should be aware of symptoms if streptococcal infection is confirmed, given risk of spread.",
"Post-tonsillectomy::: Avoid hot, spicy, hard, or crunchy foods for about 2 weeks; report bleeding, severe pain, or fever immediately.",
],
complications:[
"Peritonsillar Abscess (Quinsy)::: Pus collection between tonsillar capsule and superior constrictor muscle; presents with trismus, muffled voice, uvular deviation.",
"Parapharyngeal Abscess::: Spread of infection into parapharyngeal space; risk of airway compromise and vascular involvement.",
"Retropharyngeal Abscess::: More common in children; risk of airway obstruction and mediastinitis if untreated.",
"Acute Otitis Media::: Spread of infection via Eustachian tube, more common in children.",
"Acute Rhinosinusitis::: Contiguous spread of infection to paranasal sinuses.",
"Tonsillolith (Tonsil Stones)::: Chronic caseation and debris accumulation causing halitosis.",
"Obstructive Sleep Apnea (OSA)::: Due to tonsillar hypertrophy in chronic/recurrent cases, especially in children.",
"Cervical Lymphadenitis::: Reactive or suppurative enlargement of cervical lymph nodes.",
"Acute Laryngotracheitis::: Downward spread causing airway irritation.",
"Rheumatic Fever::: Post-streptococcal autoimmune complication affecting heart, joints, and CNS; occurs 2-4 weeks after untreated/inadequately treated strep tonsillitis.",
"Acute Post-Streptococcal Glomerulonephritis (APSGN)::: Immune-complex mediated renal complication following streptococcal infection.",
"Scarlet Fever::: Streptococcal toxin-mediated rash accompanying tonsillitis.",
"Septicemia/Bacteremia::: Systemic spread of infection, more likely in immunocompromised patients.",
"Febrile Convulsions::: In young children with recurrent high-grade fever from tonsillitis.",
],
differentialDiagnosis:[
"Acute Follicular Tonsillitis::: Yellowish-white spots at crypt openings; usually bacterial (Group A Streptococcus).",
"Acute Membranous Tonsillitis::: Confluent white/grey membrane limited to tonsil surface.",
"Infectious Mononucleosis (EBV)::: Thick white/grey exudate with marked tonsillar enlargement, posterior cervical lymphadenopathy, splenomegaly.",
"Diphtheria::: Grey-white pseudomembrane that bleeds on attempted removal, extends beyond tonsil onto pillars/soft palate, foul odor, marked toxemia.",
"Vincent's Angina::: Unilateral greyish membrane/ulcer with foul breath, seen with poor oral hygiene.",
"Oral Candidiasis::: Creamy white plaques that wipe off easily leaving a raw/bleeding base; seen in immunocompromised, diabetics, steroid/antibiotic use.",
"Secondary Syphilis::: Mucous patches and snail-track ulcers.",
"Acute Leukemia::: Necrotic ulcerative membrane with bleeding gums, pallor, and other cytopenia signs.",
"Agranulocytosis::: Necrotic sloughing ulcers, often drug-induced.",
"Tonsillolith::: Discrete whitish/yellowish calcified debris in crypts; not a true membrane.",
"Scarlet Fever::: White coating on tongue (later 'strawberry tongue') with streptococcal toxin-mediated rash.",
"Malignancy of the Tonsil::: Unilateral ulcerative/necrotic patch, often with induration and cervical node involvement."
],
table: {
      title: "Viral vs Bacterial (Streptococcal) Tonsillitis",
      headers: ["Feature", "Viral Tonsillitis", "Bacterial (Streptococcal) Tonsillitis"],
      rows: [
        ["Onset", "Gradual", "Sudden"],
        ["Exudate", "Usually absent", "Often present (follicular)"],
        ["Associated features", "Cough, coryza, conjunctivitis", "High fever, tender cervical nodes, absent cough"],
        ["Centor score", "Low (0–1)", "High (3–4)"],
        ["Treatment", "Supportive only", "Antibiotics indicated"]
      ]
  },
vivaQuestions:[
"What is tonsillitis?",
"What are the common causes of acute tonsillitis?",
"What is the commonest important bacterial cause of tonsillitis?",
"What are the clinical features of acute tonsillitis?",
"What are the FeverPAIN criteria?",
"What are the Centor criteria?",
"How do viral and streptococcal tonsillitis differ clinically?",
"What are the complications of tonsillitis?",
"What is quinsy?",
"What are the indications for tonsillectomy in recurrent tonsillitis?"
],
practicalTreatment:
`Rx 
(Acute Tonsillitis:)
Hospitalization in severe case.
     # IV fluids - 5% DNS   1000/2000 cc as needed.
     # Inj. Ceftron 1 gm
     1 vial IV stat & BD - ২/৩ দিন 
     ( if condition improved, then)
     # Tab Cefotil plus 500 mg
         ১+০+১ - ৭ দিন 
     # Tab Fexo 120 mg
         ০+০+১ - ১ মাস
     # Tab Clofenac DT
     পানিতে গুলে ৮ ঘণ্টা অন্তর খাবে।
      ( ভরা পেটে )
     # Tab Maxpro 20 mg
         ১+০+১ - ১০ দিন/ প্রয়োজনে
     # Benostar mouth wash 
       সকাল ও রাতে কুলি/গড়গড়া
         
Advice: 
   # কুসুম গরম পানিতে লবণ মিশিয়ে 
        কুলি/গড়গড়া ৩/৪ বার প্রতিদিন,
   # ঠান্ডা খাবেন না, ঠান্ডা লাগাবেন না,
   # মুখ পরিষ্কার রাখবেন`,

practicalTreatment2:
`Rx 
(Chronic Tonsillitis:)
     # Tab Cefotil plus 500 mg
         ১+০+১ - ৭ দিন 
     # Tab Fexo 120 mg
         ০+০+১ - ১ মাস
     # Tab Flamex 200/400 mg
     পানিতে গুলে ৮ ঘণ্টা অন্তর খাবে
      ( ভরা পেটে ) ব্যাথা অনুসারে
     # Tab Maxpro 20 mg
         ১+০+১ - ১০ দিন/ প্রয়োজনে
         
Advice: 
   # কুসুম গরম পানিতে লবণ মিশিয়ে 
        কুলি/গড়গড়া ৩/৪ বার প্রতিদিন,
   # ঠান্ডা খাবেন না, ঠান্ডা লাগাবেন না,
   # মুখ পরিষ্কার রাখবেন`,
},

"Anatomy of Salivary Glands":{
disease:"Anatomy of Salivary Glands",
images: [
{ src: "images/sg1.jpg", caption: "Major salivary glands" },
{ src: "images/sg3.jpg", caption: "Arterial supply" },
{ src: "images/sg7.jpg", caption: "Blood supply of parotid gland" },
{ src: "images/sg5.jpg", caption: "Nerve supply of salivary glands" },
{ src: "images/sg6.jpg", caption: "Structures within parotid gland" },
{ src: "images/sg4.jpg", caption: "Facial nerve course" }
],
extraImages: [
{ section: "Anatomy / Physiology", position: "after", src: "images/sg2.jpg", caption:"Salivary glands with muscle relation" },
],
anatomy:[
"Major Salivary Glands::: 🔹Three paired glands: <b>parotid</b>, <b>submandibular</b> and <b>sublingual</b>.<br>🔹<b>Parotid:</b> purely serous.<br>🔹<b>Submandibular:</b> mixed, mainly serous.<br>🔹<b>Sublingual:</b> mixed, mainly mucous.<br>🔹In addition, about <b>600–1,000 minor salivary glands</b> lie in the mucosa of the lips, cheeks, palate and tongue.",
"Embryology::: 🔹Each gland develops as a bud of oral epithelium that grows into the underlying mesenchyme and branches to form ducts and acini.<br>🔹<b>Parotid:</b> from oral ectoderm, about the 6th week.<br>🔹<b>Submandibular:</b> from endoderm, about the 6th week.<br>🔹<b>Sublingual:</b> from endoderm, about the 8th week.",
"Parotid Gland — Position and Size::: 🔹The <b>largest</b> salivary gland, weighing about <b>25 g</b>.<br>🔹Wedge-shaped, lying in the retromandibular fossa below the external acoustic meatus.<br>🔹Lies between the ramus of the mandible in front and the sternocleidomastoid and mastoid process behind.<br>🔹A small accessory parotid gland may lie along the duct on the masseter.",
"Parotid Gland — Capsule::: 🔹Enclosed by the <b>parotid fascia</b>, derived from the investing layer of the deep cervical fascia.<br>🔹The capsule is tough and non-expansile, so swelling of the gland (e.g. mumps) is <b>painful</b>.",
"Parotid Gland — Structures within the Gland::: From superficial to deep:<br>🔹<b>Facial nerve</b> and its branches (divides the gland into superficial and deep parts).<br>🔹<b>Retromandibular vein.</b><br>🔹<b>External carotid artery</b> (ends here as the maxillary and superficial temporal arteries).<br>🔹Intraglandular lymph nodes.",
"Parotid Gland — Relations::: 🔹<b>Superficial:</b> <br>🔹Skin <br>🔹Superficial fascia <br>🔹Greater auricular nerve<br> 🔹Parotid lymph nodes.<br>🔹<b>Anterior:</b><br> 🔹Ramus of mandible, <br>🔹Masseter<br> 🔹Medial pterygoid<br>🔹<b>Posterior:</b><br> 🔹Sternocleidomastoid<br> 🔹Posterior belly of digastric <br>🔹Mastoid process.<br>🔹<b>Medial (deep):</b> <br>🔹Styloid process and its muscles <br>🔹Internal carotid artery and internal jugular vein (parapharyngeal space).",
"Parotid Gland — Duct (Stensen's Duct)::: 🔹About <b>5 cm</b> long.<br>🔹Emerges from the anterior border of the gland and passes forward over the <b>masseter</b>.<br>🔹Turns medially, pierces the <b>buccinator</b> and opens into the vestibule of the mouth <b>opposite the upper second molar tooth</b>.",
"Parotid Gland — Blood Supply::: 🔹<b>Arteries:</b> branches of the external carotid artery, mainly the <b>superficial temporal artery</b> and its branches.<br>🔹<b>Veins:</b> drain into the <b>retromandibular vein.</b>",
"Parotid Gland — Nerve Supply::: <b>Parasympathetic (secretomotor):</b><br>🔹Inferior salivatory nucleus → <b>glossopharyngeal nerve</b> → tympanic branch → <b>lesser petrosal nerve</b> → <b>otic ganglion</b> → <b>auriculotemporal nerve</b> → gland.<br><b>Sympathetic:</b><br>🔹From the <b>Superior cervical ganglion</b> through the plexus on the external carotid artery; <b>vasomotor</b>.<br><b>Sensory:</b><br>🔹<b>Gland</b>: Auriculotemporal nerve. <br><b>Capsule</b>: Greater auricular nerve (C2, C3).",
"Parotid Gland — Lymphatic Drainage::: <b>🔹Preauricular and intraglandular parotid nodes,</b> then<br> <b>🔹Upper deep cervical</b> lymph nodes.",
"Submandibular Gland — Position and Size::: 🔹Weighs about <b>15 g</b>, roughly half the size of the parotid.<br>🔹<b>Mixed gland</b>, mainly serous.<br>🔹Lies in the <b>digastric (submandibular) triangle</b> and wraps around the <b>posterior border of the mylohyoid</b>.<br>🔹Has a large <b>superficial part</b> in the neck and a small <b>deep part</b> in the floor of the mouth.",
"Submandibular Gland — Relations::: 🔹<b>Superficial part, lateral:</b><br> 🔹Skin <br>🔹Platysma <br>🔹Deep fascia<br>🔹Facial vein, <br>🔹Marginal mandibular and cervical branches of the facial nerve, <br>🔹Submandibular lymph nodes and the submandibular fossa of the mandible.<br>🔹<b>Superficial part, medial:</b> <br>🔹Mylohyoid,<br> 🔹Hyoglossus, <br>🔹Styloglossus and posterior belly of digastric.<br>🔹<b>Deep part:</b> lies on hyoglossus, with the<b> lingual nerve above</b> and the <b>hypoglossal nerve below</b>.",
"Submandibular Gland — Duct (Wharton's Duct)::: 🔹About <b>5 cm</b> long, arising from the deep part.<br>🔹Runs forward on the hyoglossus between the sublingual gland and genioglossus.<br>🔹Opens on the <b>sublingual papilla</b> at the side of the frenulum of the tongue.<br>🔹The <b>lingual nerve</b> hooks around the duct (from lateral to medial, below it).",
"Submandibular Gland — Blood and Lymph::: 🔹<b>Arteries:</b> facial artery (glandular branches) and lingual artery.<br>🔹<b>Veins:</b> facial and lingual veins.<br>🔹<b>Lymph:</b> submandibular lymph nodes, then deep cervical nodes.",
"Submandibular Gland — Nerve Supply::: <b>Parasympathetic (secretomotor):</b><br>🔹Superior salivatory nucleus → <b>facial nerve</b> → <b>chorda tympani</b> → joins the <b>lingual nerve</b> → <b>submandibular ganglion</b> → gland.<br><b>Sympathetic:</b><br>🔹From the superior cervical ganglion through the plexus on the facial artery.",
"Sublingual Gland — Position and Size::: 🔹The <b>smallest</b> major gland, weighing about <b>3–4 g</b>.<br>🔹<b>Mixed gland</b>, mainly mucous.<br>🔹Lies in the floor of the mouth in the sublingual fossa of the mandible, above the mylohyoid and lateral to the genioglossus.<br>🔹Raises the <b>sublingual fold</b> of mucous membrane.",
"Sublingual Gland — Ducts::: 🔹About <b>8–20 small ducts (of Rivinus)</b> open along the sublingual fold.<br>🔹The larger duct (Bartholin's duct) opens near or into the submandibular duct.",
"Sublingual Gland — Blood, Lymph and Nerve Supply::: 🔹<b>Arteries:</b> sublingual artery (from the lingual) and submental artery (from the facial).<br>🔹<b>Lymph:</b> submental and submandibular lymph nodes.<br>🔹<b>Nerve supply:</b> same as the submandibular gland: chorda tympani → lingual nerve → submandibular ganglion; sympathetic from the facial artery plexus.",
"Minor Salivary Glands::: 🔹Number: about 600–1,000.<br>🔹Sites: <b>labial, buccal, palatal and lingual</b> glands.<br>🔹Mostly mucous; <b>von Ebner's glands</b> (serous) lie around the circumvallate papillae.<br>🔹Secrete continuously and keep the mouth moist.",
"Histology::: 🔹<b>Acini:</b> serous (secrete amylase), mucous (secrete mucin) or mixed with serous demilunes.<br>🔹<b>Duct system:</b> intercalated duct → striated duct → excretory duct.<br>🔹<b>Myoepithelial cells</b> surround the acini; their contraction expels saliva.<br>🔹<b>Striated ducts</b> modify the primary saliva.",
"Quick Comparison::: <b>Parotid:</b> serous, Stensen's duct, glossopharyngeal secretomotor supply.<br><b>Submandibular:</b> mixed (mainly serous), Wharton's duct, facial nerve (chorda tympani) supply.<br><b>Sublingual:</b> mixed (mainly mucous), ducts of Rivinus, facial nerve (chorda tympani) supply.",
"Saliva — Volume and Composition::: 🔹About <b>1–1.5 litres per day</b>; pH about 6–7.<br>🔹<b>99.5% water.</b><br>🔹<b>Electrolytes:</b> Na⁺, K⁺, Cl⁻, HCO₃⁻, Ca²⁺, phosphate.<br>🔹<b>Organic:</b> α-amylase (ptyalin), lingual lipase, mucin, lysozyme, lactoferrin, IgA, epidermal growth factor.<br>🔹Saliva is <b>hypotonic</b> to plasma, with a higher K⁺ and a lower Na⁺ and Cl⁻.",
"Saliva — Contribution of the Glands::: 🔹<b>Resting (unstimulated):</b> submandibular about 65%, parotid about 20%, sublingual and minor glands the rest.<br>🔹<b>After stimulation (e.g. eating):</b> parotid contributes the most, about half.",
"Saliva — Formation (Two Stages)::: 🔹<b>Stage 1:</b> Acini secrete an isotonic, plasma-like primary saliva containing amylase and mucin.<br>🔹<b>Stage 2:</b> In the ducts, Na⁺ and Cl⁻ are reabsorbed and K⁺ and HCO₃⁻ are secreted. The ducts are impermeable to water, so the final saliva becomes hypotonic.<br>🔹At a high flow rate there is less time for modification, so saliva is closer to plasma.",
"Functions of Saliva::: 🔹<b>Digestion:</b> α-amylase starts starch digestion; lingual lipase acts on fat.<br>🔹<b>Lubrication:</b> moistens food, helps bolus formation, swallowing and speech.<br>🔹<b>Taste:</b> dissolves food substances so that taste buds can sense them.<br>🔹<b>Protection:</b> lysozyme, lactoferrin and IgA kill bacteria; washes the mouth.<br>🔹<b>Buffering:</b> bicarbonate neutralises acid and protects teeth.<br>🔹<b>Teeth:</b> calcium and phosphate help remineralisation.<br>🔹<b>Healing:</b> epidermal growth factor helps healing of the oral mucosa.",
"Control of Salivary Secretion::: 🔹Controlled <b>entirely by the nervous system</b> (not by hormones).<br>🔹<b>Parasympathetic</b> stimulation: profuse, <b>watery</b> saliva rich in enzymes, with increased blood flow. Blocked by atropine.<br>🔹<b>Sympathetic</b> stimulation: scanty, <b>thick</b> saliva rich in mucin and protein.<br>🔹Both divisions increase secretion; parasympathetic is the more powerful.<br>🔹Centre: <b>superior and inferior salivatory nuclei</b> in the brainstem.",
"Salivary Reflexes::: 🔹<b>Unconditioned reflex:</b> taste, smell and mechanical stimulation of the mouth.<br>🔹<b>Conditioned reflex:</b> sight, smell or thought of food (Pavlov).<br>🔹<b>Increased by:</b> food, nausea, chewing.<br>🔹<b>Decreased by:</b> fear, sleep, dehydration, atropine-like drugs.",
"Clinical Importance::: 🔹<b>Parotid:</b> mumps, pleomorphic adenoma (commonest tumour), facial nerve injury in parotid surgery, Frey's syndrome (gustatory sweating).<br>🔹<b>Submandibular:</b> sialolithiasis is commonest here (long, upward duct and thick mucous saliva); marginal mandibular, lingual and hypoglossal nerves are at risk in gland excision.<br>🔹<b>Xerostomia (dry mouth):</b> Sjögren's syndrome, radiotherapy, anticholinergic drugs.<br>🔹<b>Sialorrhoea (drooling):</b> Parkinson's disease, cerebral palsy."
],
vivaQuestions:[
"Name the major salivary glands and the type of secretion of each.",
"Describe the anatomy of the parotid gland with its relations.",
"What structures lie within the parotid gland?",
"Describe the course and opening of Stensen's duct.",
"Why is swelling of the parotid gland painful?",
"What is the secretomotor nerve supply of the parotid gland?",
"Describe the submandibular gland and Wharton's duct.",
"Why are salivary stones commoner in the submandibular gland?",
"What is the relation of the lingual nerve to Wharton's duct?",
"Write down the composition and functions of saliva.",
"How is salivary secretion controlled?",
"What is Frey's syndrome?",
],
seq: [
`Describe the anatomy and physiology of the major salivary glands.
a) Describe the gross anatomy of the parotid gland with its relations and duct.
b) Write down the nerve supply of the three major salivary glands.
c) Write down the composition and functions of saliva.
d) Describe the control of salivary secretion.`
],

saq: [
`Parotid gland:
a) Name the structures within the parotid gland from superficial to deep.
b) Describe the course and opening of its duct.
c) Write down its secretomotor nerve supply.`,

`Submandibular gland:
a) Name its duct and mention the opening.
b) Name 3 nerves related to the gland or its duct.
c) Write down 3 functions of saliva.`
],
mcq: [
  {
    q: "Parotid gland",
    options: [
      { text: "Stensen's duct opens opposite the upper second molar", answer: true },
      { text: "The facial nerve lies within the gland", answer: true },
      { text: "Secretomotor fibres reach the gland through the auriculotemporal nerve", answer: true },
      { text: "It is a mixed gland, mainly mucous", answer: false },
      { text: "Secretomotor fibres reach the gland through the chorda tympani", answer: false }
    ],
    explanation: "Parotid gland:: is a purely serous gland. Its secretomotor fibres come from the glossopharyngeal nerve via the lesser petrosal nerve, otic ganglion and auriculotemporal nerve. The chorda tympani supplies the submandibular and sublingual glands."
  },
  {
    q: "Saliva",
    options: [
      { text: "Is hypotonic compared with plasma", answer: true },
      { text: "Parasympathetic stimulation produces profuse watery saliva", answer: true },
      { text: "Sympathetic stimulation produces scanty thick saliva", answer: true },
      { text: "Atropine increases salivary flow", answer: false },
      { text: "Secretion is controlled mainly by hormones", answer: false }
    ],
    explanation: "Salivary secretion:: is controlled by the nervous system. Atropine blocks muscarinic receptors and causes a dry mouth."
  }
],

sba: [
  {
    q: "Secretomotor fibres to the submandibular gland pass through",
    options: ["Auriculotemporal nerve", "Chorda tympani", "Lesser petrosal nerve", "Greater petrosal nerve"],
    answer: 1,
    explanation: "Answer:: B. Chorda tympani<br>Facial nerve → chorda tympani → lingual nerve → submandibular ganglion → gland."
  },
  {
    q: "Stensen's duct opens in the vestibule of the mouth opposite the",
    options: ["Upper first molar", "Upper second molar", "Lower second molar", "Lower first premolar"],
    answer: 1,
    explanation: "Answer:: B. Upper second molar<br>The duct crosses the masseter, pierces the buccinator and opens opposite the upper second molar."
  }
],
},

"Pleomorphic Adenoma of Parotid Gland": {
disease:"Pleomorphic Adenoma of Parotid Gland",
images: [
{ src: "images/pa1.jpg", caption: "Pleomorphic adenoma of the parotid" },
],
extraImages: [
{ section: "Epidemiology", position: "after", src: "images/sg4.jpg", caption:"Parotid gland and facial nerve" },
{ section: "Classification", position: "before", src: "images/pa2.jpg", caption:"Adenoma in deep lobe of Parotid" },
{ section: "Treatment", position: "before", src: "images/pa.jpg", caption:"Pleomorphic Adenoma in CT scan" },
],
definition:[
"Pleomorphic Adenoma::: The <b>commonest benign salivary gland tumour</b>. It is a slow-growing, usually encapsulated tumour made of <b>epithelial and myoepithelial cells</b> in a <b>mesenchymal (myxoid, chondroid) stroma</b>. The word pleomorphic refers to the mixed architecture and not to cell atypia.",
"Parotid Pleomorphic Adenoma::: A painless, slowly enlarging swelling in the parotid region, most often in the <b>superficial lobe</b>, lateral to the facial nerve.",
"Synonym::: 🔹 <b>Benign mixed tumour</b> of the salivary gland"
],
epidemiology: [
    "Proportion:::<br>🔹 About 45–75% of all salivary gland tumours<br>🔹 80–90% of benign salivary tumours<br>🔹 Up to 75% of parotid tumours",
    "Site::<br>🔹 Parotid ≈ 84% (mostly superficial lobe)<br>🔹 Submandibular ≈ 8%<br>🔹 Minor salivary glands ≈ 6.5% (commonest site: palate)<br>🔹 Sublingual < 1%; bilateral < 5%",
    "Age and sex::<br>🔹 Peak: 4th–6th decade (median age ≈ 43 years)<br>🔹 Female : Male = 2:1 to 3:1<br>🔹 Incidence ≈ 2–3.5 per 100,000 per year"
  ],
anatomy:[
"Parotid gland::: The largest salivary gland, lying in the <b>retromandibular fossa</b>. It is enclosed by the parotid fascia.",
"Facial nerve::: Passes through the gland and divides it into a <b>superficial and a deep part </b>(a surgical, not an anatomical, division). The nerve is the key structure at risk during surgery.",
"Superficial lobe tumour::: Lies lateral to the facial nerve and presents as a visible parotid lump.",
"Deep lobe tumour::: Lies medial to the facial nerve and passes through the stylomandibular tunnel into the parapharyngeal space, producing a swelling in the throat or a <b>dumbbell tumour</b>.",
"Landmarks to identify the facial nerve trunk::<br>🔹 Tragal pointer<br>🔹 Tympanomastoid suture line<br>🔹 Posterior belly of digastric<br>🔹 Styloid process"
],
classification:[
"Salivary gland tumours (WHO):::🔹 Benign:: pleomorphic adenoma, Warthin tumour, basal cell adenoma, oncocytoma, myoepithelioma<br>🔹 <b>Malignant</b>: mucoepidermoid carcinoma, adenoid cystic carcinoma, acinic cell carcinoma, carcinoma ex pleomorphic adenoma, salivary duct carcinoma",
    "<b>Histological types (cellular : stromal ratio):</b><br>🔹 Myxoid type: abundant stroma, thin capsule, higher recurrence<br>🔹 Classic (mixed) type<br>🔹 Cellular type: predominantly epithelial component",
"According to site::: 🔹 <b>Superficial lobe:</b> The commonest.<br>🔹 <b>Deep lobe:</b> Presents in the parapharyngeal space.<br>🔹 <b>Parotid tail.</b>",
"According to histology::: 🔹 <b>Myxoid (stroma-rich):</b> Highest risk of recurrence.<br>🔹 <b>Classic (mixed).</b><br>🔹 <b>Cellular (epithelial-rich).</b>",
"According to presentation::: 🔹 <b>Primary</b> pleomorphic adenoma.<br>🔹 <b>Recurrent</b> pleomorphic adenoma, often multinodular.",
"Malignant counterparts::: 🔹 <b>Carcinoma ex pleomorphic adenoma</b> (the commonest).<br>🔹 Carcinosarcoma.<br>🔹 Metastasising pleomorphic adenoma (very rare)."
],
causes:[
"The exact cause is unknown.",
"It arises from the <b>intercalated duct reserve cells and myoepithelial cells</b>.",
"Genetic changes: rearrangements of the <b>PLAG1</b> and <b>HMGA2</b> genes are found in most tumours.",
"Previous <b>radiation exposure</b> to the head and neck is a recognised risk factor.",
"Recurrence is caused by an incomplete pseudocapsule, tumour pseudopodia and <b>spillage of tumour cells</b> during surgery."
],
pathology:[
"Gross::: 🔹Firm, lobulated, well-circumscribed mass.<br>🔹Grey-white cut surface with glistening myxoid and cartilage-like areas.<br>🔹A fibrous <b>pseudocapsule</b> is present but is often thin and incomplete.",
"Pseudocapsule::: Tumour nodules and finger-like <b>pseudopodia</b> may extend into or through the capsule. This is the main reason for recurrence after enucleation.",
"Microscopy::: 🔹<b>Epithelial cells</b> forming ducts, sheets and cords.<br>🔹<b>Myoepithelial cells</b>, which may be plasmacytoid, spindle or clear.<br>🔹<b>Stroma:</b> myxoid, chondroid, hyalinised or even osseous.",
"Behaviour::: Slow growth over years; usually benign, but a long-standing or recurrent tumour may undergo malignant change.",
"Malignant change::: Rapid growth, pain, facial weakness, fixity to skin or deep tissues, and cervical nodes suggest carcinoma ex pleomorphic adenoma."
],
symptoms: [
    "Typical presentation::<br>🔹 Painless, slowly growing swelling in front of or below the ear, present for years<br>🔹 No facial weakness<br>🔹 Deep lobe: throat fullness, dysphagia, snoring, intraoral or tonsillar bulge",
    "Warning symptoms of malignant change::<br>🔹 Sudden rapid growth<br>🔹 Pain<br>🔹 Facial nerve weakness<br>🔹 Skin fixation or ulceration<br>🔹 Trismus"
  ],
  signs: [
    "Local examination:::<br>🔹 Firm, smooth or lobulated, non-tender, mobile swelling in the parotid region<br>🔹 Elevation of the ear lobule<br>🔹 Overlying skin normal and mobile<br>🔹 Facial nerve function intact<br>🔹 No regional lymph node enlargement",
    "Deep lobe:::<br>🔹 Medial displacement of the tonsil and lateral pharyngeal wall<br>🔹 Swelling palpable on bimanual examination",
    "Signs suggesting malignancy::<br>🔹 Hard, fixed mass, facial palsy, enlarged neck nodes"
  ],
investigations:[
"Ultrasonography with FNAC::: First-line investigation. Ultrasound confirms a well-defined solid, lobulated mass and FNAC gives a cytological diagnosis. It falls in the benign neoplasm category (IVA) of the <b>Milan System</b>.",
"MRI with Contrast::: Best imaging for the extent of the tumour, deep lobe and parapharyngeal extension and the relation to the facial nerve. Typically well-defined, lobulated and bright on T2.",
"CT Scan::: Alternative to MRI; helpful for bone involvement and large deep lobe tumours.",
"Core Needle Biopsy::: Can be used if FNAC is inconclusive.",
"Incisional or Open Biopsy::: <b>Contraindicated</b>, because it risks tumour spillage and recurrence.",
"Chest X-ray / CT Chest::: When malignancy is suspected.",
"Histopathology::: Examination of the excised specimen confirms the diagnosis, shows the margins and detects malignant change."
],
treatment:{
conservative:[
"No effective medical treatment exists. Surgery is the treatment of choice.",
"Observation::: Only in selected patients who are elderly, unfit for surgery or refuse surgery. Even asymptomatic tumours are normally excised, because they continue to grow and may turn malignant.",
"Radiotherapy::: Postoperative radiotherapy is considered for <b>multiple recurrences</b>, tumour spillage, positive margins when re-operation is not possible, and carcinoma ex pleomorphic adenoma.",
"Do not perform enucleation or incisional biopsy."
],
surgical: [
      "Superficial parotidectomy::: Standard treatment for superficial lobe tumours (especially < 3–4 cm); the facial nerve is identified and preserved and the superficial lobe is removed with the tumour. Recurrence < 2%.",
      "Total (conservative) parotidectomy::: For deep lobe tumours or large tumours (> 4 cm); the whole gland is removed with preservation of the facial nerve.",
      "Extracapsular dissection (ECD)::: In selected small (about < 3 cm), mobile, superficial tumours by experienced surgeons; the tumour is removed along its outer plane without dissecting the facial nerve trunk, with lower morbidity.",
      "Enucleation::: Not recommended; the pseudocapsule is violated with tumour spillage, and recurrence is 15–45%.",
      "Radical parotidectomy::: Only for carcinoma ex pleomorphic adenoma or proven malignant change (facial nerve sacrifice ± neck dissection)."
    ]
},
advice: [
    "Post-operative care:::<br>🔹 Pressure dressing and suction drain (24–48 hours)<br>🔹 Check facial nerve function daily<br>🔹 Watch for wound infection and seroma<br>🔹 Regular long-term follow-up for recurrence (at least yearly)<br>🔹 Eye care if temporary facial weakness is present"
  ],
complications: [
    "Early::<br>🔹 Temporary facial nerve weakness (15–25%), mostly marginal mandibular branch<br>🔹 Haematoma or seroma<br>🔹 Wound infection<br>🔹 Salivary fistula or sialocele (1–3%)<br>🔹 Skin flap necrosis",
    "Late::<br>🔹 Permanent facial nerve palsy (2–5%)<br>🔹 Frey syndrome (gustatory sweating): 10–30%, appears 6–18 months after surgery<br>🔹 Great auricular nerve injury causing ear lobe numbness (80–90%)<br>🔹 Facial contour depression or asymmetry (20–30%)<br>🔹 Keloid or hypertrophic scar",
    "Tumour-related::<br>🔹 Recurrence: 1–5% (15–45% after enucleation; 5–8% for tumours > 4 cm)<br>🔹 Malignant transformation (carcinoma ex PA): about 1% per year; ≈ 1.5% at 5 years, ≈ 9.5% at 15 years, up to ≈ 25% at 20 years<br>🔹 Higher risk with long duration (> 10–15 years) and age > 60"
  ],
  differentialDiagnosis: [
    "Benign::<br>🔹 Warthin tumour (elderly male, smoker, bilateral or multifocal, cystic)<br>🔹 Basal cell adenoma, oncocytoma, lipoma, haemangioma or lymphangioma<br>🔹 Sialolith or chronic sialadenitis",
    "Malignant::<br>🔹 Mucoepidermoid carcinoma<br>🔹 Adenoid cystic carcinoma (perineural spread)<br>🔹 Acinic cell carcinoma<br>🔹 Carcinoma ex pleomorphic adenoma<br>🔹 Lymphoma, metastatic node (SCC or melanoma)",
    "Others::<br>🔹 Intraparotid lymph node, branchial cyst (type II), sebaceous cyst, masseter hypertrophy"
  ],
prognosis:[
"Excellent after adequate surgery.",
"Recurrence after properly performed parotidectomy is low, about 1–3%.",
"Recurrence is higher after enucleation, tumour spillage and in the myxoid type.",
"The risk of malignant transformation is small (about 3%) but is higher in long-standing and recurrent tumours."
],
glossary:["Frey syndrome"],
vivaQuestions:[
"1. What is a pleomorphic adenoma?",
"2. Why is it called a mixed tumour?",
"3. What is the commonest site of pleomorphic adenoma?",
"4. Describe the gross and microscopic features.",
"5. Why does pleomorphic adenoma recur?",
"6. What is the typical clinical presentation of a parotid pleomorphic adenoma?",
"7. What features suggest malignant change?",
"8. What are the investigations for a parotid swelling?",
"9. Why is incisional biopsy contraindicated?",
"10. What is the treatment of choice?",
"11. What is extracapsular dissection and when is it done?",
"12. How do you identify the facial nerve trunk during parotidectomy?",
"13. What are the complications of parotidectomy?",
"14. What is Frey's syndrome?",
"15. What is the differential diagnosis of a parotid swelling?",
"16. How do you manage a recurrent pleomorphic adenoma?"
],
seq: [
`A 42-year-old woman presents with a painless swelling below the right ear for 3 years that has slowly increased in size. On examination, the swelling is firm, lobulated and mobile, the facial nerve is normal and there are no cervical nodes.
a) What is your diagnosis?
b) Describe the pathology of this condition.
c) Write down the investigations.
d) Write down the management and its complications.`
],

saq: [
`Pleomorphic adenoma of parotid:
a) What is the commonest site?
b) Mention 3 features suggesting malignant change.
c) Why is incisional biopsy not done?`,

`Parotidectomy:
a) Mention 3 surgical landmarks for the facial nerve trunk.
b) Mention 4 complications of parotidectomy.
c) What is Frey's syndrome?`
],

mcq: [
  {
    q: "Pleomorphic adenoma of the parotid",
    options: [
      { text: "Is the commonest benign salivary gland tumour", answer: true },
      { text: "Usually arises in the superficial lobe", answer: true },
      { text: "Has a pseudocapsule that may be incomplete", answer: true },
      { text: "Is best treated by enucleation", answer: false },
      { text: "Incisional biopsy is the investigation of choice", answer: false }
    ],
    explanation: "Pleomorphic adenoma:: has a thin, incomplete pseudocapsule with pseudopodia. Enucleation and incisional biopsy cause tumour spillage and recurrence. Treatment is parotidectomy with facial nerve preservation."
  },
  {
    q: "Complications of parotidectomy",
    options: [
      { text: "Frey's syndrome", answer: true },
      { text: "Numbness of the ear lobe", answer: true },
      { text: "Temporary facial nerve weakness", answer: true },
      { text: "Salivary fistula", answer: true },
      { text: "Anosmia", answer: false }
    ],
    explanation: "Parotidectomy:: may cause Frey's syndrome, greater auricular nerve numbness, facial nerve weakness and salivary fistula or sialocele. It does not affect the sense of smell."
  }
],

sba: [
  {
    q: "The commonest benign tumour of the parotid gland is",
    options: ["Warthin tumour", "Pleomorphic adenoma", "Basal cell adenoma", "Oncocytoma"],
    answer: 1,
    explanation: "Answer:: B. Pleomorphic adenoma<br>It accounts for the majority of parotid tumours; Warthin tumour is second."
  },
  {
    q: "The standard treatment of pleomorphic adenoma of the superficial lobe of the parotid is",
    options: ["Enucleation", "Radiotherapy", "Superficial parotidectomy with facial nerve preservation", "Observation"],
    answer: 2,
    explanation: "Answer:: C. Superficial parotidectomy with facial nerve preservation<br>Enucleation leaves tumour behind and causes recurrence."
  }
],
},

"Submandibular Sialoadenitis & Sialolithiasis": {
disease:"Submandibular Sialoadenitis (Duct Stone)",
images: [
{ src: "images/ss1.jpg", caption: "Submandibular sialoadenitis" }
],
extraImages: [
{ section: "Epidemiology", position: "before", src: "images/ss2.jpg", caption:"Submandibular sialolithiasis" },
{ section: "Epidemiology", position: "after", src: "images/ss.jpg", caption:"Lingual nerve and Wharton's duct stone" },
{ section: "Investigations", position: "before", src: "images/ss6.jpg", caption:"X-ray Submandibular sialolithiasis Occlusal view " },
{ section: "Investigations", position: "after", src: "images/ss4.jpg", caption:"CT Submandibular sialolithiasis" },
{ section: "Treatment", position: "before", src: "images/ss3.jpg", caption:"Transoral sialolithotomy" },
{ section: "Treatment", position: "before", src: "images/ss5.jpg", caption:"Transoral sialolithotomy" },
],
definition:[
"Submandibular Sialolithiasis::: Formation of calcified stones (<b>sialoliths</b>) within the submandibular gland or its duct (<b>Wharton's duct</b>).",
"Submandibular Sialoadenitis::: Inflammation of the submandibular gland. It is most often <b>obstructive</b>, caused by a duct stone, and may be <b>acute</b> or <b>chronic</b>.",
"Synonyms::: 🔹 Salivary calculus<br>🔹 Wharton's duct stone<br>🔹 Submandibular gland calculus"
],
epidemiology:[
"Sialolithiasis is the <b>commonest disease of the salivary glands</b> and the commonest cause of obstructive sialoadenitis.",
"About <b>80–90%</b> of salivary stones occur in the submandibular gland or duct, about 5–20% in the parotid and 1–2% in the sublingual gland.",
"Usually seen between <b>30 and 60 years</b>; uncommon in children.",
"Males are affected about twice as often as females.",
"Usually a single, unilateral stone; multiple stones can occur.",
"Stones are often a few millimetres to about 1 cm; stones larger than 15 mm are called giant sialoliths."
],
anatomy:[
"Submandibular gland::: Mixed gland, mainly serous, lying in the digastric triangle. It wraps around the posterior border of the mylohyoid into a small deep part.",
"Wharton's duct::: About 5 cm long. It runs forward on the hyoglossus and opens on the <b>sublingual papilla</b> at the side of the frenulum of the tongue.",
"Lingual nerve::: Hooks around Wharton's duct from lateral to medial and must be protected in intraoral duct surgery.",
"Nerves at risk in gland excision::: 🔹Marginal mandibular nerve,<br>🔹Lingual nerve,<br>🔹Hypoglossal nerve.",
"Why stones are commoner in the submandibular gland::: 🔹Long, upward-running duct, so saliva flows against gravity,<br>🔹Saliva is more <b>alkaline, viscous and mucous</b>,<br>🔹Saliva has a higher calcium and phosphate content,<br>🔹The duct opening is narrow,<br>🔹Slow flow and stasis.",
"Sites of stones::: 🔹<b>Distal duct</b> near the papilla,<br>🔹<b>Mid duct,</b><br>🔹<b>Hilum</b> of the gland,<br>🔹<b>Intraglandular.</b>"
],
classification:[
"According to site::: 🔹 <b>Distal (anterior) duct:</b> near the papilla, palpable.<br>🔹 <b>Mid duct.</b><br>🔹 <b>Hilar:</b> at the posterior duct near the gland.<br>🔹 <b>Intraglandular (intraparenchymal).</b>",
"According to size::: 🔹 Small: <5 mm.<br>🔹 Medium: 5–10 mm.<br>🔹 Large: >10 mm.<br>🔹 Giant: >15 mm.",
"According to radiology::: 🔹 <b>Radiopaque</b> (about 80–90%): rich in calcium phosphate or carbonate.<br>🔹 <b>Radiolucent:</b> more organic matrix, uric acid, mucus plugs and very small stones.",
"According to clinical stage::: 🔹 Obstructive (calculous) sialoadenitis.<br>🔹 Acute suppurative sialoadenitis.<br>🔹 Chronic sialoadenitis."
],
causes:[
"The exact cause of stone formation is unknown.",
"A stone forms around a <b>nidus</b> such as a mucus plug, desquamated cells or bacteria, on which calcium salts are deposited.",
"Composition of the stone::: 🔹<b>Inorganic (about 80–90%):</b> mainly <b>calcium phosphate (hydroxyapatite)</b>, with calcium carbonate, whitlockite and small amounts of magnesium and ammonium.<br>🔹<b>Organic (about 10–20%):</b> glycoprotein and mucopolysaccharide matrix, cell debris and bacteria.",
"Predisposing factors::: 🔹Dehydration and reduced salivary flow,<br>🔹Anticholinergic drugs and debilitated patients,<br>🔹Duct trauma, strictures or chronic infection,<br>🔹Poor oral hygiene.",
"Sialoadenitis is due to obstruction and stasis followed by <b>ascending bacterial infection</b> from the mouth.",
"Common organisms: <b>Staphylococcus aureus</b>, streptococci and anaerobes."
],
pathology:[
"Stone partly or completely blocks Wharton's duct.",
"FLOW_ARROW",
"Saliva is trapped behind the stone and the gland swells.",
"FLOW_ARROW",
"Eating stimulates salivary secretion, so pressure rises and the swelling and pain increase at mealtime; they settle slowly afterwards.",
"FLOW_ARROW",
"Stagnant saliva favours ascending infection, causing <b>acute suppurative sialoadenitis</b>, and rarely an abscess.",
"FLOW_ARROW",
"Repeated infection causes <b>chronic sialoadenitis</b>: periductal inflammation, lymphocytic infiltration, duct dilatation (sialectasis), fibrosis and atrophy of acini.",
"FLOW_ARROW",
"The gland becomes small, hard and non-functioning.",
"FLOW_ARROW",
"The stone is hard, yellowish-white, round or oval and often laminated."
],
symptoms:[
"Obstructive Phase::: 🔹 Painful swelling below the jaw or in the floor of the mouth on seeing, smelling or eating food (<b>salivary colic</b>).<br>🔹 Swelling and pain subside slowly after the meal.<br>🔹 Reduced salivary flow or dry mouth on the affected side.",
"Acute Sialoadenitis::: 🔹 Severe pain, a tender swelling and redness.<br>🔹 Fever and malaise.<br>🔹 Foul taste or pus in the mouth.",
"Chronic Sialoadenitis::: 🔹 Recurrent attacks of swelling.<br>🔹 Persistent firm gland with mild discomfort.",
"Some stones are asymptomatic and found incidentally."
],
signs:[
"Extraoral::: 🔹 Swelling in the submandibular region below the angle of the mandible.<br>🔹 Tender and warm, with redness of overlying skin in acute infection.<br>🔹 Enlarged tender submandibular lymph nodes.",
"Intraoral::: 🔹 A hard, tender stone felt along Wharton's duct on <b>bimanual palpation</b> of the floor of the mouth.<br>🔹 Red, swollen sublingual papilla.<br>🔹 <b>Pus or cloudy saliva</b> from the duct opening on milking the gland.<br>🔹 Reduced or absent salivary flow.",
"Chronic::: 🔹 Hard, shrunken, non-tender gland.",
"General::: Fever and tachycardia in acute infection."
],
investigations:[
"Clinical Diagnosis::: History and bimanual palpation are often sufficient.",
"Plain X-ray::: <b>Lower occlusal view</b> shows radiopaque stones in the duct; a lateral oblique view of the mandible shows stones in the gland. Stones rich in calcium phosphate or carbonate are <b>radiopaque</b> (about 80–90% of submandibular stones). Stones with more organic matrix, uric acid stones, mucus plugs and very small stones are <b>radiolucent</b> and may be missed.",
"Ultrasonography::: Useful first-line imaging. Shows stones, duct dilatation, gland size and abscess and helps to exclude tumours.",
"CT Scan (non-contrast)::: Detects small, radiolucent and hilar stones and complications.",
"Sialography::: Contrast study of the duct system showing filling defects, strictures and sialectasis. <b>Contraindicated in acute infection.</b>",
"MR Sialography::: Non-invasive imaging of the duct system.",
"Sialendoscopy::: Direct view of the duct; diagnostic and therapeutic.",
"Pus Culture and Sensitivity::: From the duct opening in acute infection.",
"Blood Tests::: TC, DC and ESR in acute infection."
],
treatment:{
conservative:[
"Aims of treatment::: 🔹Remove the stone, <br>🔹Treat infection, <br>🔹Preserve the gland",
"Small stones in the distal duct:::",
"Hydration:: Adequate fluids.",
"Sialogogues:: Lemon juice, sour sweets to increase salivary flow.",
"Gland massage:: Milking towards the papilla.",
"Warm compresses and analgesics:: NSAIDs for pain.",
"Manual removal:: Bimanual manipulation of a stone close to the papilla.",
"Acute sialoadenitis:::",
"Antibiotics:: Active against Staphylococcus (e.g. amoxicillin-clavulanate or a cephalosporin), with metronidazole for anaerobes.",
"Hydration, analgesics, warm compresses and good oral hygiene.",
"Drainage:: Incision and drainage if an abscess forms.",
"Definitive surgery is done after the acute infection has settled."
],
surgical:[
"Indications::: Stones that do not pass, recurrent attacks, large or impacted stones.",
"Sialendoscopy::: Basket retrieval or laser lithotripsy; <b>gland-preserving</b>.",
"Shock Wave Lithotripsy::: Extracorporeal or intraductal; for small to medium stones.",
"Transoral Sialolithotomy (Intraoral Duct Surgery)::: For distal and mid-duct stones that can be felt. A stay suture is placed behind the stone, the duct is opened over the stone and the stone is removed. Protect the <b>lingual nerve</b>.",
"Combined Approach::: Sialendoscopy with transoral surgery for hilar or large stones.",
"Submandibular Gland Excision::: For intraglandular stones, a fibrosed and non-functioning gland, recurrent infection and failure of other treatment. It is done through a skin-crease incision 2–3 cm below the mandible; the facial vein is ligated and lifted up to protect the <b>marginal mandibular nerve</b>, and the <b>lingual and hypoglossal nerves</b> are identified and preserved.",
"Transoral Robotic Surgery::: An emerging option for selected stones."
]
},
advice:[
"Drink plenty of water, especially in hot weather.",
"Keep good oral hygiene.",
"Suck sour sweets or lemon to stimulate saliva and massage the gland towards the mouth.",
"Avoid drugs that dry the mouth where possible.",
"Seek early treatment for fever, pain or swelling.",
"Complete the antibiotic course.",
"Surgery is considered when the stone does not pass or attacks recur.",
"Stones may recur; report new episodes of pain or swelling."
],
complications:[
"Acute suppurative sialoadenitis and abscess formation.",
"Chronic sialoadenitis with fibrosis and atrophy of the gland.",
"Duct stricture.",
"Spread of infection to the floor of the mouth and neck spaces (rarely Ludwig's angina).",
"Recurrence of stones.",
"Of surgery::: 🔹 Lingual nerve injury (numbness of the tongue).<br>🔹 Marginal mandibular nerve injury (weakness of the lower lip).<br>🔹 Hypoglossal nerve injury.<br>🔹 Bleeding, infection and duct stenosis.<br>🔹 Scar and salivary fistula."
],
differentialDiagnosis:[
"Acute or chronic submandibular lymphadenitis (including tuberculous).",
"Dental abscess of lower molar teeth.",
"Ludwig's angina.",
"Tumour of the submandibular gland (e.g. pleomorphic adenoma).",
"Chronic sclerosing sialoadenitis (Küttner tumour).",
"Sjögren's syndrome.",
"Duct stricture or mucus plug.",
"Ranula or a floor of mouth swelling."
],
prognosis:[
"Excellent when treated early.",
"Most stones are removed by minimally invasive methods, and reported gland preservation with sialendoscopy and combined approaches is about 90–100%.",
"Gland excision is curative for the affected gland.",
"Stones can recur after duct surgery in some patients."
],
vivaQuestions:[
"1. What is sialolithiasis?",
"2. Why are stones commoner in the submandibular gland?",
"3. What is the composition of salivary stones, and which stones are radiolucent?",
"4. What is the typical history of a submandibular duct stone?",
"5. How do you examine a patient with a suspected duct stone?",
"6. Which X-ray view is used to show a submandibular duct stone?",
"7. What is the role of ultrasonography and CT?",
"8. Why is sialography contraindicated in acute sialoadenitis?",
"9. What is sialendoscopy?",
"10. How do you treat a small stone near the duct opening?",
"11. What is the treatment of acute submandibular sialoadenitis?",
"12. Describe the steps of intraoral removal of a duct stone.",
"13. Which nerve is at risk during transoral sialolithotomy?",
"14. What are the indications for submandibular gland excision?",
"15. Which nerves are at risk in excision of the submandibular gland?",
"16. What are the complications of submandibular sialoadenitis?"
],
seq: [
`A 38-year-old man presents with pain and swelling below the left angle of the jaw during meals for 6 months. The swelling decreases slowly after eating. On bimanual examination, a hard, tender nodule is felt in the floor of the mouth along the duct.
a) What is your diagnosis?
b) Why is this condition commoner in the submandibular gland?
c) Write down the investigations.
d) Write down the management.`
],

saq: [
`Submandibular duct stone:
a) Mention 3 reasons why stones are commoner in the submandibular gland.
b) Mention 2 investigations.
c) Mention 2 treatment options.`,

`Submandibular gland excision:
a) Mention 2 indications.
b) Mention 3 nerves at risk.
c) Mention 2 complications.`
],

mcq: [
  {
    q: "Submandibular sialolithiasis",
    options: [
      { text: "The submandibular gland is the commonest site of salivary stones", answer: true },
      { text: "Pain and swelling increase at mealtime", answer: true },
      { text: "Most stones are radiopaque", answer: true },
      { text: "The lingual nerve is at risk in intraoral removal of a duct stone", answer: true },
      { text: "Sialography is the investigation of choice in acute infection", answer: false }
    ],
    explanation: "Submandibular stones:: are commoner because of the long upward duct and thick, alkaline saliva. Sialography is avoided in acute infection."
  },
  {
    q: "Submandibular gland excision",
    options: [
      { text: "Marginal mandibular nerve is at risk", answer: true },
      { text: "Lingual and hypoglossal nerves must be protected", answer: true },
      { text: "Done for a fibrosed gland with recurrent infection", answer: true },
      { text: "Facial vein is ligated and lifted to protect the marginal mandibular nerve", answer: true },
      { text: "Is the first-line treatment for all small distal stones", answer: false }
    ],
    explanation: "Gland excision:: is reserved for intraglandular stones, fibrosed glands and failed conservative or minimally invasive treatment. Small distal stones are treated conservatively or by duct surgery."
  }
],

sba: [
  {
    q: "The commonest site of salivary calculi is",
    options: ["Parotid duct", "Submandibular gland and Wharton's duct", "Sublingual gland", "Minor salivary glands"],
    answer: 1,
    explanation: "Answer:: B. Submandibular gland and Wharton's duct<br>About 80–90% of salivary stones occur here."
  },
  {
    q: "The nerve at risk during intraoral removal of a submandibular duct stone is",
    options: ["Lingual nerve", "Hypoglossal nerve", "Marginal mandibular nerve", "Glossopharyngeal nerve"],
    answer: 0,
    explanation: "Answer:: A. Lingual nerve<br>It hooks around Wharton's duct, so the duct must be opened carefully."
  }
],
},


"Ranula": {
  disease: "Ranula (Belly of frog)",
  image: "images/ran.jpg",
  imageCaption: "Ranula",
extraImages: [
  { section: "Anatomy / Physiology", position: "after", src: "images/pla.jpg", caption: "Plunging Ranula anatomy" },
  { section: "Classification / Types", position: "after", src: "images/pla1.jpg", caption: "Plunging Ranula" }
],
  definition: "A mucus extravasation cyst arising from the sublingual gland due to rupture or obstruction of its ducts. It appears as a bluish, translucent swelling in the floor of the mouth.",
  epidemiology: [
    "Occurs mainly in children and young adults",
    "Usually unilateral",
    "Simple ranula is more common than plunging ranula"
  ],
  anatomy: "Origin::: Arises from the sublingual gland (most common).<br>Site::: Floor of the mouth, lateral to the lingual frenulum.<br>Plunging ranula::: Extends through or around the mylohyoid muscle into the neck.",
  type: [
    "Simple ranula:::Confined to the floor of the mouth",
    "Plunging (cervical) ranula::: Extends into the submandibular or upper neck region"
  ],
  causes: [
    "Trauma::: Injury to the sublingual gland or its ducts",
    "Duct obstruction::: Obstruction of the ducts of Rivinus",
    "Inflammation::: Chronic sialadenitis (uncommon)"
  ],
  pathology: [
    "Leakage of saliva into surrounding soft tissue",
    "Formation of a mucus extravasation pseudocyst without epithelial lining",
    "Progressive enlargement due to continued salivary leakage"
  ],
  symptoms: [
    "Painless swelling:: Floor of the mouth",
    "Difficulty in speech:: If large",
    "Difficulty in swallowing:: Occasionally",
    "Neck swelling:: In plunging ranula"
  ],
  signs: [
    "Floor of mouth:: Bluish, translucent, fluctuant cystic swelling",
    "Consistency:: Soft and non-tender",
    "Plunging ranula:: Soft cystic swelling in the submandibular or upper neck",
    "Bimanual palpation:: Oral and cervical swellings may communicate in plunging ranula"
  ],
  investigations: [
    "Clinical diagnosis:: Usually sufficient",
    "Ultrasonography:: Initial imaging for neck swelling",
    "CT scan or MRI:: Confirms plunging ranula and its extent",
    "FNAC:: Thick, mucin-rich aspirate; excludes other cystic neck lesions"
  ],
  treatment: {
    conservative: [
      "Observation for small asymptomatic lesions"
    ],
    surgical: [
      "Marsupialization",
      "Excision of ranula",
      "Excision of the ipsilateral sublingual gland",
      "Drainage if secondarily infected"
    ]
  },
  advice: [
    "Maintain good oral hygiene",
    "Avoid trauma to the floor of the mouth",
    "Attend follow-up to detect recurrence",
    "Seek review if swelling enlarges or interferes with speech or swallowing"
  ],
  complications: [
    "Recurrence",
    "Secondary infection",
    "Airway compromise (rare, in very large lesions)",
    "Damage to the lingual nerve or submandibular duct after surgery"
  ],
  differentialDiagnosis: [
    "Dermoid cyst",
    "Thyroglossal duct cyst",
    "Cystic hygroma",
    "Sublingual epidermoid cyst",
    "Salivary gland neoplasm"
  ]
},
});
window.entDiseaseContent = entDiseaseContent;
