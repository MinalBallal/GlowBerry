/* ═══════════════════════════════════════════════════════
   GlowBerry — AI Virtual Try-On (DEMO EXPERIENCE)
   ───────────────────────────────────────────────────────
   Real facial-landmark detection, all on-device in the
   browser via face-api.js (TensorFlow.js under the hood).
   Your photo is never uploaded anywhere — detection runs
   entirely client-side.

   HOW IT WORKS:
   1. face-api.js's TinyFaceDetector + 68-point landmark
      model finds your jaw, eyes, eyebrows, nose and lips.
   2. Those 68 points are mapped from image-pixel space into
      on-screen stage space (accounting for object-fit:cover
      cropping) so every overlay lines up with the photo as
      it's actually displayed.
   3. Each product category reads specific landmark groups
      (e.g. lips = points 48–59) to draw a correctly shaped,
      correctly positioned, correctly rotated/scaled overlay.

   This is still a *stylized* demo (flat-color SVG shapes,
   not a photoreal render), but the placement itself is
   genuinely computed from YOUR detected face — not a fixed
   anchor point. Overlays will correctly track lip shape,
   eye distance/angle, and face size across different photos.

   MODULAR BY DESIGN: to plug in a production-grade AR
   try-on backend later, keep detectLandmarks() (or swap it
   for a server call) and replace buildOverlaySVG() with
   real rendered assets positioned using the same landmark
   data.
═══════════════════════════════════════════════════════ */

const TRYON_PRODUCTS = {
  lipstick: [
    { id:'l1', name:'Velvet Rose',  meta:'Matte · Berry Rush',  color:'#C2185B' },
    { id:'l2', name:'Classic Red',  meta:'Matte · Power Red',   color:'#B00020' },
    { id:'l3', name:'Nude Blush',   meta:'Satin · Bare Nude',   color:'#C68B72' },
    { id:'l4', name:'Coral Pop',    meta:'Gloss · Sunset Coral',color:'#FF6F61' }
  ],
  sunglasses: [
    { id:'s1', name:'Classic Aviator',    meta:'Gold Frame',   color:'#B08D3C' },
    { id:'s2', name:'Oversized Cat-Eye',  meta:'Black Frame',  color:'#141414' },
    { id:'s3', name:'Round Retro',        meta:'Tortoise',     color:'#8A5A2B' },
    { id:'s4', name:'Square Bold',        meta:'Rose Gold',    color:'#C48A8F' }
  ],
  earrings: [
    { id:'e1', name:'Pearl Drop',    meta:'Freshwater Pearl', color:'#F3ECDD' },
    { id:'e2', name:'Gold Hoops',    meta:'18K Plated',       color:'#D4AF37' },
    { id:'e3', name:'Crystal Studs', meta:'Cubic Zirconia',   color:'#CFE8FF' },
    { id:'e4', name:'Tassel Dangle', meta:'Rose Gold',        color:'#C48A8F' }
  ],
  makeup: [
    { id:'m1', name:'Dewy Glow',     meta:'Full Look', color:'#F4B6C2' },
    { id:'m2', name:'Soft Glam',     meta:'Full Look', color:'#D9A56B' },
    { id:'m3', name:'Bold Smokey',   meta:'Full Look', color:'#5B4B8A' },
    { id:'m4', name:'Natural Flush', meta:'Full Look', color:'#F2A6A0' }
  ]
};
const TRYON_CATS = [
  { key:'lipstick',   label:'💋 Lipstick' },
  { key:'sunglasses', label:'🕶️ Sunglasses' },
  { key:'earrings',   label:'💧 Earrings' },
  { key:'makeup',     label:'✨ Makeup Look' }
];

// landmarks: { points:[68 {x,y} in ORIGINAL IMAGE PIXEL SPACE], imgW, imgH }
const vtState = { photo:null, category:'lipstick', product:null, landmarks:null };

let cameraStream = null;
let modelsPromise = null;

// ── Init ──
document.addEventListener('DOMContentLoaded', ()=>{
  renderTabs();
  renderProducts();
  bindDropzone();
  bindSlider();
  loadModels().catch(err=>console.error('Model load failed', err));
  window.addEventListener('resize', debounce(()=>{
    if(vtState.photo && vtState.landmarks && vtState.product) renderResult({ category:vtState.category, product:vtState.product });
  }, 150));
});

function debounce(fn, ms){
  let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), ms); };
}

// ── Load face-api.js models (runs once, on-device, no photo involved) ──
function loadModels(){
  if(modelsPromise) return modelsPromise;
  modelsPromise = (async ()=>{
    if(typeof faceapi === 'undefined'){
      throw new Error('face-api.js did not load');
    }
    const MODEL_URL = 'https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master';
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
    ]);
  })();
  return modelsPromise;
}

function renderTabs(){
  const wrap=document.getElementById('vt-tabs');
  wrap.innerHTML = TRYON_CATS.map(c=>
    `<div class="vt-tab${c.key===vtState.category?' active':''}" onclick="selectCategory('${c.key}')">${c.label}</div>`
  ).join('');
}

function selectCategory(key){
  vtState.category = key;
  vtState.product = null;
  renderTabs();
  renderProducts();
  clearOverlay();
}

function renderProducts(){
  const grid=document.getElementById('vt-product-grid');
  const items=TRYON_PRODUCTS[vtState.category];
  grid.innerHTML = items.map(p=>`
    <button class="vt-product${vtState.product && vtState.product.id===p.id?' active':''}" onclick='selectProduct(${JSON.stringify(p).replace(/'/g,"&apos;")})'>
      <div class="vt-product-swatch" style="background:${p.color}"></div>
      <div class="vt-product-name">${p.name}</div>
      <div class="vt-product-meta">${p.meta}</div>
    </button>
  `).join('');
}

function selectProduct(product){
  vtState.product = product;
  renderProducts();
  if(!vtState.photo){
    showToastFallback('Upload a selfie or use the demo photo first ✨');
    return;
  }
  if(!vtState.landmarks){
    showToastFallback('Still detecting your face — please wait a moment ⏳');
    return;
  }
  generateTryOn(product);
}

// ── Upload handling ──
function bindDropzone(){
  const zone=document.getElementById('vt-dropzone');
  const input=document.getElementById('vt-file-input');
  zone.addEventListener('click', ()=>input.click());
  zone.addEventListener('dragover', e=>{ e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', ()=> zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e=>{
    e.preventDefault(); zone.classList.remove('drag-over');
    if(e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  });
  input.addEventListener('change', e=>{
    if(e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
  });
}

function handleFile(file){
  if(!file.type.startsWith('image/')){
    showToastFallback('Please upload an image file 🖼️');
    return;
  }
  const reader=new FileReader();
  reader.onload = e => setPhoto(e.target.result);
  reader.readAsDataURL(file);
}

function useDemoPhoto(){
  // NOTE for the portfolio owner: this points at a real local photo file
  // (img/demo-tryon-face.jpg) because accurate face detection needs an
  // actual front-facing photograph — a cartoon/illustration will not be
  // detected as a face. Add a clear, front-facing, well-lit portrait
  // (your own photo, or a properly licensed stock photo) at that path.
  setPhoto('img/tryon.jpg');
}

// ── Live camera capture ──
async function openCamera(){
  try{
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode:'user', width:{ ideal:720 }, height:{ ideal:960 } },
      audio: false
    });
    const video=document.getElementById('vt-camera-video');
    video.srcObject = cameraStream;
    document.getElementById('vt-camera-modal').classList.add('show');
  }catch(err){
    console.error(err);
    showToastFallback('Camera access denied or unavailable — please upload a photo instead 📁');
  }
}

function closeCamera(){
  document.getElementById('vt-camera-modal').classList.remove('show');
  if(cameraStream){
    cameraStream.getTracks().forEach(t=>t.stop());
    cameraStream=null;
  }
}

function capturePhoto(){
  const video=document.getElementById('vt-camera-video');
  if(!video.videoWidth){ showToastFallback('Camera still starting up — try again in a second'); return; }
  const canvas=document.createElement('canvas');
  canvas.width=video.videoWidth;
  canvas.height=video.videoHeight;
  canvas.getContext('2d').drawImage(video,0,0);
  const dataUrl=canvas.toDataURL('image/jpeg',0.92);
  closeCamera();
  setPhoto(dataUrl);
}

function loadImage(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.crossOrigin='anonymous';
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error('Image failed to load: '+src));
    img.src=src;
  });
}

// ── Run real face-landmark detection on the uploaded/captured photo ──
async function detectLandmarks(dataUrl){
  await loadModels();
  const img = await loadImage(dataUrl);
  const canvas=document.createElement('canvas');
  canvas.width=img.naturalWidth || img.width;
  canvas.height=img.naturalHeight || img.height;
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);

  // Try a couple of detector settings — real-world selfies vary a lot in
  // framing/lighting, so one retry with a larger input size meaningfully
  // improves detection rate on tricky photos.
  const attempts = [
    { inputSize:416, scoreThreshold:0.5 },
    { inputSize:608, scoreThreshold:0.25 }
  ];
  for(const opts of attempts){
    const result = await faceapi
      .detectSingleFace(canvas, new faceapi.TinyFaceDetectorOptions(opts))
      .withFaceLandmarks();
    if(result){
      return { points: result.landmarks.positions, imgW: canvas.width, imgH: canvas.height };
    }
  }
  return null;
}

async function setPhoto(dataUrl){
  vtState.photo = dataUrl;
  vtState.landmarks = null;
  document.getElementById('vt-empty-state').style.display='none';
  const compare=document.getElementById('vt-compare');
  compare.classList.add('show');
  document.getElementById('vt-img-before').src = dataUrl;
  document.getElementById('vt-img-after').src = dataUrl;
  clearOverlay();
  setSliderPct(50);

  setLoading(true, '🧠 Detecting facial features…');
  try{
    const result = await detectLandmarks(dataUrl);
    if(result){
      vtState.landmarks = result;
      if(vtState.product) generateTryOn(vtState.product);
    } else {
      showToastFallback('😕 No face detected — try a clearer, front-facing photo with better lighting');
    }
  }catch(err){
    console.error(err);
    showToastFallback('⚠️ AI model failed to load — check your connection and try again');
  }finally{
    setLoading(false);
  }
}

function resetTryOn(){
  vtState.photo=null;
  vtState.product=null;
  vtState.landmarks=null;
  document.getElementById('vt-compare').classList.remove('show');
  document.getElementById('vt-empty-state').style.display='flex';
  document.getElementById('vt-file-input').value='';
  clearOverlay();
  renderProducts();
}

// ── Generate + place the overlay using real detected landmarks ──
function generateTryOn(product){
  if(!vtState.photo){ showToastFallback('Upload a selfie or use the demo photo first ✨'); return; }
  if(!vtState.landmarks){ showToastFallback('Still detecting your face — please wait a moment ⏳'); return; }

  setLoading(true, `✨ Aligning ${product.name} to your face…`);
  clearOverlay();

  setTimeout(()=>{
    setLoading(false);
    renderResult({ category:vtState.category, product });
    setSliderPct(50);
  }, 450 + Math.random()*300);
}

function renderResult({ category, product }){
  const root=document.getElementById('vt-overlay-root');
  const stage=document.getElementById('vt-preview-stage');
  if(!vtState.landmarks || !stage) return;
  const rect = stage.getBoundingClientRect();
  root.innerHTML = buildOverlaySVG(category, product.color, vtState.landmarks, rect.width, rect.height);
  root.style.opacity='0';
  requestAnimationFrame(()=>{ root.style.transition='opacity 0.5s ease'; root.style.opacity='1'; });
}

function clearOverlay(){
  const root=document.getElementById('vt-overlay-root');
  if(root) root.innerHTML='';
}

// ── Landmark → on-screen mapping ──────────────────────────────────────
// The <img> is displayed with object-fit:cover, which crops it to fill
// the stage. To land an overlay exactly on the right pixel we replicate
// that same crop math: uniform scale = max(stageW/imgW, stageH/imgH),
// then subtract the centered crop offset.
function mapPt(p, imgW, imgH, stageW, stageH){
  const scale = Math.max(stageW/imgW, stageH/imgH);
  const offX = (imgW*scale - stageW)/2;
  const offY = (imgH*scale - stageH)/2;
  return { x: p.x*scale - offX, y: p.y*scale - offY };
}

function buildOverlaySVG(category, color, landmarkData, stageW, stageH){
  const { points, imgW, imgH } = landmarkData;
  const M = i => mapPt(points[i], imgW, imgH, stageW, stageH);
  const range = (a,b) => points.slice(a, b+1).map(p => mapPt(p, imgW, imgH, stageW, stageH));
  const pathD = pts => 'M' + pts.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L') + ' Z';
  const mid = (a,b) => ({ x:(a.x+b.x)/2, y:(a.y+b.y)/2 });
  const dist = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  const boxCenter = pts => ({ x: pts.reduce((s,p)=>s+p.x,0)/pts.length, y: pts.reduce((s,p)=>s+p.y,0)/pts.length });

  let inner = '';

  // 68-point layout: jaw 0-16 · brows 17-26 · nose 27-35 ·
  // right eye 36-41 · left eye 42-47 · outer lips 48-59 · inner lips 60-67

  if(category === 'lipstick'){
    const lips = range(48, 59);
    const d = pathD(lips);
    inner = `
      <path d="${d}" fill="${color}" opacity="0.82" style="mix-blend-mode:multiply"/>
      <path d="${d}" fill="none" stroke="${color}" stroke-width="1.4" opacity="0.35"/>`;
  }

  if(category === 'sunglasses'){
    const rEye = mid(M(36), M(39));
    const lEye = mid(M(42), M(45));
    const eyeDist = dist(rEye, lEye);
    const angle = Math.atan2(lEye.y-rEye.y, lEye.x-rEye.x) * 180/Math.PI;
    const cx = (rEye.x+lEye.x)/2, cy = (rEye.y+lEye.y)/2;
    const w = eyeDist*2.5, h = eyeDist*0.95;
    const arm = Math.max(3, eyeDist*0.06);
    inner = `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${angle.toFixed(1)}) translate(${(-w/2).toFixed(1)},${(-h/2).toFixed(1)})">
        <line x1="0" y1="${(h*0.4).toFixed(1)}" x2="${(-w*0.14).toFixed(1)}" y2="${(h*0.25).toFixed(1)}" stroke="${color}" stroke-width="${arm}" stroke-linecap="round"/>
        <line x1="${w.toFixed(1)}" y1="${(h*0.4).toFixed(1)}" x2="${(w+w*0.14).toFixed(1)}" y2="${(h*0.25).toFixed(1)}" stroke="${color}" stroke-width="${arm}" stroke-linecap="round"/>
        <rect x="0" y="0" width="${(w*0.42).toFixed(1)}" height="${h.toFixed(1)}" rx="${(h*0.4).toFixed(1)}" fill="${color}" opacity="0.94"/>
        <rect x="${(w*0.58).toFixed(1)}" y="0" width="${(w*0.42).toFixed(1)}" height="${h.toFixed(1)}" rx="${(h*0.4).toFixed(1)}" fill="${color}" opacity="0.94"/>
        <rect x="${(w*0.42).toFixed(1)}" y="${(h*0.38).toFixed(1)}" width="${(w*0.16).toFixed(1)}" height="${(h*0.16).toFixed(1)}" fill="${color}" opacity="0.94"/>
      </g>`;
  }

  if(category === 'earrings'){
    const rEar = M(0), lEar = M(16);
    const eyeDist = dist(mid(M(36),M(39)), mid(M(42),M(45)));
    const size = eyeDist*0.42;
    const one = (p) => `
      <g transform="translate(${p.x.toFixed(1)},${(p.y+size*0.9).toFixed(1)})">
        <circle cx="0" cy="0" r="${(size*0.28).toFixed(1)}" fill="${color}"/>
        <path d="M${(-size*0.22).toFixed(1)} ${(size*0.18).toFixed(1)} Q0 ${(size*1.7).toFixed(1)} ${(size*0.22).toFixed(1)} ${(size*0.18).toFixed(1)} Q0 ${(size*0.7).toFixed(1)} ${(-size*0.22).toFixed(1)} ${(size*0.18).toFixed(1)} Z" fill="${color}" opacity="0.95"/>
      </g>`;
    inner = one(rEar) + one(lEar);
  }

  if(category === 'makeup'){
    const jaw = range(0, 16);
    const brows = range(17, 26);
    const faceD = pathD([...brows, ...jaw.slice().reverse()]);
    const lipD = pathD(range(48, 59));
    const rC = boxCenter(range(36,41)), lC = boxCenter(range(42,47));
    const eyeDist = dist(rC, lC);
    const gradId = 'vtMakeupGrad';
    inner = `
      <defs>
        <radialGradient id="${gradId}" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.35"/>
          <stop offset="60%" stop-color="${color}" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <path d="${faceD}" fill="url(#${gradId})" style="mix-blend-mode:soft-light"/>
      <ellipse cx="${rC.x.toFixed(1)}" cy="${(rC.y-eyeDist*0.15).toFixed(1)}" rx="${(eyeDist*0.55).toFixed(1)}" ry="${(eyeDist*0.3).toFixed(1)}" fill="${color}" opacity="0.22" style="mix-blend-mode:multiply"/>
      <ellipse cx="${lC.x.toFixed(1)}" cy="${(lC.y-eyeDist*0.15).toFixed(1)}" rx="${(eyeDist*0.55).toFixed(1)}" ry="${(eyeDist*0.3).toFixed(1)}" fill="${color}" opacity="0.22" style="mix-blend-mode:multiply"/>
      <path d="${lipD}" fill="${color}" opacity="0.45" style="mix-blend-mode:multiply"/>`;
  }

  return `<svg viewBox="0 0 ${stageW} ${stageH}" width="100%" height="100%" preserveAspectRatio="none" style="position:absolute;inset:0;overflow:visible">${inner}</svg>`;
}

// ── Comparison slider ──
function bindSlider(){
  const range=document.getElementById('vt-slider-range');
  range.addEventListener('input', e=> setSliderPct(Number(e.target.value)));
}
function setSliderPct(pct){
  const wrap=document.getElementById('vt-after-wrap');
  const handle=document.getElementById('vt-slider-handle');
  const range=document.getElementById('vt-slider-range');
  wrap.style.clipPath = `inset(0 ${100-pct}% 0 0)`;
  handle.style.left = pct+'%';
  range.value = pct;
}

// ── Loading overlay helper (shared by detection + render steps) ──
function setLoading(show, text){
  const loading=document.getElementById('vt-loading');
  if(text){
    const t=loading.querySelector('.vt-loading-text');
    if(t) t.textContent=text;
  }
  loading.classList.toggle('show', !!show);
}

// Small local toast so this page works even without script.js's toast system
function showToastFallback(msg){
  if(typeof showToast==='function'){ showToast(msg); return; }
  let t=document.getElementById('vt-toast');
  if(!t){
    t=document.createElement('div');
    t.id='vt-toast';
    t.style.cssText='position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);background:var(--bg-card);border:1px solid var(--glass-border);backdrop-filter:blur(20px);padding:0.85rem 1.5rem;border-radius:14px;color:var(--text-primary);font-size:0.85rem;z-index:9999;box-shadow:0 10px 30px rgba(0,0,0,0.3);transition:opacity 0.3s;max-width:320px;text-align:center';
    document.body.appendChild(t);
  }
  t.textContent=msg; t.style.opacity='1';
  clearTimeout(t._hideTimer);
  t._hideTimer=setTimeout(()=>{ t.style.opacity='0'; },2600);
}
