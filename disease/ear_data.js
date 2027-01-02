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
entData.Ear = [
  { chapter: "Diseases of the External Ear", diseases: ["Preauricular Sinus, Cyst & Abscess", "Otomycosis"] },
  { chapter: "Diseases of the Middle Ear", diseases: ["Acute Otitis Media", "CSOM", "Otitis Media with Effusion", "Otitic Barotrauma" ] },
  { chapter: "Diseases of the Inner Ear", diseases: ["Hearing Impairment", "Hearing Tests", "Balance Impairment", "Balance tests", "Meniere's Disease", "Otosclerosis"] }  
];
window.entData = entData;

var entCatMeta = window.entCatMeta || {};
entCatMeta.Ear = { sub: "3 chapters" };
window.entCatMeta = entCatMeta;

var entDiseaseContent = window.entDiseaseContent || {};
Object.assign(entDiseaseContent, {

"Preauricular Sinus, Cyst & Abscess": {
disease:"Preauricular Sinus, Cyst & Abscess",
images: [
{ src: "images/pas.jpg", caption: "Preauricular sinus" },
],
extraImages: [
{ section: "Definition", position: "after", src: "images/pac.jpg", caption:"Preauricular cyst" },
{ section: "Epidemiology", position: "before", src: "images/paa.jpg", caption:"Preauricular abscess" },
{ section: "Epidemiology", position: "after", src: "images/pae1.jpg", caption:"Six hillocks of His" },
{ section: "Anatomy / Physiology", position: "before", src: "images/pae.jpg", caption:"Six hillocks of His" },
{ section: "Anatomy / Physiology", position: "after", src: "images/pas1.jpg", caption:"Preauricular sinus sites" },
{ section: "Treatment", position: "after", src: "images/pao.jpg", caption:"Preauricular sinus excision" },
],
definition:[
"Preauricular Sinus::: A preauricular sinus is a harmless, tiny hole or dimple present at birth, usually located right in front of the upper part of the outer ear. Under the skin, this tiny opening connects to a narrow, closed-off channel (a sinus tract) that can be short or deeply branched.",
"Preauricular Cyst::: A closed epithelium-lined sac in the preauricular region with no opening on the skin.",
"Preauricular Abscess::: A collection of pus that forms when a preauricular sinus or cyst becomes infected.",
"Synonyms::: 🔹 Ear pit<br>🔹Preauricular pit"
],
epidemiology:[
"A common congenital malformation of the ear, seen in about 0.3–0.9% of the population and more often in some Asian and African populations.",
"Usually unilateral, but may be bilateral.",
"Most patients are asymptomatic and need no treatment.",
"Infection commonly occurs in childhood and adolescence.",
"Often familial; many series show a slight female predominance."
],
anatomy:[
"Development of the auricle::: The auricle develops from six hillocks of His around the first pharyngeal cleft. Three arise from the first arch (tragus, crus of helix, helix) and three from the second arch (antihelix, antitragus, lobule).<br><b> Fusion Process.</b> Over the next several weeks (completing around week 12), these six hillocks enlarge, migrate, and fuse together to form the pinna (auricle). The first arch hillocks form the tragus and anterior helix, while the second arch hillocks form the rest of the helix, antihelix, and lobule.<br><b>Incomplete Hillock Fusion (Most Accepted):</b> When adjacent hillocks fail to fuse completely, a small pocket of surface ectoderm gets trapped underneath. This trapped epithelium forms a narrow, blind-ending tract lined with squamous skin, opening as a tiny pit most commonly at the anterior margin of the ascending helix (where hillocks 1 and 2 meet).",
"Site::: <b>Common site:</b> opening lies in front of the ascending limb of the helix, near the tragus. <br><b>Less common / variant sites:</b><br>• Tragus or near the tragal cartilage.<br>• Superior or posterosuperior margin of the helix.<br>• Earlobe (lobule) or below the ear canal.<br>• Concha / external auditory canal (EAC) or postauricular area (behind the ear).",
"Tract::: Runs upward and backward, is often branched, and is closely related to the perichondrium of the auricular cartilage.",
"Facial nerve::: The tract lies superficial to the facial nerve trunk, but the frontal (temporal) branch lies close to its upper end and must be protected during surgery.",
],
classification:[
"According to clinical presentation::: 🔹 <b>Preauricular sinus:</b> Pit with an opening on the skin.<br>🔹 <b>Preauricular cyst:</b> Closed sac with no skin opening.<br>🔹 <b>Preauricular abscess:</b> Infected sinus or cyst.",
"According to site::: 🔹 <b>Typical:</b> In front of the ascending limb of the helix.<br>🔹 <b>Atypical:</b> <br>• Tragus or near the tragal cartilage.<br>• Superior or posterosuperior margin of the helix.<br>• Earlobe (lobule) or below the ear canal.<br>• Concha / external auditory canal (EAC) or postauricular area (behind the ear).",
"According to side::: 🔹 Unilateral.<br>🔹 Bilateral.",
"According to association::: 🔹 <b>Isolated:</b> The commonest type.<br>🔹 <b>Syndromic:</b> Associated with other anomalies, e.g. branchio-oto-renal (BOR) syndrome."
],
causes:[
"Incomplete fusion of the hillocks of His during development of the auricle (the most accepted theory).",
"Developmental defect of the first and second pharyngeal arches.",
"Familial: often inherited, commonly autosomal dominant with incomplete penetrance.",
"Part of a syndrome such as branchio-oto-renal syndrome.",
"Infection: commonly Staphylococcus species; blockage of the opening by keratin and sebaceous debris, squeezing or trauma favours infection.",
"Recurrence after surgery: incomplete removal of the tract and residual epithelium."
],
pathology:[
"The sinus is a blind tract lined by stratified squamous epithelium, which may contain sebaceous glands and hair follicles.",
"Keratin and sebaceous material collect inside the tract and are discharged through the opening.",
"The tract may be branched and may end in small cystic dilatations.",
"A cyst has the same lining but is closed and filled with keratin debris.",
"Blockage of the opening leads to secondary bacterial infection, cellulitis and abscess formation.",
"Rupture or drainage may leave fibrosis and residual epithelium, which causes chronic discharge and recurrent infection."
],
symptoms:[
"Preauricular Sinus::: 🔹 A small pit in front of the ear since birth.<br>🔹 Usually asymptomatic.<br>🔹 Intermittent white, cheesy and sometimes foul-smelling discharge.<br>🔹 Itching around the opening.",
"Preauricular Cyst::: 🔹 Small, painless swelling in front of the ear.<br>🔹 No skin opening.",
"Preauricular Abscess::: 🔹 Pain, redness and swelling in front of the ear.<br>🔹 Fever.<br>🔹 Purulent discharge.<br>🔹 History of recurrent episodes of infection.",
"Ask about::: Family history of ear pits, hearing loss or kidney disease."
],
signs:[
"Preauricular Sinus::: 🔹 Small pit or dimple in front of the ascending limb of the helix.<br>🔹 Cheesy material may be expressed from the opening.<br>🔹 May be bilateral.",
"Preauricular Cyst::: 🔹 Smooth, cystic, non-tender swelling.<br>🔹 No skin opening.",
"Preauricular Abscess::: 🔹 Tender, red, fluctuant swelling in front of the ear.<br>🔹 Surrounding cellulitis, which may involve the cheek and the pinna.<br>🔹 Tender preauricular lymph nodes.<br>🔹 Scarring or multiple openings after repeated infection.",
"Associated findings::: Look for other ear anomalies, neck sinuses, facial asymmetry and hearing loss."
],
investigations:[
"Clinical Diagnosis::: The diagnosis is made on history and examination.",
"Pus Culture and Sensitivity::: In abscess, to choose the right antibiotic.",
"Ultrasonography::: Confirms a collection in abscess and shows the cystic extent of the lesion when it is doubtful.",
"CT or MRI::: Not routinely needed. Consider when the sinus is in an atypical position or a branchial cleft remnant is suspected.",
"Histopathology::: Not routinely needed. Examination of the excised specimen confirms the diagnosis."
],
treatment:{
conservative:[
"Asymptomatic sinus or cyst::: No treatment is needed. Reassure and advise hygiene and avoidance of squeezing the pit.",
"Infection or cellulitis::: Oral antibiotics effective against Staphylococcus <br>analgesics and warm compressions.",
"Abscess::: Needle aspiration with antibiotics.",
"Note::: Delay definitive surgery until the infection has completely settled, usually several weeks."
],
surgical:[
"Indications::: Recurrent infection, abscess, persistent discharge or patient wish. Not needed for asymptomatic cases.",
"Incision and drainage::: is done for a large, pointing or non-responding abscess.",
"Complete surgical removal (sinectomy or wide local excision)::: is the only permanent cure for recurrent infections, persistent discharge, or bothersome cysts.",
"Supra-Auricular Approach (preferred)::: Extend the incision upward above the ear and remove the whole tract with surrounding tissue and a small piece of helical cartilage; recurrence is lowest.",
"Methylene blue injection or an operating microscope helps to identify all branches and reduces recurrence.",
"Excision of cyst::: Remove the cyst with its complete wall.",
"Protect the frontal branch of the facial nerve and the superficial temporal vessels."
]
},
advice:[
"No treatment is needed for an asymptomatic pit.",
"Keep the area clean and do not squeeze or probe the pit.",
"See a doctor early if redness, pain or swelling appears.",
"Complete the full course of antibiotics.",
"Surgery is done only after the infection has settled; explain the risk of recurrence.",
"Check hearing and screen family members when a syndrome is suspected.",
"Follow up after surgery to detect recurrence."
],
complications:[
"Recurrent infection and abscess formation.",
"Chronic discharge.",
"Cellulitis of the face and ear, and perichondritis.",
"Scarring or keloid.",
"Recurrence after surgery.",
"Injury to the frontal branch of the facial nerve during surgery.",
"Deformity of the ear after cartilage removal or repeated infection."
],
differentialDiagnosis:[
"First Branchial Cleft Anomaly::: Sinus near the angle of the mandible or below the ear, close to the facial nerve.",
"Sebaceous or Epidermoid Cyst.",
"Dermoid Cyst.",
"Suppurating Preauricular Lymph Node.",
"Furuncle or Cellulitis of the ear.",
"Parotid Abscess.",
"Accessory Tragus or Preauricular Skin Tag."
],
prognosis:[
"Excellent after complete excision.",
"Reported recurrence varies from 0 to about 42%, depending on the technique.",
"Recurrence is lowest, about 0–5%, after the supra-auricular approach.",
"Asymptomatic cases need no treatment and do well."
],
vivaQuestions:[
"1. What is a preauricular sinus?",
"2. What is the embryological basis of preauricular sinus?",
"3. What is the usual site of preauricular sinus?",
"4. What is the difference between a preauricular sinus and a cyst?",
"5. Is preauricular sinus familial?",
"6. What is branchio-oto-renal syndrome?",
"7. Which organism commonly infects the sinus?",
"8. How will you treat a preauricular abscess?",
"9. Why is incision and drainage debated in preauricular abscess?",
"10. What are the indications of surgery?",
"11. What are the surgical approaches for preauricular sinus?",
"12. Why does the sinus recur after surgery?",
"13. Which nerve is at risk during surgery?",
"14. What are the differential diagnoses?",
],
seq: [
`A 12-year-old girl has had a small pit in front of her right ear since birth. For 2 days she has had pain, redness and swelling around the pit with fever. On examination there is a tender, red, fluctuant swelling in front of the ear.
a) What is your diagnosis?
b) Describe the embryological basis of this condition.
c) Write down the differential diagnosis.
d) Write down the management.`
],

saq: [
`Preauricular sinus:
a) Define preauricular sinus.
b) Mention the common site.
c) Mention 3 complications.`,

`Excision of preauricular sinus:
a) Name 2 surgical approaches.
b) Why does recurrence occur after surgery?
c) Which nerve is at risk during surgery?`
],

mcq: [
  {
    q: "Preauricular sinus",
    options: [
      { text: "Results from incomplete fusion of the hillocks of His", answer: true },
      { text: "Is usually situated in front of the ascending limb of the helix", answer: true },
      { text: "Is commonly infected by Staphylococcus species", answer: true },
      { text: "May be associated with branchio-oto-renal syndrome", answer: true },
      { text: "Surgery is mandatory in all asymptomatic cases", answer: false }
    ],
    explanation: "Preauricular sinus:: Asymptomatic sinuses need no treatment. Surgery is done for recurrent infection, abscess or persistent discharge."
  },
  {
    q: "Surgery for preauricular sinus",
    options: [
      { text: "Is done after the infection has settled", answer: true },
      { text: "Supra-auricular approach has the lowest recurrence", answer: true },
      { text: "Incomplete removal of the tract causes recurrence", answer: true },
      { text: "A small piece of helical cartilage may be removed", answer: true },
      { text: "Simple sinusectomy never recurs", answer: false }
    ],
    explanation: "Recurrence:: is due to residual branches and epithelium. Wide excision by the supra-auricular approach gives the lowest recurrence."
  }
],

sba: [
  {
    q: "The most accepted cause of preauricular sinus is",
    options: ["Incomplete fusion of the hillocks of His", "Persistence of the thyroglossal duct", "Failure of obliteration of the second branchial cleft", "Persistence of the first pharyngeal pouch"],
    answer: 0,
    explanation: "Answer:: A. Incomplete fusion of the hillocks of His<br>The auricle develops from six hillocks around the first pharyngeal cleft."
  },
  {
    q: "The surgical approach with the lowest recurrence in preauricular sinus is",
    options: ["Simple sinusectomy", "Supra-auricular approach", "Needle aspiration only", "Cauterisation of the opening"],
    answer: 1,
    explanation: "Answer:: B. Supra-auricular approach<br>Wide excision of the tract with surrounding tissue and a little cartilage reduces recurrence."
  }
],
},

"Otomycosis": {
disease:"Otomycosis",
extraImages: [
{ section: "Epidemiology", position: "after", src: "images/Otm.jpg", caption:"Otomycosis Ear" },
{ section: "Definition", position: "after", src: "images/Otm1.jpg", caption:"Otomycosis Ear" },
],
definition:"<b>Otomycosis</b> is a superficial fungal infection of the <b>external auditory canal (EAC)</b>, characterized by itching, ear fullness, discomfort and discharge, with a mass of <b>fungal debris (hyphae and spores)</b> in the canal. It may extend to the pinna and tympanic membrane.<br>Synonyms:::🔹<b>Fungal otitis externa</b><br>🔹<b>Otitis externa mycotica</b>",
epidemiology:[
"Reported prevalence is about <b>9–30%</b>, and it is a common cause of otitis externa.",
"Commoner in <b>tropical and subtropical countries</b> and in hot, humid or rainy seasons.",
"Usually <b>unilateral</b>; bilateral disease is more common in <b>immunocompromised</b> patients.",
"Can occur at any age, most often in young and middle-aged adults; sex distribution varies between studies.",
"Course may be acute, subacute or chronic, and <b>recurrence is common</b>.",
],
anatomy:[
"External auditory canal::: 🔹 Extends from the concha to the tympanic membrane.<br>🔹 <b>Lateral one-third</b> is cartilaginous and contains <b>hair follicles, sebaceous glands and ceruminous glands.</b><br>🔹 <b>Medial two-thirds</b> is bony and lined by thin skin closely adherent to the periosteum.<br>🔹 The narrowest part is the <b>isthmus</b>, near the junction of the cartilaginous and bony parts.",
"Protective mechanisms of EAC::: 🔹 <b>Cerumen</b> provides an acidic and hydrophobic environment.<br>🔹 The intact <b>epithelial barrier</b> prevents microbial invasion.<br>🔹 <b>Epithelial migration</b> helps remove debris and microorganisms.",
"Cerumen::: Slightly <b>acidic</b>, water-repellent and contains lysozyme, so it protects the canal against bacteria and fungi. Loss of cerumen removes this protection.<br>Self-cleaning::: <b>Epithelial migration</b> carries debris outwards. A warm, moist, narrow canal favours fungal growth when these defences fail.<br>Tympanic Membrane::: Usually intact, but fungal infection can spread to the middle ear when it is perforated.",
],
classification:[
"Primary Otomycosis::: Occurs in a healthy ear in <b>hot, humid conditions</b>, when the canal skin becomes soggy and oedematous.",
"Secondary Otomycosis:::Occurs in <br>🔹immunocompromised patients, <br>🔹chronic otitis media (CSOM) with prolonged antibiotic ear drops, <br>🔹post-mastoidectomy cavity.",
"According to clinical course::: 🔹 <b>Acute:</b> Short-duration infection with prominent itching, discomfort and discharge.<br>🔹 <b>Subacute:</b> Persistent symptoms over several weeks.<br>🔹 <b>Chronic or recurrent:</b> Persistent or repeated infection, often associated with predisposing factors or inadequate treatment.",
"By Organism:::🔹<b>Mould type</b> (Aspergillus), <br>🔹<b>Yeast type</b> (Candida)."
],
causes:[
"Predisposing Factors::: Otomycosis develops when the normal protective environment of the canal is disturbed.",
"Environmental:: 🔹Hot, humid, dusty climate, <br>🔹Swimming or repeated water exposure.",
"Local Factors:: 🔹Cleaning the ear with cotton buds, hairpins or matchsticks (trauma), <br>🔹Removal of wax, <br>🔹Hearing aids or ear plugs, <br>🔹Eczema or seborrhoeic dermatitis of the canal, <br>🔹Chronic otitis externa, <br>🔹Chronic otitis media with discharge, <br>🔹Mastoid cavity.",
"Drugs:: 🔹Prolonged <b>topical or systemic antibiotics</b>, <br>🔹Topical steroid ear drops, <br>🔹Unsterile oils or home remedies.",
"Systemic:: 🔹Diabetes mellitus, <br>🔹Immunosuppression (HIV, steroid therapy, chemotherapy, malignancy), <br>🔹Poor general health.",
],
organisms:[
"Commonest Organisms::: 🔹<b>Aspergillus niger complex</b> (including <b>A. tubingensis</b>) is the commonest mould,<br>🔹<b>Candida albicans</b> is the commonest yeast.",
"Other Aspergillus::: 🔹Aspergillus fumigatus,<br>🔹Aspergillus flavus,<br>🔹Aspergillus terreus.",
"Other Candida::: 🔹Candida tropicalis,<br>🔹Candida parapsilosis, and others.",
"Less Common::: 🔹Penicillium,<br>🔹Mucor and Rhizopus,<br>🔹Fusarium,<br>🔹Rhodotorula,<br>🔹Dermatophytes.",
"Mixed infection with bacteria such as <b>Pseudomonas</b> and <b>Staphylococcus aureus</b> may coexist.",
"Aspergillus otomycosis is a <b>local infection</b> of the canal and is different from invasive pulmonary aspergillosis."
],
pathology:[
"Primary Pathogenesis::: Fungal spores are present in air, dust and water. Infection occurs only when the canal defences are lost.",
"Moisture, trauma, loss of acidic cerumen or antibiotic use",
"FLOW_ARROW",
"Maceration and oedema of canal skin with loss of protective epithelium",
"FLOW_ARROW",
"Fungal spores germinate and form hyphae",
"FLOW_ARROW",
"Debris mass of hyphae, desquamated epithelium, cerumen and exudate",
"FLOW_ARROW",
"Itching, fullness, discharge and inflammation of canal skin",
"FLOW_ARROW",
"Canal blockage causing conductive hearing loss",
"Microscopy::: 🔹Septate branching hyphae and spores in 10% KOH mount, <br>🔹Conidial heads (Aspergillus), <br>🔹Budding yeast cells and pseudohyphae (Candida).",
"Histology::: Inflammatory cell infiltration in the dermis and epithelial changes under the fungal mass; hyphae lie mostly on the surface and deep invasion is uncommon."
],
symptoms:[
"<b>Itching</b> of the ear, the commonest and earliest symptom.",
"Ear <b>fullness or blocked sensation</b>.",
"Otalgia (pain), which may be severe if the canal is swollen.",
"Otorrhoea, usually scanty or thick (black, grey or whitish) and may be musty smelling.",
"Hearing loss (conductive) from debris blocking the canal.",
"Tinnitus may occur.",
"Vertigo is uncommon.",
"Usually unilateral; history of swimming, ear cleaning or recent antibiotic ear drops."
],
signs:[
"Otoscopy / Otomicroscopy:::",
"Canal skin is erythematous and oedematous.",
"<b>Fungal debris</b> in the canal, often resembling <b>wet newspaper or blotting paper</b>.",
"<b>Aspergillus:</b> black, grey, greenish or yellow-white fluffy debris, sometimes with dark pin-head sporing heads.",
"<b>Candida:</b> white or creamy, curd-like plaques.",
"The canal may be completely blocked by a fungal plug.",
"After removal of debris, the canal skin is red, raw and bleeds easily.",
"Tympanic membrane is usually intact but may be obscured, congested or perforated.",
"Tenderness on pulling the pinna may be present.",
"Tuning fork tests show a conductive hearing loss if the canal is blocked."
],
investigations:[
"Clinical Diagnosis::: Otoscopy or otomicroscopy is usually enough in typical cases.",
"Direct Microscopy::: 10% KOH wet mount (or lactophenol cotton blue) of the debris shows hyphae and spores.",
"Fungal Culture::: On <b>Sabouraud dextrose agar</b> to identify the species, because clinical differences between Aspergillus and Candida overlap.",
"Bacterial Culture::: If bacterial co-infection is suspected.",
"Antifungal Susceptibility::: In recurrent or treatment-resistant cases.",
"Blood Glucose and Immune Status::: Check for diabetes or immunosuppression in recurrent, bilateral or resistant cases.",
"Audiometry::: If hearing loss persists after cleaning.",
"CT Temporal Bone / ESR / CRP::: If invasive disease or necrotising otitis externa is suspected.",
"Biopsy::: If granulation tissue persists, to exclude malignancy or invasive disease."
],
treatment:{
conservative:[
"Goals of treatment::: 🔹Remove fungal debris, <br>🔹Keep the canal dry, <br>🔹Eradicate the fungus, <br>🔹Treat predisposing factors",
"Remove fungal debris:::",
"Aural toilet:: Careful cleaning by <b>suction under microscope</b> or dry mopping is the first and most important step. Avoid syringing if the tympanic membrane may be perforated.",
"Antifungal therapy:::",
"Topical antifungals:: There is no single gold-standard regimen. Commonly used are<br>🔹<b>Clotrimazole 1%</b> drops or cream (most widely used, first-line in many centres),<br>🔹Miconazole, econazole, ketoconazole, bifonazole,<br>🔹Nystatin,<br>🔹Terbinafine or naftifine,<br>🔹Ciclopirox. Usually applied 2–3 times daily for 1–2 weeks and continued until the canal is clear.",
"Acidifying agents:: 🔹2% acetic acid,<br>🔹Boric acid in alcohol,<br>🔹Burow's solution.",
"Traditional antiseptics:: Gentian violet and similar paints; they stain and may irritate, so they are less preferred now.",
"Combination ear powders:: Insufflation after suction cleaning gives antifungal plus antibacterial cover.",
"Systemic antifungals:: Itraconazole or fluconazole are not routine; reserved for extensive, resistant, immunocompromised or invasive disease under specialist advice.",
"Analgesics:: For pain.",
"If the tympanic membrane is perforated:: Choose drops carefully and avoid ototoxic or alcohol-based preparations.",
"Treat predisposing factors:::",
"Control diabetes, stop unnecessary antibiotic or steroid ear drops and treat associated otitis media."
],
surgical:[
"Surgery is <b>not</b> routinely needed.",
"Microscopic debridement of thick debris or granulations.",
"Treat the underlying chronic otitis media or mastoid cavity problem after the fungal infection is controlled.",
"Invasive or necrotising otitis externa:: Urgent systemic antifungal therapy and surgical debridement in a specialist unit."
]
},
advice:[
"Keep the ear dry. Avoid swimming and use a cotton plug with petroleum jelly during bathing until cured.",
"Do not clean the ear with cotton buds, hairpins or matchsticks.",
"Avoid self-medication with antibiotic or steroid ear drops.",
"Complete the full course of antifungal treatment and attend follow-up because recurrence is common.",
"Keep hearing aids and ear plugs clean and dry.",
"Control diabetes and treat any other predisposing illness.",
"Return urgently for severe pain, sudden hearing loss, giddiness, facial weakness or fever."
],
complications:[
"Recurrence::: Common and frustrating; may need prolonged treatment and follow-up.",
"Secondary bacterial infection::: Mixed fungal and bacterial otitis externa.",
"Hearing::: Temporary conductive hearing loss from the debris plug.",
"Tympanic membrane::: Fungal myringitis or perforation, and spread to the middle ear.",
"Canal::: Chronic skin thickening or stenosis in long-standing disease.",
"Drug reaction::: Contact dermatitis from topical drops.",
"Rare::: Necrotising (malignant) otitis externa or invasive aspergillosis in diabetic and immunocompromised patients."
],
differentialDiagnosis:[
"Acute bacterial otitis externa.",
"Chronic or eczematous otitis externa.",
"Seborrhoeic dermatitis of the canal.",
"Furuncle (circumscribed otitis externa).",
"Chronic suppurative otitis media (CSOM).",
"Impacted wax or foreign body.",
"Keratosis obturans.",
"Necrotising (malignant) otitis externa.",
"Malignancy of the external auditory canal."
],
vivaQuestions:[
"What is otomycosis?",
"What are the common causative organisms of otomycosis?",
"What are the predisposing factors of otomycosis?",
"Why is otomycosis more common in tropical countries?",
"What is the commonest symptom of otomycosis?",
"What is the characteristic appearance of the ear canal in otomycosis?",
"How will you confirm the diagnosis of otomycosis?",
"What is the first step in the treatment of otomycosis?",
"What are the topical antifungal agents used in otomycosis?",
"Why should unnecessary antibiotic ear drops be avoided?",
"Why does otomycosis recur?",
"What are the complications of otomycosis?"
],
practicalTreatment:
`Rx
# Clarizole ear drop 1%
  ৩-৪ ফোটা x দুইবার আক্রান্ত কানে - ১০-১৪ দিন। ( অথবা )
# Pevisone cream 
 আক্রান্ত কানে ১২ ঘণ্টা অন্তর - ১৪ দিন।
# Tab Fexo 120 mg
০+০+১ - ২০ দিন  খাবে। 
# Tab Ibuprofen 200 / 400 mg
১+১+১ - ২ দিন ( ভরা পেটে এবং ব্যথা থাকলে)

Advice: 
  # চিকিৎসক দিয়ে কান ওয়াশ / পরিষ্কার করবেন,
  # কান খোচাবেন না, 
  # ঠান্ডা লাগাবেন না`,
// Otomycosis
seq: [
`A 34-year-old farmer from a humid coastal area presents with itching, a blocked sensation and mild pain in the right ear for 10 days. He cleans his ear with a matchstick and used antibiotic ear drops for the last 2 weeks without relief. On otoscopy, the canal is filled with black, fluffy debris like wet newspaper, and the tympanic membrane cannot be seen.
a) What is your diagnosis?
b) Write down the predisposing factors.
c) Write down the clinical features.
d) Write down the management.`
],

saq: [
`Otomycosis:
a) Define otomycosis.
b) Mention 4 predisposing factors.
c) Name 3 causative organisms.`,

`A patient with otomycosis:
a) Describe the otoscopic findings.
b) How will you confirm the diagnosis?
c) Mention 4 principles of treatment.`
],

mcq: [
  {
    q: "Otomycosis",
    options: [
      { text: "It is commoner in hot and humid climates", answer: true },
      { text: "Itching is a characteristic symptom", answer: true },
      { text: "Prolonged use of antibiotic ear drops is a predisposing factor", answer: true },
      { text: "Aspergillus niger and Candida are common causative organisms", answer: true },
      { text: "Syringing with water is the preferred method of cleaning in all cases", answer: false }
    ],
    explanation: "Otomycosis:: is a fungal infection of the external auditory canal favoured by moisture, trauma and antibiotic use. Cleaning is best done by suction or dry mopping; syringing should be avoided if the tympanic membrane may be perforated and the canal must be kept dry."
  },
  {
    q: "Treatment of otomycosis",
    options: [
      { text: "Aural toilet is the first step", answer: true },
      { text: "Topical clotrimazole is commonly used", answer: true },
      { text: "Keeping the ear dry is important", answer: true },
      { text: "Antibiotic-steroid ear drops alone are adequate", answer: false },
      { text: "Systemic antifungals are routinely required", answer: false }
    ],
    explanation: "Treatment:: consists of removal of fungal debris, topical antifungal therapy, keeping the ear dry and treating predisposing factors. Systemic antifungals are reserved for resistant, extensive or invasive disease."
  }
],

sba: [
  {
    q: "Commonest causative organism group in otomycosis is",
    options: ["Aspergillus niger complex", "Pseudomonas aeruginosa", "Staphylococcus aureus", "Streptococcus pneumoniae"],
    answer: 0,
    explanation: "Aspergillus niger complex:: along with Candida species are the commonest fungi isolated in otomycosis."
  },
  {
    q: "The first step in the management of otomycosis is",
    options: ["Aural toilet", "Systemic antifungal", "Mastoidectomy", "Steroid ear drops"],
    answer: 0,
    explanation: "Aural toilet:: Removal of fungal debris by suction or dry mopping, followed by topical antifungal therapy, is the first step."
  }
],

},



 "Acute Otitis Media": {
  disease: "Acute Otitis Media (AOM)/(Acute suppurative Otitis Media(ASOM)",
  image: "images/aom.jpg",
  imageCaption: "Tympanic membrane",
  definition: "An acute infection of the middle ear cleft characterized by rapid onset of middle ear inflammation, ear pain and middle ear effusion. It commonly follows an upper respiratory tract infection (URTI).",
  epidemiology: [
    "Most common in children below 5 years",
    "Peak incidence between 6-18 months",
    "More common in winter",
    "One of the commonest childhood infections"
  ],
  anatomy: "Middle ear cleft::: Includes the Eustachian tube, middle ear cavity, aditus ad antrum, mastoid antrum and mastoid air cells.<br>Children::: Eustachian tube is shorter, wider and more horizontal, facilitating spread of infection.",
  type: [
    "Acute catarrhal otitis media::: Early inflammatory stage",
    "Acute suppurative otitis media (ASOM)::: Acute bacterial infection with pus formation",
    "Acute viral otitis media::: Usually associated with URTI",
    "Recurrent acute otitis media::: ≥3 episodes in 6 months or ≥4 episodes in 12 months"
  ],
  stages: [
    "Stage of Tubal Occlusion::: Eustachian tube obstruction causes negative middle ear pressure and tympanic membrane retraction",
    "Stage of Pre-suppuration::: Hyperaemia and oedema of the tympanic membrane with serous exudate",
    "Stage of Suppuration::: Pus accumulates in the middle ear causing bulging tympanic membrane; spontaneous perforation may occur",
    "Stage of Resolution::: Infection subsides, discharge stops and the tympanic membrane heals",
    "Stage of Complications::: Develops if infection spreads to adjacent structures or intracranially"
  ],
  causes: [
    "Upper respiratory tract infection (URTI)::: Most common predisposing factor",
    "Eustachian tube dysfunction",
    "Adenoid hypertrophy",
    "Cleft palate and craniofacial anomalies",
    "Allergic rhinitis",
    "Bottle feeding in supine position",
    "Passive smoking"
  ],
  organisms: [
    "Bacteria::: Streptococcus pneumoniae (most common), Haemophilus influenzae, Moraxella catarrhalis",
    "Others::: Streptococcus pyogenes, Staphylococcus aureus",
    "Viruses::: Respiratory syncytial virus (RSV), Rhinovirus, Influenza virus, Adenovirus"
  ],
  pathology: [
    "Tubal obstruction::: Causes negative pressure within the middle ear",
    "Middle ear effusion::: Sterile fluid accumulates initially",
    "Bacterial invasion::: Organisms reach the middle ear through the Eustachian tube",
    "Suppuration::: Pus formation increases middle ear pressure",
    "Perforation::: Tympanic membrane may rupture with relief of pain and onset of otorrhoea"
  ],
    symptoms: [
    "Earache (Otalgia):: Severe, throbbing pain; most prominent symptom",
    "Fever:: Common, especially in children",
    "Hearing loss:: Mild conductive hearing loss",
    "Ear blockage:: Feeling of fullness in the ear",
    "Otorrhoea:: Appears after spontaneous tympanic membrane perforation",
    "Irritability and crying:: Common in infants",
    "Nausea, vomiting or diarrhoea:: May occur in children"
  ],
  signs: [
    "Stage of Tubal Occlusion:::",
    "Tympanic membrane:: Retracted with loss of normal lustre",
    "Malleolar folds:: Prominent",
    "Mobility:: Reduced",
    "Stage of Pre-suppuration:::",
    "Tympanic membrane:: Congested and hyperaemic, especially around handle of malleus",
    "Mobility:: Markedly reduced",
    "Stage of Suppuration:::",
    "Tympanic membrane:: Bulging, tense and intensely red",
    "Landmarks:: Lost",
    "Perforation:: May occur spontaneously with discharge",
    "Stage of Resolution:::",
    "Discharge:: Stops gradually",
    "Tympanic membrane:: Returns towards normal appearance and heals",
    "Stage of Complications:::",
    "Postauricular swelling:: Suggests mastoiditis",
    "Facial weakness:: Suggests facial nerve involvement",
    "Vertigo:: Suggests labyrinthine involvement",
    "Neurological signs:: Suggest intracranial complication"
  ],
  investigations: [
    "Clinical diagnosis::: Usually sufficient",
    "Otoscopy::: Most important investigation",
    "Pneumatic otoscopy::: Demonstrates reduced tympanic membrane mobility",
    "Tympanometry::: Shows middle ear effusion",
    "CBC::: May show leukocytosis",
    "Culture & sensitivity of ear discharge::: If perforation or persistent infection is present",
    "Pure tone audiometry::: If hearing loss persists",
    "CT temporal bone::: Only when complications are suspected"
  ],
    treatment: {
    conservative: [
      "Bed rest",
      "Analgesics and antipyretics",
      "Antibacterial therapy",
      "Antiallergic measures like Antihistamine",
      "Topical nasal decongestant drops",
      "Oral nasal decongestants",
      "Steam inhalation",
      "Dry local heat to relieve pain.",
      "Keep the ear dry after perforation",
      "Ear toilet if discharge is present"
    ],
    surgical: [
      "Myringotomy:: It is indicated when <br>(i) drum is bulging and there is acute pain, <br>(ii) there is an incomplete resolution despite antibiotics when drum remains full with persistent con-ductive hearing loss and <br>(iii) there is persistent effusion beyond 12weeks."
    ],
  },
  advice: [
    "Complete the prescribed antibiotic course",
    "Keep the ear dry if perforation is present",
    "Avoid self-cleaning of the ear",
    "Treat URTI and nasal diseases promptly",
    "Attend follow-up to ensure healing of the tympanic membrane",
    "Seek urgent medical care if severe headache, vertigo, facial weakness or postauricular swelling develops"
  ],
  complications: [
    "Extracranial:::",
    "Acute mastoiditis",
    "Subperiosteal abscess",
    "Petrositis",
    "Labyrinthitis",
    "Facial nerve palsy",
    "Intracranial:::",
    "Meningitis",
    "Extradural abscess",
    "Subdural abscess",
    "Brain abscess",
    "Lateral (sigmoid) sinus thrombosis",
    "Otitic hydrocephalus",
    "Others::: 🔹Tympanic membrane perforation,<br>🔹 Hearing loss,<br>🔹 Progression to CSOM"
  ],
  differentialDiagnosis: [
    "Otitis media with effusion (OME)",
    "Otitis externa",
    "Bullous myringitis",
    "Referred otalgia (dental, tonsillar or TMJ disorders)",
    "Foreign body in the external auditory canal"
  ],
practicalTreatment:
`Rx
# Afrin nasal drop .05%
  ৩-৪ ফোটা x দুইবার দুই নাকে - ৫/৭ দিন ( শিশু - দুই তিন ফোটা)
# Tab Fexo 120 mg
০+০+১ - ২০ দিন  খাবে। 
# Tab Ibuprofen 200 / 400 mg
১+১+১ - ২ দিন ( ভরা পেটে এবং ব্যথা থাকলে)
# Menthol inhalation 
ফুটন্ত পানিতে মেন্থল মিশিয়ে ভাপ নিবে 
দিনে দুই তিন বার।
# Candistine ear drop
তিন ফোঁটা x ৩ বার - ৭ দিন (আক্রান্ত কানে যদি কান থেকে পানি পড়ে) 

Advice: 
  # ঠান্ডা খাবে না, 
  # ঠান্ডা লাগাবেন না`,

  vivaQuestions: [
    "Define Acute Otitis Media (AOM).",
    "What are the stages of AOM?",
    "Why is AOM more common in children?",
    "What are the common causative organisms?",
    "What are the characteristic otoscopic findings in each stage?",
    "What are the indications for myringotomy?",
    "What are the intratemporal complications of AOM?",
    "What are the intracranial complications of AOM?",
    "Differentiate AOM from OME.",
    "How can AOM progress to CSOM?"
  ],

  seq: [
`A 5-year-old child presents with severe earache, fever and irritability for 2 days. On otoscopy, the tympanic membrane is red and bulging.
a) What is your diagnosis?
b) Write down the stages of this disease.
c) Write down the management.
d) Mention the complications.`
],

saq: [
`Acute suppurative otitis media:
a) Name 3 common causative organisms.
b) Name stages of ASOM.
b) Why is it more common in children?`,

`Myringotomy:
a) What is myringotomy?
b) Write down 3 indications of myringotomy.
c) What anesthesia is given during myringotomy`
],

mcq: [
  /* True/False: options অবজেক্ট হলে */
  {
    q: "Complications of acute suppurative otitis media",
    options: [
      { text: "Mastoiditis", answer: true },
      { text: "Meningitis", answer: true },
      { text: "Facial nerve palsy", answer: true },
      { text: "Otosclerosis", answer: false },
      { text: "Cholesteatoma is always present", answer: false }
    ],
    explanation: "Complications:: mastoiditis, meningitis, facial palsy."
  },
 ],
sba: [
  /* SBA: options সাধারণ স্ট্রিং হলে, answer = সঠিক অপশনের নম্বর (০ থেকে শুরু) */
  {
    q: "Commonest organism in ASOM in children?",
    options: ["Staph. aureus", "Strep. pneumoniae", "Pseudomonas", "E. coli"],
    answer: 1,
    explanation: "Strep. pneumoniae and H. influenzae are commonest."
  }
],

},

"Otitis Media with Effusion": {
  disease: "Otitis Media with Effusion (OME/Glue ear/Secretory OM)",
  image: "images/glu.jpg",
  imageCaption: "Glue ear",
  extraImages: [
 { section: "Treatment", position: "after", src: "images/gro.jpg", caption: "Grommet in Tympanic membrane" }
],
  definition: "Presence of non-purulent fluid in the middle ear cleft without signs and symptoms of acute ear infection. It is also known as <b>Secretory Otitis Media, Serous Otitis Media or Glue Ear</b>.",
  epidemiology: [
    "Most common in children aged 2-7 years",
    "Often follows Acute Otitis Media (AOM)",
    "Common in children with adenoid hypertrophy or cleft palate",
    "Usually bilateral in children"
  ],
  anatomy: "Middle ear cleft::: Includes the Eustachian tube, middle ear cavity, aditus ad antrum, mastoid antrum and mastoid air cells.<br>Eustachian tube dysfunction::: Results in persistent negative middle ear pressure and fluid accumulation.",
  type: [
    "Acute OME::: Effusion lasting <3 months",
    "Chronic OME::: Effusion persisting ≥3 months",
    "Unilateral OME::: Common in adults; nasopharyngeal pathology should be excluded",
    "Bilateral OME::: Common in children"
  ],
  causes: [
    "Eustachian tube dysfunction::: Most important cause. This may due to -",
    "Acute upper respiratory tract infection",
    "Acute Otitis Media (post-infectious)",
    "Adenoid hypertrophy",
    "Allergic rhinitis",
    "Cleft palate and craniofacial anomalies",
    "Barotrauma",
    "Nasopharyngeal tumour::: Especially in unilateral adult OME"
  ],
  organisms: [
  "None::: OME is a non-suppurative disease; middle ear effusion is usually sterile.",
],
  pathology: [
    "Eustachian tube dysfunction::: Produces persistent negative middle ear pressure",
"FLOW_ARROW",
    "Retraction::: Tympanic membrane becomes retracted",
"FLOW_ARROW",
    "Transudation::: Sterile fluid accumulates in the middle ear",
"FLOW_ARROW",
    "Secretory stage::: Mucous glands become hyperactive producing thick mucus",
"FLOW_ARROW",
    "Glue ear::: Effusion becomes thick and viscid causing conductive hearing loss"
  ],
    symptoms: [
    "Hearing loss:: Mild to moderate conductive hearing loss (most common)",
    "Speech delay:: In young children with bilateral disease",
    "Poor school performance:: Due to hearing impairment",
    "Ear fullness:: Feeling of blocked ear",
    "Tinnitus:: Occasional",
    "Earache:: Usually absent or mild"
  ],
  signs: [
    "Otoscopy::: Tympanic membrane retracted, dull and lustreless. This is most important clinical examination",
    "Pneumatic otoscopy::: Reduced or absent tympanic membrane mobility. This is not commonly done.",
    "Colour::: Amber, yellow, grey or bluish",
    "Middle ear effusion::: Air-fluid level or air bubbles may be visible",
    "Mobility::: Markedly reduced or absent on pneumatic otoscopy",
    "Handle of malleus::: Appears foreshortened and prominent",
    "Cone of light::: Distorted or absent"
  ],
  investigations: [   
    "Pure tone audiometry::: Mild to moderate conductive hearing loss",
    "Tympanometry::: Type B (flat) curve; Type C in early Eustachian tube dysfunction",
    "Acoustic reflex::: Usually absent",
    "Nasal endoscopy::: Evaluate adenoid hypertrophy or nasopharyngeal pathology",
    "Flexible nasopharyngoscopy::: Mandatory in unilateral OME in adults to exclude nasopharyngeal carcinoma"
  ],
    treatment: {
    conservative: [
      "Observation::: For most children during the first 3 months",
     "Antiallergic measures::: Antihistamine, steroids (sometimes)",
     "Decongestant::: Local or systemic",
      "Underlying cause::: Should be treated like URTI, allergic rhinitis, sinusitis ",
      "Middle Ear Aeration::: <b>Valsalva manoeuvre</b>. <br><b>Politzerization or eustachian tube catheterization</b> (Sometimes) ",
      "Hearing aid::: If surgery is unsuitable or hearing loss persists"
    ],
    surgical: [
      "Myringotomy",
      "Tympanostomy (Grommet) tube insertion:: if fluid recurs",
      "Cortical Mastoidectomy:: if loculated thick fluid or cholesterol granuloma present.",
      "Surgical treatment of causative factors"
    ]
  },
  advice: [
    "Attend regular hearing assessment",
    "Treat nasal allergy and URTI promptly",
    "Avoid exposure to passive smoking",
    "Monitor speech and language development in children",
    "Adults with unilateral OME should undergo nasopharyngeal evaluation"
  ],
  complications: [
    "Persistent conductive hearing loss",    
    "Atrophic Tympanic Membrane and Atelectasis",
    "Ossicular Necrosis",
    "Tympanic membrane retraction",
    "Retraction pocket formation",
    "Adhesive otitis media",
    "Tympanosclerosis",
    "Cholesteatoma (secondary to long-standing retraction pocket)",
    "Speech and language delay in children ",
    "Poor school performance",

  ],
  differentialDiagnosis: [
    "Acute Otitis Media (AOM)",
    "Chronic Suppurative Otitis Media (CSOM)",
    "Eustachian tube dysfunction",
    "Otosclerosis",
    "Congenital ossicular fixation",
    "Nasopharyngeal carcinoma (unilateral adult OME)"
  ],
  vivaQuestions: [
    "Define Otitis Media with Effusion (OME).",
    "Why is OME called Glue Ear?",
    "What is the commonest cause of OME?",
    "What are the otoscopic findings in OME?",
    "What is the typical tympanogram in OME?",
    "What type of hearing loss occurs in OME?",
    "What are the indications for grommet insertion?",
    "When is adenoidectomy indicated in OME?",
    "Why should unilateral OME in an adult be investigated?",
    "What are the complications of untreated OME?"
  ],
seq: [
`A 6-year-old child presents with gradual hearing loss, a feeling of fullness in the ear and delayed speech development. He has a history of recurrent upper respiratory tract infection and snoring at night. Otoscopy shows a dull, retracted tympanic membrane with an air-fluid level.
a) What is your diagnosis?
b) Write down the causes of this disease.
c) Write down the investigations of this patient.
d) Write down the management.`
],

saq: [
`Otitis media with effusion:
a) Name 3 causes of otitis media with effusion.
b) Write down 3 otoscopic findings.
c) What is the surgical treatment of this disease?`
],

mcq: [
  {
    q: "Otitis media with effusion",
    options: [
      { text: "Is a common cause of hearing loss in children", answer: true },
      { text: "Eustachian tube dysfunction is the main cause", answer: true },
      { text: "Tympanic membrane is dull and retracted", answer: true },
      { text: "Presents with purulent ear discharge", answer: false },
      { text: "Grommet insertion is a treatment option", answer: true }
    ],
    explanation: "OME:: painless conductive hearing loss, type B tympanogram. Grommet insertion if it persists beyond 3 months."
  }
],

sba: [
  {
    q: "A 6-year-old child has hearing loss, a dull retracted tympanic membrane and a flat tympanogram persisting for more than 3 months. The most appropriate treatment is:",
    options: ["Mastoidectomy", "Myringoplasty", "Grommet insertion", "Stapedectomy"],
    answer: 2,
    explanation: "Answer:: C. Grommet insertion<br>Adenoidectomy may be added if adenoids are enlarged."
  }
],

practicalTreatment:
`Rx
# Afrin nasal drop .05%
  ৩-৪ ফোটা x দুইবার দুই নাকে - ৫/৭ দিন ( শিশু - দুই তিন ফোটা)
# Tab Fexo 120 mg
০+০+১ - ৩০ দিন  খাবে। 
# Menthol inhalation 
ফুটন্ত পানিতে মেন্থল মিশিয়ে ভাপ নিবে 
দিনে দুই তিন বার। 

Advice: 
  # ঠান্ডা খাবে না, 
  # ঠান্ডা লাগাবেন না
  # নাক এবং মুখ বন্ধ করে কান দিয়ে বাতাস ছাড়বে`,
},

  "CSOM": {
    disease: "Chronic Suppurative Otitis Media (CSOM)",
    images: [
      { src: "images/csom.jpeg", caption: "Central perforation (TT type)" },
      { src: "images/chole.jpeg", caption: "Merginal perforation (AA type)" }
    ],
    definition: "A chronic inflammation of the middle ear cleft characterized by permanent tympanic membrane perforation with recurrent or persistent ear discharge (otorrhoea) lasting for more than 6 weeks.",
  epidemiology: [
    "Common in developing countries",
    "More frequent in children and low socioeconomic populations",
    "Associated with overcrowding, poor hygiene and recurrent URTI"
  ],
  anatomy: "Middle ear cleft::: Includes the Eustachian tube, middle ear cavity, aditus ad antrum, mastoid antrum and mastoid air cells.<br>Function::: Transmits sound through the ossicular chain and maintains middle ear ventilation.",
  type: [
    "Tubotympanic (Safe / Mucosal type)::: Central perforation involving pars tensa; disease mainly affects the mucosa; cholesteatoma absent",
    "Atticoantral (Unsafe / Squamous type)::: Attic or marginal perforation involving pars flaccida; associated with cholesteatoma and bone erosion"
  ],
  pathology: [
    "Tubotympanic CSOM::: Persistent mucosal inflammation with central perforation producing intermittent mucopurulent discharge",
    "Atticoantral CSOM::: Retraction pocket develops due to Eustachian tube dysfunction",
    "Cholesteatoma mechanism::: Keratinizing squamous epithelium accumulates keratin debris within the retraction pocket",
    "Expansion::: Retained keratin enlarges the cholesteatoma sac",
    "Bone destruction::: Pressure and inflammatory mediators activate osteoclasts causing erosion of ossicles and surrounding temporal bone",
    "Result::: May lead to extracranial and intracranial complications if untreated"
  ],
  causes: [
    "Eustachian tube dysfunction::: Most important predisposing factor",
    "Recurrent acute otitis media",
    "Persistent tympanic membrane perforation",
    "Upper respiratory tract infection (URTI)",
    "Adenoid hypertrophy::: Especially in children",
    "Poor hygiene, malnutrition, overcrowding and low socioeconomic status"
  ],   
  organisms: [
  "Tubotympanic (Safe CSOM):::",
  "Pseudomonas aeruginosa:: Most common",
  "Staphylococcus aureus",
  "Proteus species",
  "Klebsiella pneumoniae",
  "Escherichia coli",
  "Atticoantral (Unsafe CSOM):::",
  "Pseudomonas aeruginosa:: Most common",
  "Staphylococcus aureus",
  "Proteus species",
  "Anaerobic bacteria:: Bacteroides, Peptostreptococcus",
  "Mixed aerobic and anaerobic infection:: Common in cholesteatoma"
  ],
  symptoms: [
    "Tubotympanic (Safe CSOM):::",
    "Otorrhoea:: Mucoid or mucopurulent, profuse, non-foul smelling, intermittent",
    "Hearing loss:: Mild to moderate conductive hearing loss",
    "Tinnitus:: Occasional",
    "Earache:: Usually absent; suggests secondary infection if present",
    "Atticoantral (Unsafe CSOM):::",
    "Otorrhoea:: Scanty, purulent, foul-smelling, persistent",
    "Hearing loss:: Moderate to severe conductive or mixed hearing loss",
    "Earache:: Suggests retained discharge or complications",
    "Vertigo:: Indicates labyrinthine involvement",
    "Facial weakness:: Suggests facial nerve involvement",
    "Headache or fever:: Suggests intracranial complication"
  ],
  signs: [
    "Tubotympanic (Safe CSOM):::",
    "Perforation:: Central perforation of pars tensa",
    "Middle ear mucosa:: Congested or oedematous with mucoid discharge",
    "Granulation tissue or aural polyp:: May be present",
    "Cholesteatoma:: Absent",
    "Atticoantral (Unsafe CSOM):::",
    "Perforation:: Attic or marginal perforation",
    "Cholesteatoma:: Usually present",
    "Granulation tissue:: Common",
    "Aural polyp:: May be present",
    "Foul-smelling discharge:: Present",
    "Complications:: Facial palsy, postauricular swelling or fistula may be present"
  ],
  investigations: [
  "Otomicroscopy / Otoendoscopy::: Defines the perforation, granulation tissue and cholesteatoma",
  "Pure tone audiometry::: Assesses degree and type of hearing loss",
  "Ear swab for culture & sensitivity::: In persistent or recurrent discharge",
  "HRCT temporal bone::: Essential in atticoantral disease, cholesteatoma or suspected complications",
  "X-ray mastoid (Towne's view)::: to see mastoid aircells condition. Honeycomb or sclerosed?"
],
  treatment: {
      conservative: [
        "Aural toileting — dry mopping or suction clearance of discharge",
        "Topical antibiotic ear drops; avoid ototoxic aminoglycoside drops in a known perforation",
        "Systemic antibiotics if there is spreading infection",
        "Keep the ear dry until healed"        
      ],
      surgical: [
        "Tubotympanic::: Myringoplasty/Tympanoplasty:: - once the ear is dry, to close the perforation and restore hearing",
        "Atticoantral::: Canalwall down:: <br>- Modified radical Mastoidectomy<br>- Radical Mastoidectomy <br>Canalwall up:: - Combined approach Mastoidectomy"
      ]
  },
  advice: [
    "Keep the ear dry",
    "Avoid self-cleaning or instilling unprescribed ear drops",
    "Treat URTI and allergic rhinitis promptly",
    "Attend regular follow-up",
    "Seek urgent care if vertigo, facial weakness, severe headache or fever develops"
  ],
  complications: [
    "Extracranial:::",
      "Acute mastoiditis",
      "Subperiosteal (postauricular) abscess",
      "Bezold's abscess",
      "Zygomatic abscess",
      "Petrositis",
      "Facial nerve palsy",
      "Labyrinthitis",
      "Labyrinthine fistula",
      "Intracranial:::",
      "Meningitis",
      "Extradural abscess",
      "Subdural abscess",
      "Brain abscess (temporal lobe or cerebellar)",
      "Lateral (sigmoid) sinus thrombosis",
      "Otitic hydrocephalus"
    ],
  differentialDiagnosis: [
    "Otitis externa",
    "Otomycosis",
    "Acute suppurative otitis media (ASOM)",
    "Tuberculous otitis media",
    "Malignant otitis externa",
    "Necrotizing otitis externa",
    "Carcinoma of the middle ear"
  ],
table: {
      title: "Tubotympanic vs Atticoantral",
      headers: ["Feature", "Tubotympanic (Safe)", "Atticoantral (Unsafe)"],
      rows: [
        ["Perforation", "Central", "Attic / Marginal"],
        ["Cholesteatoma", "Absent", "Present"],
        ["Discharge", "Mucoid, non-foul smelling", "Scanty, foul-smelling"],
        ["Hearing loss", "Mild–moderate conductive", "Often more severe"],
        ["Complication", "Low", "High"],
        ["Treatment", "Usually conservative ± tympanoplasty", "Usually mastoidectomy"]
      ]
    },
notes: "CSOM is broadly divided into two types: Tubotympanic (safe/mucosal) type — central perforation with mucosal disease, low risk of complications; and Atticoantral (unsafe/squamosal) type — associated with cholesteatoma, attic or marginal perforation, and a higher risk of serious complications.",
practicalTreatment:
`Rx
# Cap Denver 200 mg
১+০+১ -  ৭ দিন
# Tab Fexo 120 mg
০+০+১ - ২০ দিন  খাবে। 
# Candistine ear drop
তিন ফোঁটা x ৩ বার - ৭ দিন (আক্রান্ত কানে)
Advice: 
  # কানে পানি ঢুকাবেন না, 
  # ঠান্ডা লাগাবেন না`,
vivaQuestions: [
      "Define CSOM.",
      "Classify CSOM into its types.",
      "What is the difference between safe (tubotympanic) and unsafe (atticoantral) CSOM?",
      "What are the common causative organisms of CSOM?",
      "What are the complications of CSOM?",
      "What is the conservative treatment of tubotympanic CSOM?",
      "What are the indications for mastoidectomy?",
      "What is myringoplasty, and when is it indicated?"
    ],
 seq: [
`A 30-year-old man presents with intermittent odourless mucoid ear discharge and reduced hearing in the right ear for 3 years. On otoscopy, there is a central perforation of the tympanic membrane.
a) What is your diagnosis? (1)
b) Write down the differences between the two types of this disease. (2)
c) Write down the management of this patient. (3)
d) Mention the complications of this disease. (1)`
],

saq: [
`Chronic suppurative otitis media (tubotympanic type):
a) Name 3 common causative organisms.
b) Write down 3 predisposing factors.
c) What is the surgical treatment of this type?`
],
mcq: [
  {
    q: "Chronic suppurative otitis media",
    options: [
      { text: "Tubotympanic type has a central perforation", answer: true },
      { text: "Atticoantral type is associated with cholesteatoma", answer: true },
      { text: "Discharge in tubotympanic type is scanty and foul-smelling", answer: false },
      { text: "Atticoantral type is called the unsafe type", answer: true },
      { text: "Mastoidectomy is the treatment of the tubotympanic type", answer: false }
    ],
    explanation: "Tubotympanic:: safe type, central perforation, profuse mucoid odourless discharge, treated by aural toileting and myringoplasty.<br>Atticoantral:: unsafe type, attic or marginal perforation, scanty foul discharge, treated by mastoidectomy."
  }
],

sba: [
  {
    q: "A 35-year-old man has scanty foul-smelling ear discharge for 5 years with an attic perforation and whitish flakes. The treatment of choice is:",
    options: ["Topical antibiotic ear drops", "Myringoplasty", "Mastoidectomy", "Grommet insertion"],
    answer: 2,
    explanation: "Answer:: C. Mastoidectomy<br>Diagnosis:: atticoantral CSOM with cholesteatoma, the unsafe type."
  }
],
},

"Otitic Barotrauma": {
  disease: "Barotrauma of the Ear / Aero otitis media ",
  image: "images/baro.jpg",
  imageCaption: "Barotrauma of Ear",
  definition: "Barotrauma is injury to the middle ear caused by failure to equalize pressure between the middle ear and the external environment, resulting in damage to the tympanic membrane or middle ear structures.",
  epidemiology: [
    "Common during air travel and scuba diving",
    "Occurs at any age",
    "Risk increases in the presence of URTI, allergic rhinitis or Eustachian tube dysfunction"
  ],
  anatomy: "Eustachian tube::: Connects the middle ear to the nasopharynx and equalizes middle ear pressure.<br>Normal function::: Opens during swallowing, yawning or chewing to maintain equal pressure on both sides of the tympanic membrane.",
  type: [
    "Middle ear barotrauma::: Most common",
    "Inner ear barotrauma::: Less common but more serious"
  ],
  causes: [
    "Rapid ascent or descent during air travel",
    "Scuba diving",
    "Hyperbaric oxygen therapy",
    "Upper respiratory tract infection (URTI)",
    "Eustachian tube dysfunction",
    "Adenoid hypertrophy (children)"
  ],
  pathology: [
    "Pressure change::: Ambient pressure changes rapidly during flying or diving",
    "Eustachian tube obstruction::: Fails to equalize middle ear pressure",
    "Negative middle ear pressure::: Tympanic membrane is retracted with mucosal congestion and transudation",
    "Progressive pressure difference::: Causes edema, hemorrhage and middle ear effusion",
    "Severe pressure difference::: Leads to tympanic membrane rupture or ossicular injury",
    "Inner ear involvement::: Round or oval window rupture may cause perilymph leak with sensorineural hearing loss and vertigo"
  ],
  symptoms: [
    "Ear pain (Otalgia):: Most common symptom",
    "Ear fullness:: Feeling of blocked ear",
    "Hearing loss:: Mild to moderate conductive hearing loss",
    "Tinnitus:: Common",
    "Autophony:: Occasionally",
    "Vertigo:: Suggests inner ear barotrauma",
    "Nausea and vomiting:: May accompany severe vertigo"
  ],
  signs: [
    "Tympanic membrane::: Retracted, congested or hyperaemic",
    "Middle ear::: Hemotympanum or middle ear effusion may be present",
    "Tympanic membrane perforation::: May occur in severe cases",
    "Mobility::: Reduced on pneumatic otoscopy",
    "Nystagmus::: May be present in inner ear barotrauma"
  ],
  investigations: [
    "Clinical diagnosis::: Usually sufficient",
    "Otoscopy::: Assesses tympanic membrane and middle ear",
    "Pure tone audiometry::: Determines degree and type of hearing loss",
    "Tympanometry::: Demonstrates middle ear pressure changes",
    "CT temporal bone::: If ossicular injury or temporal bone fracture is suspected",
    "Fistula test::: If perilymph fistula is suspected"
  ],
  treatment: {
    conservative: [
      "Analgesics",
      "Topical or oral nasal decongestants",
      "Treat URTI or allergic rhinitis",
      "Avoid further flying or diving until recovery",
      "Valsalva manoeuvre or autoinflation when appropriate"
    ],
    surgical: [
      "Myringotomy:: to aspirate the fluid.",
      "Tympanostomy (Grommet) tube insertion:: indicated in selected  cases like <br>🔹Recurrent barotrauma,<br>🔹 Persistent ETD"
    ]
  },
  advice: [
    "Do not fly or dive with URTI or nasal allergy",
    "Swallow, yawn or chew gum during aircraft descent",
    "Equalize pressure frequently while diving",
    "Seek urgent ENT review if severe vertigo, persistent hearing loss or ear discharge develops"
  ],
  complications: [
    "Hemotympanum",
    "Persistent tympanic membrane perforation",
    "Middle ear effusion",
    "Ossicular chain disruption",
    "Perilymph fistula",
    "Permanent sensorineural hearing loss",
    "Chronic tinnitus"
  ],
  differentialDiagnosis: [
    "Acute Otitis Media (AOM)",
    "Otitis Media with Effusion (OME)",
    "Eustachian tube dysfunction",
    "Inner ear decompression sickness",
    "Sudden sensorineural hearing loss"
  ],
  vivaQuestions: [
    "Define barotrauma.",
    "What is the commonest cause of ear barotrauma?",
    "Explain the mechanism of barotrauma.",
    "Differentiate middle ear and inner ear barotrauma.",
    "What are the otoscopic findings in barotrauma?",
    "What are the complications of ear barotrauma?",
    "How can barotrauma be prevented in air travelers and divers?",
    "What are the indications for myringotomy in barotrauma?"
  ],
 seq: [
`A 32-year-old man develops severe earache, a blocked sensation and hearing loss in the right ear soon after descent in an aeroplane. He has a recent history of common cold. Otoscopy shows a retracted, congested tympanic membrane.
a) What is your diagnosis?
b) Write down the pathology of this disease.
c) Write down the management.
d) Write down the preventive measures.`
],

saq: [
`Barotrauma of ear:
a) Name 3 predisposing factors.
b) Write down 3 clinical features.
c) Write down 3 preventive measures.`
],

mcq: [
  {
    q: "Barotrauma of the ear",
    options: [
      { text: "Usually occurs during descent of an aeroplane", answer: true },
      { text: "Is due to eustachian tube dysfunction", answer: true },
      { text: "Tympanic membrane is retracted and congested", answer: true },
      { text: "Occurs commonly during ascent in a healthy person", answer: false },
      { text: "Antibiotics are the main treatment", answer: false }
    ],
    explanation: "Barotrauma:: during descent the middle ear pressure is relatively negative. Treatment is decongestants, Valsalva manoeuvre and avoiding flying with a cold."
  }
],

sba: [
  {
    q: "Barotrauma of the middle ear most commonly occurs during:",
    options: ["Ascent of an aeroplane", "Descent of an aeroplane", "Cruising at altitude", "Take-off"],
    answer: 1,
    explanation: "Answer:: B. Descent of an aeroplane<br>Eustachian tube fails to equalise the pressure."
  }
],

 practicalTreatment:
`Rx
# Afrin nasal drop .05%
  ৩-৪ ফোটা x দুইবার দুই নাকে - ৫/৭ দিন ( শিশু - দুই তিন ফোটা)
# Tab Fexo 120 mg
০+০+১ - ২০ দিন  খাবে। 
# Tab Ibuprofen 200 / 400 mg
১+১+১ - ২ দিন ( ভরা পেটে এবং ব্যথা থাকলে)
# Menthol inhalation 
ফুটন্ত পানিতে মেন্থল মিশিয়ে ভাপ নিবে 
দিনে দুই তিন বার।

Advice: 
  # চুইংগাম খাবে বিমান অবতরণের সময়
  # ঠান্ডা খাবে না, ঠান্ডা লাগাবেন না`,

},

"Hearing Impairment": {
  disease: "Hearing Impairment",
  extraImages: [
{ section: "Epidemiology", position: "after", src: "images/aud.jpg", caption:"Auditory Pathway" },
{ section: "Classification", position: "before", src: "images/abr.jpg",caption:"ABR waveform (waves I–V)" },
{ section: "Anatomy/physiology", position: "after", src: "images/corti.jpg", caption:"Organ of Corti" },
{ section: "Causes", position: "before", src: "images/pres.jpg", caption:"Presbycusis in PTA" },
{ section: "Causes", position: "after", src: "images/nihl.jpg", caption:"Noise induced Hearing loss in PTA" },
{ section: "Investigations", position: "before", src: "images/tft.jpg", caption:"Tuning Fork Test" },
{ section: "Investigations", position: "after", src: "images/pta.jpg", caption:"Pure Tone Audiogram" },
{ section: "Treatment", position: "before", src: "images/imp.jpg", caption:"Impedence Audiogram" },
  ],
  definition: [
    "Hearing Loss (Hearing Impairment)::: Reduced ability to hear sounds. Clinically, a hearing threshold poorer than <b>20 dB HL</b> is hearing loss. <b>Disabling</b> hearing loss means a loss of more than <b>35 dB</b> in the better ear (WHO).",
    "Deafness::: Profound hearing loss with very little or no useful hearing. <b>Hard of hearing</b> means mild to severe hearing loss.",
    "Conductive Hearing Loss::: Hearing loss due to a problem in the <b>external or middle ear</b>. The cochlea and the nerve are normal.",
    "Sensorineural Hearing Loss::: Hearing loss due to damage of the <b>cochlea</b> (sensory) or the <b>cochlear nerve and central pathway</b> (neural).",
    "Mixed Hearing Loss::: A combination of conductive and sensorineural loss in the same ear.",
    "Air–Bone Gap::: The difference between air conduction and bone conduction thresholds on the audiogram. It is present in <b>conductive</b> loss.",
    "Presbycusis::: Age-related bilateral sensorineural hearing loss, mainly for high frequencies.",
    "Tinnitus::: Perception of sound in the ear or head without an external source.",
    "Recruitment::: Abnormally rapid rise of loudness with a small increase in sound intensity, seen in <b>cochlear</b> lesions.",
    "Hyperacusis::: Abnormal discomfort or intolerance to normal sounds.",
    "Auditory Neuropathy Spectrum Disorder::: Outer hair cells work normally (<b>OAE present</b>) but nerve conduction is abnormal (<b>ABR absent or abnormal</b>).",
  ],
  epidemiology: [
    "Hearing loss affects more than <b>1.5 billion people</b> (about 1 in 5) worldwide, and about <b>430 million</b> have disabling hearing loss (WHO).",
    "By <b>2050</b>, nearly 2.5 billion people will have some degree of hearing loss, and at least 700 million will need rehabilitation.",
    "Nearly <b>80%</b> of people with disabling hearing loss live in low- and middle-income countries.",
    "More than <b>25%</b> of people over 60 years have disabling hearing loss.",
    "In children, nearly <b>60%</b> of hearing loss is due to avoidable causes.",
  ],
  anatomy: [
    "Hearing Pathway::: Sound → external ear → tympanic membrane → ossicles (malleus, incus, stapes) → oval window → cochlear fluid → <b>hair cells of the organ of Corti</b> → cochlear nerve → cochlear nuclei → superior olivary complex → lateral lemniscus → inferior colliculus → medial geniculate body → auditory cortex.",
    "Middle Ear Function::: The tympanic membrane and ossicles amplify sound and match impedance between air and cochlear fluid. Loss of this mechanism causes a maximum conductive loss of about <b>60 dB</b>.",
    "Hair Cells::: <b>Outer hair cells</b> amplify sound and produce otoacoustic emissions. <b>Inner hair cells</b> send the signal to the cochlear nerve.",
    "Origin of ABR Waves::: 🔹<b>Wave I:</b> distal cochlear nerve<br>🔹<b>Wave II:</b> proximal cochlear nerve<br>🔹<b>Wave III:</b> cochlear nucleus<br>🔹<b>Wave IV:</b> superior olivary complex and lateral lemniscus<br>🔹<b>Wave V:</b> lateral lemniscus and inferior colliculus (the most robust wave)",
  ],
  classification: [
    "Types of Hearing Loss::: 🔹 <b>Conductive:</b> problem in external or middle ear.<br>🔹 <b>Sensorineural:</b> cochlear (sensory) or retrocochlear (neural).<br>🔹 <b>Mixed:</b> both conductive and sensorineural.<br>🔹 <b>Central:</b> brainstem or cortex.<br>🔹 <b>Functional (non-organic):</b> no organic cause.",
    "WHO Grades of Hearing Loss (2021, better ear, average of 0.5, 1, 2, 4 kHz)::: 🔹 Normal: below 20 dB<br>🔹 Mild: 20 to <35 dB<br>🔹 Moderate: 35 to <50 dB<br>🔹 Moderately severe: 50 to <65 dB<br>🔹 Severe: 65 to <80 dB<br>🔹 Profound: 80 to <95 dB<br>🔹 Complete or total deafness: 95 dB or more",
    "According to Onset::: 🔹 Congenital or acquired.<br>🔹 Sudden (within 72 hours), progressive or fluctuating.",
    "According to Age of Onset::: 🔹 <b>Prelingual:</b> before speech develops.<br>🔹 <b>Postlingual:</b> after speech develops.",
  ],
  table: {
    title: "Conductive vs Sensorineural Hearing Loss",
    headers: ["Feature", "Conductive", "Sensorineural"],
    rows: [
      ["Site of lesion", "External or middle ear", "Cochlea or nerve"],
      ["Rinne test", "Negative (BC > AC)", "Positive (AC > BC)"],
      ["Weber test", "Towards the worse ear", "Towards the better ear"],
      ["Absolute bone conduction", "Normal", "Reduced"],
      ["Audiogram", "BC normal, air-bone gap present", "AC and BC both raised, no gap"],
      ["Maximum loss", "About 60 dB", "Up to profound"],
      ["Speech discrimination", "Good", "Reduced (poor in neural lesion)"],
      ["Tympanometry", "Often abnormal (type B, As, Ad, C)", "Usually type A"],
      ["Treatment", "Often medical or surgical", "Hearing aid or implant"],
    ]
  },
  causes: [
    "Conductive Hearing Loss::: 🔹Wax, foreign body, otitis externa,<br>🔹Otitis media (acute, with effusion, chronic suppurative),<br>🔹Tympanic membrane perforation, tympanosclerosis, cholesteatoma,<br>🔹Otosclerosis, ossicular discontinuity,<br>🔹Eustachian tube dysfunction,<br>🔹Congenital atresia of the canal.",
    "Congenital Sensorineural::: 🔹Genetic (the commonest cause),<br>🔹Intrauterine infections (TORCH), prematurity, hypoxia, kernicterus.",
    "Acquired Sensorineural::: 🔹Presbycusis (age-related),<br>🔹Noise induced hearing loss due to noise exposure,<br>🔹Ototoxic drugs: aminoglycosides, cisplatin, loop diuretics, salicylates,<br>🔹Infections: meningitis, mumps, measles,<br>🔹Meniere's disease,<br>🔹Head injury, sudden sensorineural hearing loss,<br>🔹Vestibular schwannoma (retrocochlear), diabetes, autoimmune disease.",
  ],
  pathology: [
    "Conductive Loss::: Sound is blocked before it reaches the cochlea. The cochlea and nerve are normal, so bone conduction is normal.",
    "Sensorineural Loss::: Damage to the hair cells or the cochlear nerve, so both air and bone conduction are affected.",
    "Cochlear Lesion::: Loss of outer hair cells causes loss of sensitivity, poor frequency selectivity and <b>recruitment</b>.",
    "Retrocochlear Lesion::: Neural damage causes poor speech discrimination out of proportion to the pure tone loss, and abnormal ABR.",
  ],
  symptoms: [
    "Hearing Loss::: 🔹 Difficulty understanding speech, especially in noise.<br>🔹 Asking others to repeat, turning up the TV volume.<br>🔹 Tinnitus, ear fullness, ear discharge.",
    "In Children::: 🔹 Delayed or defective speech.<br>🔹 Inattention and poor school performance.",
    "Associated Symptoms::: Tinnitus, ear fullness, earache, ear discharge and vertigo may accompany hearing loss. Vertigo suggests labyrinthine disease and ear discharge suggests chronic otitis media.",
    "Ask About::: Onset (sudden or gradual), one or both ears, noise exposure, ototoxic drugs, family history and head injury.",
  ],
  signs: [
    "Ear Examination:::",
    "Wax, discharge, perforation, retraction, effusion or cholesteatoma on otoscopy.",
    "Tuning fork tests give the type of hearing loss.",
    "In Infants and Children::: 🔹 No startle response to a loud sound.<br>🔹 No turning towards voice or sound.<br>🔹 Delayed speech.",
  ],
  investigations: [
    "HEARING TESTS: A. Clinical (Subjective) Tests:::",
    "Principle::: <b>Subjective tests</b> need the patient's response. <b>Objective tests</b> do not need the patient's cooperation. Always test the better ear first and mask the non-test ear by occluding it and rubbing the tragus (or use a Barany noise box).",
    "1. Nail Friction (Finger Rub) Test::: <b>Procedure:</b> The patient closes the eyes and the non-test ear is masked. The examiner rubs the fingers or nails together near the test ear at a fixed distance and compares with their own hearing.<br><b>Interpretation:</b> A crude <b>bedside screening</b> for high-frequency hearing. Failure to hear at the normal distance suggests hearing loss. It is not quantitative and cannot give the type or degree.",
    "2. Whisper Test::: <b>Procedure:</b> In a quiet room, the examiner stands behind or beside the patient at <b>60 cm (2 feet)</b> from the test ear, after a full expiration whispers numbers or letters (e.g. 4-K-2), and asks the patient to repeat. The non-test ear is masked and the patient must not see the lips.<br><b>Interpretation:</b> Correct repetition of at least 3 out of 6 items is a pass. Failing suggests hearing loss of about <b>30 dB or more</b>. Traditionally, a normal ear hears a whisper at about 6 metres.",
    "3. Conversation (Voice) Test::: <b>Procedure:</b> The examiner speaks in a conversational voice and then a loud voice at a fixed distance (about 6 metres in a quiet room) while the non-test ear is masked.<br><b>Interpretation (approximate sound levels):</b> 🔹Hears whisper (about 30 dB): loss is mild or none.<br>🔹Misses whisper but hears conversation (about 60 dB): mild to moderate loss.<br>🔹Hears only a loud voice (80 dB or more): severe loss.<br>🔹Hears nothing: profound loss.",
    "4. Tuning Fork Tests::: Use a <b>512 Hz</b> fork (best balance of loudness, duration and low vibration). Strike it on the knee or elbow, not on a hard surface. Tuning fork tests are <b>bedside tests</b> and not for general screening.",
    "Rinne's Test::: <b>Procedure:</b> Strike the fork and place the stem on the <b>mastoid</b> of the test ear until the sound is no longer heard. Then hold the prongs <b>2.5 cm</b> from the meatus and ask if the sound is heard (or ask which is louder, behind the ear or in front).<br><b>Interpretation:</b> 🔹<b>Positive:</b> air conduction (AC) > bone conduction (BC): normal or sensorineural loss.<br>🔹<b>Negative:</b> BC > AC: <b>conductive loss</b> (air-bone gap of about 20–25 dB or more).<br>🔹<b>False negative Rinne:</b> in severe unilateral sensorineural loss, the sound from the mastoid is heard by the opposite normal ear. Repeat with masking of the other ear and compare with Weber.",
    "Weber's Test::: <b>Procedure:</b> Place the vibrating fork on the <b>midline of the forehead or vertex</b> (or the chin) and ask: 'Where do you hear the sound?'<br><b>Interpretation:</b> 🔹<b>Central (heard equally):</b> normal or symmetrical loss.<br>🔹<b>Lateralised to the worse ear:</b> conductive loss in that ear.<br>🔹<b>Lateralised to the better ear:</b> sensorineural loss in the worse ear.<br>Weber is only reliable in unilateral loss and helps most when Rinne is also done.",
    "Absolute Bone Conduction (ABC) Test::: <b>Procedure:</b> Occlude the meatus of both the patient and the examiner (with a normal ear) to cut out room noise. Place the fork on the patient's mastoid until the sound disappears, then immediately on the examiner's mastoid.<br><b>Interpretation:</b> 🔹<b>Reduced (examiner still hears):</b> sensorineural loss.<br>🔹<b>Normal (or prolonged):</b> conductive loss or normal ear.",
    "Summary of Tuning Fork Results::: 🔹<b>Normal:</b> Rinne positive, Weber central, ABC normal.<br>🔹<b>Conductive loss:</b> Rinne negative, Weber to the worse ear, ABC normal.<br>🔹<b>Sensorineural loss:</b> Rinne positive, Weber to the better ear, ABC reduced.<br>🔹<b>Mixed loss:</b> Rinne negative or positive, Weber variable, ABC reduced.",
    "Gelle's Test::: <b>Procedure:</b> Place the vibrating fork on the mastoid and increase air pressure in the canal with a Siegle's speculum.<br><b>Interpretation:</b> The loudness <b>decreases</b> as pressure rises in a normal ear (positive Gelle's). <b>No change (negative Gelle's)</b> indicates a fixed stapes as in <b>otosclerosis</b>.",
    "5. Pure Tone Audiometry (PTA)::: <b>Procedure:</b> In a sound-treated room, pure tones from 250 to 8000 Hz are given through earphones (air conduction) and a bone vibrator on the mastoid (bone conduction). The patient responds when the tone is heard. The threshold is the lowest level heard at least half the time. The better ear is masked when needed.<br><b>Symbols:</b> Right ear AC = red O, left ear AC = blue X; bone conduction = < (right) and > (left).<br><b>Interpretation:</b> 🔹<b>Normal:</b> thresholds up to 20 dB HL.<br>🔹<b>Conductive:</b> normal BC with an <b>air-bone gap</b> (more than 10–15 dB).<br>🔹<b>Sensorineural:</b> AC and BC both raised and equal, no gap.<br>🔹<b>Mixed:</b> both raised with a gap.<br>🔹<b>Carhart's notch:</b> dip in BC at 2 kHz in otosclerosis.<br>🔹<b>Noise-induced loss:</b> dip at 4 kHz.<br>🔹<b>Meniere's:</b> low-frequency loss (rising curve).<br>🔹<b>Presbycusis:</b> bilateral high-frequency sloping loss.",
    "6. Speech Audiometry::: <b>Procedure:</b> Recorded words are presented through earphones. <b>Speech reception threshold (SRT)</b> is the level at which 50% of words are repeated. <b>Speech discrimination score</b> is the percentage of words repeated correctly at a comfortable level.<br><b>Interpretation:</b> 🔹SRT agrees with the PTA average.<br>🔹Normal discrimination is 90–100%.<br>🔹Conductive loss: good discrimination at higher intensity.<br>🔹Cochlear loss: reduced discrimination.<br>🔹Retrocochlear loss: very poor discrimination, out of proportion to the pure tone loss, with <b>roll-over</b> at high intensities.",

    "HEARING TESTS: B. Objective Tests:::",
    "7. Tympanometry (Impedance Audiometry)::: <b>Procedure:</b> A probe is sealed in the ear canal and the air pressure is varied from +200 to −400 daPa while a tone is delivered. The compliance of the tympanic membrane is plotted.<br><b>Interpretation (Jerger types):</b> 🔹<b>Type A:</b> peak at 0 pressure; normal.<br>🔹<b>Type As:</b> shallow peak; stiff system (otosclerosis, tympanosclerosis).<br>🔹<b>Type Ad:</b> very high peak; flaccid system (ossicular discontinuity, thin scar).<br>🔹<b>Type B:</b> flat curve; fluid in the middle ear. A flat curve with a large canal volume suggests perforation, and with a small volume suggests wax or a blocked probe.<br>🔹<b>Type C:</b> peak at negative pressure (below −100 daPa); Eustachian tube dysfunction.",
    "Acoustic (Stapedial) Reflex::: <b>Procedure:</b> A loud sound (70–100 dB above threshold) contracts the stapedius, which is picked up by the probe.<br><b>Interpretation:</b> 🔹Absent in conductive loss, and in lesions of the facial nerve proximal to the stapedius branch.<br>🔹Present at a low sensation level in cochlear lesions (recruitment).<br>🔹<b>Reflex decay</b> in retrocochlear lesions.",
    "8. Otoacoustic Emissions (OAE)::: <b>Principle:</b> Sounds produced by the <b>outer hair cells</b> and recorded in the ear canal with a sensitive microphone.<br><b>Types:</b> <b>TEOAE</b> (click stimulus) and <b>DPOAE</b> (two tones f1 and f2 produce a response at 2f1−f2).<br><b>Procedure:</b> A small probe is placed in the canal in a quiet, still baby or patient. No cooperation is needed.<br><b>Interpretation:</b> 🔹<b>Present (pass):</b> outer hair cells and middle ear are working; hearing is better than about 30–40 dB. For DPOAE, the response should be at least 3–6 dB above the noise floor.<br>🔹<b>Absent (refer):</b> cochlear hearing loss of more than about 30–40 dB, middle ear disease (effusion, wax), or a poor probe fit.<br>🔹<b>Present OAE with absent or abnormal ABR:</b> auditory neuropathy spectrum disorder.<br><b>Uses:</b> newborn screening, ototoxicity monitoring and detection of non-organic hearing loss.",
    "9. Auditory Brainstem Response (ABR / BERA)::: <b>Principle:</b> Electrical activity of the auditory nerve and brainstem recorded with surface electrodes (vertex active, mastoid or earlobe reference, forehead ground) after clicks. The baby should be asleep or sedated, and the patient lies still.<br><b>Waves:</b> I to V within the first 10 ms. Wave V is most important and the last to disappear as intensity falls.<br><b>Normal at about 80 dB nHL (approximate adult values):</b> Wave I about 1.5 ms, wave III about 3.7 ms, wave V about 5.6 ms. Interpeak I–III about 2.0 ms, III–V about 1.8 ms, I–V about 4.0 ms.<br><b>Interpretation:</b> 🔹<b>Threshold:</b> the lowest intensity at which a repeatable wave V appears estimates the hearing threshold (mainly 2–4 kHz).<br>🔹<b>Conductive loss:</b> all waves delayed by the same amount; wave V threshold raised; interpeak intervals normal.<br>🔹<b>Cochlear loss:</b> raised threshold; interpeak intervals normal.<br>🔹<b>Retrocochlear lesion (e.g. vestibular schwannoma):</b> prolonged I–III or I–V interval (more than about 4.4 ms) and a wave V latency difference between the ears (about 0.2–0.4 ms or more).<br>🔹<b>Brainstem lesion:</b> prolonged III–V or absent later waves.<br>🔹<b>Auditory neuropathy:</b> absent or abnormal waves with present OAE or cochlear microphonic.<br><b>Newborn screening (AABR):</b> click at 35 dB nHL, automatic pass or refer result. <b>JCIH 1-3-6 rule:</b> screen by 1 month, diagnose by 3 months, start intervention by 6 months.",
    "10. Auditory Steady-State Response (ASSR)::: <b>Principle:</b> Continuous tones (500, 1000, 2000, 4000 Hz) modulated at a fixed rate are given, and the brain's response at that rate is detected by a computer using a statistical test. No subjective interpretation is needed.<br><b>Interpretation:</b> 🔹Gives <b>frequency-specific thresholds</b> in infants and uncooperative patients, similar to tone-burst ABR.<br>🔹Can measure responses at high intensity, so useful in <b>severe to profound</b> loss.<br>🔹Thresholds are estimates and are used with ABR and OAE for hearing aid fitting and cochlear implant assessment.",
    "Other Objective Tests::: 🔹<b>Electrocochleography (ECochG):</b> raised SP/AP ratio in Meniere's disease.<br>🔹<b>Cortical evoked response audiometry (CERA):</b> useful in non-organic hearing loss.",

  ],
  treatment: {
    conservative: [
      "Principles::: 🔹Treat the cause, <br>🔹Rehabilitate hearing, <br>🔹Prevent further loss",
      "Hearing Loss:::",
      "Treat the cause:: Remove wax, treat otitis media, stop ototoxic drugs.",
      "Sudden sensorineural hearing loss:: An emergency; early high-dose corticosteroids.",
      "Hearing aids:: Behind-the-ear, in-the-ear or in-the-canal for mild to severe sensorineural loss.",
      "Bone-conduction aids or BAHA:: For conductive loss when surgery is not possible.",
      "Cochlear implant:: For severe to profound bilateral sensorineural loss when hearing aids fail.",
      "Rehabilitation:: Speech therapy, auditory training, lip reading and sign language; early intervention in children.",
      "Prevention:: Vaccination, avoid loud noise and ototoxic drugs, newborn screening.",
    ],
    surgical: [
      "Hearing Loss:::",
      "Tympanoplasty, myringoplasty and mastoidectomy for chronic ear disease.",
      "Stapedotomy for otosclerosis.",
      "Ossiculoplasty for ossicular discontinuity.",
      "Grommet insertion for otitis media with effusion.",
      "Cochlear implantation, BAHA or middle ear implants.",
      "Auditory brainstem implant in selected cases.",
    ]
  },
  advice: [
    "Protect the ears from loud noise. Use ear protection and keep personal headphone volume low.",
    "Avoid ototoxic drugs unless essential, and monitor hearing when they are needed.",
    "Treat ear infections early and keep the ears dry in perforation.",
    "Do not clean the ear with sharp objects.",
    "Newborn hearing screening and regular hearing checks for the elderly.",
    "Wear hearing aids regularly and attend follow-up.",
  ],
  complications: [
    "Hearing Loss::: 🔹Communication difficulty and social isolation,<br>🔹Poor school and work performance,<br>🔹Depression and anxiety,<br>🔹Faster cognitive decline and higher dementia risk when untreated,<br>🔹Speech and language delay in children.",
    "Tinnitus::: Sleep disturbance and distress.",
  ],
  differentialDiagnosis: [
    "Hearing Loss::: Functional (non-organic) hearing loss, auditory processing disorder, auditory neuropathy spectrum disorder.",
  ],
  prognosis: [
    "Conductive loss is often treatable and the hearing can be restored.",
    "Sensorineural loss is usually permanent, but hearing aids and cochlear implants restore good function, especially with early rehabilitation.",
    "Sudden sensorineural loss recovers partially or fully in many patients, especially with early steroid treatment.",
  ],
  vivaQuestions: [
    "1. Define hearing loss and deafness. What is disabling hearing loss?",
    "2. What are the WHO grades of hearing loss?",
    "3. Write down the causes of conductive and sensorineural hearing loss.",
    "4. How do you perform the whisper test?",
    "5. What is the nail friction (finger rub) test?",
    "6. How do you do Rinne's test? Write the interpretation.",
    "7. What is a false negative Rinne?",
    "8. How do you do Weber's test and what does it show?",
    "9. What is the absolute bone conduction test?",
    "10. What is Gelle's test?",
    "11. What is the interpretation of a conductive and a sensorineural audiogram?",
    "12. What is Carhart's notch?",
    "13. What are the types of tympanogram?",
    "14. What are otoacoustic emissions and what is their use?",
    "15. What is ABR (BERA)? Name the waves and their origin.",
    "16. How do you interpret ABR in conductive loss and retrocochlear lesion?",
    "17. What is ASSR and how is it different from ABR?",
    "18. What is the JCIH 1-3-6 rule?",
    "19. What is presbycusis?",
    "20. When is a hearing aid or a cochlear implant needed?",
  ],
  seq: [
    `A 50-year-old man complains of gradual hearing loss in the right ear for 5 years. On tuning fork tests, Rinne's test is negative in the right ear and positive in the left ear, and Weber's test is lateralised to the right ear.
a) What type of hearing loss does the patient have?
b) Describe how you will do Rinne's and Weber's tests.
c) What other tests will you do to confirm the diagnosis?
d) Write down the causes of this type of hearing loss.`,
  ],
  saq: [
    `Tuning fork tests:
a) Write down the procedure of Rinne's test.
b) How do you interpret Rinne's and Weber's tests in conductive and sensorineural loss?
c) What is a false negative Rinne?`,
    `Auditory brainstem response (ABR):
a) Name the waves I to V and their origin.
b) Mention 3 uses.
c) What is the ABR finding in conductive and retrocochlear loss?`,
    `Tympanometry:
a) Name the types of tympanogram.
b) Mention one cause of each type.
c) What is the acoustic reflex?`,
  ],
  mcq: [
    {
      q: "Tuning fork tests",
      options: [
        { text: "A 512 Hz tuning fork is commonly used", answer: true },
        { text: "Rinne's test is negative in conductive hearing loss", answer: true },
        { text: "Weber's test lateralises to the better ear in sensorineural loss", answer: true },
        { text: "Absolute bone conduction is reduced in conductive loss", answer: false },
        { text: "Rinne's test can give a false negative result in severe unilateral sensorineural loss", answer: true },
      ],
      explanation: "Tuning fork tests:: Rinne negative (BC > AC) and Weber to the worse ear indicate conductive loss. In sensorineural loss, Rinne is positive, Weber goes to the better ear and ABC is reduced. ABC is normal in conductive loss."
    },
    {
      q: "Objective hearing tests",
      options: [
        { text: "OAE are produced by the outer hair cells", answer: true },
        { text: "OAE are absent when there is middle ear fluid", answer: true },
        { text: "ABR wave V is the most robust wave", answer: true },
        { text: "ASSR needs the patient to press a button", answer: false },
        { text: "A prolonged I–V interval suggests a retrocochlear lesion", answer: true },
      ],
      explanation: "Objective tests:: OAE test outer hair cell function and are absent in middle ear disease. ABR wave V is the most robust. ASSR is detected by a computer and needs no patient response."
    },
    {
      q: "Pure tone audiometry",
      options: [
        { text: "An air-bone gap indicates conductive hearing loss", answer: true },
        { text: "Carhart's notch at 2 kHz is seen in otosclerosis", answer: true },
        { text: "Noise-induced hearing loss shows a notch at 4 kHz", answer: true },
        { text: "Presbycusis causes bilateral high-frequency loss", answer: true },
        { text: "Bone conduction is normal in sensorineural loss", answer: false },
      ],
      explanation: "Audiogram:: In sensorineural loss both air and bone conduction are raised with no gap. In conductive loss bone conduction is normal and an air-bone gap is present."
    },
  ],
  sba: [
    {
      q: "A positive Rinne's test means",
      options: ["Bone conduction is better than air conduction", "Air conduction is better than bone conduction", "Weber lateralises to the worse ear", "There is conductive hearing loss"],
      answer: 1,
      explanation: "Answer:: B. Air conduction is better than bone conduction<br>This is normal or sensorineural loss. In conductive loss, Rinne is negative."
    },
    {
      q: "Carhart's notch in the audiogram is seen in",
      options: ["Noise-induced hearing loss", "Otosclerosis", "Presbycusis", "Meniere's disease"],
      answer: 1,
      explanation: "Answer:: B. Otosclerosis<br>A dip in bone conduction at 2 kHz is seen in otosclerosis. Noise-induced loss has a notch at 4 kHz."
    },
    {
      q: "A flat (type B) tympanogram is seen in",
      options: ["Normal ear", "Otosclerosis", "Otitis media with effusion", "Eustachian tube dysfunction only"],
      answer: 2,
      explanation: "Answer:: C. Otitis media with effusion<br>Fluid in the middle ear gives a flat curve. Type A is normal, As is stiff and C is negative pressure."
    },
    {
      q: "Wave V of the auditory brainstem response arises from",
      options: ["Distal cochlear nerve", "Cochlear nucleus", "Lateral lemniscus and inferior colliculus", "Auditory cortex"],
      answer: 2,
      explanation: "Answer:: C. Lateral lemniscus and inferior colliculus<br>Wave I is the distal cochlear nerve and wave III the cochlear nucleus. Wave V is the most robust wave."
    },
  ]
},

"Hearing Tests": {
  disease: "Hearing Tests",
images: [
{ src: "images/tft.jpg", caption:"Tuning Fork Test" },
{ src: "images/pta.jpg", caption:"Pure Tone Audiogram" },
],
extraImages: [
{ section: "Investigations", position: "before", src: "images/imp.jpg", caption:"Impedence Audiogram" },
{ section: "Investigations", position: "after", src: "images/abr.jpg",caption:"ABR waveform (waves I–V)" },
],
  investigations: [
"HEARING TESTS::: A. Clinical (Subjective) Tests:",
"Principle::: <b>Subjective hearing tests</b> require the patient's active response to sound stimuli. Subjective tests assess functional hearing and are useful for estimating the type, degree and pattern of hearing loss. Whenever possible, test each ear separately, starting with the better ear. Mask the non-test ear when required to prevent it from responding to the stimulus.",
"1. Nail Friction (Finger Rub) Test::: <b>Procedure:</b> The patient closes the eyes. The non-test ear is masked. The examiner rubs the fingers or nails together at a fixed distance from the test ear and asks the patient to identify the sound. The result may be compared with the examiner's own hearing.<br><b>Interpretation:</b> 🔹<b>Heard:</b> Suggests the ability to detect the sound at that distance.<br>🔹<b>Not heard:</b> Suggests possible hearing impairment, particularly at higher frequencies.<br>🔹<b>Clinical significance:</b> A crude bedside screening test only. It is not standardized or quantitative and cannot determine the type or degree of hearing loss.",
"2. Whisper Test::: <b>Procedure:</b> Perform the test in a quiet room. Stand behind or beside the patient at approximately <b>60 cm (2 feet)</b> from the test ear. After full expiration, whisper a combination of numbers or letters (e.g. 4-K-2) using a soft, high-frequency whisper. The patient is asked to repeat the items. Mask the non-test ear by rubbing the tragus or using another appropriate masking method. The patient must not see the examiner's lips.<br><b>Interpretation:</b> 🔹<b>Pass:</b> Correct repetition of at least 3 out of 6 items is commonly used as a screening criterion.<br>🔹<b>Fail:</b> Suggests possible hearing impairment, often associated with hearing loss of approximately 30 dB or more, depending on the test protocol.<br>🔹Traditionally, a normal ear can hear a whisper at approximately 6 metres.<br><b>Clinical significance:</b> A simple bedside screening test for hearing impairment, particularly useful in adults and older patients.",
"3. Conversation (Voice) Test::: <b>Procedure:</b> The examiner stands at a fixed distance (approximately 6 metres in a quiet room) and speaks in a conversational voice, followed by a louder voice if necessary. The patient is asked to repeat the spoken words. Test each ear separately while masking the non-test ear.<br><b>Interpretation:</b> 🔹<b>Hears whispered voice:</b> Hearing is relatively preserved or hearing loss is mild.<br>🔹<b>Hears conversational voice but not whisper:</b> Suggests mild to moderate hearing impairment.<br>🔹<b>Hears only a loud voice:</b> Suggests more severe hearing impairment.<br>🔹<b>Cannot hear a loud voice:</b> Suggests profound hearing impairment.<br><b>Clinical significance:</b> A rough bedside assessment only. Results depend on voice intensity, distance and environmental noise; it cannot accurately quantify hearing loss.",
"4. Tuning Fork Tests::: Use a <b>512 Hz tuning fork</b>, which provides a good balance between audibility, duration of vibration and minimal tactile sensation. Strike the fork gently against a rubber pad or the examiner's elbow/knee, not a hard surface. Tuning fork tests are simple bedside tests used mainly to differentiate conductive from sensorineural hearing loss. They do not replace pure tone audiometry.",
"Rinne's Test::: <b>Procedure:</b> Strike the 512 Hz tuning fork and place its vibrating stem firmly on the <b>mastoid process</b> of the test ear. Ask the patient to indicate when the sound is no longer heard. Immediately move the vibrating prongs approximately <b>2.5 cm in front of the external auditory meatus</b> and ask whether the sound is heard again. Alternatively, ask which is louder: behind or in front of the ear.<br><b>Interpretation:</b> 🔹<b>Positive Rinne (AC > BC):</b> Normal hearing or sensorineural hearing loss.<br>🔹<b>Negative Rinne (BC > AC):</b> Suggests conductive hearing loss, usually with an air-bone gap of approximately 20–25 dB or more.<br>🔹<b>False negative Rinne:</b> In severe unilateral sensorineural hearing loss, bone-conducted sound may cross to the opposite normal cochlea, giving a false negative result. Confirm with appropriate masking and Weber's test.<br><b>Clinical significance:</b> Helps differentiate conductive from sensorineural hearing loss.",
"Weber's Test::: <b>Procedure:</b> Strike the 512 Hz tuning fork and place its vibrating stem on the <b>midline of the forehead or vertex</b>. Ask the patient: 'Where do you hear the sound: in the right ear, left ear or equally in both ears?'<br><b>Interpretation:</b> 🔹<b>Central (heard equally in both ears):</b> Normal hearing or symmetrical hearing loss.<br>🔹<b>Lateralised to the worse ear:</b> Suggests conductive hearing loss in that ear.<br>🔹<b>Lateralised to the better ear:</b> Suggests sensorineural hearing loss in the opposite (worse) ear.<br><b>Clinical significance:</b> Particularly useful in unilateral or asymmetric hearing loss. Should be interpreted together with Rinne's test.",
"Absolute Bone Conduction (ABC) Test::: <b>Procedure:</b> The patient and examiner should have normal external ear canals, and both external auditory canals are occluded to reduce environmental sound. Place the vibrating tuning fork on the patient's mastoid until the sound disappears. Immediately transfer it to the examiner's mastoid and compare the duration of hearing. The examiner should have normal hearing.<br><b>Interpretation:</b> 🔹<b>Reduced ABC:</b> The examiner continues to hear the sound after the patient has stopped hearing it; suggests sensorineural hearing loss.<br>🔹<b>Normal or prolonged ABC:</b> Suggests normal cochlear function or conductive hearing loss.<br><b>Clinical significance:</b> A rough comparison of bone conduction, traditionally used to support the diagnosis of sensorineural hearing loss.",
"Summary of Tuning Fork Results::: 🔹<b>Normal hearing:</b> Rinne positive, Weber central and ABC normal.<br>🔹<b>Conductive hearing loss:</b> Rinne negative in the affected ear, Weber lateralised to the affected ear and ABC normal.<br>🔹<b>Sensorineural hearing loss:</b> Rinne positive, Weber lateralised to the better ear and ABC reduced.<br>🔹<b>Mixed hearing loss:</b> Rinne may be positive or negative depending on the size of the air-bone gap; Weber may lateralise to either ear depending on the relative cochlear and conductive components; ABC is reduced.",
"Gelle's Test::: <b>Principle:</b> Evaluates the mobility of the stapes by assessing changes in bone-conducted sound perception when external auditory canal pressure is increased.<br><b>Procedure:</b> Place a vibrating 512 Hz tuning fork on the mastoid process. Increase the pressure in the external auditory canal using a Siegle's pneumatic speculum while asking the patient about changes in sound intensity.<br><b>Interpretation:</b> 🔹<b>Positive Gelle's:</b> Sound intensity decreases as external canal pressure increases, indicating a mobile stapes.<br>🔹<b>Negative Gelle's:</b> No significant change in sound intensity, suggesting stapes fixation, as in <b>otosclerosis</b>.<br><b>Clinical significance:</b> A traditional bedside test for suspected stapes fixation; limited diagnostic accuracy and largely replaced by modern audiological investigations.",
"5. Pure Tone Audiometry (PTA)::: <b>Principle:</b> Determines the hearing threshold at different frequencies by presenting pure tones through air and bone conduction pathways.<br><b>Procedure:</b> The patient sits in a sound-treated room wearing headphones or insert earphones. Pure tones, usually from <b>250 to 8000 Hz</b>, are delivered through earphones to assess air conduction (AC). A bone vibrator placed on the mastoid or forehead assesses bone conduction (BC), usually over 250–4000 Hz. The patient presses a response button whenever a tone is heard, even if it is very faint.<br><b>Threshold determination:</b> The modified Hughson-Westlake method is commonly used: present tones in ascending and descending intensities. The threshold is the lowest level at which the patient responds to at least 50% of ascending presentations (commonly 2 out of 3 responses).<br><b>Masking:</b> Narrow-band noise is presented to the non-test ear when necessary to prevent crossover hearing and obtain ear-specific thresholds.<br><b>Audiogram Symbols:</b><br>🔹<b>Right ear AC:</b> Red O (unmasked), △ (masked).<br>🔹<b>Left ear AC:</b> Blue X (unmasked), □ (masked).<br>🔹<b>Right ear BC:</b> < (unmasked), [ (masked).<br>🔹<b>Left ear BC:</b> > (unmasked), ] (masked).<br><b>Interpretation:</b><br>🔹<b>Normal hearing:</b> Air conduction thresholds generally within 0–20 dB HL in adults.<br>🔹<b>Conductive hearing loss:</b> Elevated AC threshold with normal or relatively better BC threshold, producing an <b>air-bone gap (ABG)</b>, usually greater than 10 dB.<br>🔹<b>Sensorineural hearing loss:</b> Both AC and BC thresholds are elevated without a significant air-bone gap.<br>🔹<b>Mixed hearing loss:</b> Both AC and BC thresholds are elevated, with a significant air-bone gap.<br>🔹<b>Carhart's notch:</b> A depression in bone conduction threshold around 2 kHz, classically associated with stapes fixation in otosclerosis. It is a mechanical effect, not true cochlear loss.<br>🔹<b>Noise-induced hearing loss:</b> Characteristic notch around 3–6 kHz, classically at 4 kHz, often with relative recovery at 8 kHz.<br>🔹<b>Meniere's disease:</b> Typically low-frequency sensorineural hearing loss, especially in early disease.<br>🔹<b>Presbycusis:</b> Usually bilateral, symmetrical, progressive high-frequency sensorineural hearing loss with a down-sloping audiogram.<br><b>Clinical significance:</b> PTA is the standard behavioural test for determining the type, degree and configuration of hearing loss and is essential for hearing aid prescription and follow-up.",
"Degree of Hearing Loss (PTA)::: <b>Based on the commonly used adult classification:</b><br>🔹<b>Normal:</b> −10 to 15 dB HL.<br>🔹<b>Slight:</b> 16–25 dB HL.<br>🔹<b>Mild:</b> 26–40 dB HL.<br>🔹<b>Moderate:</b> 41–55 dB HL.<br>🔹<b>Moderately severe:</b> 56–70 dB HL.<br>🔹<b>Severe:</b> 71–90 dB HL.<br>🔹<b>Profound:</b> Above 90 dB HL.<br><b>Note:</b> Degree classifications vary slightly between audiological guidelines. The PTA average is commonly calculated using 500, 1000 and 2000 Hz, with 3000 Hz sometimes included depending on the protocol.",
"6. Speech Audiometry::: <b>Principle:</b> Evaluates the ability to detect, recognize and understand speech. It complements pure tone audiometry by assessing functional speech hearing.<br><b>Procedure:</b> Recorded speech materials (words, numbers or sentences) are presented through headphones or loudspeakers in a quiet environment. The patient is asked to repeat the presented material.<br><b>Components:</b><br>🔹<b>Speech Detection Threshold (SDT):</b> The lowest intensity at which speech can be detected, without requiring identification or repetition.<br>🔹<b>Speech Reception Threshold (SRT):</b> The lowest intensity at which approximately 50% of familiar two-syllable spondaic words are correctly repeated.<br>🔹<b>Speech Recognition Score (SRS) / Word Recognition Score (WRS):</b> The percentage of monosyllabic words correctly repeated at a specified presentation level.<br>🔹<b>Most Comfortable Level (MCL):</b> The level at which speech is perceived as comfortably loud.<br>🔹<b>Uncomfortable Loudness Level (UCL):</b> The level at which speech or sound becomes uncomfortably loud.<br><b>Interpretation:</b><br>🔹<b>SRT and PTA:</b> SRT should generally agree with the pure tone average (usually within approximately 6–10 dB). A significant discrepancy may suggest unreliable responses or other audiological factors.<br>🔹<b>Normal hearing:</b> Speech recognition is usually excellent, commonly 90–100%, at an appropriate presentation level.<br>🔹<b>Conductive hearing loss:</b> Word recognition is generally good when speech is presented sufficiently above the elevated threshold.<br>🔹<b>Cochlear sensorineural loss:</b> Word recognition may be reduced due to cochlear distortion and may show limited improvement at higher presentation levels.<br>🔹<b>Retrocochlear lesion:</b> Word recognition may be disproportionately poor compared with the pure tone hearing loss. A <b>rollover phenomenon</b> may occur, in which word recognition decreases as presentation intensity increases.<br><b>Clinical significance:</b> Helps assess functional speech understanding, differentiate cochlear from retrocochlear pathology in selected cases, and plan hearing aid rehabilitation.",

"HEARING TESTS::: B. Objective Tests: ",
"Principle::: <b>Objective hearing tests</b> do not require a conscious response or active cooperation.",
"7. Tympanometry (Impedance Audiometry)::: <b>Procedure:</b> A probe is sealed in the ear canal and the air pressure is varied from +200 to −400 daPa while a tone is delivered. The compliance of the tympanic membrane is plotted.<br><b>Interpretation (Jerger types):</b> 🔹<b>Type A:</b> peak at 0 pressure; normal.<br>🔹<b>Type As:</b> shallow peak; stiff system (otosclerosis, tympanosclerosis).<br>🔹<b>Type Ad:</b> very high peak; flaccid system (ossicular discontinuity, thin scar).<br>🔹<b>Type B:</b> flat curve; fluid in the middle ear. A flat curve with a large canal volume suggests perforation, and with a small volume suggests wax or a blocked probe.<br>🔹<b>Type C:</b> peak at negative pressure (below −100 daPa); Eustachian tube dysfunction.",
"8. Acoustic (Stapedial) Reflex::: <b>Procedure:</b> A loud sound (70–100 dB above threshold) contracts the stapedius, which is picked up by the probe.<br><b>Interpretation:</b> 🔹Absent in conductive loss, and in lesions of the facial nerve proximal to the stapedius branch.<br>🔹Present at a low sensation level in cochlear lesions (recruitment).<br>🔹<b>Reflex decay</b> in retrocochlear lesions.",
"9. Otoacoustic Emissions (OAE)::: <b>Principle:</b> OAE are low-intensity sounds generated by the <b>outer hair cells (OHCs)</b> of the cochlea and recorded in the external auditory canal using a sensitive microphone. They indicate cochlear outer hair cell function.<br><b>Types:</b> 🔹<b>TEOAE (Transient Evoked OAE):</b> Elicited by brief clicks or tone bursts; commonly used in newborn hearing screening.<br>🔹<b>DPOAE (Distortion Product OAE):</b> Produced by presenting two tones (f1 and f2); the main response is recorded at 2f1−f2. Useful for frequency-specific assessment of cochlear function.<br><b>Procedure:</b> A small probe containing a speaker and sensitive microphone is placed in the external auditory canal. Clicks or tones are delivered, and the cochlear emissions returning through the middle ear are recorded. The patient or baby should remain quiet and still. No active cooperation or sedation is required.<br><b>Interpretation:</b> 🔹<b>Present (Pass):</b> Indicates functioning outer hair cells and adequate sound transmission through the middle ear. Usually suggests hearing better than approximately 30–40 dB HL in the tested frequency range; it does not confirm completely normal hearing.<br>🔹<b>Absent (Refer):</b> May indicate cochlear OHC dysfunction, conductive pathology (e.g. wax, middle ear effusion or perforation), excessive background noise or poor probe fitting.<br>🔹<b>DPOAE:</b> A response approximately 3–6 dB or more above the noise floor is generally considered measurable, depending on the test protocol.<br>🔹<b>Important:</b> OAE may be present in <b>Auditory Neuropathy Spectrum Disorder (ANSD)</b>, because outer hair cell function may remain intact despite abnormal neural transmission.<br><b>Uses:</b> Newborn hearing screening, cochlear function assessment, ototoxicity monitoring and monitoring of noise-induced cochlear damage.",
"10. Auditory Brainstem Response (ABR / BERA)::: <b>Principle:</b> Records the electrical activity generated along the auditory nerve and brainstem in response to sound stimuli using surface electrodes. It is an objective test of auditory pathway function and helps estimate hearing thresholds.<br><b>Procedure:</b> The patient lies comfortably in a quiet environment. The baby should be naturally asleep or, when necessary, appropriately sedated. Surface electrodes are placed on the forehead or vertex (active), mastoid or earlobe (reference) and forehead (ground). Clicks or tone-burst stimuli are delivered through insert earphones. The computer averages repeated electrical responses to produce recognizable waveforms.<br><b>Waves:</b> Five major waves (I–V) occur within approximately the first 10 ms after stimulation.<br>🔹<b>Wave I:</b> Distal auditory nerve.<br>🔹<b>Wave II:</b> Proximal auditory nerve.<br>🔹<b>Wave III:</b> Mainly cochlear nucleus region.<br>🔹<b>Wave IV:</b> Superior olivary complex and ascending brainstem pathways.<br>🔹<b>Wave V:</b> Mainly lateral lemniscus and inferior colliculus pathways. It is the most robust wave and is particularly important for threshold estimation.<br><b>Normal values:</b> At approximately 80 dB nHL, typical adult click ABR latencies are: Wave I about 1.5 ms, Wave III about 3.7 ms and Wave V about 5.6 ms. Interpeak latencies: I–III about 2.0 ms, III–V about 1.8 ms and I–V about 4.0 ms. Values vary with age, stimulus parameters and equipment.<br><b>Interpretation:</b><br>🔹<b>Threshold estimation:</b> The lowest stimulus intensity producing a reproducible Wave V is used to estimate the auditory threshold. Click ABR mainly assesses the 2–4 kHz region; tone-burst ABR provides frequency-specific threshold estimates.<br>🔹<b>Conductive hearing loss:</b> Absolute latencies of waves are delayed due to reduced sound transmission, while interpeak latencies are generally normal. Wave V threshold is elevated.<br>🔹<b>Cochlear hearing loss:</b> Elevated ABR threshold with generally normal interpeak latencies. Cochlear dysfunction may also affect waveform morphology.<br>🔹<b>Retrocochlear lesion (e.g. vestibular schwannoma):</b> Prolonged I–III or I–V interpeak latency, absent or poorly formed later waves, or significant interaural Wave V latency difference may be found.<br>🔹<b>Brainstem lesion:</b> Prolonged III–V interpeak latency or abnormal/absent later waves may occur.<br>🔹<b>Auditory Neuropathy Spectrum Disorder (ANSD):</b> ABR is absent or markedly abnormal despite preserved OAE and/or cochlear microphonic (CM).<br><b>Newborn screening (AABR):</b> Automated ABR uses a preset stimulus level, commonly around 35 dB nHL, and provides an automatic Pass or Refer result.<br><b>JCIH 1-3-6 Rule:</b> Hearing screening by 1 month, diagnostic audiological evaluation by 3 months and early intervention by 6 months. The updated 1-2-3 goal is preferred where feasible.",
"11. Auditory Steady-State Response (ASSR)::: <b>Principle:</b> ASSR records the brain's electrical response to continuous sound stimuli whose amplitude and/or frequency are modulated at a fixed rate. A computer detects the response using statistical analysis, usually in the frequency domain. It provides objective, frequency-specific hearing threshold estimates.<br><b>Procedure:</b> The patient lies comfortably in a quiet environment, usually asleep or sedated if necessary. Surface electrodes are placed on the scalp and mastoid areas. Modulated tones are delivered through insert earphones, usually at 500, 1000, 2000 and 4000 Hz. The computer analyses the electrical responses at the corresponding modulation rates and determines the minimum intensity at which a significant response is detected.<br><b>Interpretation:</b> 🔹<b>Frequency-specific thresholds:</b> Estimates hearing thresholds separately at 500, 1000, 2000 and 4000 Hz in infants and uncooperative patients.<br>🔹<b>Degree and configuration:</b> Helps identify the degree and pattern of hearing loss, including high-frequency or low-frequency predominant loss.<br>🔹<b>Severe to profound hearing loss:</b> Can assess responses at high stimulus intensities (up to approximately 120 dB HL equivalent, depending on frequency and equipment), making it useful when profound hearing loss is suspected.<br>🔹<b>Interpretation of results:</b> Thresholds are generally reported as estimated hearing levels (dB eHL) after applying appropriate correction factors. Higher thresholds indicate poorer hearing sensitivity.<br>🔹<b>Clinical importance:</b> ASSR results should be interpreted alongside ABR, OAE, tympanometry and behavioural audiometry whenever possible. Useful for hearing aid fitting and cochlear implant candidacy assessment.<br>🔹<b>Limitation:</b> ASSR alone cannot reliably diagnose or exclude ANSD.",
"Other Objective Tests::: 🔹<b>Electrocochleography (ECochG):</b> Records cochlear and auditory nerve potentials, including the summating potential (SP) and action potential (AP). An increased SP/AP amplitude ratio may support the diagnosis of endolymphatic hydrops, particularly in Meniere's disease, but is not diagnostic alone.<br>🔹<b>Cortical Evoked Response Audiometry (CERA):</b> Records cortical auditory responses to sound stimuli using scalp electrodes. Useful for estimating hearing thresholds in selected patients, including suspected non-organic hearing loss and patients unable to provide reliable behavioural responses. Results are influenced by attention, alertness and neurological status."
],
},

"Balance Impairment": {
  disease: "Balance Impairment",
  images: [
 { src: "images/ear2.jpg", caption: "Inner ear anatomy" },
 { src: "images/ear3.jpg", caption: "Inner ear anatomy" },
],
 extraImages: [
{ section: "Epidemiology", position: "before", src: "images/nys.jpg", caption:"Nystagmus" },
{ section: "Epidemiology", position: "after", src: "images/bal.jpg", caption:"Vestibular Pathway" },
{ section: "Classification", position: "before", src: "images/bal1.jpg",caption:"Utricular macula" },
{ section: "Anatomy / physiology", position: "before", src: "images/ear5.jpg", caption:"Vestibular anatomy" },
{ section: "Causes", position: "after", src: "images/bal3.jpg", caption:"Dix hallpike Manoeuvre" },
{ section: "Signs", position: "before", src: "images/cal1.jpg", caption:"Caloric reflex test" },
{ section: "Investigations", position: "before", src: "images/ft.jpg", caption:"Fistula Test" },
{ section: "Investigations", position: "after", src: "images/fist.jpg", caption:"Labyrinthine Fistula." },
],
  definition: [
    "Balance Impairment::: Disturbance of orientation and stability in space, due to disease of the vestibular system, the visual or proprioceptive input, or the brain.",
    "Vertigo::: A <b>false sensation of movement</b> (usually spinning) of the self or the surroundings.",
    "Dizziness (Giddiness)::: A general term for light-headedness, unsteadiness or imbalance. Vertigo is one type of dizziness.",
    "Disequilibrium::: Unsteadiness while standing or walking, without a spinning sensation.",
    "Presyncope::: A feeling of about to faint, due to reduced blood flow to the brain.",
    "Nystagmus::: Involuntary, rhythmic oscillation of the eyes with a <b>slow phase</b> (vestibular drift) and a <b>fast phase</b> (corrective). The direction of nystagmus is named after the <b>fast phase</b><br> 🔹<b>Peripheral nystagmus:</b> horizontal or torsional, one direction, suppressed by fixation, follows <b>Alexander's law</b> (stronger when looking in the direction of the fast phase).<br>🔹<b>Central nystagmus:</b> vertical, direction-changing, not suppressed by fixation.<br>🔹Use <b>Frenzel goggles</b> or video goggles to remove fixation.",
    "Oscillopsia::: The illusion that stationary objects are jumping or moving, due to loss of the vestibulo-ocular reflex.",
    "Ataxia::: Incoordination of gait or limbs (cerebellar, sensory or vestibular).",
    "Alexander's Law::: In peripheral vestibular nystagmus, the nystagmus is <b>strongest when the patient looks in the direction of the fast phase</b>.",
    "BPPV::: Benign paroxysmal positional vertigo: brief episodes of vertigo triggered by head position, due to displaced <b>otoconia</b> in a semicircular canal (usually the posterior canal).",
    "Vestibular Compensation::: Central adaptation that reduces symptoms after a unilateral vestibular lesion.",
    "Vestibulo-Ocular Reflex (VOR)::: Reflex that moves the eyes in the direction opposite to head movement to keep the image steady on the retina.",
    "Hennebert Sign::: A positive fistula test (vertigo and nystagmus on pressure change) with an <b>intact tympanic membrane</b>, seen in congenital syphilis and Meniere's disease.",
    "Tullio Phenomenon::: Vertigo and nystagmus produced by <b>loud sound</b>, seen in superior canal dehiscence and some fistulas.",
  ],
  epidemiology: [
    "Dizziness and imbalance are very common complaints, increase with age and are a major cause of falls in the elderly.",
    "<b>BPPV</b> is the commonest cause of peripheral vertigo.",
    "Falls are a leading cause of injury and loss of independence in older adults, and vestibular disease is a major contributor.",
    "Vestibular neuritis, Meniere's disease and vestibular migraine are other common causes of vertigo.",
  ],
  anatomy: [
    "Balance System::: Three inputs: <b>vestibular</b> (labyrinth), <b>visual</b> and <b>proprioceptive</b>. They are integrated by the vestibular nuclei and the <b>cerebellum</b>.",
    "Vestibular Labyrinth::: 🔹<b>Three semicircular canals</b> (lateral, anterior, posterior) sense angular acceleration.<br>🔹<b>Utricle and saccule</b> (otolith organs) sense linear acceleration and gravity.",
    "Horizontal Canal and Caloric Test::: The lateral (horizontal) canal lies about 30° from the horizontal plane. With the patient supine and the head raised 30°, the canal becomes <b>vertical</b>, so temperature changes produce endolymph convection currents.",
    "Vestibulo-Ocular Reflex Pathway::: Labyrinth → vestibular nerve → vestibular nuclei → medial longitudinal fasciculus → oculomotor nuclei (III, IV, VI) → eye muscles.",
    "Semicircular Canal Stimulation::: In the lateral canal, endolymph flow towards the ampulla (<b>ampullopetal</b>) is <b>excitatory</b> and flow away from it (ampullofugal) is inhibitory. This is the basis of the caloric test.",
  ],
  classification: [
    "Balance Disorders::: 🔹 <b>Peripheral (labyrinth or vestibular nerve):</b> BPPV, vestibular neuritis, labyrinthitis, Meniere's disease, labyrinthine fistula.<br>🔹 <b>Central (brainstem or cerebellum):</b> stroke, vestibular migraine, multiple sclerosis, cerebellopontine angle tumour.<br>🔹 <b>Others:</b> low blood pressure, anaemia, drugs, neuropathy, visual problems.",
    "According to Timing (TiTrATE approach)::: 🔹 <b>Acute continuous vertigo:</b> vestibular neuritis, stroke.<br>🔹 <b>Triggered episodic:</b> BPPV, postural hypotension.<br>🔹 <b>Spontaneous episodic:</b> Meniere's disease, vestibular migraine, TIA.",
  ],
  table: {
    title: "Peripheral vs Central Vertigo",
    headers: ["Feature", "Peripheral", "Central"],
    rows: [
      ["Onset", "Sudden", "Gradual or sudden"],
      ["Severity of vertigo", "Severe", "Mild to moderate"],
      ["Duration", "Seconds to days", "Often persistent"],
      ["Nausea and vomiting", "Marked", "Variable"],
      ["Hearing loss or tinnitus", "Common", "Uncommon"],
      ["Other neurological signs", "Absent", "Present (diplopia, dysarthria, ataxia)"],
      ["Nystagmus", "Horizontal or torsional, one direction, fixation suppresses", "Vertical or direction-changing, not suppressed"],
      ["Head impulse test", "Abnormal (catch-up saccade)", "Normal"],
      ["Fatigability", "Present", "Absent"],
      ["Compensation", "Rapid", "Slow"],
    ]
  },
  table1: {
    title: "BPPV vs Meniere's Disease",
    headers: ["Feature", "BPPV", "Meniere's Disease"],
    rows: [
      ["Duration of vertigo", "Seconds to less than a minute", "About 20 minutes to several hours"],
      ["Trigger", "Head position change (turning in bed, looking up)", "Spontaneous"],
      ["Hearing", "Normal", "Fluctuating low-frequency sensorineural loss"],
      ["Tinnitus and fullness", "Absent", "Present"],
      ["Nystagmus", "Torsional, upbeating (posterior canal), fatigable", "Horizontal-rotatory during an attack"],
      ["Key test", "Dix–Hallpike manoeuvre", "Pure tone audiometry, ECochG"],
      ["Treatment", "Epley's manoeuvre", "Salt restriction, betahistine, intratympanic steroid or gentamicin"],
    ]
  },
  causes: [
    "Peripheral Vestibular::: 🔹BPPV,<br>🔹Vestibular neuritis and labyrinthitis,<br>🔹Meniere's disease,<br>🔹Ototoxicity,<br>🔹Labyrinthine fistula (cholesteatoma),<br>🔹Superior canal dehiscence, perilymph fistula.",
    "Central Vestibular::: 🔹Vertebrobasilar stroke or TIA,<br>🔹Vestibular migraine,<br>🔹Multiple sclerosis,<br>🔹Cerebellopontine angle and posterior fossa tumours.",
    "General Causes of Imbalance::: 🔹Postural hypotension, anaemia, hypoglycaemia,<br>🔹Drugs (sedatives, antihypertensives),<br>🔹Peripheral neuropathy, visual problems.",
  ],
  pathology: [
    "Vertigo::: One labyrinth gives a wrong signal or loses its tonic output. The brain senses a mismatch between both sides, causing vertigo, nystagmus (slow phase towards the weaker side) and autonomic symptoms such as nausea and vomiting.",
    "Compensation::: With time the brain adapts (central compensation), so symptoms of a unilateral peripheral lesion improve.",
    "BPPV::: Otoconia from the utricle enter a semicircular canal (usually the posterior) and move with head position, stimulating the ampulla and causing brief vertigo and nystagmus.",
    "Vestibular Neuritis::: Viral inflammation of the vestibular nerve causes sudden loss of function of one labyrinth, with severe vertigo for days. Hearing is normal.",
    "Meniere's Disease::: Endolymphatic hydrops causes episodes of vertigo with fluctuating low-frequency sensorineural hearing loss, tinnitus and aural fullness.",
  ],
  symptoms: [
    "Balance Impairment::: 🔹 <b>Vertigo</b> (spinning), often with nausea, vomiting and sweating.<br>🔹 Unsteadiness and falls.<br>🔹 Oscillopsia.<br>🔹 Triggered by head movement or position (BPPV).",
    "Associated Symptoms::: Hearing loss, tinnitus and fullness suggest a labyrinthine cause (e.g. Meniere's). Double vision, slurred speech or weakness suggest a central cause.",
    "Ask About::: Duration of each attack, triggers (head position, standing up), hearing loss, headache, neurological symptoms and drugs.",
  ],
  signs: [
    "Balance Examination:::",
    "Spontaneous nystagmus, positional nystagmus.",
    "Positive Romberg's test, abnormal gait or Fukuda test.",
    "Abnormal head impulse test, positive fistula test.",
    "Blood Pressure::: Lying and standing, to look for postural hypotension.",
    "Neurological Examination::: Cranial nerves, cerebellar signs, and the facial nerve.",
  ],
  investigations: [
    "Approach::: Take the history (timing and triggers), examine the ears and nervous system, then do the bedside tests. Caloric test or vHIT is used in selected patients.",
    "BALANCE TESTS::: ",
   " Fistula Test (Pressure Test)::: <b>Procedure:</b> Apply positive and negative pressure in the ear canal with a <b>Siegle's pneumatic speculum</b> (or by pressing the tragus) while watching the eyes and asking about vertigo.<br><b>Positive test:</b> vertigo and nystagmus (eyes deviate, and direction reverses between positive and negative pressure).<br><b>Interpretation:</b> 🔹<b>Labyrinthine fistula</b>, most often from erosion of the lateral semicircular canal by <b>cholesteatoma</b>.<br>🔹Also after stapes surgery or in perilymph fistula.<br>🔹<b>Hennebert sign:</b> positive test with an intact tympanic membrane in congenital syphilis and Meniere's disease.<br>🔹<b>False negative</b> in a dead labyrinth or when the fistula is blocked by granulation tissue or cholesteatoma matrix.",
    "Caloric Test (Fitzgerald–Hallpike Bithermal Test)::: <b>Principle:</b> Warm or cold water in the ear canal produces convection currents in the endolymph of the <b>lateral semicircular canal</b>, stimulating or inhibiting that labyrinth separately.<br><b>Procedure:</b> The patient lies supine with the head raised <b>30°</b>. Each ear is irrigated in turn with water at <b>44°C (warm)</b> and <b>30°C (cold)</b>, usually for 30–40 seconds, with a gap of at least 5 minutes. Nystagmus is recorded (ENG or video goggles) and its slow phase velocity measured. If the tympanic membrane is perforated, use air or closed-loop irrigation.<br><b>Direction of nystagmus (COWS):</b> <b>C</b>old <b>O</b>pposite, <b>W</b>arm <b>S</b>ame, named by the fast phase.",
    "Interpretation of Caloric Test::: 🔹<b>Canal paresis (unilateral weakness):</b> calculated by <b>Jongkees' formula</b>: ((RW + RC) − (LW + LC)) / (RW + RC + LW + LC) × 100. A difference of about <b>20–25% or more</b> is abnormal and shows a <b>peripheral lesion on the weaker side</b> (vestibular neuritis, Meniere's disease, schwannoma).<br>🔹<b>Directional preponderance:</b> ((RW + LC) − (LW + RC)) / total × 100. More than about <b>30%</b> is abnormal and suggests a central lesion or a spontaneous nystagmus effect.<br>🔹<b>Bilateral reduced responses:</b> bilateral vestibular loss (ototoxic drugs).<br>🔹<b>No response to cold water:</b> test with ice water; no response means a dead labyrinth.<br>🔹<b>Failure of fixation suppression:</b> suggests a cerebellar or central lesion.",
    "Caloric Test Precautions::: Do not irrigate if the tympanic membrane is perforated unless using air or closed-loop. Avoid in acute ear infection. Warn the patient about vertigo and vomiting.",
    "Romberg's Test::: <b>Procedure:</b> The patient stands with feet together and arms by the sides, first with eyes open, then eyes closed for about 30 seconds. The examiner stands nearby to prevent falls.<br><b>Interpretation:</b> 🔹<b>Positive Romberg:</b> steady with eyes open but sways or falls with eyes closed; suggests a <b>sensory (proprioceptive) or vestibular</b> cause. In a vestibular lesion, the patient falls towards the side of the lesion.<br>🔹Unsteady even with eyes open suggests a <b>cerebellar</b> lesion.",
    "Gait Assessment::: <b>Procedure:</b> Watch the patient walk normally, then heel-to-toe (<b>tandem</b> gait), then with eyes closed.<br><b>Interpretation:</b> 🔹<b>Vestibular gait:</b> veers or falls towards the side of the lesion.<br>🔹<b>Cerebellar (ataxic) gait:</b> wide-based, staggering, cannot walk tandem.<br>🔹<b>Sensory ataxia:</b> stamping gait, worse with eyes closed.",
    "Fukuda (Unterberger) Stepping Test::: <b>Procedure:</b> The patient marches on the spot with eyes closed and arms stretched forwards for about <b>50 steps</b>.<br><b>Interpretation:</b> Rotation of more than about <b>30–45°</b> towards one side suggests a <b>peripheral vestibular lesion on that side</b>.",
    "Past-Pointing (Barany) Test::: <b>Procedure:</b> The patient touches the examiner's finger, closes the eyes, raises the arm and returns to touch the finger again.<br><b>Interpretation:</b> The arm drifts towards the side of the vestibular lesion (past-pointing).",
    "Dix–Hallpike Manoeuvre (for BPPV)::: <b>Procedure:</b> The patient sits on the couch with the head turned <b>45°</b> to the test side. The examiner quickly lays the patient back with the head hanging about 20–30° below the horizontal and watches the eyes for 30–60 seconds (Frenzel goggles).<br><b>Positive test (posterior canal BPPV):</b> After a latency of a few seconds, vertigo with <b>torsional, upbeating nystagmus</b>, which fatigues in less than a minute and reverses on sitting up. The affected ear is the <b>undermost ear</b>.<br><b>Central cause suspected if:</b> no latency, persistent or vertical nystagmus, or no fatigue.<br><b>Supine roll test:</b> for horizontal canal BPPV.<br><b>Treatment:</b> <b>Epley's</b> repositioning manoeuvre.",
    "Head Impulse Test (Halmagyi–Curthoys)::: <b>Procedure:</b> The patient looks at the examiner's nose. The examiner turns the head quickly by about 15° to one side, then to the other.<br><b>Interpretation:</b> 🔹<b>Abnormal (peripheral):</b> the eyes cannot stay on the target and a <b>corrective (catch-up) saccade</b> is seen after turning towards the weak side.<br>🔹<b>Normal head impulse</b> in a patient with acute continuous vertigo and nystagmus suggests a <b>central</b> cause (stroke).",
    "HINTS Examination::: Used in acute continuous vertigo with nystagmus: <b>H</b>ead <b>I</b>mpulse, <b>N</b>ystagmus and <b>T</b>est of <b>S</b>kew.<br>Findings that suggest a <b>central cause (stroke)</b> are: normal head impulse, direction-changing nystagmus on lateral gaze, or skew deviation.",
    "Other Vestibular Tests::: 🔹<b>Video head impulse test (vHIT):</b> measures VOR gain of each canal.<br>🔹<b>VEMP:</b> cervical VEMP tests the saccule; ocular VEMP tests the utricle.<br>🔹<b>ENG / VNG:</b> records nystagmus.<br>🔹<b>Posturography:</b> assesses balance.<br>🔹<b>MRI brain and internal auditory meatus:</b> for central causes and CP angle lesions.<br>🔹<b>Blood tests:</b> glucose, blood count, thyroid, VDRL as indicated.",
  ],
  treatment: {
    conservative: [
      "Principles::: 🔹Treat the cause, <br>🔹Rehabilitate balance, <br>🔹Prevent falls",
      "Balance Impairment:::",
      "Acute vertigo:: Short course (up to 2–3 days) of vestibular suppressants (e.g. prochlorperazine, cinnarizine) and antiemetics.",
      "BPPV:: Epley's or Semont manoeuvre.",
      "Vestibular neuritis:: Short-term suppressants, early mobilisation and vestibular rehabilitation exercises (Cawthorne–Cooksey).",
      "Meniere's disease:: Salt restriction, betahistine, intratympanic steroid or gentamicin.",
      "Prevent falls:: Home safety, good lighting and proper footwear.",
      "Central causes:: Treat the cause (stroke, migraine); urgent neurology referral if stroke is suspected.",
    ],
    surgical: [
      "Balance Disorders:::",
      "Repair of a labyrinthine fistula or removal of cholesteatoma.",
      "Endolymphatic sac surgery in refractory Meniere's disease.",
      "Labyrinthectomy or vestibular nerve section for disabling unilateral loss (rare).",
      "Posterior canal plugging in intractable BPPV.",
    ]
  },
  advice: ["For vertigo: sit down at once during an attack, avoid sudden head movement, avoid driving or climbing when dizzy.", "Fall prevention at home: remove loose rugs, good lighting and non-slip footwear."],
  complications: [
    "Balance Impairment::: 🔹Falls and fractures,<br>🔹Fear of falling, anxiety and reduced activity,<br>🔹Persistent postural-perceptual dizziness.",
  ],
  differentialDiagnosis: [
    "Vertigo (Peripheral)::: BPPV, vestibular neuritis, Meniere's disease, labyrinthitis.",
    "Vertigo (Central)::: Vertebrobasilar insufficiency, vestibular migraine, cerebellar disease, multiple sclerosis, CP angle tumour.",
    "Non-vestibular Dizziness::: Postural hypotension, anaemia, hypoglycaemia, cardiac arrhythmia, anxiety, drugs.",
  ],
  prognosis: ["Peripheral vestibular lesions usually improve with central compensation over weeks.", "BPPV responds well to repositioning manoeuvres but can recur."],
glossary:["Slow phase(vestibular drift) nystagmus", "Fast phase(corrective) nystagmus", "Fixation during nystagmus"],
  vivaQuestions: [
    "1. Define vertigo, nystagmus and oscillopsia.",
    "2. How do you do Romberg's test and Fukuda's test?",
    "3. How do you do the Dix–Hallpike manoeuvre and what does it show?",
    "4. What is the fistula test and what is Hennebert sign?",
    "5. Describe the caloric test, its procedure and interpretation.",
    "6. What is the difference between peripheral and central vertigo?",
    "7. What is BPPV and how is it treated?",
    "8. What is Epley's manoeuvre?",
    "9. What is the HINTS examination?",
    "10. What does COWS mean?",
    "11. What is Alexander's law?",
    "12. What are the features of Meniere's disease?",
    "13. What is vestibular neuritis?",
    "14. What is the vestibulo-ocular reflex?",
    "15. What is the difference between vertigo and dizziness?",
    "16. What is Tullio phenomenon?",
    "17. What are the central causes of vertigo?",
  ],
  seq: [
    `A 48-year-old woman complains of sudden severe spinning each time she turns over in bed or looks up. Each attack lasts less than a minute. There is no hearing loss, tinnitus or weakness, and the ear examination is normal.
a) What is your diagnosis?
b) Describe the test used to confirm it and the positive result.
c) Write down the treatment.
d) Mention other causes of peripheral vertigo.`,
  ],
  saq: [
    `Caloric test:
a) What is the principle?
b) Write down the procedure.
c) How is the result interpreted?`,
    `Dix–Hallpike manoeuvre:
a) Write down the procedure.
b) What is a positive result?
c) What is the treatment of BPPV?`,
    `Fistula test:
a) How is the test performed?
b) What is a positive result and what does it indicate?
c) What is Hennebert sign?`,
  ],
  mcq: [
    {
      q: "Caloric test",
      options: [
        { text: "Tests the lateral semicircular canal", answer: true },
        { text: "The head is raised 30° with the patient supine", answer: true },
        { text: "Warm water produces nystagmus towards the same side", answer: true },
        { text: "Canal paresis suggests a lesion on the side with the weaker response", answer: true },
        { text: "Is safe in all patients with a perforated tympanic membrane using water", answer: false },
      ],
      explanation: "Caloric test:: Uses 30°C and 44°C water. COWS: cold opposite, warm same. With a perforated tympanic membrane, air or closed-loop irrigation is used."
    },
    {
      q: "Benign paroxysmal positional vertigo",
      options: [
        { text: "Vertigo lasts less than a minute", answer: true },
        { text: "Dix–Hallpike shows torsional upbeating nystagmus in posterior canal BPPV", answer: true },
        { text: "It is treated by Epley's manoeuvre", answer: true },
        { text: "The nystagmus fatigues on repetition", answer: true },
        { text: "Hearing loss is a common feature", answer: false },
      ],
      explanation: "BPPV:: is caused by displaced otoconia in a semicircular canal. Hearing is normal, and repositioning manoeuvres such as Epley's cure most patients."
    },
    {
      q: "Nystagmus and vertigo",
      options: [
        { text: "Peripheral nystagmus is suppressed by fixation", answer: true },
        { text: "Central nystagmus is not suppressed by fixation", answer: true },
        { text: "The head impulse test is abnormal in peripheral vestibular loss", answer: true },
        { text: "A normal head impulse test in acute vertigo with nystagmus suggests a central cause", answer: true },
        { text: "Romberg's test is positive only in cerebellar lesions", answer: false },
      ],
      explanation: "Vertigo:: Peripheral nystagmus is horizontal-torsional and suppressed by fixation. Romberg's test is positive in sensory or vestibular lesions; in cerebellar lesions the patient is unsteady even with eyes open."
    },
  ],
  sba: [
    {
      q: "During the caloric test, cold water in the right ear produces nystagmus whose fast phase is towards the",
      options: ["Right ear", "Left ear", "Upward", "Downward"],
      answer: 1,
      explanation: "Answer:: B. Left ear<br>COWS: cold opposite, warm same, named by the fast phase."
    },
    {
      q: "Hennebert sign is",
      options: ["Vertigo on loud sound", "A positive fistula test with an intact tympanic membrane", "Vertigo on turning the head", "Nystagmus during the caloric test"],
      answer: 1,
      explanation: "Answer:: B. A positive fistula test with an intact tympanic membrane<br>Seen in congenital syphilis and Meniere's disease. Vertigo on loud sound is Tullio phenomenon."
    },
    {
      q: "In the Fukuda stepping test, a patient with a peripheral vestibular lesion rotates towards",
      options: ["The normal side", "The side of the lesion", "The back", "No rotation occurs"],
      answer: 1,
      explanation: "Answer:: B. The side of the lesion<br>Rotation of more than about 30–45° over 50 steps suggests peripheral vestibular hypofunction on that side."
    },
    {
      q: "The treatment of posterior canal BPPV is",
      options: ["Betahistine", "Epley's manoeuvre", "Labyrinthectomy", "Intratympanic gentamicin"],
      answer: 1,
      explanation: "Answer:: B. Epley's manoeuvre<br>A repositioning manoeuvre moves the otoconia out of the posterior canal."
    },
  ]
},

"Balance tests": {
  disease: "Balance tests",
images: [
{src: "images/ft.jpg", caption:"Fistula Test" },
{ src: "images/cal1.jpg", caption:" Caloric reflex test " },
],
extraImages: [
{ section: "Investigations", position: "before", src: "images/bal3.jpg", caption:"Dix hallpike Manoeuvre" },
{ section: "Investigations", position: "after", src: "images/nys.jpg", caption:"Nystagmus" },
],
 investigations: [
"BALANCE TESTS::: A. Clinical (Subjective / Bedside) Tests:",
"Principle::: <b>Balance tests</b> assess the ability of the vestibular system, vision, proprioception and cerebellum to maintain posture and equilibrium. <b>Subjective tests</b> depend mainly on the patient's symptoms, sensation or ability to perform a task, whereas <b>objective tests</b> record eye movements, vestibular responses or postural sway using instruments. Clinical bedside tests are usually performed first, followed by specialized vestibular investigations when required.",
"1. Romberg's Test::: <b>Principle:</b> Tests the ability to maintain balance when visual input is removed. It mainly assesses proprioceptive and vestibular contributions to postural control.<br><b>Procedure:</b> Ask the patient to stand upright with feet together and arms by the sides. First observe with eyes open, then ask the patient to close the eyes. Stand close to prevent falling.<br><b>Interpretation:</b><br> 🔹<b>Negative Romberg:</b> Maintains balance with eyes open and closed.<br>🔹<b>Positive Romberg:</b> Maintains balance with eyes open but shows marked swaying or falls when the eyes are closed. Suggests impaired proprioception or vestibular function.<br>🔹<b>Important:</b> A patient with cerebellar ataxia may be unsteady even with eyes open. Romberg's test alone cannot differentiate vestibular from sensory impairment.<br><b>Clinical significance:</b> Useful in evaluating vestibular dysfunction and sensory ataxia.",
"2. Tandem Gait Test (Heel-to-Toe Walking)::: <b>Procedure:</b> Ask the patient to walk in a straight line, placing the heel of one foot directly in front of the toes of the other foot. Observe the ability to maintain balance.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> Walks in a straight line without significant swaying.<br>🔹<b>Abnormal:</b> Unable to maintain the straight line, steps sideways or loses balance. May indicate vestibular dysfunction, cerebellar disease or sensory impairment.<br><b>Clinical significance:</b> A simple bedside test for gait and dynamic balance.",
"3. Gait Test (Ordinary Walking)::: <b>Procedure:</b> Ask the patient to walk normally, turn around and return. Observe posture, walking direction, step length, speed, base of support and stability.<br><b>Interpretation:</b><br> 🔹<b>Normal gait:</b> Stable walking with coordinated movements.<br>🔹<b>Vestibular gait:</b> Unsteadiness, veering or deviation towards one side, particularly in acute unilateral vestibular dysfunction.<br>🔹<b>Cerebellar gait:</b> Broad-based, irregular and staggering gait with difficulty maintaining a straight line.<br>🔹<b>Sensory ataxic gait:</b> Stamping gait, often worse in darkness or with eyes closed.<br>🔹<b>Clinical significance:</b> Helps identify gait abnormalities and possible vestibular, cerebellar or sensory disorders.",
"4. Unterberger's Test (Fukuda Stepping Test)::: <b>Principle:</b> Evaluates postural stability and possible asymmetry of vestibulospinal function during stepping.<br><b>Procedure:</b> Ask the patient to stand with arms extended forward and eyes closed. The patient marches in place, lifting the knees approximately 45 degrees, for about 50–100 steps. Observe the direction and degree of rotation or displacement.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> Remains approximately in the same position without significant rotation.<br>🔹<b>Abnormal:</b> Rotates or deviates to one side, traditionally suggesting possible ipsilateral vestibular hypofunction.<br>🔹A rotation of approximately 30–45 degrees or more is often considered abnormal, depending on the protocol.<br><b>Clinical significance:</b> A bedside screening test for vestibular asymmetry. It has limited sensitivity and specificity and cannot reliably localize a vestibular lesion.",
"5. Past Pointing Test::: <b>Principle:</b> Evaluates coordination and vestibular influence on upper limb positioning.<br><b>Procedure:</b> Ask the patient to extend both arms forward and point the index fingers towards the examiner's stationary fingers. The patient then closes the eyes and repeatedly raises and lowers the arms or attempts to touch the same target.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> Accurately reaches the target without significant deviation.<br>🔹<b>Abnormal:</b> Consistent deviation or overshooting may suggest cerebellar or vestibular dysfunction, depending on the pattern and associated findings.<br><b>Clinical significance:</b> A simple bedside test of coordination; not a reliable standalone test for vestibular localization.",
"6. Spontaneous and Gaze-Evoked Nystagmus::: <b>Principle:</b> Involuntary rhythmic eye movements may indicate dysfunction of the vestibular or central nervous system.<br><b>Procedure:</b> Ask the patient to look straight ahead and then approximately 30 degrees to the right and left. Observe the eyes with or without Frenzel goggles. Note the direction, intensity and type of nystagmus.<br><b>Interpretation:</b><br> 🔹<b>Unidirectional horizontal-torsional nystagmus:</b> May occur in acute unilateral peripheral vestibular lesions. The fast phase usually beats away from the affected side.<br>🔹<b>Direction-changing gaze-evoked nystagmus:</b> Suggests a central lesion, particularly involving the cerebellum or brainstem.<br>🔹<b>Vertical or pure torsional spontaneous nystagmus:</b> Raises suspicion of central pathology.<br>🔹<b>Fixation suppression:</b> Peripheral vestibular nystagmus is usually reduced by visual fixation and becomes more apparent when fixation is removed using Frenzel goggles.<br><b>Clinical significance:</b> Important in differentiating peripheral from central vestibular disorders. Interpretation must consider the complete clinical examination.",
"7. Head Impulse Test (HIT / Bedside Head Thrust Test)::: <b>Principle:</b> Assesses the vestibulo-ocular reflex (VOR), which keeps the eyes fixed on a target during rapid head movement.<br><b>Procedure:</b> Ask the patient to look continuously at the examiner's nose. Hold the patient's head and make small, rapid, unpredictable rotations to the right or left (approximately 10–20 degrees). Observe the eyes during and after each movement.<br><b>Interpretation:</b><br> 🔹<b>Normal HIT:</b> Eyes remain fixed on the target during head movement, indicating an intact VOR.<br>🔹<b>Positive HIT:</b> Eyes move with the head and then make a rapid corrective saccade back to the target, suggesting reduced vestibular function on the side towards which the head was turned.<br><b>Clinical significance:</b> Useful in detecting unilateral or bilateral vestibular hypofunction. A normal bedside HIT does not exclude all vestibular disorders or stroke.",
"8. Dix-Hallpike Test::: <b>Principle:</b> Detects posterior semicircular canal benign paroxysmal positional vertigo (BPPV).<br><b>Procedure:</b> Sit the patient on the examination couch. Turn the head 45 degrees towards the test ear. Quickly lay the patient backwards with the head extended approximately 20–30 degrees below the horizontal. Observe the eyes for nystagmus and ask about vertigo. Repeat on the opposite side after symptoms settle.<br><b>Interpretation:</b><br> 🔹<b>Positive posterior canal test:</b> Reproduces vertigo with a characteristic transient, upbeating and torsional nystagmus. The upper poles of the eyes beat towards the dependent (affected) ear.<br>🔹<b>Typical latency:</b> A few seconds after positioning.<br>🔹<b>Duration:</b> Usually less than 1 minute in typical canalithiasis.<br>🔹<b>Negative test:</b> No characteristic positional nystagmus; however, BPPV is not completely excluded.<br>🔹<b>Important:</b> Persistent, pure downbeat or atypical positional nystagmus raises suspicion of central positional vertigo.<br><b>Clinical significance:</b> The principal bedside diagnostic test for posterior semicircular canal BPPV.",
"9. Supine Roll Test (Pagnini-McClure Test)::: <b>Principle:</b> Detects horizontal semicircular canal BPPV.<br><b>Procedure:</b> Place the patient supine with the head elevated approximately 30 degrees. Quickly turn the head approximately 90 degrees to one side and observe for horizontal nystagmus. Return to the midline, then repeat towards the opposite side.<br><b>Interpretation:</b><br> 🔹<b>Geotropic nystagmus:</b> Horizontal nystagmus beats towards the ground on both sides. The side producing stronger nystagmus is usually the affected side in typical horizontal canal canalithiasis.<br>🔹<b>Apogeotropic nystagmus:</b> Beats away from the ground on both sides. The affected side is usually the side with weaker nystagmus in typical horizontal canal cupulolithiasis or related variants.<br>🔹<b>Clinical significance:</b> Important for diagnosing horizontal canal BPPV and differentiating it from posterior canal BPPV.",
"10. Fistula Test (Hennebert's Sign)::: <b>Principle:</b> Detects an abnormal communication between the middle ear and inner ear, or abnormal pressure sensitivity of the labyrinth.<br><b>Procedure:</b> Place a pneumatic Siegle's speculum in the external auditory canal to create gentle positive and negative pressure. Observe the eyes and ask the patient about vertigo during pressure changes.<br><b>Interpretation:</b><br> 🔹<b>Positive fistula test:</b> Pressure changes produce vertigo and/or nystagmus, suggesting an abnormal labyrinthine response.<br>🔹<b>Negative fistula test:</b> No vertigo or nystagmus is produced.<br>🔹<b>Common associations:</b> Labyrinthine fistula due to cholesteatoma, particularly involving the lateral semicircular canal.<br>🔹<b>Other causes:</b> Superior semicircular canal dehiscence and other third-window disorders may also produce pressure-induced vestibular symptoms.<br>🔹<b>Important:</b> A negative test does not exclude labyrinthine fistula. The test should be performed gently and avoided if unsafe in the presence of acute ear pathology.<br><b>Clinical significance:</b> Particularly important in suspected cholesteatoma with labyrinthine involvement.",
"11. Caloric-Induced Bedside Test (Clinical Caloric Test)::: <b>Principle:</b> Temperature changes in the external auditory canal produce convection currents in the endolymph of the horizontal semicircular canal, stimulating the vestibular system.<br><b>Procedure:</b> The patient lies supine with the head elevated approximately 30 degrees. Warm or cold water (or air) is introduced into the external auditory canal. Observe the induced nystagmus and ask about vertigo. Formal quantitative testing is performed using video or electronystagmography.<br><b>Interpretation:</b><br> 🔹<b>Normal response:</b> Caloric stimulation produces nystagmus and often vertigo.<br>🔹<b>Reduced or absent response:</b> May suggest reduced vestibular function in the stimulated ear.<br>🔹<b>Direction of nystagmus:</b> Determined by the temperature of the stimulus (see Caloric Test under Objective Tests).<br><b>Clinical significance:</b> Evaluates the function of each horizontal semicircular canal separately at a very low frequency of stimulation.",
"12. Sharpened Romberg Test::: <b>Procedure:</b> Ask the patient to stand with one foot directly in front of the other (heel-to-toe position), first with eyes open and then closed. Stand nearby to prevent falling.<br><b>Interpretation:</b> 🔹<b>Normal:</b> Maintains the tandem stance without significant instability.<br>🔹<b>Abnormal:</b> Marked swaying or inability to maintain the position suggests impaired balance due to vestibular, proprioceptive or cerebellar dysfunction.<br><b>Clinical significance:</b> A more challenging version of the conventional Romberg test.",

"BALANCE TESTS::: B. Objective (Instrumental) Tests:",
"Principle::: <b>Objective vestibular tests</b> use instruments to record eye movements, vestibular reflexes or postural responses. They help identify the side, site and pattern of vestibular dysfunction. They are particularly useful when bedside examination is inconclusive or when quantitative assessment is required.",
"1. Caloric Test (Bithermal Caloric Test)::: <b>Principle:</b> Evaluates the function of each horizontal semicircular canal separately by stimulating the vestibular system with warm and cold water or air. It assesses the low-frequency vestibulo-ocular reflex.<br><b>Procedure:</b> The patient lies supine with the head elevated approximately 30 degrees. Each ear is stimulated separately with warm and cold irrigation.<br>🔹<b>Warm water:</b> 44°C.<br>🔹<b>Cold water:</b> 30°C.<br>🔹<b>Air caloric:</b> Commonly 50°C warm and 24°C cold, according to the laboratory protocol.<br>Eye movements are recorded using VNG or ENG, and the maximum slow-phase velocity of nystagmus is measured.<br><b>Interpretation (COWS Rule):</b><br> 🔹<b>Cold:</b> Fast phase of nystagmus beats to the Opposite ear.<br>🔹<b>Warm:</b> Fast phase of nystagmus beats to the Same ear.<br>🔹<b>Unilateral weakness (Canal Paresis):</b> Reduced response from one ear compared with the other, commonly considered significant when it exceeds 25%, depending on laboratory norms.<br>🔹<b>Directional preponderance:</b> Nystagmus is stronger in one beating direction, but this does not necessarily identify the side of the lesion.<br>🔹<b>Bilateral weakness:</b> Reduced or absent responses from both ears, suggesting bilateral vestibular hypofunction; confirm with appropriate laboratory criteria and other tests.<br><b>Clinical significance:</b> Important for identifying unilateral or bilateral horizontal canal vestibular hypofunction.",
"2. Videonystagmography (VNG) / Electronystagmography (ENG)::: <b>Principle:</b> Records and analyses eye movements, particularly nystagmus, to assess vestibular function.<br><b>Procedure:</b> 🔹<b>VNG:</b> Infrared video goggles record eye movements without requiring electrodes.<br>🔹<b>ENG:</b> Electrodes placed around the eyes detect changes in the corneo-retinal electrical potential during eye movements.<br>🔹The test battery commonly includes spontaneous nystagmus, gaze testing, saccades, smooth pursuit, positional testing and caloric testing.<br><b>Interpretation:</b><br> 🔹<b>Spontaneous nystagmus:</b> May indicate vestibular imbalance.<br>🔹<b>Abnormal gaze testing:</b> Direction-changing gaze-evoked nystagmus may suggest central pathology.<br>🔹<b>Abnormal saccades or smooth pursuit:</b> May indicate central ocular motor dysfunction, although age, attention and medication can affect results.<br>🔹<b>Caloric asymmetry:</b> May indicate unilateral peripheral vestibular hypofunction.<br><b>Clinical significance:</b> Commonly used in the evaluation of vertigo, dizziness, vestibular neuritis and other vestibular disorders.",
"3. Video Head Impulse Test (vHIT)::: <b>Principle:</b> Objectively measures the vestibulo-ocular reflex (VOR) during rapid, high-acceleration head movements.<br><b>Procedure:</b> The patient wears lightweight goggles containing a high-speed video camera and motion sensor. The patient looks at a fixed target while the examiner delivers small, rapid and unpredictable head impulses in different directions. The device records head and eye velocities.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> VOR gain is generally close to 1.0, with no significant corrective saccades.<br>🔹<b>Abnormal:</b> Reduced VOR gain with corrective saccades suggests vestibular hypofunction in the stimulated canal.<br>🔹<b>Overt saccades:</b> Occur after the head movement.<br>🔹<b>Covert saccades:</b> Occur during the head movement.<br>🔹<b>Clinical significance:</b> Assesses all six semicircular canals and is useful in detecting unilateral and bilateral vestibular hypofunction.",
"4. Vestibular Evoked Myogenic Potentials (VEMP)::: <b>Principle:</b> Assesses otolith organ function through sound- or vibration-evoked muscle responses.<br><b>Types:</b> 🔹<b>cVEMP (Cervical VEMP):</b> Mainly assesses the saccule and inferior vestibular nerve pathway through the sternocleidomastoid (SCM) muscle.<br>🔹<b>oVEMP (Ocular VEMP):</b> Mainly assesses the utricle and superior vestibular nerve pathway through extraocular muscle responses.<br><b>Procedure:</b> 🔹<b>cVEMP:</b> The patient turns the head away from the stimulated ear to activate the SCM muscle. Electrodes are placed over the SCM and other reference sites. Loud clicks or tone bursts are delivered through earphones.<br>🔹<b>oVEMP:</b> The patient looks upward while electrodes are placed below the eyes. Sound or vibration stimuli are delivered and the response is recorded.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> Reproducible muscle responses with appropriate amplitude and latency.<br>🔹<b>Absent or reduced response:</b> May suggest dysfunction of the corresponding otolith organ or vestibular nerve pathway. Age and inadequate muscle activation can affect the result.<br>🔹<b>Enhanced response or reduced threshold:</b> May occur in superior semicircular canal dehiscence and other third-window disorders.<br>🔹<b>Clinical significance:</b> Useful for evaluating otolith function, superior semicircular canal dehiscence and selected vestibular nerve lesions.",
"5. Rotational Chair Test::: <b>Principle:</b> Evaluates the vestibulo-ocular reflex by rotating the patient in a motorized chair and recording eye movements.<br><b>Procedure:</b> The patient sits in a rotating chair inside a dark room, usually wearing VNG goggles. The chair rotates at controlled frequencies and velocities. Eye movements are recorded during and after rotation.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> Appropriate VOR gain, phase and symmetry.<br>🔹<b>Reduced gain:</b> Suggests vestibular hypofunction.<br>🔹<b>Increased phase lead:</b> May indicate impaired vestibular function.<br>🔹<b>Asymmetrical response:</b> May suggest unilateral vestibular dysfunction.<br>🔹<b>Clinical significance:</b> Particularly useful in suspected bilateral vestibular loss and when caloric results are inconclusive. Assesses both labyrinths simultaneously.",
"6. Computerized Dynamic Posturography (CDP)::: <b>Principle:</b> Evaluates the ability to maintain balance by measuring postural sway under different sensory conditions.<br><b>Procedure:</b> The patient stands on a force-sensitive platform, sometimes surrounded by a movable visual screen. The platform and visual surroundings are altered under controlled conditions while the patient tries to maintain balance. The system records body sway and postural responses.<br><b>Interpretation:</b><br> 🔹<b>Normal:</b> Maintains balance by appropriately using visual, vestibular and somatosensory inputs.<br>🔹<b>Abnormal:</b> Excessive sway or loss of balance under specific conditions indicates difficulty using or integrating one or more sensory inputs.<br>🔹<b>Vestibular pattern:</b> Difficulty maintaining balance when visual and somatosensory information is unreliable may suggest vestibular dependence or dysfunction.<br><b>Clinical significance:</b> Evaluates functional balance and sensory integration; useful in vestibular rehabilitation and fall-risk assessment. It does not independently localize a vestibular lesion.",
"7. Subjective Visual Vertical (SVV) Test::: <b>Principle:</b> Assesses the ability of the vestibular system, particularly the otolith organs, to perceive the true vertical direction.<br><b>Procedure:</b> The patient views a luminous line or bar in a dark environment and adjusts it until it appears vertical. The test may be performed using a computerized device or a simple bucket method.<br><b>Interpretation:</b> 🔹<b>Normal:</b> Correctly aligns the line close to the true vertical.<br>🔹<b>Abnormal:</b> Consistent deviation from true vertical may suggest utricular or central graviceptive pathway dysfunction.<br>🔹<b>Clinical significance:</b> Useful in evaluating utricular dysfunction and selected peripheral or central vestibular disorders.",
"8. Vestibular Autorotation Test (VAT)::: <b>Principle:</b> Evaluates the vestibulo-ocular reflex during voluntary head movements over a range of frequencies.<br><b>Procedure:</b> The patient wears eye movement recording equipment and follows a fixed visual target while moving the head rhythmically from side to side or up and down at different frequencies.<br><b>Interpretation:</b> 🔹<b>Normal:</b> Appropriate VOR gain and phase during head movements.<br>🔹<b>Abnormal:</b> Reduced gain or abnormal phase may indicate impaired vestibular function.<br><b>Clinical significance:</b> An additional vestibular assessment method; less commonly used than vHIT, caloric testing and rotational chair testing.",
"9. Posturography (Static and Dynamic Balance Assessment)::: <b>Principle:</b> Quantifies body sway and the ability to maintain postural stability.<br><b>Procedure:</b> The patient stands on a force platform that records changes in the centre of pressure during standing. Testing may be performed with eyes open, eyes closed or on an unstable surface.<br><b>Interpretation:</b> 🔹<b>Normal:</b> Minimal postural sway and stable centre of pressure.<br>🔹<b>Abnormal:</b> Increased sway or unstable posture suggests impaired balance control.<br><b>Clinical significance:</b> Useful for documenting balance impairment, monitoring rehabilitation and assessing fall risk.",
"10. Brainstem and Central Vestibular Assessment::: <b>Principle:</b> Evaluates central pathways responsible for vestibular reflexes and eye movement control.<br><b>Tests:</b> 🔹<b>Ocular motor testing:</b> Saccades, smooth pursuit and gaze-evoked nystagmus.<br>🔹<b>VOR testing:</b> Assessment of vestibulo-ocular reflex abnormalities.<br>🔹<b>Neurological examination:</b> Assessment of cerebellar function, coordination, gait and cranial nerves.<br><b>Interpretation:</b> Abnormal saccades, direction-changing gaze-evoked nystagmus, impaired smooth pursuit, skew deviation or severe truncal ataxia may suggest central vestibular pathology.<br><b>Clinical significance:</b> Helps identify possible brainstem or cerebellar disorders. Central pathology may require neurological evaluation and neuroimaging.",
"Summary of Common Vestibular Tests::: 🔹<b>Romberg's test:</b> Assesses postural stability with eyes open and closed.<br>🔹<b>Tandem gait:</b> Assesses dynamic balance.<br>🔹<b>Unterberger test:</b> Screens for asymmetry during stepping.<br>🔹<b>Head impulse test:</b> Assesses the vestibulo-ocular reflex.<br>🔹<b>Dix-Hallpike test:</b> Diagnoses posterior canal BPPV.<br>🔹<b>Supine roll test:</b> Diagnoses horizontal canal BPPV.<br>🔹<b>Fistula test:</b> Detects pressure-induced labyrinthine responses.<br>🔹<b>VNG / ENG:</b> Records and analyses eye movements.<br>🔹<b>Caloric test:</b> Assesses low-frequency function of each horizontal semicircular canal separately.<br>🔹<b>vHIT:</b> Assesses high-frequency VOR function of all six semicircular canals.<br>🔹<b>VEMP:</b> Assesses saccular and utricular pathways.<br>🔹<b>Rotational chair:</b> Assesses bilateral vestibular function.<br>🔹<b>CDP:</b> Assesses sensory integration and functional postural balance."
],
},

"Meniere's Disease": {
disease:"Meniere's Disease",
image: "images/meni.jpg",
  imageCaption: "Menier's disease",
extraImages: [
 { section: "Treatment", position: "before", src: "images/meni1.jpg", caption: "Audiogram in Meniers disease" }
],
definition:"A chronic inner ear disorder characterized by recurrent spontaneous episodes of vertigo, fluctuating sensorineural hearing loss, tinnitus and aural fullness due to distension of the membranous labyrinth. Diagnosis is based on clinical criteria after excluding other causes.",
epidemiology:[
"Usually affects adults between 40-60 years.",
"Incidence is approximately 10-20 per 100,000 population/year.",
"Initially unilateral in most patients; bilateral involvement develops in about 15-40% over time."
],
anatomy:"Inner Ear:::<br>Vestibular Labyrinth:: Semicircular canals, utricle and saccule maintain balance.<br>Cochlea:: Responsible for hearing.<br>Endolymph:: Excess accumulation causes endolymphatic hydrops, distending the membranous labyrinth and producing cochleovestibular symptoms.",
type:[
"American  Academy of Otolaryngology—Head and Neck Surgery  (AAOHNS) classified the diagnosis of Ménière’s disease as  follows:",
" Certain:: confirmed by histopathology.",
" Definite:: two or more definitive spontaneous episodes  of vertigo lasting 20 min or longer.",
" Probable:: one definitive episode of vertigo.",
" Possible:: episodic vertigo of without documented hearing loss (vestibular variant)",
],
variants:[
"Cochlear Hydrops:: Fluctuating cochlear symptoms without vertigo.",
"Vestibular Hydrops:: Recurrent episodic vertigo with preserved cochlear function.",
"Drop Attacks (Tumarkin's Otolithic Crisis):: Sudden falls without loss of consciousness due to otolithic dysfunction.",
"Lermoyez Syndrome:: Hearing worsens before vertigo and improves after the attack."
],
stages:[
"Early::: Recurrent vertigo with fluctuating hearing loss; hearing may return to near normal between attacks.",
"Intermediate::: More frequent attacks with progressive sensorineural hearing loss and persistent tinnitus.",
"Late::: Vertigo becomes less frequent, but permanent hearing loss and imbalance predominate."
],
causes:[
"Idiopathic (most common).",
"Endolymphatic hydrops.",
"Genetic predisposition.",
"Autoimmune inner ear disease.",
"Previous viral inner ear insult.",
"Migraine association.",
"Allergy and impaired endolymph absorption are possible contributing factors."
],
pathology:[
"Endolymphatic Hydrops::: Excess endolymph causes distension of the membranous labyrinth.",
"FLOW_ARROW",
"Rupture of Membranous Labyrinth::: Mixing of endolymph and perilymph leads to acute vestibular and cochlear dysfunction.",
"FLOW_ARROW",
"Permanent cochlear and vestibular damage::: during Repeated attacks"
],
symptoms:[
"Vertigo:: recurrent spontaneous episodic, lasting 20 minutes to 12 hours.",
" Sensorineural hearing loss:: fluctuating unilateral (initially low frequencies).",
"Tinnitus:: Usually low-pitched roaring or buzzing.",
"Aural fullness:: or ear pressure.",
"Nausea and vomiting:: during vertigo attacks.",
"Hearing deterioration:: progressive with recurrent attacks.",
"Drop attacks (Tumarkin crisis):: in some patients."
],
signs:[
"Otoscopic examination:: usually normal",
"Tuning fork tests:: sensorineural hearing loss <b>(Rinne positive)</b>, Absolute bone conduction <b>(ABC) test is  reduced</b> in the affected ear and <b>Weber is lateralized to the  better ear</b>.",
"Nystagmus:: horizontal or horizontal-rotatory during acute attack.",
"Impaired balance:: during episodes."
],
investigations:[
"Common tests:::",
"Pure Tone Audiometry:: Fluctuating low-frequency sensorineural hearing loss; later flat SNHL.",
"Speech Audiometry:: Reduced speech discrimination.",
"Tympanometry:: Usually normal (Type A).",
"Caloric Test:: It shows reduced response on the affected side in 75% of cases.",
"Glycerol Test:: Glycerol is a dehydrating agent. When given orally, it reduces endolymph pressure and  thus causes an improvement in hearing. Patient is given glycerol (1.5 mL/kg)",
"Advance tests:::",
"MRI Internal Auditory Meatus with gadolinium:: Excludes vestibular schwannoma and other retrocochlear lesions.",
"Videonystagmography (VNG)/Caloric Test:: May show unilateral vestibular hypofunction.",
"Electrocochleography (ECoG):: May support endolymphatic hydrops.",
"Vestibular Evoked Myogenic Potential (VEMP):: May demonstrate saccular dysfunction when indicated."
],
treatment:{
conservative:[
"Acute attack:::",
"Reassurance & bed rest:: psychological support.",
"Adequate hydration and regular sleep::",
"Vasodilator:: Carbogen (5% CO2 with 95% O2).",
"Vestibular sedative:: to relieve vertigo & vomiting. <br>🔹Promethazine  theoclate,<br> 🔹Prochlorperazine,<br>🔹Diazepam (short-term only).",
"Chronic attack:::",
"Low-salt diet::",
"Avoid excess caffeine, alcohol and nicotine::",
"Vestibular sedative:: promethazine, prochlorperazine,",
"Diuretics:: in selected patients.",
"Intratympanic corticosteroid:: injectable steroid.",
"Elimination of allergen:: Sometimes allergen is responsible for such attacks.",
"Intratympanic gentamicin:: for refractory vertigo with careful hearing consideration.",
"Vestibular rehabilitation:: for persistent imbalance."
],
surgical:[
"Conservative procedure:::",
"Endolymphatic sac decompression.",
"Endolymphatic shunt operation.",
"Vestibular nerve section.",
"Sacculotomy (Fick’s operation)",
"Ultrasonic destruction of vestibular labyrinth. Cochlear function is preserved.",
"Destructive Procedures:::", 
"Labyrinthectomy.",
"Intermittent low pressure pulse therapy (Meniett Device)::: myringotomy and insert a ventilation  tube",
]
},
advice:[
"Restrict dietary sodium.",
"Avoid driving or operating machinery during and immediately after vertigo attacks.",
"Take medicines regularly as prescribed.",
"Avoid known personal triggers if identified.",
"Use hearing protection from excessive noise.",
"Regular audiological follow-up."
],
complications:[
"Hearing::: Progressive permanent sensorineural hearing loss.",
"Vestibular::: Chronic imbalance and increased risk of falls.",
"Quality of Life::: Anxiety, depression and reduced daily functioning.",
"Bilateral disease may develop over time."
],
differentialDiagnosis:[
"Vestibular migraine.",
"Benign paroxysmal positional vertigo (BPPV).",
"Vestibular neuritis.",
"Labyrinthitis.",
"Vestibular schwannoma.",
"Autoimmune inner ear disease.",
"Superior semicircular canal dehiscence syndrome.",
"Perilymph fistula.",
"Transient ischemic attack involving posterior circulation."
],
vivaQuestions:[
"Define Meniere's disease.",
"What is endolymphatic hydrops?",
"What is the classical symptom triad of Meniere's disease?",
"How long does a typical vertigo attack last?",
"What type of hearing loss occurs in early Meniere's disease?",
"What investigation is most important to assess hearing?",
"Why is MRI performed in Meniere's disease?",
"What is the role of betahistine?",
"Name the intratympanic drugs used in refractory Meniere's disease.",
"Name three surgical operations for Meniere's disease."
],
seq: [
`A 45-year-old woman presents with recurrent attacks of severe vertigo lasting for hours, associated with tinnitus, a feeling of fullness and hearing loss in the right ear. Between attacks she has no vertigo.
a) What is your diagnosis?
b) Write down the pathology of this disease.
c) Write down the investigations of this patient.
d) Write down the management.`
],

saq: [
`Ménière's disease:
a) Write down the classical triad of symptoms.
b) Name 3 drugs used in the acute attack.
c) Name 3 surgical treatments of intractable cases.`
],

mcq: [
  {
    q: "Ménière's disease",
    options: [
      { text: "Is due to endolymphatic hydrops", answer: true },
      { text: "Presents with episodic vertigo", answer: true },
      { text: "Hearing loss is sensorineural and fluctuating", answer: true },
      { text: "Tinnitus is absent", answer: false },
      { text: "Betahistine is used in treatment", answer: true }
    ],
    explanation: "Ménière's disease:: triad of vertigo, tinnitus and fluctuating SNHL with aural fullness."
  }
],

sba: [
  {
    q: "A 45-year-old woman has episodic vertigo lasting hours, tinnitus and fluctuating hearing loss. The underlying pathology is:",
    options: ["Endolymphatic hydrops", "Perilymph fistula", "Otic capsule bony overgrowth", "Vestibular nerve tumour"],
    answer: 0,
    explanation: "Answer:: A. Endolymphatic hydrops<br>Diagnosis is Ménière's disease."
  }
],
},

"Otosclerosis": {
  disease: "Otosclerosis (Otospongiosis)",
  definition: "A disease of the otic capsule in which new vascular spongy bone formation causes ankylosis (fixation) of the stapes footplate, resulting in progressive conductive hearing loss. It usually begins in one ear but may eventually involve both.",
  image: "images/otos.jpg",
  imageCaption: "Otosclerosis",
  extraImages: [
  { section: "Investigations", position: "before", src: "images/swartz.jpg", caption: "Swartz sign" },
  { section: "Treatment", position: "after", src: "images/steps.jpeg", caption: "Stapedectomy" },
  { section: "Treatment", position: "before", src: "images/car.jpg", caption: "Carhart's notch" }
],
  epidemiology: [
    "Family history of deafness present in about 50% of cases",
    "Females affected twice as often as males",
    "Usual age of onset 20–30 years",
    "May be initiated or aggravated by pregnancy, though never caused by it"
  ],
  anatomy: "Arises in the enchondral layer of the otic capsule (bony labyrinth), where islands of unossified cartilage persist and later give rise to otosclerotic foci; the endosteal layer lines the bony labyrinth and the periosteal layer covers it.",
  type: [
    "Stapedial otosclerosis::: causes stapes footplate fixation, resulting in conductive hearing loss",
    "Cochlear otosclerosis::: involves the round window region; may cause sensorineural hearing loss from release of toxic material into the inner ear fluid",
    "Histological otosclerosis::: remains asymptomatic, causing neither conductive nor sensorineural loss — detected only at postmortem"
  ],
  stages: [
    "Early / spongiotic phase::: osteolytic bone resorption with a spongy appearance and increased vascularity, seen as a pinkish blush through the tympanic membrane (Schwartze's sign); active and rapidly progressive",
    "Late / sclerotic phase::: dense sclerotic bone forms over the resorbed areas, appearing chalky white, grey, or yellow"
  ],
  causes: [
    "Exact cause unknown",
    "Metabolic and endocrinal disorders, menopause",
    "Focal infection or viral infection (e.g. measles)",
    "Trauma/accident"
  ],
  symptoms: [
    "Hearing loss:: Progressive, painless often bilateral (about 80%)",
    "Paracusis willisii:: hears better in noisy surroundings than in quiet ones",
    "Tinnitus:: more common in cochlear otosclerosis and active disease",
    "Vertigo and dizziness:: (uncommon)",
    "Speech:: Soft, monotonous, well-modulated "
  ],
  signs: [
    "Tympanic membrane usually normal in appearance and mobile",
    "Schwartze's sign:: — reddish blush visible through the tympanic membrane in about 10% of patients, indicating an active vascular focus"
  ],
  investigations: [
    "Tuning fork tests::: Rinne negative (BC > AC) — first for 256 Hz, then 512 Hz, and later 1024 Hz as fixation progresses; Weber lateralises to the ear with greater conductive loss",
    "Absolute bone conduction (ABC) test::: usually normal; reduced in cochlear otosclerosis with sensorineural involvement",
    "Pure tone audiometry::: greater air conduction loss at lower frequencies; a dip in the bone conduction curve at 2000 Hz (Carhart's notch) is characteristic",
    "Speech audiometry::: normal discrimination score unless cochlear involvement is present"
  ],
  differentialDiagnosis: [
    "Serous otitis media",
    "Adhesive otitis media",
    "Tympanosclerosis",
    "Attic fixation of the head of the malleus",
    "Ossicular discontinuity or congenital stapes fixation"
  ],
  treatment: {
  conservative: [
    "Hearing aid::: For patients unwilling or unfit for surgery",
    "Sodium fluoride::: May slow progression in active cochlear otosclerosis; evidence is limited",
    "Bisphosphonates::: May be considered in selected patients with progressive cochlear otosclerosis; evidence remains limited"
  ],
  surgical: [
    "Definitive::<br>🔹Stapedotomy<br>🔹Stapedectomy"
  ]
},
  complications: [
    "Tympanic membrane perforation",
    "Chorda tympani injury with taste disturbance",
    "Incus dislocation",
    "Facial nerve injury",
    "Vertigo",
    "Perilymph fistula or granuloma, occasionally with benign paroxysmal positional vertigo",
    "Persistent conductive or sensorineural hearing loss",
    "Dead ear (about 2%)"
  ],
    prognosis:[ "Prognosis::: about 90% of patients show good hearing improvement after stapedectomy.<br>Patient selection::: air conduction threshold ≥30 dB, air-bone gap ≥15 dB, Rinne negative at 256/512 Hz, speech discrimination ≥60%.<br>Contraindications to surgery::: only hearing ear, associated Ménière's disease, young children with recurrent eustachian tube dysfunction, high occupational noise/pressure exposure (divers, pilots, athletes), otitis externa or TM perforation (relative), pregnancy."   
  ],
  advice: [
    "Vertigo may occur for a few days after surgery — avoid sudden movements",
    "Do not lie on the operated ear or blow the nose; cough or sneeze with the mouth open",
    "Avoid heavy lifting for at least 2 weeks and keep water out of the ear for 2 months",
    "Hearing improves gradually — attend follow-up as advised"
  ],
  vivaQuestions: [
    "Define otosclerosis.",
    "What are the histological stages of otosclerosis?",
    "What is Schwartze's sign?",
    "What is Carhart's notch?",
    "Classify the types of otosclerosis.",
    "What is the surgical treatment of otosclerosis?",
    "What are the contraindications to stapes surgery?",
    "What are the complications of stapedectomy?"
  ],
seq: [
`A 28-year-old woman presents with progressive bilateral hearing loss and tinnitus for 3 years. She hears better in a noisy place. Her tympanic membranes are normal and Rinne's test is negative on both sides.
a) What is your diagnosis?
b) Write down the types of this disease.
c) Write down the investigations of this patient.
d) Write down the management.`
],

saq: [
`Otosclerosis:
a) What is paracusis willisii?
b) What is Carhart's notch?
c) Name the surgical treatments of otosclerosis.`
],

mcq: [
  {
    q: "Otosclerosis",
    options: [
      { text: "Is more common in females", answer: true },
      { text: "Presents with conductive hearing loss", answer: true },
      { text: "Carhart's notch is seen at 2000 Hz", answer: true },
      { text: "Tympanic membrane is usually abnormal", answer: false },
      { text: "Hearing aid is of no help", answer: false }
    ],
    explanation: "Otosclerosis:: normal tympanic membrane, negative Rinne. Treatment is stapedectomy or hearing aid."
  }
],

sba: [
  {
    q: "Hearing better in noisy surroundings (paracusis willisii) is characteristic of:",
    options: ["Otosclerosis", "Ménière's disease", "Presbycusis", "Acoustic neuroma"],
    answer: 0,
    explanation: "Answer:: A. Otosclerosis<br>Conductive loss with normal tympanic membrane."
  }
],
practicalTreatment:
`Rx
# Cap Giloba 60 mg
  ১+০+১ - ১ মাস 
# Tab Cinaron plus
১+০+১ - ১ মাস

Advice: 
  # সম্ভব হলে হিয়ারিং এইড ব্যবহার করে দেখতে পারেন`,

},
});
window.entDiseaseContent = entDiseaseContent;
