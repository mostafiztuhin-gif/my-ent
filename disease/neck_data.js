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
entData.Neck = [
  { chapter: "Neck Masses & Swellings", diseases: ["Anatomy of Thyroid", "Goitre", "Thyroid Neoplasms", "Thyroglossal Cyst & Fistula", "Branchial Cyst & Fistula", "Cystic Hygroma"] }
];
window.entData = entData;

var entCatMeta = window.entCatMeta || {};
entCatMeta.Neck = { sub: "1 chapter" };
window.entCatMeta = entCatMeta;

var entDiseaseContent = window.entDiseaseContent || {};
Object.assign(entDiseaseContent, {

// disease content//

"Anatomy of Thyroid":{
disease:"Anatomy of Thyroid",
images: [
{ src: "images/ta3.jpg", caption: "Thyroid & Parathyroid gland" },
{ src: "images/ta.jpg", caption: "Anatomical structures & level" },
{ src: "images/ta1.jpg", caption: "Blood & nerve supply" },
{ src: "images/ta2.jpg", caption: "Blood, nerve supply & lymph nodes" }
],
extraImages: [
{ section: "Anatomy / Physiology", position: "after", src: "images/ta4.jpg", caption:"Thyroid & Parathyroid gland" },
],
anatomy:[
"Embryology of Thyroid::: 🔹The thyroid gland develops from an endodermal thickening at the <b>foramen caecum</b> on the floor of the primitive pharynx.<br>🔹It descends in the neck through the thyroglossal duct.<br>🔹It reaches its final position in front of the trachea by the <b>7th week of intrauterine life</b>.",
"Ectopic Thyroid::: <b>1. Lingual thyroid:</b> Located at the base of the tongue near the foramen caecum.<br><b>2. Median thyroid (thyroglossal ectopic):</b> Located in the neck along the thyroglossal tract.",
"Position of Thyroid::: 🔹Located in the lower anterior neck.<br>🔹Lies opposite the <b>C5–T1 vertebrae</b>.<br>🔹The isthmus usually lies opposite the <b>2nd–4th tracheal rings</b>; the slide also describes it at the 4th–5th rings.",
"Size and Shape::: 🔹Butterfly-shaped gland.<br>🔹Average adult weight: approximately <b>25 g</b>.<br>🔹Consists of two lateral lobes connected by an isthmus.",
"Capsules of Thyroid::: 🔹<b>True capsule:</b> Fibrous capsule closely investing the gland.<br>🔹<b>False capsule:</b> Derived from the pretracheal fascia.<br>🔹<b>Ligament of Berry:</b> A thickening of the false capsule connecting the posterior border of the thyroid lobe to the cricoid cartilage.",
"Structures of Thyroid Gland::: <b>1. Right lobe</b><br><b>2. Left lobe</b><br><b>3. Isthmus:</b> Connects the two lateral lobes and usually lies in front of the 2nd–4th tracheal rings.<br><b>4. Pyramidal lobe:</b> An inconstant upward projection from the isthmus or adjacent lobe, representing a remnant of the thyroglossal duct.",
"Blood Supply — Arteries::: 🔹<b>Superior thyroid artery:</b> From the external carotid artery.<br>🔹<b>Inferior thyroid artery:</b> From the thyrocervical trunk.<br>🔹<b>Thyroid ima artery:</b> Occasionally present; may arise from the brachiocephalic trunk.<br>🔹<b>Accessory arterial supply:</b> May arise from tracheal and oesophageal arteries.",
"Blood Supply — Veins::: 🔹<b>Superior thyroid veins:</b> Drain into the internal jugular vein and sometimes the common facial vein.<br>🔹<b>Middle thyroid veins:</b> Drain into the internal jugular vein.<br>🔹<b>Inferior thyroid veins:</b> Drain into the brachiocephalic veins.<br>🔹An occasional fourth thyroid vein may arise between the middle and inferior thyroid veins and drain into the internal jugular vein.",
"Nerve Supply::: <b>Sympathetic supply:</b><br>🔹From the cervical sympathetic ganglia: superior, middle and inferior cervical (cervicothoracic/stellate) ganglia.<br>🔹Mainly vasomotor; regulates blood flow to the gland.<br><b>Parasympathetic supply:</b><br>🔹From vagal branches, described in the slide through the external and recurrent laryngeal nerves.",
"Lymphatic Drainage::: <b>Upper part:</b> Drains to prelaryngeal lymph nodes and then upper deep cervical lymph nodes.<br><b>Lower part:</b> Drains to pretracheal and paratracheal lymph nodes, then lower deep cervical lymph nodes.",
"Parenchyma — Histology::: 🔹The functional unit is the <b>lobule</b>, formed by approximately 20–60 follicles.<br>🔹Thyroid follicles are filled with colloid, mainly composed of thyroglobulin.<br>🔹<b>Follicular cells:</b> Secrete T3 and T4.<br>🔹<b>Parafollicular (C) cells:</b> Secrete calcitonin, which inhibits bone resorption and helps reduce blood calcium.",
"Thyroid Hormone Formation — Iodide Trapping::: Iodide is actively transported from the blood into thyroid follicular cells through the <b>Na⁺/I⁻ symporter (NIS)</b>.",
"Thyroid Hormone Formation — Oxidation::: Iodide is oxidized to iodine by <b>thyroid peroxidase (TPO)</b> at the apical membrane of follicular cells.",
"Thyroid Hormone Formation — Iodination (Organification)::: Iodine binds to tyrosine residues of thyroglobulin to form:<br>🔹<b>MIT:</b> Monoiodotyrosine.<br>🔹<b>DIT:</b> Diiodotyrosine.",
"Thyroid Hormone Formation — Coupling Reaction::: 🔹MIT + DIT → <b>T3</b> (Triiodothyronine).<br>🔹DIT + DIT → <b>T4</b> (Thyroxine).",
"Thyroid Hormone Formation — Storage::: Iodinated thyroglobulin containing MIT, DIT, T3 and T4 is stored in the colloid inside thyroid follicles.",
"Thyroid Hormone Formation — Release::: 🔹TSH stimulation causes endocytosis of iodinated thyroglobulin.<br>🔹Proteolysis releases T3 and T4 from thyroglobulin.<br>🔹T3 and T4 are then released into the bloodstream.",
"Metabolism of T3 and T4 — Secretion::: 🔹The thyroid gland secretes approximately <b>90% T4 and 10% T3</b>.<br>🔹T3 is biologically more active than T4.",
"Metabolism of T3 and T4 — Transport::: 🔹In blood, thyroid hormones are mainly bound to plasma proteins, particularly <b>thyroxine-binding globulin (TBG)</b>.<br>🔹Only the free fraction is biologically active.",
"Metabolism of T3 and T4 — Peripheral Conversion::: 🔹T4 is converted into active T3 in peripheral tissues, including the liver, kidney and muscle.<br>🔹T4 may also be converted into inactive reverse T3 (rT3).<br>🔹Thyroid hormones regulate metabolism, growth and development in target tissues.",
"Metabolism of T3 and T4 — Excretion::: 🔹Thyroid hormones undergo deiodination and hepatic conjugation, including glucuronidation and sulfation.<br>🔹Metabolites are excreted through bile into the intestine and through urine.<br>🔹Enterohepatic circulation may occur.",
"Colloid and Thyroglobulin::: <b>Colloid:</b> Gel-like material inside thyroid follicles, mainly composed of thyroglobulin.<br><b>Thyroglobulin:</b><br>🔹A large glycoprotein produced by thyroid follicular cells.<br>🔹Stored in the colloid of thyroid follicles.<br>🔹Provides tyrosine residues for iodination.<br>🔹Stores MIT, DIT, T3 and T4 in iodinated form.",
"Important Facts about Thyroid Hormones::: 🔹T4 accounts for approximately 90% of thyroid hormone secretion and is converted into active T3 in peripheral tissues.<br>🔹Thyroid peroxidase (TPO) is essential for oxidation, organification and coupling reactions.<br>🔹The adult daily iodine requirement is approximately <b>150 µg</b>.<br>🔹Both iodine deficiency and excessive iodine intake may impair thyroid function.",
"Functions of Thyroid Hormones::: <b>Metabolism:</b> Increase basal metabolic rate and heat production.<br><b>Carbohydrate metabolism:</b> Increase glucose absorption and utilization.<br><b>Protein metabolism:</b> Stimulate protein synthesis; excess thyroid hormone may increase protein breakdown.<br><b>Fat metabolism:</b> Increase lipolysis and cholesterol utilization.",
"Functions of Thyroid Hormones::: <b>Growth and development:</b> Essential for normal growth, bone maturation and brain development, particularly in children.<br><b>Cardiovascular system:</b> Increase heart rate, cardiac output and blood flow.<br><b>Nervous system:</b> Maintain alertness, reflexes and mood.",
"Parathyroid Glands — Anatomy::: <b>Number:</b> Usually four small, oval glands: two superior and two inferior parathyroid glands.<br><b>Position:</b><br>🔹Superior parathyroids: Usually on the posterior surface of the thyroid gland.<br>🔹Inferior parathyroids: Usually near the posterior surface of the lower thyroid pole; their position is more variable.<br><b>Size:</b> Approximately 6 × 4 × 2 mm.<br><b>Weight:</b> Approximately 30–40 mg each.<br><b>Histology:</b> Chief cells secrete parathyroid hormone (PTH); oxyphil cell function is not fully established.",
"Parathyroid Glands — Blood Supply and Function::: <b>Blood supply:</b><br>🔹Mainly from the inferior thyroid artery.<br>🔹Additional supply may come from branches of the superior thyroid artery.<br><b>Nerve supply:</b> Sympathetic fibres from cervical sympathetic ganglia.<br><b>Function of PTH:</b><br>🔹Increases blood calcium through bone resorption, renal calcium reabsorption and activation of vitamin D.<br>🔹Decreases blood phosphate by increasing renal phosphate excretion.",
"Stimulating Factors of Thyroid Hormones (T3 and T4)::: 🔹<b>TSH:</b> Main stimulator; secreted by the anterior pituitary gland.<br>🔹<b>TRH:</b> Released from the hypothalamus and stimulates TSH secretion.<br>🔹<b>Cold exposure:</b> Increases TSH secretion, particularly in infants.<br>🔹<b>Physiological growth and pregnancy:</b> May increase thyroid activity and hormone requirements.<br><b>Inhibition:</b> Increased circulating T3 and T4 suppress TRH and TSH through negative feedback.",
"Stimulating Factors of Calcitonin::: <b>Source:</b> Parafollicular (C) cells of the thyroid gland.<br><b>Stimulus:</b> Increased blood calcium level.<br><b>Actions:</b><br>🔹Inhibits osteoclast activity and bone resorption.<br>🔹Promotes calcium deposition in bone.<br><b>Function:</b> Helps protect against hypercalcaemia.",
"Stimulating Factors of Parathormone (PTH)::: <b>Source:</b> Chief cells of the parathyroid glands.<br><b>Stimulus:</b> Decreased blood calcium level.<br><b>Actions:</b><br>🔹Increases blood calcium by stimulating bone resorption.<br>🔹Increases renal calcium reabsorption.<br>🔹Increases intestinal calcium absorption through activation of vitamin D.<br>🔹Decreases renal phosphate reabsorption.<br><b>Function:</b> Maintains calcium and phosphate balance.",
"Tetany — Definition and Causes::: <b>Definition:</b> Tetany is a condition characterized by involuntary, sustained muscle spasms due to increased neuromuscular excitability, commonly associated with hypocalcaemia.<br><b>Common causes:</b><br>🔹Hypoparathyroidism.<br>🔹Vitamin D deficiency.<br>🔹Following thyroid or parathyroid surgery.",
"Mechanism of Tetany::: Low blood calcium (hypocalcaemia)<br>⬇️<br>Increased neuromuscular excitability<br>⬇️<br>Involuntary muscle spasms<br>⬇️<br><b>Tetany</b>"
],
vivaQuestions:[
"Describe the gross anatomy of the thyroid gland.",
"What is the blood supply of the thyroid gland?",
"Which nerves are related to the thyroid gland and why are they important in thyroidectomy?",
"What is the embryological origin of the thyroid gland?",
"Name the thyroid hormones and write their functions.",
"Where are the parathyroid glands situated and how many are there?",
"What is the role of parathyroid hormone in calcium homeostasis?",
],
seq: [
`Describe the anatomy and physiology of the thyroid and parathyroid glands.
a) Describe the gross anatomy of the thyroid gland with its blood supply and nerve supply.
b) Write down the relations of the thyroid gland.
c) Write down the functions of thyroid hormones.
d) Write down the physiology of the parathyroid gland and its role in calcium homeostasis.`
],

saq: [
`Thyroid gland:
a) Name the arteries supplying the thyroid gland.
b) Name 2 nerves related to the thyroid gland and mention their importance in thyroid surgery.
c) Write down 3 functions of thyroid hormones.`,

`Parathyroid gland:
a) Write down the number and position of the parathyroid glands.
b) Name the hormone secreted by the parathyroid gland.
c) Write down 3 actions of this hormone.`
],
mcq: [
  {
    q: "Thyroid gland",
    options: [
      { text: "Isthmus lies over the 2nd to 4th tracheal rings", answer: true },
      { text: "Superior thyroid artery is a branch of the external carotid artery", answer: true },
      { text: "Inferior thyroid artery arises directly from the subclavian artery", answer: false },
      { text: "Moves with deglutition because it is enclosed by the pretracheal fascia", answer: true },
      { text: "Thyroidea ima artery is always present", answer: false }
    ],
    explanation: "Inferior thyroid artery:: arises from the thyrocervical trunk. Thyroidea ima is present in only about 3% of people."
  }
],

sba: [
  {
    q: "Which nerve is at risk while ligating the superior thyroid artery near the upper pole of the thyroid?",
    options: ["Recurrent laryngeal nerve", "External laryngeal nerve", "Internal laryngeal nerve", "Vagus nerve"],
    answer: 1,
    explanation: "Answer:: B. External laryngeal nerve<br>It supplies the cricothyroid muscle. Injury causes loss of voice pitch. Ligate the artery close to the gland."
  }
],
},

"Goitre": {
disease:"Goitre",
images: [
{ src: "images/goit.jpg", caption: "Multi nodular goitre" },
{ src: "images/ret1.jpg", caption: "Retrosternal goitre" },
{ src: "images/ta.jpg", caption: "Anatomical structures & level" },
{ src: "images/ta1.jpg", caption: "Blood & nerve supply" },
{ src: "images/ta2.jpg", caption: "Blood, nerve supply & lymph nodes" },
{ src: "images/ret2.jpg", caption: "Retrosternal goitre Anatomy" },
],
extraImages: [
{ section: "Investigations", position: "before", src: "images/pem.jpg", caption:"Pemberton's Sign" },
{ section: "Investigations", position: "after", src: "images/rsg.jpg", caption:"X-ray Retrosternal goitre" },
],
definition:"Enlargement of the thyroid gland is called <b>goitre</b>. It may be <b>diffuse</b> or <b>nodular</b> and may be associated with <b>euthyroid</b>, <b>hyperthyroid</b> or <b>hypothyroid</b> status.<br><b>Retrosternal goitre</b> ( Substernal or intrathoracic goitre) is an enlarged thyroid gland where more than 50% of its mass extends downward below the thoracic inlet into the chest cavity behind the breastbone (sternum).<br>Endemic Goitre::: Prevalence of goitre above 10% among school-age children in a defined population.<br>Sporadic Goitre::: Prevalence below 10%.",
anatomy:"Thyroid Gland::: The thyroid gland is an <b>endocrine gland</b> situated in the lower anterior neck, consisting of two lateral lobes connected by an isthmus.<br>Relations::: The gland lies anterior and lateral to the upper trachea and is closely related to the <b>oesophagus, recurrent laryngeal nerves, parathyroid glands and major neck vessels</b>.<br>Fascial Attachment::: The thyroid is enclosed by the <b>pretracheal fascia</b> and is attached to the larynx and trachea, explaining its upward movement during swallowing.<br>Blood Supply::: <b>Superior thyroid artery</b> and <b>inferior thyroid artery</b>. The <b>thyroid ima</b> artery may occasionally be present.<br>Nerve Relation::: The <b>recurrent laryngeal nerve</b> runs close to the posteromedial aspect of the thyroid gland. The external branch of the <b>superior laryngeal nerve</b> is related to the superior thyroid vessels.",
classification:[
"According to Morphology:::",
"Diffuse Goitre:: Uniform enlargement of the thyroid gland.<br>🔹Physiological goitre.<br>🔹Simple goitre.<br>🔹Graves' disease.<br>🔹Hashimoto's thyroiditis.",
" Nodular Goitre:: Enlargement associated with one or more thyroid nodules.<br>🔹Solitary thyroid nodule.<br>🔹Multinodular goitre.",
"According to Thyroid Function:::🔹Euthyroid goitre.<br>🔹Toxic goitre - Hyperthyroidism.<br>🔹Hypothyroid goitre.",
"WHO Grading:::",
"Grade 0:: No palpable or visible goitre.",
"Grade 1:: Goitre <b>palpable but not visible</b> when the neck is in the normal position.",
"Grade 2:: Goitre <b>visible</b> when the neck is in the normal position."
],
types:[
"Simple Goitre::: Non-toxic enlargement of the thyroid gland without clinical evidence of hyperthyroidism or hypothyroidism.",
"Diffuse Goitre::: Uniform enlargement of the thyroid gland.",
"Solitary Thyroid Nodule::: A discrete palpable nodule within the thyroid gland.",
"Multinodular Goitre::: Enlargement of the thyroid gland with multiple nodules.",
"Toxic Goitre::: Goitre associated with excessive thyroid hormone production.",
"Retrosternal Goitre::: Thyroid enlargement extending below the thoracic inlet into the mediastinum."
],
factors:[
"Iodine deficiency.",
"Physiological hormonal changes during puberty and pregnancy.",
"Goitrogenic dietary substances such as cabbage, cassava, millet, soya.",
"Family history of thyroid disease.",
"Autoimmune thyroid disease.",
"Drugs such as lithium, amiodarone and antithyroid medications.",
"Previous neck irradiation.",
"Genetic defects in thyroid hormone synthesis."
],
causes:[
"Iodine Deficiency::: The commonest cause of endemic goitre worldwide.",
"Goitrogenic Foods::: Cabbage, cassava, millet and soy may interfere with thyroid hormone synthesis, particularly in iodine-deficient individuals.",
"Drugs::: Lithium, amiodarone and antithyroid drugs.",
"Physiological::: Puberty and pregnancy.",
"Dyshormonogenesis::: Inherited defects in thyroid hormone synthesis enzymes; may occur in Pendred syndrome.",
"Autoimmune::: Hashimoto's thyroiditis and Graves' disease.",
"Neoplastic::: Thyroid adenoma, carcinoma and lymphoma.",
"Inflammatory::: De Quervain's subacute thyroiditis and Riedel's fibrous thyroiditis."
],
pathology:[
"Pathogenesis of Simple Goitre:::",
"Iodine deficiency or impaired thyroid hormone synthesis",
"FLOW_ARROW",
"Reduced T3 and T4 production",
"FLOW_ARROW",
"Raised TSH secretion",
"FLOW_ARROW",
"Thyroid follicular cell hyperplasia and hypertrophy",
"FLOW_ARROW",
"Diffuse enlargement of the thyroid gland",
"FLOW_ARROW",
"Repeated cycles of hyperplasia and involution",
"FLOW_ARROW",
"Follicular degeneration and nodule formation",
"FLOW_ARROW",
"Multinodular goitre.<br><br>Autonomous Nodules::: Some nodules may become functionally autonomous and produce thyroid hormones independently of TSH stimulation, resulting in toxic multinodular goitre.<br><br>Specific Thyroiditis:::",
"Hashimoto's Thyroiditis(chronic lymphocytic thyroiditis):: Autoimmune lymphocytic infiltration with destruction of thyroid follicles and progressive fibrosis. Painless, rubbery diffuse goitre. Hyperthyroid (hashitoxicosis) state maybe occurs temporarily at first. Hypothyroid later on. <br>On investigation:  <b>Anti-TPO, anti-Tg, TSH</b> increased, <b>FNAC</b> shows <b>lymphocyte, Hürthle cell</b>",
"Graves' Disease:: TSH-receptor antibody-mediated stimulation of thyroid follicular cells, causing diffuse hyperplasia and increased thyroid hormone production.",
"De Quervain's (Subacute) Thyroiditis:: Granulomatous inflammation with destruction of thyroid follicles and release of stored thyroid hormones. Painful, maybe with fever. Three stages, firstly thyrotoxic, then hypothyroid, then recovery stage. Usually self-limiting (improve within 2-6 months).<br> On investigation: <br><b>ESR & CRP</b> increased, <br><b>Radioiodine uptake</b> decreased, <b>Antibody</b> negetive, <br><b>FNAC</b> - shows <b>giant cell granuloma</b>",
"Riedel's Thyroiditis:: Dense fibrous replacement of thyroid tissue, which may extend into surrounding neck structures. Painless, hard like carcinoma. <br><b>FNAC</b> is not sufficient. <br><b>Open biopsy</b> is needed to exclude carcinoma."
],
symptoms:[
"Neck Swelling::: Usually the main complaint; may cause cosmetic concern.",
"Dysphagia::: Due to compression of the oesophagus.",
"Hoarseness::: May occur due to recurrent laryngeal nerve involvement.",
"Dyspnoea::: Due to tracheal compression, particularly in large or retrosternal goitre.",
"Stridor::: May occur with significant airway compression.",
"Cough::: Due to tracheal irritation or compression.",
"Pain::: May occur in thyroiditis or following haemorrhage into a thyroid nodule.",
"Hyperthyroid Features:::",
"Weight loss despite increased appetite.",
"Heat intolerance and excessive sweating.",
"Palpitation and tachycardia.",
"Fine tremor and anxiety.",
"Increased bowel frequency.",
"Eye signs such as lid lag and exophthalmos in Graves' disease.",
"Pretibial myxoedema may occur in Graves' disease.",
"Hypothyroid Features:::",
"Weight gain despite poor appetite.",
"Cold intolerance.",
"Dry, coarse skin.",
"Constipation and tiredness.",
"Slow thinking and impaired concentration.",
"Bradycardia.",
"Slow-relaxing ankle jerk.",
"Puffy face and hoarse voice due to myxoedema."
],
signs:[
"Thyroid Swelling::: Usually moves upwards during swallowing.",
"Inspection::: Assess site, size, shape, surface, skin changes and movement with swallowing.",
"Palpation::: Assess size, surface, consistency, nodularity, tenderness, temperature and mobility.",
"Trachea::: May be deviated or compressed by a large goitre.",
"Pemberton's Sign::: Facial congestion, cyanosis or respiratory distress on raising both arms above the head; suggests thoracic inlet obstruction.",
"Neck Veins::: Dilated neck veins may occur with significant venous obstruction.",
"Cervical Lymph Nodes::: Enlarged cervical lymph nodes may indicate thyroid malignancy.",
"Bruit or Thrill::: May be present in Graves' disease due to increased vascularity.",
"Berry's Sign::: Loss of palpable carotid pulsation due to encasement of the carotid artery by an invasive thyroid carcinoma.",
"Features of Hyperthyroidism:::",
"Tachycardia.",
"Fine tremor.",
"Warm, moist skin.",
"Lid lag or exophthalmos in Graves' disease.",
"Thyroid bruit or thrill.",
"Features of Hypothyroidism:::",
"Bradycardia.",
"Dry, coarse skin.",
"Puffy face.",
"Slow-relaxing ankle jerk."
],
investigations:[
"Thyroid Function Tests:::",
"TSH:: First-line test for assessment of thyroid function.",
"Free T4 and T3:: Raised free T4 and/or T3 with suppressed TSH supports <b>hyperthyroidism</b>. <br>Raised TSH with low free T4 indicates primary <b>hypothyroidism</b>.",
"Thyroid Antibodies:::",
"Anti-TPO antibody:: supports autoimmune thyroiditis, particularly Hashimoto's thyroiditis.",
"Anti-thyroglobulin antibody:: may be present in autoimmune thyroid disease.",
"TSH-receptor antibody:: supports Graves' disease.",
"Other Blood Tests:::",
"Calcitonin:: May be raised in medullary thyroid carcinoma.",
"Thyroglobulin:: Mainly used in follow-up of differentiated thyroid carcinoma after treatment; not a routine diagnostic test for an untreated thyroid nodule.",
"Serum Calcium and PTH:: Baseline assessment before thyroid surgery.",
"Urinary Iodine:: Used mainly for assessment of iodine status in populations and endemic areas.",
"Ultrasonography of Thyroid::: First-line imaging for thyroid nodules and goitre. Assesses size, composition, echogenicity, margins, shape, echogenic foci and cervical lymph nodes. Helps assign the <b>TI-RADS</b> category and guide FNAC.",
"TI-RADS (American college of radiology)::: <b>(Thyroid Imaging Reporting and Data System)</b><br>This is a scoring system based on the characteristics of nodules observed during a thyroid ultrasound; it helps assess the risk of cancer and determines which nodules require an FNAC and which do not. The objective is to reduce the number of unnecessary FNAC procedures. This system based on five sonographic features.",
"Composition:: Cystic or almost completely cystic - 0; <br>Mixed cystic and solid - 1; <br>Solid or almost completely solid - 2.",
"Echogenicity:: Anechoic - 0; <br>Hyperechoic or isoechoic - 1; <br>Hypoechoic - 2; <br>Very hypoechoic - 3.",
"Shape:: Wider-than-tall - 0; <br>Taller-than-wide - 3.",
"Margins:: Smooth or ill-defined - 0; <br>Lobulated or irregular - 2; <br>Extrathyroidal extension - 3.",
"Echogenic Foci:: None or large comet-tail artefacts - 0; <br>Macrocalcification - 1; <br>Peripheral/rim calcification - 2; <br>Punctate echogenic foci - 3.",
"ACR TI-RADS Categories:::",
"TR1:: - Benign: 0 points.",
"TR2:: - Not suspicious: 2 points.",
"TR3:: - Mildly suspicious: 3 points.",
"TR4:: - Moderately suspicious: 4–6 points.",
"TR5:: - Highly suspicious: 7 or more points.",
"ACR TI-RADS FNAC and Follow-up Thresholds:::",
"TR1 and TR2:: - No FNAC required.",
"TR3:: - FNAC at ≥2.5 cm; ultrasound follow-up at ≥1.5 cm.",
"TR4:: - FNAC at ≥1.5 cm; ultrasound follow-up at ≥1.0 cm.",
"TR5:: - FNAC at ≥1.0 cm; ultrasound follow-up at ≥0.5 cm.",
"Radionuclide Thyroid Scan::: Tc-99m or I-123 scan may be used in selected patients, particularly with low TSH, to identify hyperfunctioning (hot) and non-functioning (cold) nodules.",
"CT / MRI::: Useful for assessment of retrosternal extension, tracheal compression, mediastinal involvement and relationship with surrounding structures.",
"X-ray Neck / Chest::: May demonstrate tracheal deviation, narrowing or thyroid calcification.",
"Indirect / Flexible Laryngoscopy::: Assesses vocal cord mobility, particularly before thyroid surgery or when hoarseness is present.",
"FNAC::: Usually performed under ultrasound guidance for nodules meeting the relevant risk and size criteria. Results are reported according to the <b>Bethesda system</b>.",
"Bethesda System for Reporting Thyroid Cytopathology::: The Bethesda system is used after an FNAC (Fine Needle Aspiration Cytology) procedure; the cytology results help determine the next steps or assess the risk of cancer. It consists of six categories.",
"Category I - Non-diagnostic / Unsatisfactory:: Risk of malignancy approximately 5–10%.",
"Category II - Benign:: Risk of malignancy approximately 0–3%.",
"Category III - AUS / FLUS:: Atypia of Undetermined Significance / Follicular Lesion of Undetermined Significance. Risk approximately 10–30%.",
"Category IV - Follicular Neoplasm:: Risk approximately 25–40%.",
"Category V - Suspicious for Malignancy:: Risk approximately 50–75%.",
"Category VI - Malignant:: Risk approximately 97–99%.",
"Bethesda-Based Management:::",
"Category I:: - Repeat ultrasound-guided FNAC.",
"Category II:: - Clinical and ultrasound follow-up.",
"Category III:: - Repeat FNAC, molecular testing or diagnostic surgery depending on risk.",
"Category IV:: - Diagnostic lobectomy is commonly considered.",
"Category V:: - Surgery, with extent determined by clinical and imaging findings.",
"Category VI:: - Surgery according to tumour type, stage and risk; may include total thyroidectomy and lymph node dissection.",

],
treatment:{
conservative:[
"General Principles::: Treatment depends on the cause, thyroid function, ultrasound risk category, cytology, symptoms and presence of compression.",
"Iodine Supplementation::: Supplement iodine when iodine deficiency is established or strongly suspected.",
"Observation::: Asymptomatic benign goitre may be followed clinically with periodic thyroid function tests and ultrasound when indicated.",
"Levothyroxine::: Indicated for hypothyroidism. Routine TSH-suppressive levothyroxine therapy is generally avoided in euthyroid nodular goitre because of potential adverse effects.",
"Simple Goitre::: Correct iodine deficiency where present and monitor thyroid size and function. Surgery may be considered for pressure symptoms, significant cosmetic concern or suspicion of malignancy.",
"Multinodular Goitre::: Asymptomatic benign euthyroid MNG may be observed with clinical, TFT and ultrasound follow-up. Surgery is considered for pressure symptoms, retrosternal extension, cosmetic concern or suspected malignancy.",
"Toxic Multinodular Goitre::: Radioiodine or surgery may be considered. Antithyroid drugs may be used to control hyperthyroidism, particularly before definitive treatment or when definitive treatment is unsuitable.",
"Graves' Disease:::",
"Carbimazole - commonly used antithyroid drug.",
"Propylthiouracil (PTU) - preferred antithyroid drug during the first trimester of pregnancy when medication is required.",
"Propranolol - controls palpitation, tremor and other adrenergic symptoms.",
"Radioiodine - definitive treatment option in selected patients; contraindicated during pregnancy and breastfeeding.",
"Thyroidectomy - considered for large goitre, suspicious nodules, relapse or selected patients who prefer surgery.",
"Lugol's Iodine::: May be used for a short period before thyroidectomy in Graves' disease to reduce thyroid vascularity, according to the operative protocol.",
"Hashimoto's Thyroiditis::: Levothyroxine is indicated when hypothyroidism is present. Euthyroid patients may be monitored.",
"De Quervain's Thyroiditis::: NSAIDs for pain and inflammation; corticosteroids may be considered for severe or persistent symptoms.",
"Riedel's Thyroiditis::: Corticosteroids may be considered. Surgical intervention may be required for significant compression.",
"Solitary Thyroid Nodule:::",
"Initial assessment with thyroid function tests and ultrasound.",
"USG-guided FNAC when indicated by ultrasound risk category and nodule size.",
"Benign cytology - clinical and ultrasound follow-up.",
"Follicular neoplasm - diagnostic lobectomy is commonly considered.",
"Suspicious or malignant cytology - surgery according to the diagnosis and risk assessment.",
"Cervical nodal disease - appropriate therapeutic neck dissection when indicated."
],
surgical:[
"Indications for Surgery:::",
"Pressure symptoms such as dysphagia, dyspnoea or hoarseness.",
"<b>Retrosternal</b> or intrathoracic extension, particularly with compression.",
"Significant cosmetic concern.",
"Toxic goitre not adequately controlled or unsuitable for medical / radioiodine treatment.",
"Suspected or confirmed malignancy.",
"Solitary nodule requiring diagnostic or therapeutic surgery.",
"Operations:::",
"Thyroid lobectomy / Hemithyroidectomy::",
"Subtotal thyroidectomy::",
"Near-total thyroidectomy::",
"Total thyroidectomy::",
"Central compartment neck dissection::",
"Lateral neck dissection::",
"Preoperative Preparation:::",
"Euthyroid State:: Patients with hyperthyroidism should generally be rendered euthyroid before elective thyroidectomy using appropriate antithyroid medication.",
"Antithyroid Drugs:: Carbimazole or PTU may be used according to the clinical indication.",
"Lugol's Iodine:: Short-term preoperative use in Graves' disease, commonly for 7–10 days, according to the surgical protocol.",
"Beta-blocker:: Used when required to control tachycardia and other adrenergic symptoms.",
"Vocal Cord Assessment:: Preoperative laryngoscopy to document vocal cord mobility.",
"Serum Calcium:: Baseline calcium assessment before surgery.",
"Assessment of Airway:: Evaluate tracheal compression and retrosternal extension when suspected."
],
},
advice:[
"Use adequately iodised salt as part of routine dietary iodine intake.",
"Avoid excessive consumption of goitrogenic foods, particularly when iodine intake is inadequate.",
"Do not take iodine supplements or thyroid medications without appropriate medical advice.",
"Seek assessment for rapidly enlarging thyroid swelling, new hoarseness, dysphagia, dyspnoea or stridor.",
"Patients with benign goitre should attend follow-up as advised, including thyroid function tests and ultrasound when indicated.",
"After total thyroidectomy, lifelong levothyroxine replacement is required.",
"After thyroid surgery, report perioral tingling, limb numbness, muscle cramps or spasms promptly, as these may indicate hypocalcaemia."
],
complications:[
"Pressure Effects:::",
"Tracheal compression and respiratory distress.",
"Oesophageal compression causing dysphagia.",
"Recurrent laryngeal nerve involvement causing hoarseness or vocal cord paralysis.",
"Retrosternal Goitre::: Thoracic inlet obstruction, tracheal compression and venous obstruction.",
"Thyroid Dysfunction::: Hyperthyroidism or hypothyroidism may develop depending on the underlying disease.",
"Malignancy::: A thyroid nodule may represent or develop into thyroid malignancy; suspicious clinical and ultrasound features require appropriate evaluation.",
"Post-thyroidectomy Complications:::",
"Neck haematoma causing acute airway obstruction.",
"Recurrent laryngeal nerve injury causing hoarseness; bilateral injury may cause stridor.",
"External branch of superior laryngeal nerve injury causing impaired voice projection.",
"Hypocalcaemia due to transient or permanent hypoparathyroidism.",
"Thyroid storm, particularly in inadequately prepared patients with thyrotoxicosis.",
"Hypothyroidism requiring levothyroxine replacement.",
"Recurrent goitre, particularly after subtotal thyroidectomy.",
"Scar hypertrophy or keloid formation."
],
prognosis:[
"Simple Goitre::: Prognosis is generally good when the underlying cause, particularly iodine deficiency, is corrected.",
"Diffuse Goitre::: May regress or stabilise after correction of the underlying cause, although longstanding enlargement may persist.",
"Multinodular Goitre::: Often follows a chronic course. Some nodules may become autonomous and produce toxic multinodular goitre.",
"Toxic Goitre::: Usually well controlled with appropriate antithyroid medication, radioiodine or surgery.",
"Malignant Goitre::: Prognosis depends on the histological type, stage, tumour characteristics and response to treatment.",
"After Thyroidectomy::: Most patients recover well. Long-term follow-up is required to monitor thyroid function, calcium status and possible recurrence."
],
prevention:[
"Universal Salt Iodisation::: The major public health strategy for prevention of iodine-deficiency disorders.",
"Daily Iodine Requirement::: Approximately 150 µg/day for adults.",
"Pregnancy and Lactation::: Approximately 250 µg/day.",
"Dietary Sources::: Iodised salt, seafood and dairy products.",
"Monitoring::: Urinary iodine surveys are used to assess iodine status at population level."
],
vivaQuestions:[
"What is goitre?",
"Define endemic and sporadic goitre.",
"Classify goitre according to morphology and thyroid function.",
"What are the WHO grades of goitre?",
"What is the commonest cause of endemic goitre?",
"Explain the pathogenesis of simple goitre.",
"Why does a thyroid swelling move with deglutition?",
"What is Pemberton's sign?",
"What is Berry's sign?",
"What are the pressure symptoms of a large goitre?",
"What are the clinical features of hyperthyroidism and hypothyroidism?",
"What is the first-line investigation for a thyroid nodule?",
"What are the indications for thyroid FNAC?",
"Describe the Bethesda classification of thyroid cytology.",
"What are the five ultrasound features assessed in ACR TI-RADS?",
"What are the ACR TI-RADS categories and FNAC thresholds?",
"What are the indications for thyroidectomy?",
"What are the different types of thyroidectomy?",
"How do you prepare a patient with Graves' disease for thyroidectomy?",
"What are the early and late complications of thyroidectomy?",
"What are the clinical features of post-thyroidectomy hypocalcaemia?",
"How can iodine-deficiency goitre be prevented?"
],
seq: [
`A 35-year-old woman presents with a painless swelling in the front of the neck for 5 years. The swelling moves with deglutition. She lives in a hilly area and has no symptoms of thyrotoxicosis.
a) What is your diagnosis?
b) Classify goitre.
c) Write down the investigations of this patient.
d) Write down the management.`
],

saq: [
`Simple (endemic) goitre:
a) Define endemic goitre.
b) Write down 3 causes of goitre.
c) Mention 3 complications of long-standing multinodular goitre.`
],
mcq: [
  {
    q: "Endemic goitre",
    options: [
      { text: "Is caused by iodine deficiency", answer: true },
      { text: "Is common in hilly areas", answer: true },
      { text: "Is usually associated with thyrotoxicosis", answer: false },
      { text: "Is prevented by iodisation of salt", answer: true },
      { text: "Is mostly malignant", answer: false }
    ],
    explanation: "Endemic goitre:: iodine deficiency, usually euthyroid. Prevented by iodised salt."
  }
],

sba: [
  {
    q: "A 35-year-old woman from a hilly area has a diffuse painless thyroid swelling with normal thyroid function tests. The most likely diagnosis is:",
    options: ["Graves' disease", "Simple (endemic) goitre", "Papillary carcinoma", "Hashimoto's thyroiditis"],
    answer: 1,
    explanation: "Answer:: B. Simple (endemic) goitre<br>Diffuse swelling, euthyroid, hilly area."
  }
],
},

"Thyroid Neoplasms":{
disease:"Thyroid Neoplasms",
images: [
{ src: "images/tc2.jpg", caption: "Thyroid cancer" },
{ src: "images/goit.jpg", caption: "Thyroid cancer" },
],
extraImages: [
{ section: "Definition", position: "after", src: "images/tc1.jpg", caption:"Thyroid cancer overview" },
],
definition:"<b>Thyroid neoplasms</b> are abnormal proliferations of thyroid or associated cells. They may be <b>benign</b> or <b>malignant</b> and may arise from <b>follicular cells, parafollicular C cells</b> or <b>lymphoid cells</b>.",
classification:[
"Benign tumours::: 🔹Follicular adenoma.",
"Malignant tumours::: <b>Primary thyroid malignancies:</b><br>🔹Follicular-cell derived:<br> 🔸Papillary carcinoma, <br>🔸Follicular carcinoma and <br>🔸Anaplastic carcinoma.<br>🔹Parafollicular C-cell derived: <br>🔸Medullary carcinoma.<br>🔹Lymphoid-cell derived: <br>🔸Primary thyroid lymphoma.<br><b>Secondary thyroid malignancies:</b><br>🔹Metastatic tumours, e.g. breast, colon and kidney.<br>🔹Direct local infiltration from adjacent structures, e.g. trachea and oesophagus."
],
type:[
"Papillary carcinoma::: Most common differentiated thyroid carcinoma; arises from follicular cells.",
"Follicular carcinoma::: Differentiated thyroid carcinoma arising from follicular cells.",
"Medullary carcinoma::: Arises from parafollicular C cells.",
"Anaplastic carcinoma::: Undifferentiated, highly aggressive thyroid carcinoma.",
"Primary thyroid lymphoma::: Malignancy arising from lymphoid cells within the thyroid gland."
],
factors:[
"Radiation exposure::: Ionizing radiation, particularly during childhood, is associated with an increased risk of papillary thyroid carcinoma.",
"Genetic mutations::: 🔹RET proto-oncogene mutations: Medullary carcinoma.<br>🔹BRAF and RAS mutations: May occur in papillary carcinoma and other follicular-cell-derived tumours.<br>🔹p53 mutations: Associated with anaplastic carcinoma.",
"Hereditary syndromes::: MEN syndromes, particularly MEN 2, are associated with medullary thyroid carcinoma.",
"Iodine imbalance::: The slides associate iodine deficiency with follicular carcinoma and iodine excess with papillary carcinoma.",
"Hormonal and growth factors::: 🔹TSH stimulation may promote growth of thyroid follicular cells.<br>🔹Hashimoto's thyroiditis is associated with an increased risk of primary thyroid lymphoma.",
"Age and sex::: 🔹Thyroid carcinoma is more common in females.<br>🔹The slides describe a female-to-male ratio of approximately 3:1.<br>🔹Papillary carcinoma may occur in children and young adults; anaplastic carcinoma and lymphoma are more common in older patients.",
"Family history::: A family history of thyroid cancer, particularly medullary carcinoma, is an important risk factor."
],
causes:[
"Secondary thyroid malignancy::: 🔹Metastasis from breast, colon and kidney malignancies.<br>🔹Direct infiltration from adjacent structures, including the trachea and oesophagus."
],
symptoms:[
"Local symptoms::: 🔹Neck swelling or thyroid nodule; rapid enlargement may occur in anaplastic carcinoma.<br>🔹Neck pain, particularly in advanced disease.<br>🔹Pressure symptoms: Dyspnoea, dysphagia and hoarseness of voice.<br>🔹Earache may occur in advanced anaplastic carcinoma.",
"Metastatic symptoms::: <b>Lung metastasis:</b> Cough, chest pain, haemoptysis and dyspnoea.<br><b>Bone metastasis:</b> Bone pain and pathological fracture.",
"General symptoms::: Anorexia,<br> Weight loss and <br>Weakness."
],
signs:[
"Thyroid swelling::: 🔹A palpable lump in the neck.<br>🔹Smooth swelling may be seen in a colloid nodule.<br>🔹Hard or rubbery swelling may occur in papillary and medullary carcinoma.<br>🔹Hard, fixed swelling may suggest anaplastic carcinoma.<br>🔹Diffuse thyroid enlargement may occur in thyroid lymphoma.",
"Local examination::: 🔹Thyroid swelling usually moves with deglutition.<br>🔹Fixation to the skin or underlying structures may suggest invasive malignancy.<br>🔹The swelling may be dull to percussion.<br>🔹Fluctuation and bruit are generally absent.<br>🔹Tenderness may occur, particularly in anaplastic carcinoma.",
"Cervical lymph nodes::: Cervical lymphadenopathy is common in papillary carcinoma.",
"Metastatic signs::: 🔹Follicular carcinoma: Bone metastases may cause tenderness, swelling and pathological fracture; lung metastases may produce respiratory signs.<br>🔹Medullary carcinoma: Liver enlargement or cutaneous nodules may occur in metastatic disease.",
"General examination::: Anaemia and muscle wasting may be present in advanced disease.",
"Examination of pharynx and larynx::: 🔹Examine the pharynx and larynx for associated tumour involvement.<br>🔹Assess vocal cord mobility for recurrent laryngeal nerve palsy."
],
investigations:[
"Routine blood examination::: CBC and other routine blood investigations as clinically indicated.",
"Thyroid function tests (TFT)::: Measure TSH, free T4 and free T3.<br>🔹Normal TFTs may be found in euthyroid thyroid carcinoma.<br>🔹Low TSH may indicate hyperthyroidism.<br>🔹High TSH may indicate hypothyroidism.",
"Thyroid antibodies::: 🔹Anti-TPO and anti-thyroglobulin antibodies may support a diagnosis of Hashimoto's thyroiditis.<br>🔹TSH-receptor antibodies may support a diagnosis of Graves' disease.",
"Serum thyroglobulin::: Thyroglobulin is a marker of thyroid tissue and is mainly useful in follow-up of differentiated thyroid carcinoma after thyroidectomy and radioiodine treatment. It is not a reliable stand-alone diagnostic test for an initial thyroid nodule.",
"Serum calcitonin and CEA::: 🔹Serum calcitonin is an important marker for medullary thyroid carcinoma.<br>🔹CEA may also be elevated and is useful in assessment and follow-up.",
"Serum calcium::: Assess when associated parathyroid disease or calcium disturbance is suspected.",
"Ultrasonography of thyroid and neck::: 🔹Determines thyroid nodule size, number and cystic or solid nature.<br>🔹Assesses suspicious features, including hypoechogenicity, irregular margins and microcalcifications.<br>🔹Evaluates cervical lymph nodes.",
"Radionuclide thyroid scan::: I-123 or technetium-99m may be used when indicated, particularly in patients with a suppressed TSH.<br>🔹Hot nodule: Functionally hyperactive; malignancy is uncommon.<br>🔹Warm nodule: Functioning tissue.<br>🔹Cold nodule: Non-functioning; may be benign or malignant. A cold nodule alone does not establish malignancy.",
"CT and MRI::: Used when there is a large tumour, retrosternal extension, suspected local invasion or a need to assess the relationship of the tumour to adjacent structures.",
"FNAC (Fine Needle Aspiration Cytology)::: 🔹Useful for evaluating thyroid nodules and diagnosing papillary carcinoma, medullary carcinoma, anaplastic carcinoma, lymphoma and thyroiditis in appropriate cases.<br>🔹FNAC cannot reliably distinguish follicular adenoma from follicular carcinoma because capsular and/or vascular invasion must be demonstrated histologically.",
"Histopathology::: Histopathological examination is required to assess capsular and vascular invasion in suspected follicular carcinoma and to confirm tumour type when cytology is insufficient.",
"X-ray soft tissue neck::: AP and lateral views may demonstrate tracheal deviation, tracheal compression and retrosternal extension.",
"Vocal cord assessment::: Indirect or flexible laryngoscopy to assess vocal cord mobility, particularly when hoarseness, invasive disease or planned thyroid surgery is present."
],
pathology:[
"Papillary carcinoma::: 🔹Characterized by <b>papillary fronds</b> and characteristic nuclear features.<br>🔹<b>Orphan Annie eye</b> (ground-glass) nuclei, nuclear grooves and intranuclear inclusions may be seen.<br>🔹<b>Psammoma bodies</b> may be present.",
"Follicular carcinoma::: 🔹Shows follicular differentiation.<br>🔹Diagnosis depends on demonstration of capsular and/or vascular invasion by tumour cells.",
"Medullary carcinoma::: 🔹Arises from <b>parafollicular C cells</b>.<br>🔹Tumour cells may form nests or sheets of polygonal cells.<br>🔹Amyloid-containing stroma may be present.<br>🔹Tumour cells are typically positive for calcitonin.",
"Anaplastic carcinoma::: 🔹Undifferentiated malignant tumour.<br>🔹Marked <b>cellular pleomorphism, giant cells and spindle cells.</b><br>🔹Extensive necrosis may be present.",
"Primary thyroid lymphoma::: Malignant lymphoid proliferation involving the thyroid gland; may be associated with Hashimoto's thyroiditis."
],
treatment:{
conservative:[
"Treatment planning::: Management depends on tumour type, stage, extent of disease, patient fitness and multidisciplinary assessment.",
"Thyroid hormone therapy::: Levothyroxine is used after total thyroidectomy and in selected differentiated thyroid carcinoma patients for thyroid hormone replacement and, when indicated, TSH suppression.",
"Radioactive iodine::: Radioactive iodine may be used for selected differentiated thyroid carcinomas, particularly papillary and follicular carcinoma, according to risk stratification and iodine avidity.",
"External beam radiotherapy::: May be considered in selected patients with unresectable, residual or recurrent disease and in selected aggressive thyroid malignancies.",
"Chemotherapy and systemic therapy::: May be considered for advanced, progressive or unresectable disease according to tumour type and current oncology protocols.",
"Medullary carcinoma::: Radioactive iodine is not effective because medullary carcinoma does not arise from iodine-concentrating follicular cells."
],
surgical:[
"Isthmusectomy",
"Thyroid lobectomy (hemithyroidectomy)",
"Subtotal thyroidectomy",
"Near-total thyroidectomy",
"Total thyroidectomy",
"Therapeutic central compartment neck dissection",
"Therapeutic lateral neck dissection"
]
},
advice:[
"Papillary carcinoma::: Surgery is the main treatment for appropriate patients. Total thyroidectomy or lobectomy is selected according to tumour size, risk category and extent of disease. Therapeutic removal of involved lymph nodes is performed when indicated. Radioactive iodine may be considered for selected patients after surgery.",
"Follicular carcinoma::: Diagnostic lobectomy may be appropriate for selected low-risk, minimally invasive disease. More extensive surgery may be required for widely invasive disease, vascular invasion or other high-risk features. Radioactive iodine may be considered in selected patients.",
"Medullary carcinoma::: Total thyroidectomy with appropriate compartment-oriented lymph node dissection is the main surgical treatment when indicated. Postoperative levothyroxine is required after total thyroidectomy. Follow-up includes serum calcitonin and CEA.",
"Anaplastic carcinoma::: Requires urgent multidisciplinary assessment. Treatment may include surgery in selected resectable cases, radiotherapy, systemic therapy and palliative care depending on stage and patient condition.",
"Primary thyroid lymphoma::: Treatment is generally based on lymphoma subtype and stage, commonly involving systemic therapy and radiotherapy. Surgery is usually limited to diagnostic or selected local indications."
],
complications:[
"Local invasion::: 🔹Recurrent laryngeal nerve involvement causing vocal cord palsy and hoarseness.<br>🔹Tracheal or oesophageal invasion causing airway or swallowing difficulty.",
"Regional spread::: Cervical lymph node metastasis, particularly in papillary carcinoma.",
"Distant metastasis::: 🔹Lung metastasis.<br>🔹Bone metastasis, which may cause pathological fracture.<br>🔹Other distant sites, depending on tumour type.",
"Advanced disease::: Airway compromise, dysphagia, weight loss, cachexia and reduced general condition."
],
prognosis:[
"Papillary carcinoma::: Generally excellent prognosis. The slide reports a 5-year survival rate of >95%.",
"Follicular carcinoma::: Generally good prognosis. The slide reports a 5-year survival rate of 85–90%.",
"Medullary carcinoma::: Prognosis is variable and depends on stage and extent of disease. The slide reports a 5-year survival rate of 70–80%.",
"Anaplastic carcinoma::: Very poor prognosis because of aggressive local invasion and early dissemination. The slide reports a 5-year survival rate of <10%.",
"Primary thyroid lymphoma::: Prognosis depends on lymphoma subtype, stage and response to treatment."
],
vivaQuestions:[
"Which is the most common thyroid malignancy?",
"Which thyroid carcinoma is associated with childhood radiation exposure?",
"What are the characteristic nuclear features of papillary carcinoma?",
"How is follicular carcinoma distinguished from follicular adenoma?",
"Which thyroid carcinoma arises from parafollicular C cells?",
"What is the role of serum calcitonin in thyroid malignancy?",
"What are the characteristic histological features of medullary carcinoma?",
"Which thyroid malignancy is associated with Hashimoto's thyroiditis?",
"What is the role of FNAC in the diagnosis of thyroid carcinoma?",
"Why is radioactive iodine ineffective in medullary thyroid carcinoma?"
],
seq: [
`A 40-year-old woman presents with a solitary hard thyroid nodule for 6 months with hoarseness of voice and a palpable cervical lymph node.
a) What is your provisional diagnosis?
b) Classify thyroid carcinoma.
c) Write down the investigations of this patient.
d) Write down the management of papillary carcinoma.`
],

saq: [
`Carcinoma thyroid:
a) Name 3 types of differentiated thyroid carcinoma.
b) Write down 3 features suggesting malignancy in a thyroid nodule.
c) Write down the postoperative management of papillary carcinoma.`
],

mcq: [
  {
    q: "Carcinoma thyroid",
    options: [
      { text: "Papillary carcinoma is the commonest type", answer: true },
      { text: "Follicular carcinoma spreads mainly by blood", answer: true },
      { text: "Medullary carcinoma arises from parafollicular C cells", answer: true },
      { text: "Anaplastic carcinoma has the best prognosis", answer: false },
      { text: "Papillary carcinoma spreads mainly by blood", answer: false }
    ],
    explanation: "Papillary:: lymphatic spread, best prognosis. Follicular:: blood spread. Anaplastic:: worst prognosis."
  }
],

sba: [
  {
    q: "Orphan Annie eye nuclei and psammoma bodies are characteristic of:",
    options: ["Follicular carcinoma", "Papillary carcinoma", "Medullary carcinoma", "Anaplastic carcinoma"],
    answer: 1,
    explanation: "Answer:: B. Papillary carcinoma<br>Spreads by lymphatics to cervical nodes. Treatment is thyroidectomy with radioiodine."
  }
],
},

"Branchial Cyst & Fistula":{
disease:"Branchial Cyst & Fistula",
images: [
{ src: "images/branchial_4.jpg", caption: "Branchial cyst" },
],
extraImages: [
{ section: "Epidemiology", position: "after", src: "images/branch3.jpg", caption:"Branchial & Thyroglossal cyst " },
{ section: "Classification", position: "after", src: "images/Branchial_2.jpg", caption:"Branchial cleft" },
{ section: "Causes", position: "before", src: "images/branchial_1.jpg",caption:"Branchial sinus & cleft"},
],
definition:[
"Branchial Cyst::: A benign congenital epithelial cyst arising from remnants of the branchial apparatus, most commonly the second branchial cleft. It is usually located in the upper lateral neck, anterior to the sternocleidomastoid muscle (SCM).",
"Branchial Fistula::: An abnormal congenital tract connecting the skin of the neck to the pharynx or tonsillar fossa, resulting from persistence of the second branchial cleft and pouch."
],
epidemiology:[
"Branchial cyst::: Commonly presents in young adults and may enlarge slowly over several years.",
"Branchial fistula::: Usually presents during childhood or early adulthood."
],
anatomy:[
"Branchial Cyst — Site::: Most commonly located in the upper lateral neck, anterior to the upper one-third of the sternocleidomastoid muscle (SCM).",
"Branchial Fistula — Anatomical Course::: 🔹<b>External opening:</b> Along the anterior border of the lower part of SCM, usually near the junction of the middle and lower thirds.<br>🔹<b>Course:</b> Passes between the internal and external carotid arteries.<br>🔹<b>Internal opening:</b> Tonsillar fossa."
],
classification:[
"Classification According to Branchial Apparatus::: <b>1. First branchial cleft anomalies:</b> Usually occur around the external auditory canal, parotid region and periauricular area.<br><b>2. Second branchial cleft anomalies:</b> Most common; occur along the lateral neck, anterior to SCM.<br><b>3. Third branchial cleft anomalies:</b> Rare; may extend towards the pyriform sinus and lower neck.<br><b>4. Fourth branchial cleft anomalies:</b> Rare; commonly associated with the pyriform sinus and thyroid region.",
"Classification According to Presentation::: 🔹<b>Cyst:</b> Closed epithelial-lined cavity without an external or internal opening.<br>🔹<b>Sinus:</b> Tract with only one opening; the other end is blind.<br>🔹<b>Fistula:</b> Complete tract with both external and internal openings.",
"Bailey Classification of Second Branchial Cleft Cyst::: <b>Type I:</b> Superficial cyst, deep to platysma and anterior to SCM.<br><b>Type II:</b> Deep to SCM, posterior to the submandibular gland and adjacent to the carotid sheath. <b>Most common type.</b><br><b>Type III:</b> Extends between the internal and external carotid arteries.<br><b>Type IV:</b> Lies medial to the carotid sheath, close to the lateral pharyngeal wall.",
"Work Classification of First Branchial Cleft Anomaly::: <b>Type I:</b> Purely ectodermal duplication of the external auditory canal; usually located near the external auditory canal.<br><b>Type II:</b> Contains ectodermal and mesodermal elements; may involve the parotid gland and facial nerve."
],
causes:[
"Branchial Cyst — Embryology::: 🔹Failure of obliteration of the cervical sinus of His, derived from the second branchial cleft.<br>🔹Persistent epithelial remnants form an epithelial-lined cyst.<br>🔹The epithelial lining may be squamous or columnar.<br>🔹The cyst may enlarge slowly over years and may become secondarily infected.",
"Branchial Fistula — Embryology::: Persistence of both:<br>🔹Second branchial cleft (laterally).<br>🔹Second branchial pouch (medially).<br>This may form a complete fistula or an incomplete sinus."
],
symptoms:[
"Branchial Cyst::: 🔹Painless, slowly enlarging swelling on the lateral side of the neck.<br>🔹Usually located anterior to the upper one-third of SCM.<br>🔹May become painful if secondarily infected.",
"Branchial Fistula::: 🔹Mucous discharge from an external opening in the lower lateral neck.<br>🔹Discharge may increase during eating or upper respiratory tract infection (URTI).<br>🔹Pain and swelling may occur if the tract becomes infected."
],
signs:[
"Branchial Cyst::: 🔹Painless, fluctuant swelling in the upper lateral neck.<br>🔹Located anterior to the upper one-third of SCM.<br>🔹Does not move with swallowing or tongue protrusion, unlike a thyroglossal cyst.<br>🔹Usually non-transilluminant.",
"Branchial Fistula::: 🔹External opening in the lower neck, near the junction of the middle and lower thirds of SCM.<br>🔹Clear mucous discharge may be visible from the opening.<br>🔹Local pain or swelling may occur with infection."
],
investigations:[
"Ultrasonography (USG)::: 🔹Usually the first-line imaging investigation.<br>🔹Demonstrates the cystic nature, size and location of the lesion.<br>🔹Doppler may help assess vascularity and surrounding structures.",
"USG-guided FNAC::: 🔹May show cholesterol crystals, keratinized squamous cells and inflammatory cells.<br>🔹Helps distinguish cystic lesions from other neck masses.<br>🔹Important in adults to exclude cystic metastatic cervical lymph nodes.",
"Contrast-enhanced CT Neck::: 🔹Demonstrates the location, size and extent of the cyst or tract.<br>🔹Shows its relationship with SCM, carotid sheath, carotid arteries and surrounding structures.<br>🔹Useful for preoperative planning.",
"MRI Neck::: 🔹Provides detailed soft-tissue assessment.<br>🔹Useful for deep extension and complex fistulous tracts.",
"Fistulogram / Sinogram::: Contrast study through the external opening to demonstrate the course and extent of a sinus or fistulous tract.",
"Endoscopy::: 🔹Direct laryngoscopy or pharyngoscopy may identify the internal opening, particularly in the tonsillar fossa.<br>🔹Pyriform sinus examination is important when third or fourth branchial anomalies are suspected.",
"Histopathology::: Examination of the excised specimen confirms the epithelial lining and helps exclude other pathological lesions."
],
treatment:{
conservative:[
"Control of infection::: Treat associated infection with appropriate antimicrobial therapy before definitive surgery.",
"Preoperative assessment::: Assess the extent of the lesion and its relationship with adjacent structures before surgical excision."
],
surgical:[
"Excision of branchial cyst",
"Complete excision of branchial fistula tract"
]
},
advice:[
"Branchial Cyst::: 🔹Elective surgical excision is the definitive treatment.<br>🔹Surgery should be performed after controlling any active infection.<br>🔹Complete dissection and removal of the cyst are important to reduce recurrence.",
"Branchial Fistula::: 🔹Complete surgical excision of the entire tract is the definitive treatment.<br>🔹A stepladder incision approach may be used to facilitate removal of the tract.<br>🔹Surgery should be performed when the infection has settled.",
"Clinical Caution::: In adults, a new lateral cystic neck mass should not automatically be assumed to be a congenital branchial cyst. Cystic metastatic cervical lymphadenopathy, particularly from HPV-associated oropharyngeal squamous cell carcinoma, must be excluded."
],
complications:[
"Secondary infection::: Branchial cyst or fistula may become infected, resulting in pain, swelling and discharge.",
"Recurrence::: Incomplete removal of the cyst or fistulous tract may lead to recurrence.",
"Adjacent structure injury::: Surgical dissection may potentially injure nearby structures, including the carotid vessels, hypoglossal nerve, glossopharyngeal nerve and facial nerve, depending on the anomaly and its anatomical extent."
],
differentialDiagnosis:[
"Thyroglossal duct cyst::: Usually a midline neck swelling that moves with swallowing and tongue protrusion.",
"Cystic metastatic cervical lymph node::: Particularly important in adults; may arise from HPV-associated oropharyngeal SCC or papillary thyroid carcinoma.",
"Lymphatic malformation (cystic hygroma)::: Usually a soft, compressible, multiloculated neck swelling.",
"Dermoid cyst::: Commonly presents as a painless, slow-growing midline or submental swelling.",
"Necrotic cervical lymph node::: May occur due to tuberculosis or metastatic malignancy.",
"Parotid or other salivary gland lesion::: May present as a lateral neck or upper neck swelling."
],
prognosis:[
"Branchial Cyst::: Generally good prognosis following complete surgical excision.",
"Branchial Fistula::: Excellent prognosis following complete removal of the fistulous tract.",
"Recurrence::: Recurrence is uncommon after complete excision but may occur following incomplete removal."
],
vivaQuestions:[
"What is a branchial cyst?",
"What is the most common embryological origin of a branchial cyst?",
"What is the cervical sinus of His?",
"Where is a second branchial cleft cyst commonly located?",
"What is Bailey classification of second branchial cleft cyst?",
"Which type of Bailey classification is most common?",
"What is Work classification of first branchial cleft anomaly?",
"What is the difference between a branchial cyst, sinus and fistula?",
"Describe the anatomical course of a second branchial fistula.",
"Where is the internal opening of a second branchial fistula?",
"What are the common investigations for branchial cyst and fistula?",
"Why should cystic metastatic lymph node be excluded in an adult with a lateral neck cyst?"
],

seq: [
`A 25-year-old man presents with a painless, slowly growing swelling in the upper part of the neck, deep to the anterior border of the sternocleidomastoid muscle, for 1 year. The swelling is smooth, fluctuant and not transilluminant. Aspiration yields turbid fluid containing cholesterol crystals.
a) What is your diagnosis?
b) Describe the development (embryology) of this swelling.
c) Write down the differential diagnosis.
d) Write down the management.`
],

saq: [
`Branchial cyst:
a) Mention 4 clinical features of branchial cyst.
b) What are the characteristic findings of cyst fluid aspiration?
c) Write down the treatment.`,
`Branchial fistula:
a) Define branchial fistula.
b) Describe the course of a complete branchial fistula.
c) Mention 3 complications of branchial fistula.`
],
mcq: [
  {
    q: "Branchial cyst",
    options: [
      { text: "Arises from the second branchial cleft", answer: true },
      { text: "Lies along the anterior border of sternocleidomastoid at the junction of its upper and middle thirds", answer: true },
      { text: "Aspirate shows cholesterol crystals", answer: true },
      { text: "Moves with deglutition and protrusion of the tongue", answer: false },
      { text: "Is treated by aspiration alone", answer: false }
    ],
    explanation: "Treatment:: complete surgical excision. Aspiration alone leads to recurrence."
  }
],

sba: [
  {
    q: "A young adult has a painless lateral neck swelling at the anterior border of sternocleidomastoid. Aspirate shows cholesterol crystals. The diagnosis is:",
    options: ["Thyroglossal cyst", "Branchial cyst", "Cystic hygroma", "Dermoid cyst"],
    answer: 1,
    explanation: "Answer:: B. Branchial cyst<br>Cholesterol crystals in the aspirate are characteristic."
  }
],
},

"Thyroglossal Cyst & Fistula": {
disease:"Thyroglossal Cyst & Fistula",
images: [
{ src: "images/Tg3.jpg", caption: "Thyroglossal cyst" },
],
extraImages: [
{ section: "Epidemiology", position: "after", src: "images/Tg1.jpg", caption:"Embryological descent" },
{ section: "Definition", position: "after", src: "images/Tg4.jpg", caption:"Thyroglossal fistula" },
{ section: "Causes", position: "before", src: "images/Tg2.jpg",caption:"Anatomical position"},
],
definition:[
"Thyroglossal Cyst::: A congenital midline neck cyst resulting from persistence of the thyroglossal duct, which normally disappears after descent of the thyroid gland from the foramen cecum to its final position in the neck.",
"Thyroglossal Fistula::: An epithelial-lined tract that develops following rupture of a thyroglossal duct cyst or incomplete surgical excision. It usually presents with persistent or intermittent discharge from a midline neck opening."
],
epidemiology:[
"Most common congenital midline neck cyst.",
"Usually presents in childhood or adolescence, but may become apparent at any age.",
"Occurs equally in males and females.",
"Most commonly located just below the hyoid bone."
],
anatomy:[
"Embryological origin::: The thyroid gland develops from an endodermal thickening at the foramen cecum, located at the junction of the anterior two-thirds and posterior one-third of the tongue.",
"Descent::: The developing thyroid descends in the midline through the thyroglossal duct, passing close to or through the hyoid bone, to reach its final position anterior to the upper trachea.",
"Normal development::: The thyroglossal duct normally becomes obliterated by approximately the 8th–10th week of embryonic life.",
"Persistence::: Failure of complete obliteration results in a persistent epithelial remnant, which may form a cyst anywhere along the descent pathway.",
"Extent::: The tract extends from the foramen cecum to the thyroid gland, passing in close relation to the hyoid bone.",
"Clinical importance::: The close relationship of the tract to the hyoid bone explains the characteristic upward movement of the cyst during tongue protrusion and the need to remove the central part of the hyoid bone during Sistrunk operation."
],
classification:[
"According to anatomical location::: 🔹 <b>Lingual:</b> At the base of the tongue.<br>🔹 <b>Suprahyoid:</b> Above the hyoid bone.<br>🔹 <b>Hyoid:</b> At or around the hyoid bone.<br>🔹 <b>Infrahyoid:</b> Below the hyoid bone; the commonest clinical presentation is just below the hyoid.<br>🔹 <b>Intrathyroidal:</b> Within the thyroid gland.",
"According to clinical presentation::: 🔹 <b>Thyroglossal duct cyst:</b> A closed cystic lesion.<br>🔹 <b>Thyroglossal sinus:</b> A tract with one opening, usually following rupture or drainage of a cyst.<br>🔹 <b>Thyroglossal fistula:</b> A tract communicating between two epithelial surfaces; clinically, the term is also commonly used for a persistent draining opening after cyst rupture or surgery."
],
causes:[
"Failure of involution of the thyroglossal duct during embryological development.",
"Secondary infection of a persistent thyroglossal duct remnant may cause cyst enlargement.",
"Spontaneous rupture of an infected thyroglossal duct cyst.",
"Incomplete excision during previous surgery.",
"Repeated infection and drainage may result in a persistent sinus or fistulous tract."
],
pathology:[
"Persistence of epithelial remnants along the thyroglossal duct.",
"Secretions accumulate within the remnant, resulting in cyst formation.",
"The cyst may contain clear, mucoid or infected material.",
"The cyst wall is usually lined by pseudostratified ciliated columnar or stratified squamous epithelium.",
"Thyroid follicles may be present in the cyst wall.",
"Secondary infection may produce inflammation, abscess formation and rupture.",
"Rarely, malignant transformation occurs, most commonly papillary thyroid carcinoma."
],
symptoms:[
"Thyroglossal Cyst::: 🔹 Painless, slowly enlarging midline neck swelling.<br>🔹 Usually situated just below the hyoid bone.<br>🔹 Swelling may become painful and increase in size during infection.<br>🔹 Dysphagia or breathing difficulty may occur with a large or lingual cyst.",
"Thyroglossal Fistula::: 🔹 Persistent or intermittent discharge from a small midline neck opening.<br>🔹 Mucous or purulent discharge.<br>🔹 Skin irritation, redness or crusting around the opening.<br>🔹 History of previous midline neck swelling, infection, incision or surgery."
],
signs:[
"Thyroglossal Cyst::: 🔹 Smooth, rounded, cystic midline neck swelling.<br>🔹 Usually located just below the hyoid bone.<br>🔹 Non-tender unless infected.<br>🔹 Moves upward on protrusion of the tongue (classic clinical sign).<br>🔹 Moves with swallowing.<br>🔹 Usually non-transilluminant.<br>🔹 May be tender, red and inflamed during secondary infection.",
"Thyroglossal Sinus/Fistula::: 🔹 Small opening in the midline of the neck.<br>🔹 Mucous or purulent discharge.<br>🔹 Surrounding skin may show irritation, redness or crusting.<br>🔹 The opening or tract may move with tongue protrusion.<br>🔹 A previous history of midline neck swelling, infection, incision or surgery may be present."
],
investigations:[
"Ultrasonography of Neck::: First-line investigation. Confirms the cystic nature and location of the lesion and identifies the presence and location of a normally situated thyroid gland.",
"Thyroid Function Tests::: TSH and free T4 when clinically indicated, particularly if thyroid ectopia or thyroid dysfunction is suspected.",
"FNAC::: Not routinely required in a typical uncomplicated cyst. Consider in adults, atypical or solid lesions, suspicious imaging findings or suspected malignancy.",
"CT Scan of Neck::: Useful for large, deep, lingual, infected or anatomically complex lesions and recurrent cases.",
"MRI::: Useful for defining soft-tissue extent, particularly in lingual or recurrent lesions.",
"Fistulography/Sinography::: May help delineate a persistent sinus or fistulous tract; not routinely necessary in every case.",
"Indirect/Direct Laryngoscopy::: Consider when a lingual cyst or base-of-tongue extension is suspected.",
"Histopathology::: Examination of the excised specimen confirms the diagnosis and detects unexpected malignancy."
],
treatment:{
conservative:[
"Observation::: Small, asymptomatic lesions may be monitored in selected cases, but definitive treatment is usually surgical.",
"Antibiotics::: Treat secondary bacterial infection with appropriate antibiotics.",
"Incision and Drainage::: Required when an abscess develops. This is not definitive treatment and may result in a persistent sinus or fistula.",
"Control acute infection before definitive surgery."
],
surgical:[
"Sistrunk Operation (Gold Standard)",
"Excision of thyroglossal cyst",
"Removal of the middle third of the hyoid bone",
"Excision of the central suprahyoid tract and a core of tissue extending towards the foramen cecum",
"Excision of persistent thyroglossal sinus or fistula tract",
"Revision Sistrunk operation for recurrent disease"
]
},
advice:[
"Confirm the presence of a normally located thyroid gland by ultrasonography before surgery, because ectopic thyroid may occasionally be the only functioning thyroid tissue.",
"Treat acute infection before definitive surgery.",
"Explain the possibility of recurrence, particularly after simple cyst excision or incomplete removal of the tract.",
"Histopathological examination of the excised specimen is recommended.",
"Follow up after surgery to detect recurrence or persistent discharge."
],
complications:[
"Secondary infection.",
"Abscess formation.",
"Spontaneous rupture.",
"Persistent sinus or fistula formation.",
"Recurrence after incomplete excision or inadequate surgery.",
"Airway obstruction or dysphagia in large or lingual cysts.",
"Rarely, carcinoma, most commonly papillary thyroid carcinoma."
],
differentialDiagnosis:[
"Dermoid Cyst::: Usually midline, often in the submental region; does not characteristically move with tongue protrusion.",
"Thyroid Nodule or Ectopic Thyroid::: Moves with swallowing; ultrasonography helps differentiate.",
"Enlarged Prelaryngeal Lymph Node.",
"Submental Lymphadenopathy.",
"Branchial Cyst::: Usually presents as a lateral neck swelling.",
"Laryngocele::: May enlarge with coughing or Valsalva manoeuvre.",
"Other congenital midline neck cysts."
],
prognosis:[
"Generally excellent after adequate Sistrunk operation.",
"Recurrence is low, commonly reported as less than 5% after a properly performed Sistrunk operation.",
"Recurrence is more likely after simple cyst excision, incomplete tract removal or surgery during active infection.",
"Malignant transformation is rare."
],
vivaQuestions:[
"1. What is a thyroglossal duct cyst?",
"2. What is the embryological origin of a thyroglossal duct cyst?",
"3. Where is the most common site of a thyroglossal cyst?",
"4. Why does a thyroglossal cyst move on protrusion of the tongue?",
"5. Why does it move during swallowing?",
"6. What is the characteristic clinical sign of a thyroglossal cyst?",
"7. What are the differential diagnoses of a midline neck swelling?",
"8. What is the first-line investigation?",
"9. Why is it important to identify a normal thyroid gland before surgery?",
"10. What is a Sistrunk operation?",
"11. Why is the central part of the hyoid bone removed during Sistrunk operation?",
"12. Why is simple excision associated with recurrence?",
"13. What are the complications of a thyroglossal cyst?",
"14. What are the causes of thyroglossal fistula?",
"15. What is the commonest malignancy associated with a thyroglossal duct cyst?"
],
seq: [
`A 10-year-old boy presents with a painless swelling in the midline of the neck below the hyoid bone for 1 year. The swelling moves upward on protrusion of the tongue and on deglutition.
a) What is your diagnosis?
b) Describe the development of this swelling.
c) Write down the differential diagnosis.
d) Write down the management.`
],

saq: [
`Thyroglossal cyst:
a) Mention 4 sites of thyroglossal cyst.
b) Mention 3 complications of thyroglossal cyst.
c) Write down the treatment.`,

`Sistrunk's operation:
a) What is Sistrunk's operation?
b) Why is the central part of the hyoid bone removed?
c) Mention 3 complications of this operation.`
],

mcq: [
  {
    q: "Thyroglossal cyst",
    options: [
      { text: "Moves up on protrusion of the tongue", answer: true },
      { text: "Commonest site is subhyoid", answer: true },
      { text: "Is treated by the Sistrunk operation", answer: true },
      { text: "Arises from the second branchial cleft", answer: false },
      { text: "Excision of the cyst alone, without the hyoid, is adequate", answer: false }
    ],
    explanation: "Sistrunk operation:: cyst, track and central part of the hyoid bone are removed. Cyst excision alone has a high recurrence."
  }
],

sba: [
  {
    q: "What is the treatment of choice for a thyroglossal cyst?",
    options: ["Aspiration", "Simple excision", "Sistrunk operation", "Total thyroidectomy"],
    answer: 2,
    explanation: "Answer:: C. Sistrunk operation<br>Removes the cyst, its track and the central hyoid bone."
  }
],
},

"Cystic Hygroma": {
disease:"Cystic Hygroma (Lymphatic Malformation)",
images: [
{ src: "images/Ch3.jpg", caption: "Cystic hygroma" },
],
extraImages: [
{ section: "Epidemiology", position: "after", src: "images/Ch1.jpg", caption:"Embryological view" },
{ section: "Definition", position: "after", src: "images/Ch2.jpg", caption:"Cystic hygroma" },
],
definition:[
"Cystic Hygroma::: A congenital lymphatic malformation characterized by large, thin-walled, multiloculated cystic masses filled with lymphatic fluid.",
"It commonly occurs in the posterior triangle of the neck and may extend into adjacent anatomical spaces."
],
epidemiology:[
"Usually congenital and commonly present at birth or detected during early childhood.",
"Most commonly affects the head and neck region.",
"May enlarge progressively or become apparent following infection or hemorrhage.",
"May be associated with chromosomal abnormalities and certain genetic syndromes."
],
anatomy:[
"Development of lymphatic system::: The lymphatic system develops from six primary lymph sacs.",
"Primary lymph sacs::: Two jugular, two iliac, one retroperitoneal and one cisterna chyli.",
"Embryological origin::: Cystic hygroma commonly arises from abnormal development of the jugular lymphatic sacs.",
"Mechanism::: Failure of normal communication between the embryonic lymphatic sacs and the venous system, particularly near the internal jugular vein, results in abnormal lymphatic drainage.",
"Pathogenesis::: Poor lymphatic drainage leads to accumulation of lymph and formation of dilated lymphatic spaces and cystic lesions.",
"Common anatomical site::: Posterior triangle of the neck, often involving the region around the internal jugular vein and adjacent soft tissues."
],
classification:[
"According to cyst size (ISSVA-based clinical classification)::: 🔹 <b>Macrocystic:</b> Large cystic spaces, generally greater than 2 cm.<br>🔹 <b>Microcystic:</b> Small cystic spaces, generally less than 2 cm.<br>🔹 <b>Mixed:</b> Contains both macrocystic and microcystic components.",
"According to anatomical location::: 🔹 <b>Cervical:</b> Located in the neck; most common site.<br>🔹 <b>Axillary:</b> Located in the axilla.<br>🔹 <b>Mediastinal:</b> Extends into the mediastinum."
],
causes:[
"Primary congenital developmental error of the lymphatic system.",
"Failure of normal communication between embryonic lymphatic sacs and the venous system.",
"Genetic associations::: 🔹 <b>Turner syndrome (45,X).</b><br>🔹 <b>Down syndrome (Trisomy 21).</b><br>🔹 <b>Trisomy 13.</b><br>🔹 <b>Trisomy 18.</b><br>🔹 <b>Noonan syndrome.</b>",
"Secondary causes::: 🔹 <b>Trauma:</b> Rare.<br>🔹 <b>Infection:</b> Rare."
],
pathology:[
"Abnormal development of lymphatic channels and sacs.",
"Failure of normal lymphatic drainage results in accumulation of lymphatic fluid.",
"Formation of multiple dilated lymphatic spaces of variable sizes.",
"The lesion consists of thin-walled, endothelial-lined lymphatic spaces.",
"Macrocystic lesions contain large fluid-filled spaces, whereas microcystic lesions contain multiple small spaces.",
"Lesions may infiltrate surrounding tissues and may not have a well-defined capsule.",
"Secondary infection or intracystic hemorrhage may cause sudden enlargement."
],
symptoms:[
"Usually presents as a painless, slowly enlarging swelling, commonly in the neck.",
"May be present at birth or become apparent during infancy or childhood.",
"Sudden increase in size may occur following infection or hemorrhage.",
"Pressure symptoms in large lesions::: 🔹 <b>Dyspnea or stridor.</b><br>🔹 <b>Dysphagia or feeding difficulty.</b><br>🔹 <b>Hoarseness.</b><br>🔹 <b>Airway compression.</b>"
],
signs:[
"Soft, cystic and fluctuant swelling.",
"Painless and compressible.",
"Multiloculated mass.",
"Brilliant transillumination may be positive, particularly in superficial macrocystic lesions.",
"Ill-defined margins due to infiltration into surrounding tissues.",
"Usually non-tender unless infected or hemorrhagic.",
"May increase in size during crying or coughing, as described in the supplied slides.",
"Large cervical lesions may cause displacement or compression of adjacent structures."
],
investigations:[
"Clinical Examination::: Assess the site, size, consistency, extent, compressibility, transillumination and presence of airway or swallowing compromise.",
"Transillumination Test::: Often positive due to the fluid-filled cystic spaces; however, a negative result does not exclude the diagnosis.",
"Ultrasonography::: Shows a multiloculated cystic mass and helps identify the extent and cystic components.",
"Colour Doppler::: Helps assess vascularity and differentiate vascular lesions from lymphatic malformations.",
"MRI::: Best investigation for defining the extent, deep tissue involvement and relationship with surrounding structures.",
"CT Scan::: Useful when airway compression, bone involvement or mediastinal extension is suspected.",
"Prenatal Ultrasonography::: May detect cystic hygroma during fetal screening.",
"Chromosomal Analysis::: Consider karyotyping or appropriate genetic testing when prenatal or clinical findings suggest an associated chromosomal abnormality.",
"Histopathology::: May be performed after excision when required to confirm the diagnosis."
],
treatment:{
conservative:[
"Observation::: Selected small, asymptomatic lesions may be monitored with clinical and imaging follow-up.",
"Supportive Management::: Monitor respiratory status and feeding in large cervical lesions.",
"Airway Stabilization::: Essential in patients with significant airway obstruction; early specialist airway management may be required.",
"Antibiotics::: Treat secondary infection or cellulitis.",
"Management of Hemorrhage::: Assess sudden enlargement and airway compromise. Aspiration may be considered selectively under imaging guidance when clinically indicated."
],
surgical:[
"Surgical Excision",
"Complete excision of cystic hygroma where anatomically feasible",
"Partial excision or debulking for extensive lesions involving vital structures",
"Image-guided aspiration",
"Image-guided sclerotherapy",
"Airway procedures when required for severe airway compromise"
]
},
advice:[
"Assess airway patency in every patient with a large cervical lesion.",
"MRI is useful for planning treatment in extensive or deep lesions.",
"Complete surgical excision may be difficult when the lesion infiltrates surrounding tissues or involves vital structures.",
"Inform parents about the possibility of recurrence, especially in diffuse or incompletely excised lesions.",
"Long-term clinical follow-up is important after treatment."
],
complications:[
"Secondary infection of the cyst.",
"Intracystic hemorrhage causing sudden enlargement.",
"Secondary cellulitis.",
"Airway compression and respiratory distress.",
"Dysphagia and feeding difficulty.",
"Hoarseness due to involvement or compression of adjacent nerves.",
"Cosmetic deformity.",
"Recurrence after incomplete excision or treatment."
],
differentialDiagnosis:[
"Branchial Cyst::: Usually a well-defined lateral neck cyst, commonly anterior to the upper third of sternocleidomastoid.",
"Thyroglossal Duct Cyst::: Midline neck swelling that moves with tongue protrusion and swallowing.",
"Dermoid Cyst::: Usually a well-defined midline or submental swelling.",
"Haemangioma::: Vascular lesion that may show bluish discoloration and increased vascularity on Doppler.",
"Venous Malformation::: Compressible vascular lesion that may enlarge with dependency or Valsalva manoeuvre.",
"Lipoma::: Soft, usually non-transilluminant, solid swelling.",
"Enlarged Cervical Lymph Nodes::: Usually discrete nodular swellings rather than multiloculated cystic masses."
],
prognosis:[
"Generally good with appropriate treatment.",
"Complete excision may provide a good outcome when anatomically feasible.",
"Recurrence is reported in approximately 10–15% in the supplied slides, but rates vary according to lesion extent, treatment modality and completeness of treatment.",
"Diffuse, infiltrative and microcystic lesions have a higher risk of residual disease and recurrence.",
"Airway and feeding outcomes depend on the extent and anatomical involvement of the lesion."
],
vivaQuestions:[
"1. What is cystic hygroma?",
"2. What is the embryological origin of cystic hygroma?",
"3. How many primary lymph sacs develop during embryogenesis?",
"4. What is the most common site of cystic hygroma?",
"5. Mention the other common sites of cystic hygroma.",
"6. What are the genetic associations of cystic hygroma?",
"7. What are the characteristic clinical features?",
"8. Why is transillumination positive in cystic hygroma?",
"9. What are the pressure symptoms of a large cervical cystic hygroma?",
"10. What is the best investigation to assess the extent of the lesion?",
"11. What are the treatment options for cystic hygroma?",
"12. Mention the sclerosing agents used in cystic hygroma.",
"13. What are the complications of cystic hygroma?",
"14. What are the causes of sudden enlargement of cystic hygroma?",
"15. What is the prognosis after treatment?"
],
seq: [
`A 2-year-old child presents with a soft, painless swelling in the posterior triangle of the neck since birth. The swelling is cystic, compressible and brilliantly transilluminant.
a) What is your diagnosis?
b) Write down the clinical features.
c) Write down the differential diagnosis.
d) Write down the management.`
],

saq: [
`Cystic hygroma:
a) Mention 3 common sites of cystic hygroma.
b) Mention 4 complications of cystic hygroma.
c) What are the investigations for cystic hygroma?`,

`Cystic hygroma:
a) Mention 3 modes of treatment.
b) Mention 3 complications of surgical excision.
c) mention 3 differential diagnosis.`
],
mcq: [
  {
    q: "Cystic hygroma",
    options: [
      { text: "Is a congenital lymphatic malformation", answer: true },
      { text: "Commonest site is the posterior triangle of the neck", answer: true },
      { text: "Transilluminates brilliantly", answer: true },
      { text: "Is commonly malignant", answer: false },
      { text: "Sclerotherapy is a treatment option", answer: true }
    ],
    explanation: "Cystic hygroma:: benign, soft and fluctuant. Treatment is excision or sclerotherapy."
  }
],

sba: [
  {
    q: "A newborn has a soft, cystic, brilliantly transilluminant swelling in the posterior triangle of the neck. The most likely diagnosis is:",
    options: ["Branchial cyst", "Cystic hygroma", "Thyroglossal cyst", "Lipoma"],
    answer: 1,
    explanation: "Answer:: B. Cystic hygroma<br>Congenital lymphatic malformation, transilluminates brilliantly."
  }
],
},

});
window.entDiseaseContent = entDiseaseContent;