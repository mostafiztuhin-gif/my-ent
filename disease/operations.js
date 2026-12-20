var entData = window.entData || {};

/* Operations chapter added to each region's chapter list.
   To add a new operation name, just add it to the relevant "diseases" array below. */
entData.Ear = entData.Ear || [];
entData.Ear.push({
  chapter: "Operations",
  type: "operation",
  diseases: ["Myringoplasty & Tympanoplasty", "Mastoidectomy", "Stapedectomy"]
});

entData.Nose = entData.Nose || [];
entData.Nose.push({
  chapter: "Operations",
  type: "operation",
  diseases: ["SMR & Septoplasty"]
});

entData.Neck = entData.Neck || [];
entData.Neck.push({
  chapter: "Operations",
  type: "operation",
  diseases: ["Thyroidectomy"]
});

entData.Throat = entData.Throat || [];
entData.Throat.push({
  chapter: "Operations",
  type: "operation",
  diseases: ["Tonsillectomy"]
});

window.entData = entData;

var entOperationContent = window.entOperationContent || {};
Object.assign(entOperationContent, {
 
    "Myringoplasty & Tympanoplasty": {
    operation: "Myringoplasty & Tympanoplasty",
    image: "images/myrin.jpg",
    imageCaption: "Myringoplasty",
    extraImages: [
  { section: "Indications", position: "before", src: "images/tymp.jpg", caption: "Tympanoplasty types" }
],
    introduction: [
        "Myringoplasty:: is surgical repair of a tympanic membrane perforation alone, without touching the ossicular chain.<br> Tympanoplasty:: is a more comprehensive procedure that repairs the perforation and reconstructs the ossicular chain to restore the sound-conducting mechanism.<br>Tympanoplasty Types:::(Wullstein Classification)<br>Type I → Membrane only<br>Type II → Malleus lost<br>Type III → Malleus + Incus lost<br>Type IV → Only Stapes remains<br>Type V → New Window (fenestration)",
 ],
    indications: [
      "Dry, mucosal (safe) type CSOM with a persistent tympanic membrane perforation — ear dry for at least 6 weeks",
      "Recurrent ear infections due to a persistent perforation",
      "Conductive hearing loss from perforation ± ossicular discontinuity",
      "Traumatic perforation that has failed to heal spontaneously",
      "To permit safer bathing/swimming and prevent recurrent infection",
      "Before hearing aid fitting in selected cases"
    ],
    contraindications: [
      "Actively discharging (wet) ear — infection must be controlled and the ear kept dry before surgery",
      "Only hearing ear with poor cochlear reserve (relative)",
      "Significant eustachian tube dysfunction — poorer prognosis (relative)",
      "Very young children — often deferred to allow eustachian tube maturation and reduce recurrence (controversial, case-dependent)",
      "Uncontrolled systemic illness increasing anaesthetic/surgical risk"
    ],
    anesthesia: [
    "Local anesthesia with sedation:: — for adults, cooperative patients",
    "General anesthesia:: — for children or when combined with mastoid surgery"
  ],
    position: "Supine, head turned to the opposite side with the operated ear facing upward; head stabilised on a ring or headrest for microscope access.",
    procedure: [
      "Approach::: chosen based on perforation size/location — transcanal, endaural, or postaural",
      "Perforation preparation:::Perforation margin freshened to create a raw edge for graft take",
      "Tympanomeatal flap elevated (endaural/postaural approach) to access the middle ear",
      "Graft material::: — temporalis fascia (most common), tragal perichondrium/cartilage, or vein graft",
      "Graft placement:::<b>Underlay technique:</b><br>🔹Placement:: graft placed medial to the remnant drum, supported by gelfoam in the middle ear — most widely used",
      "<b>Overlay technique:</b><br>🔹Placement:: graft placed lateral to the fibrous annulus — less common, higher risk of lateralisation/blunting",
      "In tympanoplasty, the ossicular chain is assessed and reconstructed as needed using autograft ossicle, homograft, or a prosthesis (PORP/TORP) according to Wullstein type",
      "Tympanomeatal flap repositioned; external canal packed with gelfoam or ribbon gauze",
      "Packing::: Middle ear packed with gel foam to support the graft; ear canal packed with ribbon gauze or similar dressing",
      "Closure::: Incision closed in layers if an endaural/postaural approach was used"
    ],
    postOpAdvice: [
      "Keep the ear completely dry; avoid water entry for several weeks",
      "Avoid forceful nose blowing, air travel, and heavy exertion in the immediate post-operative period",
      "Attend follow-up visits for pack removal and graft assessment",
      "Avoid loud noise exposure until healing is confirmed",
      "Review with audiometry a few weeks after surgery to assess hearing improvement"
    ],
    complications: [
      "Graft failure / re-perforation",
      "Infection",
      "No hearing improvement, or rarely worsened hearing (sensorineural loss)",
      "Chorda tympani injury — taste disturbance",
      "Facial nerve injury (rare)",
      "Transient tinnitus or vertigo",
      "Graft lateralisation or anterior blunting",
      "Residual or recurrent perforation"
    ],
    table: {
      title: "Myringoplasty vs Tympanoplasty",
      headers: ["Feature", "Myringoplasty", "Tympanoplasty"],
      rows: [
        ["Definition", "Repair of TM perforation only", "Repair of TM + ossicular chain reconstruction"],
        ["Ossicular chain", "Not addressed", "Assessed and reconstructed if needed"],
        ["Classification", "No formal type system", "Wullstein Types I–V"],
        ["Aim", "Close perforation, prevent infection", "Close perforation + restore sound conduction"],
        ["Hearing improvement", "Limited (only if ossicles intact)", "Greater potential improvement"],
        ["Complexity", "Relatively simpler", "More complex; may require a prosthesis"]
      ]
  },
table1: {
  title: "Tympanoplasty Types (Wullstein Classification)",
  headers: ["Type", "Ossicular Status", "Procedure (In Short)"],
  rows: [
    ["Type I", "Ossicles intact", "Myringoplasty: Repair of the tympanic membrane only."],
    ["Type II", "Malleus damaged", "Graft placed onto the incus or remaining malleus."],
    ["Type III", "Malleus & incus absent", "Graft placed directly onto the stapes (columella effect)."],
    ["Type IV", "Only stapes remains", "Graft protects the round window while sound reaches the inner ear through the stapes."],
    ["Type V", "Stapes footplate fixed", "Creation of a new fenestra (window) in the lateral semicircular canal (historical, rarely performed today)."]
  ],
},
},
  "Stapedectomy": {
  operation: "Stapedectomy",

  },

  "SMR & Septoplasty": {
    operation: "SMR (Submucous Resection) & Septoplasty",
    image: "images/septo.jpg",
    imageCaption: "Septoplasty",
  
    introduction: "<b>SMR</b> is the older, more radical technique in which most of the deviated cartilage and bone are removed, leaving only a narrow supporting strut.<br> <b>Septoplasty</b> is the modern, cartilage-conserving alternative that reshapes or conservatively excises only the deviated segments while preserving structural support. — it has lower risk of cosmetic and functional complications.",
    indications: [
      "Symptomatic deviated nasal septum causing nasal obstruction",
      "Recurrent or chronic sinusitis attributable to septal deviation",
      "Contact headache from a septal spur touching the lateral nasal wall",
      "Recurrent epistaxis originating from a deviated/spurred septum",
      "Necessary access or correction before other nasal surgery (FESS, rhinoplasty)"
    ],
    contraindications: [
      "Young children / unfinished nasal skeletal growth — SMR particularly avoided due to risk of growth disturbance",
      "Active sinonasal or systemic infection — deferred until controlled",
      "Uncorrected bleeding disorder or anticoagulant use",
      "Atrophic rhinitis (relative — mucosal preservation is critical)",
      "Uncontrolled comorbidity increasing anaesthetic risk"
    ],
    anesthesia: "Local anaesthesia with sedation:: - preferred in cooperative adults.<br> General anaesthesia:: - preferred in children, anxious patients, or when combined with other procedures such as FESS or rhinoplasty.",
    position: "Supine with the head end of the table slightly elevated <b>(reverse Trendelenburg)</b> to reduce venous congestion and intraoperative bleeding;<br> surgeon position:: - right side of patient head end",
    procedure: [
      "Infiltration (2% xylocaine + 1:50,000 adrenaline) of nasal septum.<br>SMR (Submucous Resection):::Killian's incision is made on the septum; mucoperichondrial flap raised on one side, mucoperiosteal flap on the other.",
      "Resection:: the deviated cartilage and bone are widely removed, leaving only a narrow dorsal and caudal (L-shaped) strut for support.",
      "Closure:: flaps are re-draped and the septum is stabilised, traditionally with bilateral nasal packing.",
      "Septoplasty:::A hemitransfixion or Freer's incision is used; mucoperichondrial and mucoperiosteal flaps are elevated with careful preservation of tissue.",
      "Correction:: only the deviated segment of cartilage/bone is conservatively excised, scored, or repositioned — the dorsal and caudal L-strut is deliberately preserved to maintain nasal support.",
      "Fixation:: flaps are re-approximated with transseptal ± quilting sutures; packing is minimised or avoided in most modern techniques (Doyle splints may be used instead)."
    ],
    postOpAdvice: [
      "Avoid nose blowing, heavy lifting, and strenuous activity for about 2 weeks",
      "Keep the head elevated to reduce swelling in the early post-operative period",
      "Begin gentle saline nasal irrigation once packing/splints are removed",
      "Avoid trauma to the nose during healing",
      "Attend follow-up for pack or splint removal and to check for adhesions",
      "Report heavy bleeding, fever, or severe pain promptly"
    ],
    complications: [
      "Septal haematoma — needs prompt drainage to prevent abscess and cartilage necrosis",
      "Septal perforation",
      "Saddle nose deformity — a classic risk of radical SMR due to loss of dorsal/caudal support; less common after septoplasty",
      "Adhesions/synechiae between septum and turbinate",
      "Infection",
      "Persistent or recurrent deviation",
      "Anosmia or hyposmia (rare)",
      "CSF leak (very rare, with aggressive posterosuperior dissection)"
    ],
    table: {
  title: "Difference between SMR and Septoplasty",
  headers: ["Feature", "SMR", "Septoplasty"],
  rows: [
    ["Nature of Surgery", "Radical surgery", "Conservative surgery"],
    ["Age", "Not done below 17 years (Children)", "Can be done below 17 years (Children)"],
    ["Incision", "Killian's incision", "Freer's incision"],
    ["Flap Elevation", "Flap elevated on both sides", "Flap elevated on one side"],
    ["Cartilage", "Most of cartilage removed", "Most of cartilage preserved"],
    ["Anterior Septal Dislocation", "Cannot correct", "Can correct"],
    ["Revision Surgery", "Difficult", "Relatively easy"],
    ["Complications", "Common", "Rare"],
    ["Septal Perforation", "Higher chance", "Rare"],
    ["Nasal Deformity", "May be present", "Absent"]
  ]
},
 vivaQuestions: [
   "Tell difference between SMR and septoplasty",
   "What are the common complications of SMR operation?"
],
  },

  "Tonsillectomy": {
    operation: "Tonsillectomy",
    /* ... */
  }
  // Nose, Throat, Neck-এর বাকি অপারেশনগুলোও এখানেই
});
window.entOperationContent = entOperationContent;