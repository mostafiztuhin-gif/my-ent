/* ---------------- ICONS (simple line icons per region) ---------------- */
const entIcons = {
  Ear: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3c-2.8 1.3-4.5 4-4.5 7.2 0 4.6 3.6 8.3 8.3 8.3.9 0 1.7-.7 1.7-1.7 0-.6-.3-1.1-.8-1.4-.5-.3-.8-.8-.8-1.4 0-.9.7-1.7 1.7-1.7h1.4c2.3 0 4.2-1.9 4.2-4.2C19.2 4.6 15 1 10.3 2.2"/></svg>`,
  Nose: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3c0 3-2.5 5.6-2.5 9.2A5.5 5.5 0 0 0 12 17.7a5.5 5.5 0 0 0 5.5-5.5"/><path d="M12 17.7v1.6a2 2 0 0 1-2 2H9"/><circle cx="9.6" cy="14.5" r=".6" fill="currentColor" stroke="none"/><circle cx="14.4" cy="14.5" r=".6" fill="currentColor" stroke="none"/></svg>`,
  Throat: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4a3 3 0 0 0 6 0V3"/><path d="M12 11v3"/><rect x="9" y="14" width="6" height="6" rx="3"/><path d="M9 20v1M15 20v1"/></svg>`,
  Neck: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="3.2"/><path d="M9.5 9c0 2.5.5 3.5-1.5 5-1.6 1.2-2.5 2.6-2.5 4.5"/><path d="M14.5 9c0 2.5-.5 3.5 1.5 5 1.6 1.2 2.5 2.6 2.5 4.5"/></svg>`,
  MCQ: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/></svg>`,
  OSPE: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 16l-5-4-7 7"/></svg>`
};
const entChapterIcons = {
  Ear: "ear.jpg",
  Nose: "nose.jpg",
  Throat: "throat.jpg",
  Neck: "neck.jpg",
  MCQ: "mcq.jpg",
  OSPE: "ospe.jpg"
};

/* ---------------- STATE ---------------- */
let entCurrentCategory = null;
let entCurrentChapterIndex = null;

function entEscapeHtml(str){
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
/* Convert "Word:::" ->  bold-blue heading (line break after) and "Word::" -> 🔹 bold-black sub-item (continues inline).
   No HTML escaping here — disease content is developer-authored, same trust level as the rest of the sections
   which already support raw tags like <strong>. */
function entFormatCustomMarkup(text){
  if(text === undefined || text === null) return text;
  let out = String(text);
  out = out.replace(/(^|<br>)([^<>:]+?):::/g, (match, pre, phrase) => `${pre}<span class="ent-hl-blue">${phrase}:</span><br>`);
  out = out.replace(/(^|<br>)([^<>:]+?)::/g, (match, pre, phrase) => `${pre}<span class="ent-hl-black">${phrase}:</span>`);
  return out;
}

function entCountLabel(chObj){
  if(chObj.type === 'ospe') return '';
  const n = chObj.diseases.length;
  const word = chObj.type === 'operation' ? 'procedure' : chObj.type === 'mcq' ? 'set' : 'disease';
  return n + ' ' + word + (n === 1 ? '' : 's');
}

/* ---------------- VIEW SWITCHING ---------------- */
function entShowView(id){
  const app = document.getElementById('ent-app');
  app.querySelectorAll('.ent-view').forEach(v => v.classList.remove('ent-active'));
  document.getElementById(id).classList.add('ent-active');
  window.scrollTo(0, 0);
}

function entUpdateBottombarVisibility(){
  const bar = document.querySelector('.ent-detail-bottombar');
  if(!bar) return;
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  const viewH = window.innerHeight;
  const fullH = document.documentElement.scrollHeight;
  const nearBottom = (scrollY + viewH) >= (fullH - 40);
  bar.classList.toggle('ent-bottombar-visible', nearBottom);
}

window.addEventListener('scroll', entUpdateBottombarVisibility);
window.addEventListener('resize', entUpdateBottombarVisibility);

function entScrollToTop(){
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

var entFloatHideTimer = null;

function entShowFloatBtns(){
  var btns = document.querySelectorAll('.ent-float-btn');
  btns.forEach(function(b){ b.classList.add('show'); });

  clearTimeout(entFloatHideTimer);
  entFloatHideTimer = setTimeout(function(){
    btns.forEach(function(b){ b.classList.remove('show'); });
  }, 2000);
}

/* capture=true দেওয়ায় যে element-ই স্ক্রল করুক (entDetailBody বা পুরো পেজ), ধরা পড়বে */
document.addEventListener('scroll', entShowFloatBtns, true);

function entGoToHomeFromSplash(){ entShowView('ent-view-home'); }
function entGoSplash(){ entShowView('ent-view-splash'); }
function entGoHome(){ entShowView('ent-view-home'); }

/* ---------------- LEVEL 1: Region cards on Home ---------------- */
function entRenderCatGrid(){
  const catGrid = document.getElementById('entCatGrid');
  if(!catGrid || catGrid.dataset.rendered) return;
  Object.keys(entData).forEach(cat => {
    const n = entData[cat].length;
    const card = document.createElement('button');
    card.className = 'ent-cat-card';
    card.innerHTML = `
      <div class="ent-cat-icon">${entIcons[cat]}</div>
      <div>
        <div class="ent-cat-name">${cat}</div>
        <div class="ent-cat-sub">${n} ${n === 1 ? 'chapter' : 'chapters'}</div>
      </div>`;
    card.onclick = () => entOpenCategoryChapters(cat);
    catGrid.appendChild(card);
  });
  catGrid.dataset.rendered = '1';
}

/* ---------------- LEVEL 2: Chapters within a region ---------------- */
function entOpenCategoryChapters(cat){
  entCurrentCategory = cat;
  const chapters = entData[cat];
  document.getElementById('entChaptersTitle').innerHTML = `<span class="ent-title-icon"><img src="${entChapterIcons[cat]}" alt="${cat}"></span>${cat}`;
  document.getElementById('entChaptersCount').textContent = chapters.length + (chapters.length === 1 ? ' chapter' : ' chapters');
  const list = document.getElementById('entChaptersList');
  list.innerHTML = '';
  chapters.forEach((chObj, idx) => {
    const btn = document.createElement('button');
    btn.className = 'ent-disease-btn';
    const countLabel = chObj.type === 'ospe' ? '' : chObj.diseases.length + (chObj.type === 'operation' ? ' procedures' : chObj.type === 'mcq' ? ' sets' : ' diseases ');
    btn.innerHTML = `<span><span class="ent-btn-main">${chObj.chapter}</span>${countLabel ? `<span class="ent-btn-sub">${countLabel}</span>` : ''}</span><span class="ent-chev">›</span>`;
    btn.onclick = () => entOpenChapterDiseases(cat, idx);
    list.appendChild(btn);
  });
  entShowView('ent-view-chapters');
}

function entBackToChapters(){
  entOpenCategoryChapters(entCurrentCategory);
}

/* ---------------- LEVEL 3: Diseases within a chapter ---------------- */
function entOpenChapterDiseases(cat, chapterIndex){
  if(entData[cat][chapterIndex].type === 'ospe'){
    entOpenOspeDetail(cat, chapterIndex);
    return;
  }
  entCurrentCategory = cat;
  entCurrentChapterIndex = chapterIndex;
  const chObj = entData[cat][chapterIndex];
  document.getElementById('entListTitle').textContent = chObj.chapter;
  document.getElementById('entListCount').textContent = chObj.diseases.length + (chObj.type === 'operation' ? ' procedures' : chObj.type === 'mcq' ? ' sets' : ' diseases ');
  const list = document.getElementById('entDiseaseList');
  list.innerHTML = '';
  chObj.diseases.forEach(name => {
    const btn = document.createElement('button');
    btn.className = 'ent-disease-btn';
    btn.innerHTML = `<span>${name}</span><span class="ent-chev">›</span>`;
    btn.onclick = () => (chObj.type === 'operation')
      ? entOpenOperationDetail(cat, chapterIndex, name)
      : (chObj.type === 'mcq')
        ? entOpenMcqDetail(cat, chapterIndex, name)
        : entOpenDiseaseDetail(cat, chapterIndex, name);
    list.appendChild(btn);
  });
  entShowView('ent-view-list');
}

function entBackToDiseaseList(){
  if(entData[entCurrentCategory][entCurrentChapterIndex].type === 'ospe'){
    entOpenCategoryChapters(entCurrentCategory);
    return;
  }
  entOpenChapterDiseases(entCurrentCategory, entCurrentChapterIndex);
}

/* ---------------- LEVEL 4: Disease detail ---------------- */

/* Render a comparison table (e.g. Tubotympanic vs Atticoantral). Wrapped so it scrolls
   horizontally on its own instead of overflowing/breaking the page on small screens. */
function entRenderTable(table){
  if(!table || !table.rows || !table.rows.length) return '';
  let html = `<div class="ent-detail-section"><div class="ent-detail-heading">${table.title || 'Table'}</div>`;
  html += `<div class="ent-table-wrap"><table class="ent-table">`;
  if(table.headers && table.headers.length){
    html += '<thead><tr>' + table.headers.map(h => `<th>${entFormatCustomMarkup(h)}</th>`).join('') + '</tr></thead>';
  }
  html += '<tbody>' + table.rows.map(row =>
    '<tr>' + row.map(cell => `<td>${entFormatCustomMarkup(cell)}</td>`).join('') + '</tr>'
  ).join('') + '</tbody>';
  html += `</table></div></div>`;
  return html;
}
let entActivePracticalText = ''; // holds the current disease's practical-treatment text for the copy button

function entOpenDiseaseDetail(cat, chapterIndex, diseaseName, highlightLabel){
  entCurrentCategory = cat;
  entCurrentChapterIndex = chapterIndex;
  const chObj = entData[cat][chapterIndex];
  document.getElementById('entDetailCrumb').textContent = chObj.chapter;

  const content = entDiseaseContent[diseaseName];
  const body = document.getElementById('entDetailBody');

  /* Remember this as the last-read page so the app can resume here on next open */
  try{
    localStorage.setItem('entLastRead', JSON.stringify({ cat, chapterIndex, diseaseName, kind: 'disease' }));
  }catch(e){}

  if(!content){
    body.innerHTML = `
      <div class="ent-detail-title">${diseaseName}</div>
      <div class="ent-detail-sub">${cat} · ${chObj.chapter}</div>
      <div class="ent-detail-placeholder">
        Content for this disease will be added later — definition, causes,<br>
        symptoms, diagnosis, and treatment.
      </div>`;
    entShowView('ent-view-detail');
    return;
  }
setTimeout(entUpdateBottombarVisibility, 50);

  /* Renders any extraImages tagged for this section label + position ('before' or 'after') */
  const entExtraImagesHtml = (sectionLabel, position) => {
    if(!content.extraImages || !content.extraImages.length) return '';
    const matches = content.extraImages.filter(img =>
      img.position === position && img.section && img.section.toLowerCase() === sectionLabel.toLowerCase()
    );
    if(!matches.length) return '';
    return matches.map(img => `
      <div class="ent-detail-image-box ent-inline-image">
        <img src="${img.src}" alt="${content.disease || ''}" onerror="this.parentElement.style.display='none';">
        ${img.caption ? `<div class="ent-detail-image-caption">${entEscapeHtml(img.caption)}</div>` : ''}
      </div>`).join('');
  };

  /* Definition -> Epidemiology -> Anatomy -> Classification -> Stages -> Causes -> Organisms -> Pathology -> Symptoms -> Signs -> Investigations */
  const sections = [
    ['Definition', content.definition],
    ['Epidemiology', content.epidemiology],
    ['Anatomy / physiology', content.anatomy],
    ['Histology', content.histology],   
    ['Classification', content.classification],    
    ['Types', content.type],    
    ['Variants', content.variants],
    ['Stages', content.stages],
    ['Predisposing factors', content.factors],
    ['Causes', content.causes],
    ['Organisms', content.organisms],
    ['Pathology', content.pathology],
    ['Symptoms', content.symptoms],
    ['Signs', content.signs],
    ['Investigations', content.investigations],
    
  ];

  let html = `
    <div class="ent-detail-title">${content.disease}</div>
    <div class="ent-detail-sub">${cat} · ${chObj.chapter}</div>`;

  if(content.images && content.images.length){
    html += `<div class="ent-image-grid">`;
    content.images.forEach((img, i) => {
      html += `
        <div class="ent-detail-image-box" id="entImageBox${i}">
          <img src="${img.src}" alt="${content.disease}" onerror="document.getElementById('entImageBox${i}').style.display='none';">
          ${img.caption ? `<div class="ent-detail-image-caption">${entEscapeHtml(img.caption)}</div>` : ''}
        </div>`;
    });
    html += `</div>`;
  } else if(content.image){
    html += `
      <div class="ent-detail-image-box" id="entImageBox">
        <img src="${content.image}" alt="${content.disease}" onerror="document.getElementById('entImageBox').style.display='none';">
        ${content.imageCaption ? `<div class="ent-detail-image-caption">${entEscapeHtml(content.imageCaption)}</div>` : ''}
      </div>`;
  }

  sections.forEach(([label, val]) => {
  if(!val || (Array.isArray(val) && val.length === 0)) return;
  html += entExtraImagesHtml(label, 'before');
  html += `<div class="ent-detail-section"><div class="ent-detail-heading">${label}</div>`;
  if(Array.isArray(val)){
    html += '<ul class="ent-detail-list">';
    val.forEach(v => {
      if(v === "FLOW_ARROW"){
        html += '<div class="flow-arrow">↓</div>';
      }else{
        html += `<li>${entFormatCustomMarkup(v)}</li>`;
      }
    });
    html += '</ul>';
  } else {
    html += `<p class="ent-detail-text">${entFormatCustomMarkup(val)}</p>`;
  }
  html += `</div>`;
  html += entExtraImagesHtml(label, 'after');
});

  /* Treatment — sub-headings render in whichever order they're written in disease_data.js */
if(content.treatment){
  const treatmentKeys = Object.keys(content.treatment).filter(k => content.treatment[k] && content.treatment[k].length);
  if(treatmentKeys.length){
    html += entExtraImagesHtml('Treatment', 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">Treatment</div>`;
    treatmentKeys.forEach(key => {
      const heading = key.charAt(0).toUpperCase() + key.slice(1);
      html += `<div class="ent-sub-heading">${heading}</div>`;
      html += '<ul class="ent-detail-list">' + content.treatment[key].map(v => `<li>${entFormatCustomMarkup(v)}</li>`).join('') + '</ul>';
    });
    html += `</div>`;
    html += entExtraImagesHtml('Treatment', 'after');
  }
}

  /* Advice, then Complications, then Differential Diagnosis */
  [['Prognosis/Recurrence', content.prognosis], ['Advice', content.advice], ['Complications', content.complications], ['Differential Diagnosis', content.differentialDiagnosis]].forEach(([label, val]) => {
    if(!val || (Array.isArray(val) && val.length === 0)) return;
    html += entExtraImagesHtml(label, 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">${label}</div>`;
    html += '<ul class="ent-detail-list">' + val.map(v => `<li>${entFormatCustomMarkup(v)}</li>`).join('') + '</ul>';
    html += `</div>`;
    html += entExtraImagesHtml(label, 'after');
  });

  /* Table — e.g. Tubotympanic vs Atticoantral comparison */
  html += entExtraImagesHtml('Table', 'before');
  html += entRenderTable(content.table);
  html += entExtraImagesHtml('Table', 'after');

  html += entExtraImagesHtml('Table1', 'before');
  html += entRenderTable(content.table1);
  html += entExtraImagesHtml('Table1', 'after');

  /* Notes — editable, auto-saved on this device per disease */
  html += entExtraImagesHtml('Notes', 'before');
  const noteKey = 'entNote_' + diseaseName;
  const savedNote = localStorage.getItem(noteKey);
  const noteValue = (savedNote !== null) ? savedNote : (content.notes || '');
  html += `
    <div class="ent-detail-section">
      <div class="ent-detail-heading">My Notes</div>
      <textarea class="ent-notes-textarea" id="entNotesTextarea" placeholder="You can write here your notes" oninput="entSaveNote('${diseaseName}', this.value)">${entEscapeHtml(noteValue)}</textarea>
      <div class="ent-notes-hint">This editable notes are saved automatically on this device.</div>
    </div>`;
  html += entExtraImagesHtml('Notes', 'after');

/* Glossary — tappable term chips; tap shows definition, tap again closes */
  if(content.glossary && content.glossary.length){
    html += entExtraImagesHtml('Glossary', 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">Glossary</div>`;
    html += '<div class="ent-glossary-chips">' + content.glossary.map(term =>
  `<span class="ent-term-chip" onclick="showTermPopup('${term.replace(/'/g, "\\'")}', event)">${entEscapeHtml(term)}</span>`
     ).join('') + '</div>';
    html += `</div>`;
    html += entExtraImagesHtml('Glossary', 'after');
  }


  /* Viva Questions */
  if(content.vivaQuestions && content.vivaQuestions.length){
    html += entExtraImagesHtml('Viva Questions', 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">Viva Questions</div>`;
    html += '<ul class="ent-detail-list">' + content.vivaQuestions.map(v => `<li>${entFormatCustomMarkup(v)}</li>`).join('') + '</ul>';
    html += `</div>`;
    html += entExtraImagesHtml('Viva Questions', 'after');
  }
  
     /* Structured Essay Questions (SEQ) and Short Answer Questions (SAQ) */
  [['SEQ', 'Structured Essay Questions (SEQ)', content.seq],
   ['SAQ', 'Short Answer Questions (SAQ)', content.saq],].forEach(([key, label, val]) => {
    if(!val || !val.length) return;
    html += entExtraImagesHtml(key, 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">${label}</div>`;
    html += '<ul class="ent-detail-list">' + val.map(v => `<li>${entFormatCustomMarkup(v).replace(/\n/g, '<br>')}</li>`).join('') + '</ul>';
    html += `</div>`;
    html += entExtraImagesHtml(key, 'after');
  });

     /* MCQ (True/False) — cards are built after the page HTML is inserted */
  if(content.mcq && content.mcq.length){
    html += entExtraImagesHtml('MCQ', 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">Multiple Choice Questions (MCQ)</div><div id="entDiseaseMcqHost"></div></div>`;
    html += entExtraImagesHtml('MCQ', 'after');
  }

  /* Single Best Answer (SBA) */
  if(content.sba && content.sba.length){
    html += entExtraImagesHtml('SBA', 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">Single Best Answer (SBA)</div><div id="entDiseaseSbaHost"></div></div>`;
    html += entExtraImagesHtml('SBA', 'after');
  }

  /* Practical Treatment / Prescription — copyable box, always last */
  html += entExtraImagesHtml('Practical Treatment', 'before');
if(content.practicalTreatment){
  entActivePracticalText = content.practicalTreatment;
  html += `
    <div class="ent-practical-box">
      <div class="ent-practical-header">
        <div class="ent-practical-heading">Sample Prescription 1</div>
        <button class="ent-copy-btn" id="entCopyBtn" onclick="entCopyPracticalTreatment()">Copy</button>
      </div>
      <pre class="ent-practical-text">${entFormatCustomMarkup(content.practicalTreatment)}</pre>
    </div>`;
} else {
  entActivePracticalText = '';
}
html += entExtraImagesHtml('Practical Treatment', 'after');

// ---- Second Sample Prescription box ----
html += entExtraImagesHtml('Practical Treatment 2', 'before');
if(content.practicalTreatment2){
  entActivePracticalText2 = content.practicalTreatment2;
  html += `
    <div class="ent-practical-box">
      <div class="ent-practical-header">
        <div class="ent-practical-heading">Sample Prescription 2</div>
        <button class="ent-copy-btn" id="entCopyBtn2" onclick="entCopyPracticalTreatment2()">Copy</button>
      </div>
      <pre class="ent-practical-text">${entFormatCustomMarkup(content.practicalTreatment2)}</pre>
    </div>`;
} else {
  entActivePracticalText2 = '';
}
html += entExtraImagesHtml('Practical Treatment 2', 'after');


  body.innerHTML = html;
  entMountDiseaseMcq(content);
  entShowView('ent-view-detail');

  if(highlightLabel){
    setTimeout(() => entHighlightAndScroll(highlightLabel), 50);
  }
}

var entActivePracticalText2 = '';

function entCopyPracticalTreatment2(){
  if(!entActivePracticalText2) return;
  entCopyTextFallback(entActivePracticalText2, 'entCopyBtn2');
}

// শেয়ার্ড হেল্পার — clipboard API না থাকলে পুরনো পদ্ধতিতে fallback করে
function entCopyTextFallback(text, btnId){
  function showCopied(){
    var btn = document.getElementById(btnId);
    if(btn){
      var original = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(function(){ btn.textContent = original; }, 1500);
    }
  }

  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(showCopied).catch(function(){
      entCopyTextLegacy(text, showCopied);
    });
  } else {
    entCopyTextLegacy(text, showCopied);
  }
}

function entCopyTextLegacy(text, callback){
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  ta.style.top = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try{
    document.execCommand('copy');
    if(callback) callback();
  }catch(e){
    console.error('Copy failed:', e);
  }
  document.body.removeChild(ta);
}

function showTermPopup(term, event){
  event.stopPropagation();
  var popup = document.getElementById('entTermPopup');
  if(!popup) return;
  var isSameTermOpen = popup.classList.contains('show') && popup.dataset.term === term;

  if(isSameTermOpen){
    popup.classList.remove('show');
    return;
  }
  popup.innerHTML = "<b>" + term + ":</b> " + (entGlossary[term] || "সংজ্ঞা পাওয়া যায়নি");
  popup.dataset.term = term;
  popup.classList.add('show');
}

document.addEventListener('click', function(){
  var popup = document.getElementById('entTermPopup');
  if(popup) popup.classList.remove('show');
});

let entZoomScale = 1, entZoomPanX = 0, entZoomPanY = 0;
let entZoomLastDist = 0, entZoomDragging = false, entZoomDragStartX = 0, entZoomDragStartY = 0;
let entZoomLastTap = 0;

function entApplyZoomTransform(){
  const img = document.getElementById('entImgZoomTarget');
  img.style.transform = `translate(${entZoomPanX}px, ${entZoomPanY}px) scale(${entZoomScale})`;
}

function entOpenImageZoom(src, alt){
  const overlay = document.getElementById('entImgZoomOverlay');
  const img = document.getElementById('entImgZoomTarget');
  img.src = src;
  img.alt = alt || '';
  entZoomScale = 1; entZoomPanX = 0; entZoomPanY = 0;
  entApplyZoomTransform();
  overlay.classList.add('ent-active');
  try{ history.pushState({ entZoom: true }, ''); }catch(e){}
}

function entCloseImageZoom(fromPopstate){
  document.getElementById('entImgZoomOverlay').classList.remove('ent-active');
  if(!fromPopstate){
    try{ history.back(); }catch(e){}
  }
}

window.addEventListener('popstate', function(){
  const overlay = document.getElementById('entImgZoomOverlay');
  if(overlay.classList.contains('ent-active')){
    entCloseImageZoom(true);
  }
});

document.addEventListener('click', function(e){
  const img = e.target.closest('.ent-detail-image-box img, .ent-inline-image img');
  if(img){
    entOpenImageZoom(img.src, img.alt);
  }
});

const entImgZoomOverlayEl = document.getElementById('entImgZoomOverlay');
if(entImgZoomOverlayEl){
  entImgZoomOverlayEl.addEventListener('touchstart', function(e){
    if(e.touches.length === 2){
      e.preventDefault();
      const [t1, t2] = e.touches;
      entZoomLastDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    } else if(e.touches.length === 1 && entZoomScale > 1){
      entZoomDragging = true;
      entZoomDragStartX = e.touches[0].clientX - entZoomPanX;
      entZoomDragStartY = e.touches[0].clientY - entZoomPanY;
    }
  }, { passive: false });

  entImgZoomOverlayEl.addEventListener('touchmove', function(e){
    if(e.touches.length === 2){
      e.preventDefault();
      const [t1, t2] = e.touches;
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const ratio = dist / entZoomLastDist;
      entZoomScale = Math.min(Math.max(entZoomScale * ratio, 1), 5);
      entZoomLastDist = dist;
      entApplyZoomTransform();
    } else if(e.touches.length === 1 && entZoomDragging){
      e.preventDefault();
      entZoomPanX = e.touches[0].clientX - entZoomDragStartX;
      entZoomPanY = e.touches[0].clientY - entZoomDragStartY;
      entApplyZoomTransform();
    }
  }, { passive: false });

  entImgZoomOverlayEl.addEventListener('touchend', function(e){
    if(e.touches.length === 0){
      entZoomDragging = false;
      const now = Date.now();
      if(now - entZoomLastTap < 300){
        entCloseImageZoom(false);
      }
      entZoomLastTap = now;
    }
  });
}

function entOpenOperationDetail(cat, chapterIndex, operationName, highlightLabel){
  entCurrentCategory = cat;
  entCurrentChapterIndex = chapterIndex;
  const chObj = entData[cat][chapterIndex];
  document.getElementById('entDetailCrumb').textContent = chObj.chapter;

  const content = entOperationContent[operationName];
  const body = document.getElementById('entDetailBody');

  try{
    localStorage.setItem('entLastRead', JSON.stringify({ cat, chapterIndex, diseaseName: operationName, kind: 'operation' }));
  }catch(e){}

  if(!content){
    body.innerHTML = `
      <div class="ent-detail-title">${operationName}</div>
      <div class="ent-detail-sub">${cat} · ${chObj.chapter}</div>
      <div class="ent-detail-placeholder">
        Content for this operation will be added later — indications, contraindications,<br>
        anesthesia, position, procedure, post-op advice, and complications.
      </div>`;
    entShowView('ent-view-detail');
    return;
  }

  const entExtraImagesHtml = (sectionLabel, position) => {
    if(!content.extraImages || !content.extraImages.length) return '';
    const matches = content.extraImages.filter(img =>
      img.position === position && img.section && img.section.toLowerCase() === sectionLabel.toLowerCase()
    );
    if(!matches.length) return '';
    return matches.map(img => `
      <div class="ent-detail-image-box ent-inline-image">
        <img src="${img.src}" alt="${content.operation || ''}" onerror="this.parentElement.style.display='none';">
        ${img.caption ? `<div class="ent-detail-image-caption">${entEscapeHtml(img.caption)}</div>` : ''}
      </div>`).join('');
  };

  const sections = [
    ['Introduction', content.introduction],
    ['Indications', content.indications],
    ['Contraindications', content.contraindications],
    ['Anesthesia', content.anesthesia],
    ['Patient Position', content.position],
    ['Procedure', content.procedure],
    ['Post-op Advice', content.postOpAdvice],
    ['Complications', content.complications],
  ];

  let html = `
    <div class="ent-detail-title">${content.operation}</div>
    <div class="ent-detail-sub">${cat} · ${chObj.chapter}</div>`;

  if(content.images && content.images.length){
    html += `<div class="ent-image-grid">`;
    content.images.forEach((img, i) => {
      html += `
        <div class="ent-detail-image-box" id="entOpImageBox${i}">
          <img src="${img.src}" alt="${content.operation}" onerror="document.getElementById('entOpImageBox${i}').style.display='none';">
          ${img.caption ? `<div class="ent-detail-image-caption">${entEscapeHtml(img.caption)}</div>` : ''}
        </div>`;
    });
    html += `</div>`;
  } else if(content.image){
    html += `
      <div class="ent-detail-image-box" id="entOpImageBox">
        <img src="${content.image}" alt="${content.operation}" onerror="document.getElementById('entOpImageBox').style.display='none';">
        ${content.imageCaption ? `<div class="ent-detail-image-caption">${entEscapeHtml(content.imageCaption)}</div>` : ''}
      </div>`;
  }

  sections.forEach(([label, val]) => {
    if(!val || (Array.isArray(val) && val.length === 0)) return;
    html += entExtraImagesHtml(label, 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">${label}</div>`;
    if(Array.isArray(val)){
      html += '<ul class="ent-detail-list">' + val.map(v => `<li>${entFormatCustomMarkup(v)}</li>`).join('') + '</ul>';
    } else {
      html += `<p class="ent-detail-text">${entFormatCustomMarkup(val)}</p>`;
    }
    html += `</div>`;
    html += entExtraImagesHtml(label, 'after');
  });
  
  html += entExtraImagesHtml('Table', 'before');
  html += entRenderTable(content.table);
  html += entExtraImagesHtml('Table', 'after');

  html += entExtraImagesHtml('Table1', 'before');
  html += entRenderTable(content.table1);
  html += entExtraImagesHtml('Table1', 'after');

/* Viva Questions */
  if(content.vivaQuestions && content.vivaQuestions.length){
    html += entExtraImagesHtml('Viva Questions', 'before');
    html += `<div class="ent-detail-section"><div class="ent-detail-heading">Viva Questions</div>`;
    html += '<ul class="ent-detail-list">' + content.vivaQuestions.map(v => `<li>${entFormatCustomMarkup(v)}</li>`).join('') + '</ul>';
    html += `</div>`;
    html += entExtraImagesHtml('Viva Questions', 'after');
  }

  body.innerHTML = html;
  entShowView('ent-view-detail');

  if(highlightLabel){
    setTimeout(() => entHighlightAndScroll(highlightLabel), 50);
  }
}

/* Builds one MCQ card. type: 'sba' or 'tf'. Returns { card, reset } */
function entBuildMcqCard(qObj, qi, type){
  const card = document.createElement('div');
  card.className = 'ent-mcq-card';
  const stem = document.createElement('div');
  stem.className = 'ent-mcq-stem';
  stem.innerHTML = (qi + 1) + '. ' + entFormatCustomMarkup(qObj.q);
  card.appendChild(stem);

  const expl = document.createElement('div');
  expl.className = 'ent-mcq-expl';
  expl.style.display = 'none';
  expl.innerHTML = qObj.explanation ? entFormatCustomMarkup(qObj.explanation) : '';
  const score = document.createElement('div');
  score.className = 'ent-mcq-score';
  score.style.display = 'none';
  let reset;

  if(type === 'sba'){
    let answered = false;
    const btns = [];
    qObj.options.forEach((opt, oi) => {
      const b = document.createElement('button');
      b.className = 'ent-mcq-sba-opt';
      b.innerHTML = String.fromCharCode(65 + oi) + '. ' + entFormatCustomMarkup(opt);
      b.onclick = () => {
        if(answered) return;
        answered = true;
        btns[qObj.answer].classList.add('ent-mcq-correct');
        if(oi !== qObj.answer) b.classList.add('ent-mcq-wrong');
        if(expl.innerHTML) expl.style.display = 'block';
      };
      btns.push(b);
      card.appendChild(b);
    });
    reset = () => {
      answered = false;
      btns.forEach(b => b.classList.remove('ent-mcq-correct', 'ent-mcq-wrong'));
      expl.style.display = 'none';
    };
  } else {
    let done = 0, right = 0;
    const rows = [];
    qObj.options.forEach((opt, oi) => {
      const row = document.createElement('div');
      row.className = 'ent-mcq-row';
      const txt = document.createElement('div');
      txt.className = 'ent-mcq-opt-text';
      txt.innerHTML = String.fromCharCode(97 + oi) + '. ' + entFormatCustomMarkup(opt.text);
      const wrap = document.createElement('div');
      wrap.className = 'ent-mcq-btns';
      const bT = document.createElement('button');
      const bF = document.createElement('button');
      bT.className = bF.className = 'ent-mcq-btn';
      bT.textContent = 'T';
      bF.textContent = 'F';
      const pick = (val) => {
        if(row.dataset.done) return;
        row.dataset.done = '1';
        const correctBtn = opt.answer ? bT : bF;
        const chosenBtn = val ? bT : bF;
        correctBtn.classList.add('ent-mcq-correct');
        if(val === opt.answer) right++; else chosenBtn.classList.add('ent-mcq-wrong');
        done++;
        if(done === qObj.options.length){
          score.textContent = 'Score: ' + right + ' / ' + done;
          score.style.display = 'block';
          if(expl.innerHTML) expl.style.display = 'block';
        }
      };
      bT.onclick = () => pick(true);
      bF.onclick = () => pick(false);
      wrap.appendChild(bT);
      wrap.appendChild(bF);
      row.appendChild(txt);
      row.appendChild(wrap);
      rows.push(row);
      card.appendChild(row);
    });
    reset = () => {
      done = 0;
      right = 0;
      rows.forEach(r => {
        delete r.dataset.done;
        r.querySelectorAll('.ent-mcq-btn').forEach(b => b.classList.remove('ent-mcq-correct', 'ent-mcq-wrong'));
      });
      score.style.display = 'none';
      expl.style.display = 'none';
    };
  }

  card.appendChild(score);
  card.appendChild(expl);
  const rb = document.createElement('button');
  rb.className = 'ent-mcq-reset';
  rb.textContent = 'Reset';
  rb.onclick = reset;
  card.appendChild(rb);
  return { card, reset };
}

/* MCQ chapter page (works as before) */
function entOpenMcqDetail(cat, chapterIndex, setName){
  entCurrentCategory = cat;
  entCurrentChapterIndex = chapterIndex;
  const chObj = entData[cat][chapterIndex];
  document.getElementById('entDetailCrumb').textContent = chObj.chapter;
  try{
    localStorage.setItem('entLastRead', JSON.stringify({ cat, chapterIndex, diseaseName: setName, kind: 'mcq' }));
  }catch(e){}

  const body = document.getElementById('entDetailBody');
  const set = (typeof entMcqContent !== 'undefined' && entMcqContent[chObj.chapter]) ? entMcqContent[chObj.chapter][setName] : null;
  body.innerHTML = `
    <div class="ent-detail-title">${setName}</div>
    <div class="ent-detail-sub">${cat} · ${chObj.chapter}</div>`;

  if(!set || !set.questions || !set.questions.length){
    body.insertAdjacentHTML('beforeend', '<div class="ent-detail-placeholder">Questions will be added later.</div>');
    entShowView('ent-view-detail');
    return;
  }

  const resetFns = [];
  const resetAll = document.createElement('button');
  resetAll.className = 'ent-mcq-reset-all';
  resetAll.textContent = 'Reset all';
  resetAll.onclick = () => resetFns.forEach(f => f());
  body.appendChild(resetAll);

  set.questions.forEach((qObj, qi) => {
    const { card, reset } = entBuildMcqCard(qObj, qi, set.type);
    resetFns.push(reset);
    body.appendChild(card);
  });

  entShowView('ent-view-detail');
}

/* MCQ and SBA sections inside disease details */
function entMountDiseaseMcq(content){
  if(!content) return;
  [['entDiseaseMcqHost', content.mcq],
   ['entDiseaseSbaHost', content.sba]].forEach(([hostId, list]) => {
    const host = document.getElementById(hostId);
    if(!host || !list || !list.length) return;

    const resetFns = [];
    const resetAll = document.createElement('button');
    resetAll.className = 'ent-mcq-reset-all';
    resetAll.textContent = 'Reset all';
    resetAll.onclick = () => resetFns.forEach(f => f());
    host.appendChild(resetAll);

    list.forEach((qObj, qi) => {
      /* options are objects {text, answer} -> True/False; plain strings -> single best answer */
      const type = (qObj.options && typeof qObj.options[0] === 'object') ? 'tf' : 'sba';
      const { card, reset } = entBuildMcqCard(qObj, qi, type);
      resetFns.push(reset);
      host.appendChild(card);
    });
  });
}

function entOpenOspeDetail(cat, chapterIndex){
  entCurrentCategory = cat;
  entCurrentChapterIndex = chapterIndex;
  const chObj = entData[cat][chapterIndex];
  document.getElementById('entDetailCrumb').textContent = chObj.chapter;
  try{
    localStorage.setItem('entLastRead', JSON.stringify({ cat, chapterIndex, diseaseName: chObj.chapter, kind: 'ospe' }));
  }catch(e){}

  const body = document.getElementById('entDetailBody');
  const stations = (typeof entOspeContent !== 'undefined') ? entOspeContent[chObj.chapter] : null;
  body.innerHTML = `
    <div class="ent-detail-title">${chObj.chapter}</div>
    <div class="ent-detail-sub">${cat}</div>`;

  if(!stations || !stations.length){
    body.insertAdjacentHTML('beforeend', '<div class="ent-detail-placeholder">OSPE stations will be added later.</div>');
    entShowView('ent-view-detail');
    return;
  }

  const toggles = [];
  let allShown = false;
  const allBtn = document.createElement('button');
  allBtn.className = 'ent-ospe-all-btn';
  allBtn.textContent = 'Show all answers';
  allBtn.onclick = () => {
    allShown = !allShown;
    toggles.forEach(t => t(allShown));
    allBtn.textContent = allShown ? 'Hide all answers' : 'Show all answers';
  };
  body.appendChild(allBtn);

  stations.forEach(st => {
    const card = document.createElement('div');
    card.className = 'ent-ospe-card';

    const imgs = st.images && st.images.length ? st.images : (st.image ? [{ src: st.image, caption: st.imageCaption }] : []);
    if(imgs.length){
      const grid = document.createElement('div');
      grid.className = imgs.length > 1 ? 'ent-image-grid' : '';
      imgs.forEach(img => {
        const box = document.createElement('div');
        box.className = 'ent-detail-image-box';
        box.innerHTML = `<img src="${img.src}" alt="OSPE" onerror="this.parentElement.style.display='none';">` +
          (img.caption ? `<div class="ent-detail-image-caption">${entEscapeHtml(img.caption)}</div>` : '');
        grid.appendChild(box);
      });
      card.appendChild(grid);
    }
    if(st.scenario){
      const sc = document.createElement('div');
      sc.className = 'ent-ospe-scenario';
      sc.innerHTML = entFormatCustomMarkup(st.scenario);
      card.appendChild(sc);
    }

    (st.questions || []).forEach((qObj, qi) => {
      const qWrap = document.createElement('div');
      qWrap.className = 'ent-ospe-q';
      qWrap.innerHTML = `<div class="ent-ospe-q-text">${String.fromCharCode(97 + qi)}) ${entFormatCustomMarkup(qObj.q)}${qObj.marks ? `<span class="ent-ospe-marks">${qObj.marks}</span>` : ''}</div>`;

      const ans = document.createElement('div');
      ans.className = 'ent-ospe-ans';
      ans.style.display = 'none';
      const list = Array.isArray(qObj.answer) ? qObj.answer : [qObj.answer];
      ans.innerHTML = '<ul class="ent-detail-list">' + list.map(v => `<li>${entFormatCustomMarkup(v)}</li>`).join('') + '</ul>';

      const btn = document.createElement('button');
      btn.className = 'ent-ospe-ans-btn';
      btn.textContent = 'Show answer';
      const set = (show) => {
        ans.style.display = show ? 'block' : 'none';
        btn.textContent = show ? 'Hide answer' : 'Show answer';
      };
      btn.onclick = () => set(ans.style.display === 'none');
      toggles.push(set);

      qWrap.appendChild(btn);
      qWrap.appendChild(ans);
      card.appendChild(qWrap);
    });

    body.appendChild(card);
  });

  entShowView('ent-view-detail');
}

/* Strip HTML tags to get plain text (used to match search labels against rendered text) */
function entStripTags(html){
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

/* Find the list item / paragraph whose text matches the search label, highlight it, and scroll to it */
function entHighlightAndScroll(rawLabel){
  const target = entStripTags(entFormatCustomMarkup(rawLabel)).trim().toLowerCase();
  if(!target) return;
  const candidates = document.querySelectorAll('#entDetailBody li, #entDetailBody p.ent-detail-text');
  for(const el of candidates){
    if(el.textContent.trim().toLowerCase() === target){
      el.classList.add('ent-search-highlight');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      break;
    }
  }
}

/* Copy the practical treatment text to the clipboard */
function entCopyPracticalTreatment(){
  const btn = document.getElementById('entCopyBtn');
  const finish = () => {
    if(!btn) return;
    const original = 'Copy';
    btn.textContent = 'Copied';
    btn.classList.add('ent-copied');
    setTimeout(() => { btn.textContent = original; btn.classList.remove('ent-copied'); }, 1500);
  };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(entActivePracticalText).then(finish).catch(() => entCopyFallback(entActivePracticalText, finish));
  } else {
    entCopyFallback(entActivePracticalText, finish);
  }
}

/* Fallback copy method for WebViews without Clipboard API support */
function entCopyFallback(text, callback){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try { document.execCommand('copy'); } catch(e) {}
  document.body.removeChild(ta);
  if(callback) callback();
}

/* Save a disease's personal note to on-device storage */
function entSaveNote(diseaseName, value){
  try{
    localStorage.setItem('entNote_' + diseaseName, value);
  }catch(e){
    // localStorage unavailable — edits will not persist between sessions
  }
}

var entData = window.entData || {};
entData.MCQ = [
 { chapter: "Ear MCQ", type: "mcq", diseases: ["True/False", "SBA"] },
 { chapter: "Nose MCQ", type: "mcq", diseases: ["True/False", "SBA"] },
 { chapter: "Throat MCQ", type: "mcq", diseases: ["True/False", "SBA"] },
 { chapter: "Neck MCQ", type: "mcq", diseases: ["True/False", "SBA"] }
];
window.entData = entData;

var entCatMeta = window.entCatMeta || {};
entCatMeta.MCQ = { sub: "1 chapter" };
window.entCatMeta = entCatMeta;

var entData = window.entData || {};
entData.OSPE = [
  { chapter: "Ear OSPE", type: "ospe", diseases: [] },
  { chapter: "Nose OSPE", type: "ospe", diseases: [] },
{ chapter: "Throat OSPE", type: "ospe", diseases: [] },
{ chapter: "Neck OSPE", type: "ospe", diseases: [] }
];
window.entData = entData;

var entCatMeta = window.entCatMeta || {};
entCatMeta.OSPE = { sub: "4 chapter" };
window.entCatMeta = entCatMeta;

/* ---------------- SEARCH (matches chapters, diseases, symptoms, signs, and operations) ---------------- */
function entFindDiseaseLocation(diseaseName){
  for(const cat of Object.keys(entData)){
    for(let idx = 0; idx < entData[cat].length; idx++){
      if(entData[cat][idx].diseases.includes(diseaseName)){
        return { cat, chapterIndex: idx };
      }
    }
  }
  return null;
}

/* ---------------- RECENT SEARCH HISTORY (last 3, shared by both search bars) ---------------- */
function entGetSearchHistory(){
  try{
    const raw = localStorage.getItem('entSearchHistory');
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}

function entAddSearchHistory(item){
  try{
    let hist = entGetSearchHistory();
    hist = hist.filter(h => !(h.type === item.type && h.label === item.label && h.diseaseName === item.diseaseName));
    hist.unshift(item);
    hist = hist.slice(0, 3);
    localStorage.setItem('entSearchHistory', JSON.stringify(hist));
  }catch(e){}
}

function entRenderHistoryList(resultsId, clearId){
  const results = document.getElementById(resultsId);
  const hist = entGetSearchHistory();
  results.innerHTML = '';
  if(!hist.length){ results.classList.remove('ent-show'); return; }

  const label = document.createElement('div');
  label.className = 'ent-sr-recent-label';
  label.textContent = 'Recent Searches';
  results.appendChild(label);

  hist.forEach(m => {
    const item = document.createElement('div');
    item.className = 'ent-sr-item';
    item.innerHTML = `<span class="ent-sr-label">${m.label}<span class="ent-sr-type">${m.type}${m.sub ? ' · ' + m.sub : ''}</span></span><span class="ent-sr-cat">${m.cat}</span>`;
        item.onclick = () => {
      entAddSearchHistory(m);
      if(m.type === 'Disease'){
        entOpenDiseaseDetail(m.cat, m.chapterIndex, m.label);
      } else if(m.type === 'OperationPage'){
        entOpenOperationDetail(m.cat, m.chapterIndex, m.label);
      } else if(m.type === 'McqPage'){
        entOpenMcqDetail(m.cat, m.chapterIndex, m.label);
      } else if(m.type === 'Chapter'){
        entOpenChapterDiseases(m.cat, m.chapterIndex);
      } else {
        entOpenDiseaseDetail(m.cat, m.chapterIndex, m.diseaseName, m.label);
      }
      results.classList.remove('ent-show');
      if(clearId) document.getElementById(clearId).style.display = 'none';
    };
    results.appendChild(item);
  });
  results.classList.add('ent-show');
}

function entShowSearchHistory(inputId, clearId, resultsId){
  const input = document.getElementById(inputId);
  if(input.value.trim()) return; // already typing — normal search takes over
  entRenderHistoryList(resultsId, clearId);
}

function entAllSearchItems(){
  const out = [];

  /* Chapters and Diseases (existing) */
  Object.keys(entData).forEach(cat => {
    entData[cat].forEach((chObj, idx) => {
      out.push({ type: 'Chapter', cat, chapterIndex: idx, label: chObj.chapter, sub: cat });
      chObj.diseases.forEach(dName => {
                if(chObj.type === 'operation'){
          out.push({ type: 'OperationPage', cat, chapterIndex: idx, label: dName, sub: cat + ' · ' + chObj.chapter });
        } else if(chObj.type === 'mcq'){
          out.push({ type: 'McqPage', cat, chapterIndex: idx, label: dName, sub: cat + ' · ' + chObj.chapter });
        } else {
          out.push({ type: 'Disease', cat, chapterIndex: idx, label: dName, sub: cat + ' · ' + chObj.chapter });
        }
      });
    });
  });

  /* Symptoms, Signs, and Operations pulled from entDiseaseContent (if loaded) */
  if(typeof entDiseaseContent !== 'undefined'){
    Object.keys(entDiseaseContent).forEach(diseaseName => {
      const content = entDiseaseContent[diseaseName];
      const loc = entFindDiseaseLocation(diseaseName);
      if(!loc) return; // disease not placed in entData yet, skip

      (content.symptoms || []).forEach(s => {
        out.push({ type: 'Symptom', cat: loc.cat, chapterIndex: loc.chapterIndex, diseaseName, label: s, sub: diseaseName });
      });
      (content.signs || []).forEach(s => {
        out.push({ type: 'Sign', cat: loc.cat, chapterIndex: loc.chapterIndex, diseaseName, label: s, sub: diseaseName });
      });
     if(content.treatment && content.treatment.surgical){
        content.treatment.surgical.forEach(op => {
          const hasOwnPage = (typeof entOperationContent !== 'undefined') && entOperationContent[op];
          if(hasOwnPage) return; // full operation page exists — skip the duplicate disease-page match
          out.push({ type: 'Procedure', cat: loc.cat, chapterIndex: loc.chapterIndex, diseaseName, label: op, sub: diseaseName });
        });
      }
    });
  }

  return out;
}

function entHandleSearchInput(inputId, clearId, resultsId){
  const input = document.getElementById(inputId);
  const clearBtn = document.getElementById(clearId);
  const results = document.getElementById(resultsId);
  const q = input.value.trim().toLowerCase();
  clearBtn.style.display = q ? 'flex' : 'none';
  if(!q){ entRenderHistoryList(resultsId, clearId); return; }

  const matches = entAllSearchItems().filter(item => item.label.toLowerCase().includes(q));
  results.innerHTML = '';
  if(matches.length === 0){
    results.innerHTML = '<div class="ent-sr-empty">No matching result found</div>';
  } else {
    matches.slice(0, 12).forEach(m => {
      const item = document.createElement('div');
      item.className = 'ent-sr-item';
      item.innerHTML = `<span class="ent-sr-label">${m.label}<span class="ent-sr-type">${m.type} · ${m.sub}</span></span><span class="ent-sr-cat">${m.cat}</span>`;
      item.onclick = () => {
        entAddSearchHistory(m);
        if(m.type === 'Disease'){
          entOpenDiseaseDetail(m.cat, m.chapterIndex, m.label);
        } else if(m.type === 'OperationPage'){
          entOpenOperationDetail(m.cat, m.chapterIndex, m.label);
                } else if(m.type === 'McqPage'){
          entOpenMcqDetail(m.cat, m.chapterIndex, m.label);
        } else if(m.type === 'Chapter'){
          entOpenChapterDiseases(m.cat, m.chapterIndex);
        } else {
          entOpenDiseaseDetail(m.cat, m.chapterIndex, m.diseaseName, m.label);
        }
        results.classList.remove('ent-show');
        input.value = '';
        clearBtn.style.display = 'none';
      };
      results.appendChild(item);
    });
  }
  results.classList.add('ent-show');
}

function entClearSearchBox(inputId, clearId, resultsId){
  const input = document.getElementById(inputId);
  const clearBtn = document.getElementById(clearId);
  const results = document.getElementById(resultsId);
  input.value = '';
  clearBtn.style.display = 'none';
  results.classList.remove('ent-show');
  results.innerHTML = '';
  input.focus();
}

/* ---------------- INFO MODAL ---------------- */
function entToggleInfo(show){
  const overlay = document.getElementById('entInfoOverlay');
  if(show){ overlay.classList.add('ent-show'); }
  else{ overlay.classList.remove('ent-show'); }
}

/* ---------------- CHECK FOR UPDATES (preserves localStorage & indexedDB) ---------------- */
function entShowToast(message){
  let toast = document.getElementById('entToast');
  if(!toast){
    toast = document.createElement('div');
    toast.id = 'entToast';
    toast.className = 'ent-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => toast.classList.add('ent-show'));
}

async function entCheckForUpdates(){
  const btn = document.getElementById('entUpdateBtn');
  if(btn && btn.disabled) return;
  if(btn){
    btn.disabled = true;
    btn.classList.add('ent-spinning');
  }

  entShowToast('Updating app to the latest version...');

  try{
    if('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations){
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.allSettled(regs.map(r => r.unregister()));
    }
  }catch(e){}

  try{
    if('caches' in window && window.caches && caches.keys){
      const keys = await caches.keys();
      await Promise.allSettled(keys.map(k => caches.delete(k)));
    }
  }catch(e){}

  setTimeout(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('_updated', String(Date.now()));
    window.location.replace(url.toString());
  }, 700);
}

/* ---------------- UNIFIED AUTOMATIC APP UPDATE SYSTEM ---------------- */
const ENT_UPDATE_LATER_KEY = 'entUpdateLaterDismissed';
const ENT_HTML_SIG_KEY = 'entHtmlSignature';
let entSwRegistration = null;
let entPendingHtmlSignature = null;
let entUpdateCheckTimer = null;

function entComputeSignature(str){
  // FNV-1a 32-bit hash combined with length for a fast, deterministic signature
  let hash = 0x811c9dc5;
  for(let i = 0; i < str.length; i++){
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16) + ':' + str.length;
}

function entShowUpdateBanner(){
  try{
    if(sessionStorage.getItem(ENT_UPDATE_LATER_KEY) === '1') return;
  }catch(e){}
  const banner = document.getElementById('entUpdateBanner');
  if(!banner || banner.classList.contains('ent-show')) return;
  banner.classList.add('ent-show');
}

function entDismissUpdateBanner(){
  try{
    sessionStorage.setItem(ENT_UPDATE_LATER_KEY, '1');
  }catch(e){}
  const banner = document.getElementById('entUpdateBanner');
  if(banner) banner.classList.remove('ent-show');
}

async function entApplyUpdateNow(){
  const nowBtn = document.getElementById('entUpdateNowBtn');
  if(nowBtn){
    if(nowBtn.disabled) return;
    nowBtn.disabled = true;
    nowBtn.textContent = 'Updating...';
  }

  entShowToast('Updating app to the latest version...');

  // Save the newly detected HTML signature without touching any user notes or preferences
  try{
    sessionStorage.removeItem(ENT_UPDATE_LATER_KEY);
    if(entPendingHtmlSignature){
      localStorage.setItem(ENT_HTML_SIG_KEY, entPendingHtmlSignature);
    }
  }catch(e){}

  // Clear old Cache Storage entries
  try{
    if('caches' in window && window.caches && caches.keys){
      const keys = await caches.keys();
      await Promise.allSettled(keys.map(k => caches.delete(k)));
    }
  }catch(e){}

  // Ask any waiting Service Worker to activate immediately via SKIP_WAITING
  let waitingWorker = entSwRegistration && entSwRegistration.waiting ? entSwRegistration.waiting : null;
  if(!waitingWorker && 'serviceWorker' in navigator && navigator.serviceWorker.getRegistration){
    try{
      const reg = await navigator.serviceWorker.getRegistration();
      if(reg && reg.waiting) waitingWorker = reg.waiting;
    }catch(e){}
  }

  let reloaded = false;
  const doReload = () => {
    if(reloaded) return;
    reloaded = true;
    window.location.reload();
  };

  if(waitingWorker && 'serviceWorker' in navigator){
    navigator.serviceWorker.addEventListener('controllerchange', doReload, { once: true });
    try{
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    }catch(e){}
    setTimeout(doReload, 600);
  } else {
    setTimeout(doReload, 350);
  }
}

async function entCheckLiveHtmlUpdate(){
  if(typeof navigator !== 'undefined' && navigator.onLine === false) return;
  try{
    const res = await fetch('/index.html?t=' + Date.now(), { cache: 'no-store' });
    if(!res.ok) return;
    const htmlText = await res.text();
    const newSig = entComputeSignature(htmlText);
    const savedSig = localStorage.getItem(ENT_HTML_SIG_KEY);

    if(!savedSig){
      // First visit: record baseline signature silently without showing banner
      localStorage.setItem(ENT_HTML_SIG_KEY, newSig);
      return;
    }

    if(newSig !== savedSig){
      entPendingHtmlSignature = newSig;
      entShowUpdateBanner();
    }
  }catch(e){
    // Offline or transient network error — ignore silently
  }
}

function entRegisterServiceWorker(){
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      entSwRegistration = registration;

      // Always check for a newer Service Worker on page load
      registration.update().catch(() => {});

      if(registration.waiting && navigator.serviceWorker.controller){
        entShowUpdateBanner();
      }

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if(!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if(newWorker.state === 'installed' && navigator.serviceWorker.controller){
            entShowUpdateBanner();
          }
        });
      });

      document.addEventListener('visibilitychange', () => {
        if(document.visibilityState === 'visible'){
          registration.update().catch(() => {});
        }
      });
    }).catch((err) => {
      console.error('Service worker registration failed:', err);
    });
  }

  // Schedule live index.html content signature check 2 seconds after load
  if(entUpdateCheckTimer) clearTimeout(entUpdateCheckTimer);
  entUpdateCheckTimer = setTimeout(entCheckLiveHtmlUpdate, 2000);
}

/* ---------------- RESUME LAST READ PAGE ---------------- */
function entContinueLastRead(){
  try{
    const raw = localStorage.getItem('entLastRead');
    if(!raw) return;
    const last = JSON.parse(raw);
    if(last && last.cat && last.diseaseName !== undefined && entData[last.cat] && entData[last.cat][last.chapterIndex]){
            if(last.kind === 'operation'){
        entOpenOperationDetail(last.cat, last.chapterIndex, last.diseaseName);
      } else if(last.kind === 'mcq'){
        entOpenMcqDetail(last.cat, last.chapterIndex, last.diseaseName);   
            } else if(last.kind === 'ospe'){
        entOpenOspeDetail(last.cat, last.chapterIndex);
      } else {
        entOpenDiseaseDetail(last.cat, last.chapterIndex, last.diseaseName);
      }
    }
  }catch(e){}
}

function entCheckContinueButton(){
  try{
    const raw = localStorage.getItem('entLastRead');
    if(!raw) return;
    const last = JSON.parse(raw);
    if(last && last.cat && entData[last.cat] && entData[last.cat][last.chapterIndex]){
      document.getElementById('entContinueLabel').textContent = last.diseaseName;
      document.getElementById('entContinueBtn').style.display = 'inline-block';
    }
  }catch(e){}
}

function entScrollContent(where){
  var body = document.getElementById('entDetailBody');
  var scroller = (body && body.scrollHeight > body.clientHeight + 5)
    ? body
    : (document.scrollingElement || document.documentElement);

  var top = (where === 'top') ? 0 : scroller.scrollHeight;
  scroller.scrollTo({ top: top, behavior: 'smooth' });
}

/* ---------------- FLOATING INSTALL APP PROMPT ---------------- */
let entInstallDeferredPrompt = null;
const ENT_INSTALL_DISMISSED_KEY = 'entInstallDismissed';

function entIsStandaloneMode(){
  return (
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  );
}

function entIsIosDevice(){
  const ua = (window.navigator.userAgent || '').toLowerCase();
  return /iphone|ipad|ipod/.test(ua) || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
}

function entIsInstallDismissed(){
  try{
    return sessionStorage.getItem(ENT_INSTALL_DISMISSED_KEY) === '1';
  }catch(e){
    return false;
  }
}

function entSetInstallBannerVisible(show){
  const banner = document.getElementById('entInstallBanner');
  if(!banner) return;
  banner.classList.toggle('ent-show', !!show);
}

function entToggleIosInstallPopup(show){
  const popup = document.getElementById('entIosInstallPopup');
  if(!popup) return;
  popup.classList.toggle('ent-show', !!show);
}

function entDismissInstallBanner(event){
  if(event) event.stopPropagation();
  try{
    sessionStorage.setItem(ENT_INSTALL_DISMISSED_KEY, '1');
  }catch(e){}
  entSetInstallBannerVisible(false);
}

async function entHandleInstallClick(){
  if(entInstallDeferredPrompt){
    const promptEvent = entInstallDeferredPrompt;
    entInstallDeferredPrompt = null;
    try{
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if(choice && choice.outcome === 'accepted'){
        entSetInstallBannerVisible(false);
      } else {
        entSetInstallBannerVisible(false);
      }
    }catch(e){
      entSetInstallBannerVisible(false);
    }
    return;
  }
  if(entIsIosDevice() && !entIsStandaloneMode()){
    entToggleIosInstallPopup(true);
  }
}

function entInitInstallPrompt(){
  if(entIsStandaloneMode()){
    entSetInstallBannerVisible(false);
    return;
  }

  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    entInstallDeferredPrompt = e;
    if(!entIsStandaloneMode() && !entIsInstallDismissed()){
      entSetInstallBannerVisible(true);
    }
  });

  window.addEventListener('appinstalled', function(){
    entInstallDeferredPrompt = null;
    entSetInstallBannerVisible(false);
    entToggleIosInstallPopup(false);
  });

  if(window.matchMedia){
    const mq = window.matchMedia('(display-mode: standalone)');
    const onModeChange = function(ev){
      if(ev.matches){
        entInstallDeferredPrompt = null;
        entSetInstallBannerVisible(false);
        entToggleIosInstallPopup(false);
      }
    };
    if(mq.addEventListener) mq.addEventListener('change', onModeChange);
    else if(mq.addListener) mq.addListener(onModeChange);
  }

  if(entIsIosDevice() && !entIsInstallDismissed()){
    entSetInstallBannerVisible(true);
  }
}

/* ---------------- INIT ---------------- */
function entInit(){
  entRenderCatGrid();
  entCheckContinueButton();
  entInitInstallPrompt();
  const urlEl = document.getElementById('entLiveAppUrl');
  if(urlEl){
    urlEl.textContent = window.location.origin;
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', entInit);
} else {
  entInit();
}