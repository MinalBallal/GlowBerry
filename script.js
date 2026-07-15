function toggleSortMenu(){
  document.querySelector('.sort-dropdown')
    .classList.toggle('active');
}

function selectSort(value,text){

  document.getElementById('selected-sort')
    .textContent=text;

  document.querySelector('.sort-dropdown')
    .classList.remove('active');

  sortProducts(value);
}

document.addEventListener('click',(e)=>{
  const dropdown=document.querySelector('.sort-dropdown');

  if(!dropdown.contains(e.target)){
    dropdown.classList.remove('active');
  }
});
// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
const PRODUCTS = [
  { id:1, name:'Luminous Glow Vitamin C Serum', brand:'GlowBerry Labs', price:1299, original:1999, category:'Skincare', rating:4.9, reviews:2847, img:'img/pro1.jpg', imgBack:'img/pro1-2.jpg', badge:'Best Seller', stock:72, desc:'Advanced vitamin C formula with 20% ascorbic acid, ferulic acid, and vitamin E. Brightens, tightens pores, and delivers unmatched radiance in just 2 weeks.', sizes:['30ml','50ml','75ml'], isNew:false, isSale:true, discount:35 },
  { id:2, name:'Midnight Velvet Matte Lipstick', brand:'LuxBerry', price:799, original:1100, category:'Makeup', rating:4.8, reviews:1293, img:'img/pro3.jpg', imgBack:'img/pro3-2.jpg', badge:'New', stock:45, desc:'Ultra-pigmented 12-hour matte formula. Moisturizing, non-drying, and buildable. Available in 24 curated shades.', sizes:['Rose Nude','Berry Bold','Classic Red','Mauve Crush'], isNew:true, isSale:false, discount:0 },
  { id:3, name:'Rose Oud Eau de Parfum', brand:'Maison Glow', price:3499, original:4500, category:'Fragrance', rating:4.9, reviews:892, img:'img/pro2.jpg', imgBack:'img/pro2-2.jpg', badge:'Luxury', stock:28, desc:'An opulent blend of Bulgarian rose, warm oud, and amber. Long-lasting 12+ hour sillage. A signature scent for the modern woman.', sizes:['30ml','50ml','100ml'], isNew:false, isSale:true, discount:22 },
  { id:4, name:'Gold Infused Moisturizing Cream', brand:'GlowBerry Labs', price:2199, original:2999, category:'Skincare', rating:4.7, reviews:1654, img:'img/pro4.jpg', imgBack:'img/pro4-2.jpg', badge:'Premium', stock:60, desc:'24K gold micro-particles fused with hyaluronic acid and peptides. Plumps, firms, and delivers an instant luminous glow effect.', sizes:['50ml','100ml'], isNew:false, isSale:true, discount:27 },
  { id:5, name:'Midnight Black Designer Tote', brand:'Vela Paris', price:5999, original:8500, category:'Bags', rating:4.8, reviews:673, img:'img/pro5.jpg', imgBack:'img/pro5-2.jpg', badge:'Luxury', stock:15, desc:'Full-grain Italian leather with gold-tone hardware. Spacious interior with laptop compartment. Handcrafted to order.', sizes:['One Size'], isNew:false, isSale:true, discount:29 },
  { id:6, name:'Radiance Boost Eye Cream', brand:'GlowBerry Labs', price:899, original:1299, category:'Skincare', rating:4.6, reviews:2109, img:'img/pro6.jpg', imgBack:'img/pro6-2.jpg', badge:'Popular', stock:88, desc:'Caffeine-powered eye treatment that depuffs, brightens dark circles, and smooths fine lines overnight.', sizes:['15ml','30ml'], isNew:false, isSale:true, discount:31 },
  { id:7, name:'Statement Leather Mini Bag', brand:'Vela Paris', price:3799, original:5200, category:'Bags', rating:4.7, reviews:445, img:'img/pro7.jpg', imgBack:'img/pro7-2.jpg', badge:'New', stock:22, desc:'Compact yet luxurious. Handmade with genuine leather, chain strap, and magnetic closure. Your everyday companion reimagined.', sizes:['One Size'], isNew:true, isSale:false, discount:0 },
  { id:8, name:'Crystal Glow Setting Spray', brand:'LuxBerry', price:649, original:899, category:'Makeup', rating:4.8, reviews:3211, img:'img/pro8.jpg', imgBack:'img/pro8-2.jpg', badge:'Hot', stock:95, desc:'Infused with diamond powder and hyaluronic acid. Locks in makeup for 16 hours while adding a dewy glass-skin finish.', sizes:['100ml','150ml'], isNew:false, isSale:true, discount:28 },
  { id:9, name:'Luxury Cashmere Blazer', brand:'Zenne Studio', price:7499, original:9999, category:'Fashion', rating:4.9, reviews:328, img:'img/pro9.jpg', imgBack:'img/pro9-2.jpg', badge:'Luxury', stock:18, desc:'Pure Mongolian cashmere in an oversized silhouette. Dry clean only. The investment piece that elevates every outfit.', sizes:['XS','S','M','L','XL'], isNew:false, isSale:true, discount:25 },
  { id:10, name:'Advanced Renewal Serum', brand:'GlowBerry Labs', price:1899, original:2499, category:'Skincare', rating:4.7, reviews:1876, img:'img/pro10.jpg', imgBack:'img/pro10-2.jpg', badge:'Science', stock:55, desc:'Next-generation retinol alternative with bakuchiol and niacinamide. Reduces wrinkles, evens tone, no irritation.', sizes:['30ml','50ml'], isNew:false, isSale:true, discount:24 },
  { id:11, name:'Iconic Floral Midi Dress', brand:'Zenne Studio', price:3299, original:4500, category:'Fashion', rating:4.6, reviews:512, img:'img/pro11.jpg', imgBack:'img/pro11-2.jpg', badge:'New', stock:34, desc:'Hand-printed floral pattern on 100% silk georgette. Midi length with adjustable tie waist. Wear day to evening effortlessly.', sizes:['XS','S','M','L'], isNew:true, isSale:false, discount:0 },
  { id:12, name:'Velvet Lip & Cheek Tint', brand:'LuxBerry', price:549, original:799, category:'Makeup', rating:4.8, reviews:4521, img:'img/pro12.jpg', imgBack:'img/pro12-2.jpg', badge:'Viral', stock:78, desc:'K-beauty inspired multi-use tint. Buildable watercolor effect for lips, cheeks, and eyelids. 8-hour wear.', sizes:['Cherry Glaze','Peachy Dream','Berry Rush','Rose Petal'], isNew:false, isSale:true, discount:31 },
  { id:13, name:'Noir Intense Eau de Parfum', brand:'Maison Glow', price:4200, original:5500, category:'Fragrance', rating:4.9, reviews:672, img:'img/pro13.jpg', imgBack:'img/pro13-2.jpg', badge:'Luxury', stock:20, desc:'Dark, sensual, and magnetic. A blend of black iris, dark chocolate, and sandalwood that commands attention.', sizes:['50ml','100ml'], isNew:false, isSale:true, discount:24 },
  { id:14, name:'Cloud Skin Cushion Foundation', brand:'LuxBerry', price:1199, original:1599, category:'Makeup', rating:4.7, reviews:2341, img:'img/pro14.jpg', imgBack:'img/pro14-2.jpg', badge:'Award', stock:62, desc:'SPF 50 PA+++ cushion with 12-hour coverage. Micro-blurring formula for a flawless airbrushed finish. 24 shades.', sizes:['Shade 01','Shade 02','Shade 03','Shade 04'], isNew:false, isSale:true, discount:25 },
  { id:15, name:'Structured Brown Leather Bag', brand:'Vela Paris', price:4599, original:6200, category:'Bags', rating:4.6, reviews:289, img:'img/pro15.jpg', imgBack:'img/pro15-2.jpg', badge:'Classic', stock:12, desc:'Full-grain calf leather. Structured silhouette with gold hardware, suede interior, and removable shoulder strap.', sizes:['One Size'], isNew:false, isSale:false, discount:0 },
  { id:16, name:'Hydra-Glow Face Oil', brand:'GlowBerry Labs', price:1599, original:2099, category:'Skincare', rating:4.8, reviews:1432, img:'img/pro16.jpg', imgBack:'img/pro16-2.jpg', badge:'Organic', stock:70, desc:'Cold-pressed rosehip, marula, and sea buckthorn oils. Absorbs instantly, no grease. Suitable for all skin types.', sizes:['20ml','30ml'], isNew:false, isSale:true, discount:24 }
];

const FLASH_IDS = [1,3,6,8,12,14,16,10];
const TESTIMONIALS = [
  { name:'Priya Sharma', handle:'@priyabeauty', avatar:'https://images.pexels.com/photos/11972533/pexels-photo-11972533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200', rating:5, quote:'GlowBerry completely transformed my skincare routine. The AI advisor recommended a routine that cleared my skin in 3 weeks. I\'m obsessed!', verified:true },
  { name:'Ananya Kapoor', handle:'@ananyakapoor', avatar:'https://images.pexels.com/photos/26741237/pexels-photo-26741237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200', rating:5, quote:'The vitamin C serum is absolutely unreal. My skin is brighter, smoother, and my friends keep asking what I\'m doing differently. Worth every rupee.', verified:true },
  { name:'Riya Mehta', handle:'@riyamehta', avatar:'https://images.pexels.com/photos/16342011/pexels-photo-16342011.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200', rating:5, quote:'Luxury experience from browsing to unboxing. The packaging is beautiful, delivery was next day, and the products exceeded my expectations.', verified:true },
  { name:'Kavya Singh', handle:'@kavyaofficial', avatar:'https://images.pexels.com/photos/4088549/pexels-photo-4088549.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200', rating:5, quote:'The AI fashion stylist is mind-blowing. It styled me for my anniversary dinner and I got so many compliments. This is the future of shopping!', verified:true },
  { name:'Meera Nair', handle:'@meeranair', avatar:'https://images.pexels.com/photos/16658734/pexels-photo-16658734.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200', rating:5, quote:'Finally an Indian beauty platform that feels premium! The curation is impeccable, the website is stunning, and returns are truly hassle-free.', verified:true },
  { name:'Shreya Joshi', handle:'@shreyajoshi', avatar:'https://images.pexels.com/photos/31579771/pexels-photo-31579771.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200', rating:5, quote:'The Rose Oud perfume is my signature scent now. Got stopped 3 times in a mall being asked what fragrance I was wearing. Absolutely divine.', verified:true }
];

const AI_RESPONSES = {
  'skincare': ['Based on your skin profile, I recommend starting with our **Vitamin C Serum** (₹1,299) and **Hydra-Glow Face Oil** (₹1,599). Together they\'ll give you that glass-skin effect in just 14 days! ✨', 'For your skin concerns, the **Advanced Renewal Serum** with bakuchiol is perfect — retinol results without irritation. Pair it with the **Gold Infused Moisturizing Cream** for maximum results. 🌟'],
  'makeup': ['For a flawless base, I\'d recommend our **Cloud Skin Cushion Foundation** — it has SPF 50 and 12-hour coverage. Add the **Crystal Glow Setting Spray** to lock it in. You\'ll be unstoppable! 💄', 'The **Velvet Lip & Cheek Tint** in "Berry Rush" is trending right now. It\'s K-beauty-inspired and gives the most gorgeous flush. 4.8★ with 4500+ reviews! 🌸'],
  'fashion': ['For a dinner date, I\'d style you in our **Iconic Floral Midi Dress** paired with the **Midnight Black Designer Tote**. Add the **Rose Oud Perfume** and you\'re show-stopping! ✨', 'The **Luxury Cashmere Blazer** is our ultimate investment piece this season. It elevates literally any outfit — jeans, dresses, everything. 🔥'],
  'fragrance': ['Your vibe says **Rose Oud Eau de Parfum** — romantic, bold, and unforgettable. It\'s our #1 bestselling fragrance with 12+ hour wear. 🌹', 'For something darker and more mysterious, try our **Noir Intense EDP** — black iris, dark chocolate, and sandalwood. Pure magnetism in a bottle. 🖤'],
  'default': ['I love your taste! Based on what\'s trending right now, let me suggest some picks that would look incredible on you... ✨', 'That\'s a great question! Our beauty experts and AI have analyzed thousands of reviews to help you find the perfect match. Here\'s what I recommend: 🌟']
};

// ═══════════════════════════════════════
// STATE (with localStorage persistence)
// ═══════════════════════════════════════
let cart = JSON.parse(localStorage.getItem('gb_cart')||'[]');
let wishlist = JSON.parse(localStorage.getItem('gb_wishlist')||'[]');
let currentSlide = 0;
let adminVisible = false;
let quizStep = 0;
let quizAnswers = {};
let chartsInitialized = false;
let filteredProducts = [...PRODUCTS];
let currentCategory = 'All';
let recentlyViewed = JSON.parse(localStorage.getItem('gb_recent')||'[]');
let compareList = [];
let recentSearches = JSON.parse(localStorage.getItem('gb_searches')||'[]');

// Restore theme
const savedTheme = localStorage.getItem('gb_theme');
if(savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

const QUIZ_DATA = [
  { key:'skinType', q:'What\'s your skin type?', opts:[{icon:'💧',text:'Oily'},{icon:'🏜️',text:'Dry'},{icon:'✨',text:'Combination'},{icon:'🌸',text:'Normal'},{icon:'🌿',text:'Sensitive'}] },
  { key:'concern', q:'What\'s your main skin concern?', opts:[{icon:'🔅',text:'Dark spots & uneven tone'},{icon:'💦',text:'Dehydration & dullness'},{icon:'⌛',text:'Fine lines & aging'},{icon:'🔴',text:'Acne & breakouts'},{icon:'🔍',text:'Large pores'}] },
  { key:'ageGroup', q:'What\'s your age group?', opts:[{icon:'🌱',text:'Under 20'},{icon:'🌷',text:'20 – 29'},{icon:'🌸',text:'30 – 39'},{icon:'🌺',text:'40+'}] },
  { key:'routine', q:'How much time do you give your routine daily?', opts:[{icon:'⚡',text:'Minimal — 2-3 quick steps'},{icon:'🌤️',text:'Moderate — 4-5 steps'},{icon:'💎',text:'Extensive — 6+ steps'},{icon:'🌱',text:'Just starting out'}] }
];

// ═══ ROUTINE ENGINE ═══
const ROUTINE_LOGIC = {
  cleanser:{
    Oily:{name:'Foaming Gel Cleanser',note:'Controls shine without stripping skin'},
    Dry:{name:'Creamy Hydrating Cleanser',note:'Cleanses while replenishing moisture'},
    Combination:{name:'Balancing Gel Cleanser',note:'Clarifies the T-zone, gentle on cheeks'},
    Normal:{name:'Balancing Gel Cleanser',note:'Maintains your skin\'s natural balance'},
    Sensitive:{name:'Fragrance-Free Cream Cleanser',note:'Soothes while it cleans, no irritation'}
  },
  serum:{
    'Dark spots & uneven tone':{name:'Luminous Glow Vitamin C Serum',id:1,note:'Brightens and evens out tone'},
    'Dehydration & dullness':{name:'Hydra-Glow Face Oil',id:16,note:'Deeply hydrates for a dewy finish'},
    'Fine lines & aging':{name:'Advanced Renewal Serum',id:10,note:'Smooths fine lines overnight'},
    'Acne & breakouts':{name:'Advanced Renewal Serum',id:10,note:'Calms breakouts and refines texture'},
    'Large pores':{name:'Luminous Glow Vitamin C Serum',id:1,note:'Tightens the look of pores'}
  },
  moisturizer:{
    Oily:{name:'Radiance Boost Eye Cream + light gel cream',note:'Lightweight hydration, no heaviness'},
    Dry:{name:'Gold Infused Moisturizing Cream',id:4,note:'Rich, plumping, deeply nourishing'},
    Combination:{name:'Gold Infused Moisturizing Cream',id:4,note:'Balanced hydration for every zone'},
    Normal:{name:'Gold Infused Moisturizing Cream',id:4,note:'Locks in a healthy, dewy glow'},
    Sensitive:{name:'Gold Infused Moisturizing Cream',id:4,note:'Fragrance-light formula that calms as it hydrates'}
  },
  treatment:{
    'Dark spots & uneven tone':{name:'Advanced Renewal Serum',id:10,note:'Fades spots, evens tone overnight'},
    'Dehydration & dullness':{name:'Hydra-Glow Face Oil',id:16,note:'Overnight moisture recovery'},
    'Fine lines & aging':{name:'Advanced Renewal Serum',id:10,note:'Bakuchiol renewal, wrinkle-smoothing'},
    'Acne & breakouts':{name:'Advanced Renewal Serum',id:10,note:'Gentle exfoliation, unclogs pores'},
    'Large pores':{name:'Advanced Renewal Serum',id:10,note:'Refines texture while you sleep'}
  }
};
function generateRoutine(a){
  const c=ROUTINE_LOGIC.cleanser[a.skinType]||ROUTINE_LOGIC.cleanser.Normal;
  const s=ROUTINE_LOGIC.serum[a.concern]||ROUTINE_LOGIC.serum['Dehydration & dullness'];
  const m=ROUTINE_LOGIC.moisturizer[a.skinType]||ROUTINE_LOGIC.moisturizer.Normal;
  const t=ROUTINE_LOGIC.treatment[a.concern]||ROUTINE_LOGIC.treatment['Dehydration & dullness'];
  const spf=a.skinType==='Oily'?{name:'Matte-Finish SPF 50 Sunscreen',note:'Oil-free, no white cast, non-greasy'}:{name:'Hydrating SPF 50 Sunscreen',note:'Broad-spectrum protection that layers well'};
  return {
    morning:[
      {step:'Cleanser',...c},
      {step:'Serum',...s},
      {step:'Moisturizer',...m},
      {step:'Sunscreen',...spf}
    ],
    night:[
      {step:'Cleanser',...c},
      {step:'Treatment',...t},
      {step:'Moisturizer',...m}
    ]
  };
}

// ═══════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════
(function initLoader() {
  const lp = document.getElementById('loader-particles');
  for(let i=0;i<30;i++){
    const p=document.createElement('div');
    p.className='loader-particle';
    p.style.left=Math.random()*100+'%';
    p.style.animationDelay=Math.random()*4+'s';
    p.style.animationDuration=(2+Math.random()*3)+'s';
    p.style.background=Math.random()>0.5?'#7C3AED':'#EC4899';
    lp.appendChild(p);
  }
  const bar=document.getElementById('loader-bar');
  const pct=document.getElementById('loader-percent');
  let v=0;
  const iv=setInterval(()=>{
    v+=Math.random()*4+1;
    if(v>=100){v=100;clearInterval(iv);setTimeout(()=>{document.getElementById('loading-screen').classList.add('hidden');init()},400)}
    bar.style.width=v+'%';
    pct.textContent=Math.floor(v)+'%';
  },60);
})();

function initMouseGlow(){
  if(isTouchDevice()) return;
  const glow=document.getElementById('mouse-glow');
  if(!glow) return;
  document.addEventListener('mousemove',(e)=>{
    glow.style.left=e.clientX+'px';
    glow.style.top=e.clientY+'px';
  });
}

function init(){
  initCursor();
  initMouseGlow();
  initNavbar();
  initHeroCarousel();
  // Show skeleton briefly then render
  showSkeletons();
  setTimeout(()=>{
    renderProducts();
    renderFlashSale();
    initScrollReveal();
  }, 600);
  renderTestimonials();
  renderRecentlyViewed();
  initCountdown();
  initScrollReveal();
  initCounters();
  //initLiveNotifications();
  initFAQs();
  updateCartUI();
  syncWishlistUI();
  renderRecentSearchChips();
  initBeautyTipWidget();
}

// ═══════════════════════════════════════
// ═══════════════════════════════════════
// CUSTOM CURSOR
// ═══════════════════════════════════════

function isTouchDevice(){
  return window.matchMedia('(hover: none), (pointer: coarse)').matches || navigator.maxTouchPoints > 0;
}

function initCursor(){

  // Custom cursor only makes sense with a real mouse — skip it on
  // touch/mobile devices entirely.
  if(isTouchDevice()) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const glow = document.getElementById('cursor-glow');

  if(!dot || !ring || !glow) return;

  let mx = window.innerWidth/2;
  let my = window.innerHeight/2;

  let rx = mx;
  let ry = my;

  let gx = mx;
  let gy = my;

  document.addEventListener('mousemove',(e)=>{
    mx = e.clientX;
    my = e.clientY;

    dot.style.left = mx+'px';
    dot.style.top = my+'px';
  });

  function animate(){

    rx += (mx-rx)*0.16;
    ry += (my-ry)*0.16;

    gx += (mx-gx)*0.08;
    gy += (my-gy)*0.08;

    ring.style.left = rx+'px';
    ring.style.top = ry+'px';

    glow.style.left = gx+'px';
    glow.style.top = gy+'px';

    requestAnimationFrame(animate);
  }

  animate();

  document.addEventListener('mouseover',(e)=>{

    if(
      e.target.closest(
        'button,a,.product-card,.cat-card,.prod-action-btn,.add-to-cart-btn'
      )
    ){
      ring.classList.add('active');
    }else{
      ring.classList.remove('active');
    }

  });

  document.addEventListener('click',(e)=>{

    const ripple = document.createElement('div');

    ripple.className = 'cursor-ripple';

    ripple.style.left = e.clientX+'px';
    ripple.style.top = e.clientY+'px';

    ripple.style.width = '10px';
    ripple.style.height = '10px';

    document.body.appendChild(ripple);

    ripple.animate(
      [
        {
          transform:'translate(-50%,-50%) scale(1)',
          opacity:1
        },
        {
          transform:'translate(-50%,-50%) scale(10)',
          opacity:0
        }
      ],
      {
        duration:700,
        easing:'ease-out'
      }
    );

    setTimeout(()=>ripple.remove(),700);

  });

}
// ═══════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════
function initNavbar(){
  window.addEventListener('scroll',()=>{
    const nb=document.getElementById('navbar');
    nb.classList.toggle('scrolled',window.scrollY>20);
  });
}

// ═══════════════════════════════════════
// HERO CAROUSEL
// ═══════════════════════════════════════
const heroTexts = ['Radiant Self','Glow Era','Beauty Story','Perfect Skin'];
function initHeroCarousel(){
  // Load slide 2-4 backgrounds after first paint so they don't compete
  // with the critical hero image on first load (fixes slow mobile load).
  requestAnimationFrame(()=>{
    setTimeout(()=>{
      document.querySelectorAll('.hero-slide[data-bg]').forEach(el=>{
        el.style.backgroundImage = `url('${el.dataset.bg}')`;
        el.removeAttribute('data-bg');
      });
    }, 300);
  });
  setInterval(()=>{
    const slides=document.querySelectorAll('.hero-slide');
    const dots=document.querySelectorAll('.hero-dot');
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide=(currentSlide+1)%slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    const gt=document.getElementById('hero-gradient-text');
    gt.style.opacity='0';gt.style.transform='translateY(10px)';
    setTimeout(()=>{gt.textContent=heroTexts[currentSlide];gt.style.transition='opacity 0.5s,transform 0.5s';gt.style.opacity='1';gt.style.transform='translateY(0)'},400);
  },5000);
}

function goToSlide(i){
  const slides=document.querySelectorAll('.hero-slide');
  const dots=document.querySelectorAll('.hero-dot');
  slides[currentSlide].classList.remove('active');dots[currentSlide].classList.remove('active');
  currentSlide=i;slides[i].classList.add('active');dots[i].classList.add('active');
}

// ═══════════════════════════════════════
// PRODUCT RENDERING
// ═══════════════════════════════════════
function renderProducts(prods=null){
  const grid=document.getElementById('products-grid');
  const list=prods||filteredProducts;
  document.getElementById('product-count-label').textContent=`Showing ${list.length} products`;
  grid.innerHTML=list.map(p=>productCardHTML(p)).join('');
  addCardListeners();
}

function productCardHTML(p){
  const pct=p.discount?`<span class="price-off">-${p.discount}%</span>`:'';
  const origPrice=p.original>p.price?`<span class="price-original">₹${p.original.toLocaleString()}</span>`:'';
  const stock=Math.min(p.stock,100);
  const inWish=wishlist.some(w=>w.id===p.id);
  const inCompare=compareList.some(c=>c.id===p.id);
  let badgeHTML='';
  if(p.badge==='Best Seller'||p.badge==='Hot'||p.badge==='Viral') badgeHTML=`<span class="badge badge-hot">${p.badge}</span>`;
  else if(p.isNew) badgeHTML=`<span class="badge badge-new">New</span>`;
  else if(p.isSale) badgeHTML=`<span class="badge badge-sale">Sale</span>`;
  else if(p.badge) badgeHTML=`<span class="badge badge-new" style="background:rgba(124,58,237,0.8)">${p.badge}</span>`;
  return `
  <div class="product-card reveal" data-id="${p.id}" onclick="openQuickView(${p.id})">
    <div class="product-img-wrap">
      <img class="product-img img-front" src="${p.img}" alt="${p.name}" loading="lazy">
      <img class="product-img img-back" src="${p.imgBack||p.img}" alt="${p.name} — alternate view" loading="lazy" onerror="this.onerror=null;this.src='${p.img}'">
      <div class="product-badges">${badgeHTML}</div>
      <div class="product-actions" onclick="event.stopPropagation()">
        <div class="prod-action-btn${inWish?' wishlisted':''}" onclick="toggleWishlistItem(${p.id})" title="Wishlist">${inWish?'❤️':'🤍'}</div>
        <div class="prod-action-btn" onclick="addToCart(${p.id})" title="Add to Cart">🛒</div>
        <div class="prod-action-btn" onclick="openQuickView(${p.id})" title="Quick View">👁</div>
      </div>
      <div class="compare-check${inCompare?' active':''}" onclick="event.stopPropagation();toggleCompare(${p.id})" title="Compare">
        <div class="compare-check-box">${inCompare?'✓':''}</div> Compare
      </div>
    </div>
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">
  <span class="luxury-rating">✦ Rated ${p.rating}</span>
</div>
      <div class="product-price">
        <span class="price-current">₹${p.price.toLocaleString()}</span>
        ${origPrice}${pct}
      </div>
      <div class="product-stock">
        <div class="stock-bar"><div class="stock-fill" style="width:${stock}%"></div></div>
        <span class="stock-text">${stock<30?`Only ${p.stock} left`:'In Stock'}</span>
      </div>
      <div class="product-card-btns">
        <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})"><span>Add to Cart</span></button>
        <button class="buy-now-btn" onclick="event.stopPropagation();buyNow(${p.id})"><span>Buy Now</span></button>
      </div>
    </div>
  </div>`;
}

function renderFlashSale(){
  const grid=document.getElementById('flash-products');
  const fps=PRODUCTS.filter(p=>FLASH_IDS.includes(p.id));
  grid.innerHTML=fps.map(p=>productCardHTML(p)).join('');
  addCardListeners();
}

function addCardListeners(){
  document.querySelectorAll('.product-card,.cat-card,.bento-card,.testimonial-card,.ai-feature-item,.quiz-option').forEach(el=>{
    const cursor=document.getElementById('cursor-dot')
    const ring=document.getElementById('cursor-ring');
    el.addEventListener('mouseenter',()=>{cursor.classList.add('hover-state');ring.classList.add('hover-state')});
    el.addEventListener('mouseleave',()=>{cursor.classList.remove('hover-state');ring.classList.remove('hover-state')});
  });
}

// ═══════════════════════════════════════
// FILTERS & SORTING
// ═══════════════════════════════════════
function filterProducts(cat,btn){
  currentCategory=cat;
  document.querySelectorAll('.filter-btn').forEach(b=>{
    b.classList.remove('active-filter');
    b.className=b.className.replace('btn-primary','btn-ghost');
    b.innerHTML=b.getAttribute('data-cat');
  });
  btn.classList.add('active-filter');
  btn.className=btn.className.replace('btn-ghost','btn-primary');
  btn.innerHTML=`<span>${btn.getAttribute('data-cat')}</span>`;
  filteredProducts=cat==='All'?[...PRODUCTS]:PRODUCTS.filter(p=>p.category===cat);
  renderProducts();
  initScrollReveal();
}

function filterCategory(cat){
  document.getElementById('trending').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>{
    const btn=document.querySelector(`[data-cat="${cat}"]`);
    if(btn) filterProducts(cat,btn);
  },500);
}

function sortProducts(val){
  const sorted=[...filteredProducts];
  if(val==='price-asc') sorted.sort((a,b)=>a.price-b.price);
  else if(val==='price-desc') sorted.sort((a,b)=>b.price-a.price);
  else if(val==='rating') sorted.sort((a,b)=>b.rating-a.rating);
  else if(val==='newest') sorted.sort((a,b)=>(b.isNew?1:0)-(a.isNew?1:0));
  renderProducts(sorted);
  initScrollReveal();
}

function loadMore(){
  showToast('Showing all products — more coming soon!','info');
}

// ═══════════════════════════════════════
// CART
// ═══════════════════════════════════════
function saveCart(){ localStorage.setItem('gb_cart', JSON.stringify(cart)); }

function buyNow(id){
  addToCart(id,1);
  openCart();
}

function addToCart(id,qtyToAdd=1){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const ex=cart.find(x=>x.id===id);
  if(ex) ex.qty+=qtyToAdd;
  else cart.push({...p,qty:qtyToAdd});
  saveCart();
  updateCartUI();
  showToast(`${p.name.substring(0,28)}... added! 🛒`,'success');
  const btn=document.getElementById('floating-cart');
  if(btn){btn.style.transform='scale(1.3)';setTimeout(()=>btn.style.transform='',300);}
  openMiniCart(id);
}

// ═══════════════════════════════════════
// RECENTLY VIEWED (tracking)
// ═══════════════════════════════════════
function addToRecentlyViewed(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  recentlyViewed=recentlyViewed.filter(x=>x.id!==id);
  recentlyViewed.unshift(p);
  if(recentlyViewed.length>6) recentlyViewed=recentlyViewed.slice(0,6);
  localStorage.setItem('gb_recent',JSON.stringify(recentlyViewed));
  renderRecentlyViewed();
}

// ═══════════════════════════════════════
// FLOATING MINI CART DRAWER (Apple-style)
// ═══════════════════════════════════════
function openMiniCart(id){
  const item=cart.find(x=>x.id===id);
  if(!item) return;
  document.getElementById('mini-cart-product').innerHTML=`
    <img src="${item.img}" alt="${item.name}">
    <div class="mini-cart-product-info">
      <div class="mini-cart-product-brand">${item.brand}</div>
      <div class="mini-cart-product-name">${item.name}</div>
      <div class="mini-cart-product-meta"><span class="mini-cart-product-price">₹${item.price.toLocaleString()}</span><span class="mini-cart-product-qty">Qty: ${item.qty}</span></div>
    </div>`;
  const totalCount=cart.reduce((s,i)=>s+i.qty,0);
  const totalPrice=cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById('mini-cart-count').textContent=`(${totalCount} item${totalCount!==1?'s':''})`;
  document.getElementById('mini-cart-total').textContent='₹'+totalPrice.toLocaleString();
  document.getElementById('mini-cart-drawer').classList.add('open');
  document.getElementById('mini-cart-overlay').classList.add('show');
}
function closeMiniCart(){
  document.getElementById('mini-cart-drawer').classList.remove('open');
  document.getElementById('mini-cart-overlay').classList.remove('show');
}
function miniCartCheckout(){
  closeMiniCart();
  openCart();
}

function removeFromCart(id){
  cart=cart.filter(x=>x.id!==id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);
  if(!item) return;
  item.qty+=delta;
  if(item.qty<=0) removeFromCart(id);
  else { saveCart(); updateCartUI(); renderCartItems(); }
}

function updateCartUI(){
  const total=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cart-count').textContent=total;
  const badge=document.getElementById('cart-badge');
  if(badge) badge.textContent=total>0?`(${total} items)`:'';
  renderCartItems();
}

function renderCartItems(){
  const ci=document.getElementById('cart-items');
  const cf=document.getElementById('cart-footer');
  if(cart.length===0){
    ci.innerHTML=`<div class="empty-cart"><div class="empty-cart-icon">🛍️</div><div style="font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:600;color:var(--text-primary)">Your cart is empty</div><div style="color:var(--text-muted);font-size:0.875rem">Discover products you'll love</div><button class="btn-primary" onclick="closeCart();document.getElementById('trending').scrollIntoView({behavior:'smooth'})"><span>Browse Products →</span></button></div>`;
    cf.style.display='none';
  } else {
    ci.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name.substring(0,35)}...</div>
        <div class="cart-item-price">₹${(item.price*item.qty).toLocaleString()}</div>
        <div class="cart-qty">
          <div class="qty-btn" onclick="changeQty(${item.id},-1)">−</div>
          <span class="qty-num">${item.qty}</span>
          <div class="qty-btn" onclick="changeQty(${item.id},1)">+</div>
        </div>
      </div>
      <div class="cart-remove" onclick="removeFromCart(${item.id})">🗑</div>
    </div>`).join('');
    cf.style.display='block';
    const sub=cart.reduce((s,i)=>s+i.price*i.qty,0);
    document.getElementById('cart-subtotal').textContent='₹'+sub.toLocaleString();
    document.getElementById('cart-total').textContent='₹'+sub.toLocaleString();
    document.getElementById('cart-discount').textContent='-₹0';
    // Shipping progress
    const FREE_THRESHOLD=999;
    const pct=Math.min((sub/FREE_THRESHOLD)*100,100);
    document.getElementById('shipping-fill').style.width=pct+'%';
    if(sub>=FREE_THRESHOLD){
      document.getElementById('shipping-msg').innerHTML='<span style="color:#10B981">🎉 You\'ve unlocked free shipping!</span>';
    } else {
      const remaining=FREE_THRESHOLD-sub;
      document.getElementById('shipping-msg').textContent=`Add ₹${remaining.toLocaleString()} more for free shipping!`;
    }
  }
}

let cartScrollY=0;
function openCart(){
  if(document.getElementById('cart-sidebar').classList.contains('open')) return;
  cartScrollY=window.scrollY||window.pageYOffset;
  document.body.classList.add('cart-lock');
  document.body.style.top=`-${cartScrollY}px`;
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('show');
}
function closeCart(){
  const sidebar=document.getElementById('cart-sidebar');
  if(!sidebar.classList.contains('open')) return;
  sidebar.classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('show');
  document.body.classList.remove('cart-lock');
  document.body.style.top='';
  window.scrollTo({top:cartScrollY,behavior:'auto'});
}
function continueShopping(){
  closeCart();
}

function applyCoupon(){
  const v=document.getElementById('coupon-field').value.trim().toUpperCase();
  if(v==='GLOW20'){const sub=cart.reduce((s,i)=>s+i.price*i.qty,0);const disc=Math.floor(sub*0.2);document.getElementById('cart-discount').textContent='-₹'+disc.toLocaleString();document.getElementById('cart-total').textContent='₹'+(sub-disc).toLocaleString();showToast('Coupon GLOW20 applied! 20% off 🎉','success')}
  else if(v==='BERRY50'){showToast('Coupon BERRY50 applied! ₹50 off 🎁','success');document.getElementById('cart-discount').textContent='-₹50'}
  else showToast('Invalid coupon code','error');
}
// ORDER TRACKING — save a dummy-but-real order so it can be tracked by ID
function generateOrderId(){
  const year=new Date().getFullYear();
  const rand=Math.floor(10000+Math.random()*90000);
  return `GB-${year}-${rand}`;
}
function getOrders(){
  try{ return JSON.parse(localStorage.getItem('gb_orders')||'{}'); }catch(e){ return {}; }
}
function saveOrder(order){
  const orders=getOrders();
  orders[order.id]=order;
  localStorage.setItem('gb_orders',JSON.stringify(orders));
}
function checkout(){
  if(cart.length===0){showToast('Add items to cart first!','error');return}
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  // pick up whatever discount is currently shown in the cart summary (e.g. from a coupon)
  const discountDigits=(document.getElementById('cart-discount')?.textContent||'').replace(/[^\d]/g,'');
  const discount=parseInt(discountDigits||'0',10);
  const total=Math.max(subtotal-discount,0);

  const orderId=generateOrderId();
  const order={
    id:orderId,
    placedAt:Date.now(),
    items:cart.map(i=>({name:i.name,brand:i.brand,img:i.img,qty:i.qty,price:i.price})),
    subtotal,discount,total
  };
  saveOrder(order);

  showToast(`Order placed! ₹${total.toLocaleString()} — Redirecting you to tracking 🎉`,'success');
  setTimeout(()=>{
    cart=[];saveCart();updateCartUI();closeCart();
    window.location.href=`order-tracking.html?order=${encodeURIComponent(orderId)}`;
  },1600);
}

// ═══════════════════════════════════════
// WISHLIST
// ═══════════════════════════════════════
function saveWishlist(){ localStorage.setItem('gb_wishlist', JSON.stringify(wishlist)); }

function toggleWishlistItem(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const idx=wishlist.findIndex(x=>x.id===id);
  if(idx>=0){
    wishlist.splice(idx,1);
    showToast(`Removed from wishlist`,'info');
  } else {
    wishlist.push(p);
    showToast(`${p.name.substring(0,25)}... saved to wishlist ❤️`,'success');
  }
  saveWishlist();
  syncWishlistUI();
  renderProducts();
}

function syncWishlistUI(){
  document.getElementById('wishlist-count').textContent=wishlist.length;
  const badge=document.getElementById('wl-badge');
  if(badge) badge.textContent=wishlist.length>0?`(${wishlist.length})`:'';
  renderWishlistItems();
}

function renderWishlistItems(){
  const container=document.getElementById('wishlist-items');
  if(!container) return;
  if(wishlist.length===0){
    container.innerHTML=`<div class="empty-wishlist"><div class="empty-wishlist-icon">💝</div><div style="font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:600;color:var(--text-primary)">Nothing saved yet</div><div style="color:var(--text-muted);font-size:0.875rem">Tap 🤍 on any product to save it</div><button class="btn-primary" onclick="closeWishlistPanel();document.getElementById('trending').scrollIntoView({behavior:'smooth'})"><span>Browse Products →</span></button></div>`;
    return;
  }
  container.innerHTML=wishlist.map(p=>`
  <div class="wishlist-item" id="wi-${p.id}">
    <img class="wishlist-item-img" src="${p.img}" alt="${p.name}">
    <div class="wishlist-item-info">
      <div class="wishlist-item-brand">${p.brand}</div>
      <div class="wishlist-item-name">${p.name}</div>
      <div class="wishlist-item-price">₹${p.price.toLocaleString()}</div>
      <div class="wishlist-item-actions">
        <button class="wl-move-btn" onclick="moveToCart(${p.id})">🛒 Move to Cart</button>
        <div class="wl-remove-btn" onclick="toggleWishlistItem(${p.id})" title="Remove">🗑</div>
      </div>
    </div>
  </div>`).join('');
}

function moveToCart(id){
  addToCart(id);
  wishlist=wishlist.filter(x=>x.id!==id);
  saveWishlist();
  syncWishlistUI();
  showToast('Moved to cart! 🛒','success');
}

function toggleWishlist(){
  const panel=document.getElementById('wishlist-panel');
  if(panel.classList.contains('open')) closeWishlistPanel();
  else openWishlistPanel();
}

function openWishlistPanel(){
  renderWishlistItems();
  document.getElementById('wishlist-panel').classList.add('open');
  document.getElementById('wishlist-overlay').classList.add('show');
}
function closeWishlistPanel(){
  document.getElementById('wishlist-panel').classList.remove('open');
  document.getElementById('wishlist-overlay').classList.remove('show');
}

// ═══════════════════════════════════════
// PRODUCT MODAL
// ═══════════════════════════════════════
function openProductModal(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  addToRecentlyViewed(id);
  document.getElementById('modal-img').src=p.img;
  document.getElementById('modal-img').alt=p.name;
  const inWish=wishlist.some(w=>w.id===id);
  const sizeOpts=p.sizes.map((s,i)=>`<div class="size-opt${i===0?' active':''}" onclick="this.parentNode.querySelectorAll('.size-opt').forEach(x=>x.classList.remove('active'));this.classList.add('active')">${s}</div>`).join('');
  document.getElementById('modal-info').innerHTML=`
    <div class="modal-brand">${p.brand}</div>
    <div class="modal-title">${p.name}</div>
    <div class="product-rating" style="margin-bottom:1rem">
      <span class="stars" style="font-size:1rem">${'★'.repeat(Math.floor(p.rating))}</span>
      <span style="color:var(--text-secondary);font-size:0.85rem">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
    </div>
    <div class="modal-price-row">
      <span class="modal-price">₹${p.price.toLocaleString()}</span>
      ${p.original>p.price?`<span style="color:var(--text-muted);text-decoration:line-through;font-size:1.1rem">₹${p.original.toLocaleString()}</span><span class="price-off">-${p.discount}%</span>`:''}
    </div>
    <div class="modal-desc">${p.desc}</div>
    <div class="size-select">
      <div class="size-label">${p.sizes[0].includes('ml')?'Size':'Choose Option'}</div>
      <div class="size-options">${sizeOpts}</div>
    </div>
    <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.25rem;padding:0.75rem;background:rgba(16,185,129,0.08);border-radius:10px;border:1px solid rgba(16,185,129,0.2)">
      <span>🚚</span>
      <span style="color:#10B981;font-size:0.8rem;font-weight:500">Free delivery · Ships in 2-3 days · Easy 30-day returns</span>
    </div>
    <div class="modal-actions">
      <button class="btn-primary" style="flex:1;padding:0.85rem;font-size:0.95rem;border-radius:14px" onclick="addToCart(${p.id});closeProductModal()"><span>🛒 Add to Cart</span></button>
      <button class="btn-ghost" onclick="toggleWishlistItem(${p.id})" style="padding:0.85rem 1rem;border-radius:14px">${inWish?'❤️':'🤍'}</button>
    </div>
    <div style="margin-top:1.25rem;padding-top:1.25rem;border-top:1px solid var(--glass-border)">
      <div style="font-size:0.8rem;font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.75rem">You May Also Like</div>
      <div style="display:flex;gap:0.75rem;overflow-x:auto;padding-bottom:0.5rem">
        ${PRODUCTS.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,3).map(r=>`<div onclick="openProductModal(${r.id})" style="flex-shrink:0;width:80px;cursor:pointer"><img src="${r.img}" style="width:80px;height:80px;border-radius:10px;object-fit:cover"><div style="font-size:0.7rem;color:var(--text-muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r.name.substring(0,15)}...</div></div>`).join('')}
      </div>
    </div>`;
  document.getElementById('product-modal').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeProductModal(){
  document.getElementById('product-modal').classList.remove('open');
  document.body.style.overflow='';
}

// ═══════════════════════════════════════
// AUTH
// ═══════════════════════════════════════
function openAuth(){document.getElementById('auth-modal').classList.add('open');document.body.style.overflow='hidden'}
function closeAuth(){document.getElementById('auth-modal').classList.remove('open');document.body.style.overflow=''}
function switchAuthTab(tab,el){
  document.querySelectorAll('.auth-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('auth-form-login').style.display=tab==='login'?'flex':'none';
  document.getElementById('auth-form-signup').style.display=tab==='signup'?'flex':'none';
}
function doLogin(){
  const e=document.getElementById('login-email').value;
  const p=document.getElementById('login-pass').value;
  if(!e||!p){showToast('Please fill all fields','error');return}
  showToast('Signed in successfully! Welcome back ✨','success');
  closeAuth();
}
function doSignup(){
  const n=document.getElementById('signup-name').value;
  const e=document.getElementById('signup-email').value;
  const p=document.getElementById('signup-pass').value;
  if(!n||!e||!p){showToast('Please fill all fields','error');return}
  showToast('Account created! Welcome to GlowBerry ✨','success');
  closeAuth();
}

// ═══════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════
// ═══════════════════════════════════════
// SEARCH (Enhanced)
// ═══════════════════════════════════════
function openSearch(){
  document.getElementById('search-modal').classList.add('open');
  renderRecentSearchChips();
  setTimeout(()=>document.getElementById('search-field').focus(),300);
}
function closeSearch(){
  document.getElementById('search-modal').classList.remove('open');
  document.getElementById('search-field').value='';
  resetSearchDynamic();
}

function resetSearchDynamic(){
  document.getElementById('search-dynamic-area').innerHTML=`
    <div class="search-section-label">🔥 Trending Searches</div>
    <div class="search-suggestions" id="search-suggestions">
      <div class="search-chip" onclick="setSearch('Vitamin C Serum')">Vitamin C Serum</div>
      <div class="search-chip" onclick="setSearch('Lipstick')">Lipstick</div>
      <div class="search-chip" onclick="setSearch('Perfume')">Perfume</div>
      <div class="search-chip" onclick="setSearch('Moisturizer')">Moisturizer</div>
      <div class="search-chip" onclick="setSearch('Handbag')">Handbag</div>
      <div class="search-chip" onclick="setSearch('Foundation')">Foundation</div>
      <div class="search-chip" onclick="setSearch('Eye Cream')">Eye Cream</div>
    </div>
    <div id="search-recent-wrap" style="display:none">
      <div class="search-section-label">🕐 Recent Searches</div>
      <div id="search-recent-chips" class="search-suggestions"></div>
    </div>`;
  renderRecentSearchChips();
}

function renderRecentSearchChips(){
  const wrap=document.getElementById('search-recent-wrap');
  const chips=document.getElementById('search-recent-chips');
  if(!wrap||!chips) return;
  if(recentSearches.length===0){wrap.style.display='none';return}
  wrap.style.display='block';
  chips.innerHTML=recentSearches.slice(0,5).map(s=>`
    <div class="search-recent-chip" onclick="setSearch('${s}')">
      <span style="opacity:0.5;font-size:0.85rem">🕐</span>${s}
      <span onclick="event.stopPropagation();removeRecentSearch('${s}')" style="opacity:0.4;font-size:0.75rem;cursor:pointer;margin-left:0.25rem">✕</span>
    </div>`).join('');
}

function removeRecentSearch(s){
  recentSearches=recentSearches.filter(x=>x!==s);
  localStorage.setItem('gb_searches',JSON.stringify(recentSearches));
  renderRecentSearchChips();
}

let searchTimeout;
function handleSearchLive(v){
  clearTimeout(searchTimeout);
  if(!v.trim()){resetSearchDynamic();return}
  searchTimeout=setTimeout(()=>{
    const results=PRODUCTS.filter(p=>
      p.name.toLowerCase().includes(v.toLowerCase())||
      p.category.toLowerCase().includes(v.toLowerCase())||
      p.brand.toLowerCase().includes(v.toLowerCase())
    );
    const area=document.getElementById('search-dynamic-area');
    if(results.length===0){
      area.innerHTML=`<div class="search-no-results"><div class="search-no-results-icon">🔍</div><div style="font-size:1rem;font-weight:600;color:var(--text-primary);margin-bottom:0.35rem">No results for "${v}"</div><div style="font-size:0.82rem">Try: skincare, lipstick, perfume, bags</div></div>`;
    } else {
      area.innerHTML=`
        <div class="search-section-label">✨ ${results.length} result${results.length>1?'s':''} for "${v}"</div>
        <div class="search-results-grid">${results.slice(0,6).map(p=>`
          <div class="search-result-item" onclick="selectSearchResult(${p.id},'${v}')">
            <img class="search-result-img" src="${p.img}" alt="${p.name}" loading="lazy">
            <div>
              <div class="search-result-name">${p.name}</div>
              <div class="search-result-price">₹${p.price.toLocaleString()}</div>
            </div>
          </div>`).join('')}
        </div>`;
    }
  },250);
}

function selectSearchResult(id, query){
  saveRecentSearch(query);
  closeSearch();
  setTimeout(()=>openProductModal(id),200);
}

function commitSearch(){
  const v=document.getElementById('search-field').value.trim();
  if(!v) return;
  saveRecentSearch(v);
  const results=PRODUCTS.filter(p=>p.name.toLowerCase().includes(v.toLowerCase())||p.category.toLowerCase().includes(v.toLowerCase())||p.brand.toLowerCase().includes(v.toLowerCase()));
  if(results.length){
    filteredProducts=results;
    renderProducts();
    closeSearch();
    document.getElementById('trending').scrollIntoView({behavior:'smooth'});
    showToast(`Found ${results.length} result(s) for "${v}" 🔍`,'info');
  } else {
    showToast(`No results for "${v}". Try something else.`,'info');
  }
}

function saveRecentSearch(v){
  if(!v) return;
  recentSearches=recentSearches.filter(x=>x!==v);
  recentSearches.unshift(v);
  if(recentSearches.length>8) recentSearches.pop();
  localStorage.setItem('gb_searches',JSON.stringify(recentSearches));
}

function setSearch(v){document.getElementById('search-field').value=v;handleSearchLive(v)}

function handleSearch(v){
  if(!v) return;
  const results=PRODUCTS.filter(p=>p.name.toLowerCase().includes(v.toLowerCase())||p.category.toLowerCase().includes(v.toLowerCase())||p.brand.toLowerCase().includes(v.toLowerCase()));
  if(results.length){filteredProducts=results;renderProducts();closeSearch();document.getElementById('trending').scrollIntoView({behavior:'smooth'});showToast(`Found ${results.length} result(s) for "${v}" 🔍`,'info')}
  else showToast(`No results for "${v}". Try something else.`,'info');
}
function handleSearch(v){
  if(!v) return;
  const results=PRODUCTS.filter(p=>p.name.toLowerCase().includes(v.toLowerCase())||p.category.toLowerCase().includes(v.toLowerCase())||p.brand.toLowerCase().includes(v.toLowerCase()));
  if(results.length){filteredProducts=results;renderProducts();closeSearch();document.getElementById('trending').scrollIntoView({behavior:'smooth'});showToast(`Found ${results.length} result(s) for "${v}" 🔍`,'info')}
  else showToast(`No results for "${v}". Try something else.`,'info');
}

// ═══════════════════════════════════════
// TOAST
// ═══════════════════════════════════════
function showToast(msg,type='info'){
  const tc=document.getElementById('toast-container');
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  const icons={success:'✅',error:'❌',info:'💡'};
  t.innerHTML=`<span class="toast-icon">${icons[type]||'💡'}</span><span class="toast-msg">${msg}</span>`;
  tc.appendChild(t);
  setTimeout(()=>{t.classList.add('toast-out');setTimeout(()=>t.remove(),400)},3200);
}

// ═══════════════════════════════════════
// COUNTDOWN
// ═══════════════════════════════════════
function initCountdown(){
  let h=8,m=34,s=59;
  setInterval(()=>{
    s--;if(s<0){s=59;m--;if(m<0){m=59;h--;if(h<0){h=23;m=59;s=59}}}
    document.getElementById('cd-h').textContent=String(h).padStart(2,'0');
    document.getElementById('cd-m').textContent=String(m).padStart(2,'0');
    document.getElementById('cd-s').textContent=String(s).padStart(2,'0');
  },1000);
}

// ═══════════════════════════════════════
// TESTIMONIALS
// ═══════════════════════════════════════
function renderTestimonials(){
  const track=document.getElementById('test-track');
  track.innerHTML=TESTIMONIALS.map(t=>`
  <div class="testimonial-card">
    <div class="test-stars">${'★'.repeat(t.rating)}</div>
    <div class="test-quote">"${t.quote}"</div>
    <div class="test-author">
      <img class="test-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy">
      <div>
        <div class="test-name">${t.name}</div>
        <div class="test-handle">${t.handle}</div>
      </div>
      ${t.verified?'<div class="test-verified">✓ Verified</div>':''}
    </div>
  </div>`).join('');
}

// ═══════════════════════════════════════
// RECENTLY VIEWED (render only — logic above)
// ═══════════════════════════════════════
function renderRecentlyViewed(){
  const c=document.getElementById('recently-viewed');
  if(!c) return;
  const list=recentlyViewed.length?recentlyViewed:PRODUCTS.slice(0,8);
  c.innerHTML=list.map(p=>`
  <div class="mini-product-card" onclick="openQuickView(${p.id})">
    <img class="mini-prod-img" src="${p.img}" alt="${p.name}" loading="lazy">
    <div class="mini-prod-info">
      <div class="mini-prod-name">${p.name}</div>
      <div class="mini-prod-price">₹${p.price.toLocaleString()}</div>
    </div>
  </div>`).join('');
}

// ═══════════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════════
function initScrollReveal(){
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}
    });
  },{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>obs.observe(el));
}

// ═══════════════════════════════════════
// COUNTERS
// ═══════════════════════════════════════
function initCounters(){
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  },{threshold:0.5});
  document.querySelectorAll('.counter-num').forEach(el=>obs.observe(el));
}

function animateCounter(el){
  const target=parseInt(el.getAttribute('data-target'));
  const suffix=el.getAttribute('data-suffix')||'';
  const dur=2000;
  const start=Date.now();
  function update(){
    const elapsed=Date.now()-start;
    const progress=Math.min(elapsed/dur,1);
    const eased=1-Math.pow(1-progress,3);
    let val=Math.floor(target*eased);
    let display;
    if(target>=1000000) display=(val/1000000).toFixed(1)+'M';
    else if(target>=1000) display=(val/1000).toFixed(0)+'K';
    else display=val+'';
    let extra=suffix.replace('M+','').replace('K+','');
    el.textContent=display+extra;
    if(progress<1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}



// ═══════════════════════════════════════
// FAQ
// ═══════════════════════════════════════
function initFAQs(){
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click',()=>toggleFAQ(q));
  });
}
function toggleFAQ(q){
  const item=q.closest('.faq-item');
  const wasOpen=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
  if(!wasOpen) item.classList.add('open');
}

// ═══════════════════════════════════════
// QUIZ
// ═══════════════════════════════════════
function answerQuiz(answer,el){
  el.parentNode.querySelectorAll('.quiz-option').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  quizAnswers[QUIZ_DATA[quizStep].key]=answer;
  setTimeout(()=>{
    quizStep++;
    const pct=(quizStep/QUIZ_DATA.length)*100;
    document.getElementById('quiz-progress').style.width=pct+'%';
    if(quizStep<QUIZ_DATA.length){
      renderQuizStep(quizStep);
    } else {
      showQuizResults();
    }
  },500);
}

function renderQuizStep(i){
  const qd=QUIZ_DATA[i];
  const content=document.getElementById('quiz-content');
  content.classList.remove('quiz-step-in');
  void content.offsetWidth; // restart animation
  content.innerHTML=`
    <div class="quiz-question" id="quiz-q">${qd.q}</div>
    <div class="quiz-options" id="quiz-opts">${qd.opts.map(o=>`<div class="quiz-option" onclick="answerQuiz('${o.text}',this)"><span class="quiz-opt-icon">${o.icon}</span>${o.text}</div>`).join('')}</div>`;
  content.classList.add('quiz-step-in');
  addCardListeners();
}

function showQuizResults(){
  document.getElementById('quiz-container').classList.add('has-results');
  const routine=generateRoutine(quizAnswers);
  const routineRow=(list)=>list.map((step,i)=>`
    <div class="routine-step" style="animation-delay:${i*0.08}s">
      <div class="routine-step-num">${i+1}</div>
      <div class="routine-step-body">
        <div class="routine-step-name">${step.step} <span class="routine-step-product">${step.name}</span></div>
        <div class="routine-step-note">${step.note}</div>
      </div>
      ${step.id?`<div class="routine-step-shop" onclick="openQuickView(${step.id})" title="Shop this">🛒</div>`:''}
    </div>`).join('');
  document.getElementById('quiz-content').innerHTML=`
    <div class="quiz-results">
      <div style="text-align:center;margin-bottom:1.75rem">
        <div style="font-size:3rem;margin-bottom:0.75rem">✨</div>
        <h3 style="font-family:'Playfair Display',serif;font-size:1.6rem;font-weight:700;margin-bottom:0.5rem;color:var(--text-primary)">Your Personalized Routine</h3>
        <p style="color:var(--text-secondary);font-size:0.875rem">Curated for ${quizAnswers.skinType||'your'} skin · ${quizAnswers.ageGroup||''}</p>
      </div>
      <div class="routine-grid">
        <div class="routine-col">
          <div class="routine-col-head"><span class="routine-col-icon">☀️</span> Morning</div>
          ${routineRow(routine.morning)}
        </div>
        <div class="routine-col">
          <div class="routine-col-head"><span class="routine-col-icon">🌙</span> Night</div>
          ${routineRow(routine.night)}
        </div>
      </div>
      <div style="text-align:center">
        <button class="btn-primary" style="margin-top:1.75rem;padding:0.75rem 2rem" onclick="resetQuiz()"><span>✦ Retake Quiz</span></button>
      </div>
    </div>`;
}

function resetQuiz(){
  quizStep=0;quizAnswers={};
  document.getElementById('quiz-container').classList.remove('has-results');
  document.getElementById('quiz-progress').style.width='0%';
  renderQuizStep(0);
}

// ═══════════════════════════════════════
// AI CHAT
// // ═══════════════════════════════════════
function sendAI(){
  const input=document.getElementById('ai-input');
  const msg=input.value.trim();
  if(!msg) return;
  input.value='';
  sendAIMessage(msg);
}

function sendAIMessage(msg){
  const chat=document.getElementById('ai-chat');
  const userDiv=document.createElement('div');
  userDiv.className='ai-msg user';
  userDiv.innerHTML=`<div class="ai-bubble user-b">${msg}</div><div class="ai-avatar" style="background:linear-gradient(135deg,#EC4899,#7C3AED)">👤</div>`;
  chat.appendChild(userDiv);
  const typingDiv=document.createElement('div');
  typingDiv.className='ai-msg';
  typingDiv.innerHTML=`<div class="ai-avatar">✨</div><div class="ai-typing"><span></span><span></span><span></span></div>`;
  chat.appendChild(typingDiv);
  chat.scrollTop=chat.scrollHeight;
  const ml=msg.toLowerCase();
  let key='default';
  if(ml.includes('skin')||ml.includes('serum')||ml.includes('moistur')||ml.includes('cream')) key='skincare';
  else if(ml.includes('makeup')||ml.includes('lipstick')||ml.includes('foundation')) key='makeup';
  else if(ml.includes('fashion')||ml.includes('dress')||ml.includes('outfit')||ml.includes('style')) key='fashion';
  else if(ml.includes('perfume')||ml.includes('fragrance')||ml.includes('scent')) key='fragrance';
  const responses=AI_RESPONSES[key];
  const reply=responses[Math.floor(Math.random()*responses.length)];
  setTimeout(()=>{
    typingDiv.remove();
    const botDiv=document.createElement('div');
    botDiv.className='ai-msg';
    botDiv.innerHTML=`<div class="ai-avatar">✨</div><div class="ai-bubble bot">${reply.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}</div>`;
    chat.appendChild(botDiv);
    chat.scrollTop=chat.scrollHeight;
  },1500);
}

// ═══════════════════════════════════════
// FLOATING AI BEAUTY EXPERT CHATBOT
// ═══════════════════════════════════════
const GB_QUICK_REPLIES = {
  skincare:['Show me the full routine','What about sensitive skin?','Any budget options?'],
  makeup:['Best for oily skin?','Show bestsellers','What shade suits me?'],
  fashion:['Something more casual?','Show accessories','What\'s trending?'],
  fragrance:['Something lighter?','Best for daytime?','Gift options?'],
  default:['Recommend a bestseller','Take the skin quiz','Talk to a human 👤']
};
let gbChatOpened = false;

function toggleGBChat(force){
  const panel=document.getElementById('gb-chat-panel');
  const launcher=document.getElementById('gb-chat-launcher');
  const shouldOpen = typeof force==='boolean' ? force : !panel.classList.contains('open');
  panel.classList.toggle('open', shouldOpen);
  launcher.classList.toggle('hide', shouldOpen);
  if(shouldOpen && !gbChatOpened){
    gbChatOpened = true;
    const badge=document.getElementById('gb-chat-badge');
    if(badge) badge.style.display='none';
  }
}

function gbChatSubmit(){
  const input=document.getElementById('gb-chat-input');
  const msg=input.value.trim();
  if(!msg) return;
  input.value='';
  gbChatSend(msg);
}

function gbClassifyMessage(msg){
  const ml=msg.toLowerCase();
  if(ml.includes('skin')||ml.includes('serum')||ml.includes('moistur')||ml.includes('cream')) return 'skincare';
  if(ml.includes('makeup')||ml.includes('lipstick')||ml.includes('foundation')) return 'makeup';
  if(ml.includes('fashion')||ml.includes('dress')||ml.includes('outfit')||ml.includes('style')) return 'fashion';
  if(ml.includes('perfume')||ml.includes('fragrance')||ml.includes('scent')) return 'fragrance';
  return 'default';
}

function gbChatSend(msg){
  const body=document.getElementById('gb-chat-body');

  // remove any existing suggested-questions block once the user engages
  const suggested=document.getElementById('gb-suggested');
  if(suggested) suggested.remove();
  // remove any previous quick-reply rows so the chat doesn't clutter
  body.querySelectorAll('.gb-quick-replies').forEach(el=>el.remove());

  const userDiv=document.createElement('div');
  userDiv.className='ai-msg user';
  userDiv.innerHTML=`<div class="ai-bubble user-b">${msg}</div><div class="ai-avatar" style="background:linear-gradient(135deg,#EC4899,#7C3AED)">👤</div>`;
  body.appendChild(userDiv);

  const typingDiv=document.createElement('div');
  typingDiv.className='ai-msg';
  typingDiv.innerHTML=`<div class="ai-avatar">✨</div><div class="ai-typing"><span></span><span></span><span></span></div>`;
  body.appendChild(typingDiv);
  body.scrollTop=body.scrollHeight;

  const key=gbClassifyMessage(msg);
  const responses=AI_RESPONSES[key];
  const reply=responses[Math.floor(Math.random()*responses.length)];

  setTimeout(()=>{
    typingDiv.remove();
    const botDiv=document.createElement('div');
    botDiv.className='ai-msg';
    botDiv.innerHTML=`<div class="ai-avatar">✨</div><div class="ai-bubble bot">${reply.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}</div>`;
    body.appendChild(botDiv);

    const quickWrap=document.createElement('div');
    quickWrap.className='gb-quick-replies';
    quickWrap.innerHTML=(GB_QUICK_REPLIES[key]||GB_QUICK_REPLIES.default)
      .map(q=>`<div class="gb-quick-chip" onclick="gbChatSend('${q.replace(/'/g,"\\'")}')">${q}</div>`).join('');
    body.appendChild(quickWrap);

    body.scrollTop=body.scrollHeight;
  },1200+Math.random()*700);
}

// ═══════════════════════════════════════
// FLOATING BEAUTY TIP WIDGET
// ═══════════════════════════════════════
const BEAUTY_TIPS=[
  '💧 Apply serum to slightly damp skin — it helps active ingredients absorb faster and deeper.',
  '🧊 Chill your under-eye cream in the fridge for an extra depuffing effect every morning.',
  '☀️ Reapply sunscreen every 3 hours if you\'re outdoors — even on cloudy days, UV rays still reach you.',
  '💋 Line your lips just slightly outside the natural line for a fuller look — blend with a cotton bud.',
  '🌙 Double-cleanse at night: an oil cleanser first, then a gel/foam cleanser, for truly clean skin.',
  '🪞 Apply foundation with a damp beauty sponge for a natural, airbrushed finish.',
  '🧴 Vitamin C serums work best in the morning — they help defend skin against daily environmental stress.',
  '💅 Let each nail polish coat dry for a full 2 minutes to avoid smudging and chipping.',
  '🌸 Spray your setting spray in an X and T motion for even, long-lasting makeup coverage.',
  '🧖‍♀️ Exfoliate only 2–3 times a week — over-exfoliating can weaken your skin barrier.',
  '👁️ Curl your lashes before applying mascara, never after, to avoid clumping and breakage.',
  '🥤 Hydration starts from within — drinking enough water keeps your glow consistent, not just topical care.'
];
let gbTipTimer=null;
let gbTipLastIndex=-1;

function nextBeautyTip(){
  const textEl=document.getElementById('gb-tip-text');
  const fillEl=document.getElementById('gb-tip-progress-fill');
  if(!textEl) return;
  let idx=Math.floor(Math.random()*BEAUTY_TIPS.length);
  if(BEAUTY_TIPS.length>1){
    while(idx===gbTipLastIndex) idx=Math.floor(Math.random()*BEAUTY_TIPS.length);
  }
  gbTipLastIndex=idx;
  textEl.style.opacity='0';
  setTimeout(()=>{
    textEl.textContent=BEAUTY_TIPS[idx];
    textEl.style.transition='opacity 0.4s ease';
    textEl.style.opacity='1';
  },200);
  fillEl.classList.remove('animate');
  void fillEl.offsetWidth; // restart CSS animation
  fillEl.classList.add('animate');
}

function closeGBTip(){
  const widget=document.getElementById('gb-tip-widget');
  widget.classList.add('gb-tip-hidden');
  if(gbTipTimer) clearInterval(gbTipTimer);
}

function initBeautyTipWidget(){
  const widget=document.getElementById('gb-tip-widget');
  if(!widget) return;
  nextBeautyTip();
  gbTipTimer=setInterval(nextBeautyTip,10000);
}

// ═══════════════════════════════════════
// VOICE SEARCH
// ═══════════════════════════════════════
function openVoiceSearch(){
  if(!('webkitSpeechRecognition' in window||'SpeechRecognition' in window)){
    showToast('Voice search: Click the mic and speak your query! (Browser support required)','info');
    return;
  }
  showToast('🎙️ Listening... Speak now!','info');
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const recog=new SR();
  recog.lang='en-IN';
  recog.onresult=e=>{const t=e.results[0][0].transcript;openSearch();setSearch(t)};
  recog.onerror=()=>showToast('Voice recognition failed. Try again.','error');
  recog.start();
}

// ═══════════════════════════════════════
// ADMIN DASHBOARD
// ═══════════════════════════════════════
function toggleAdmin(e){
  if(e&&e.preventDefault) e.preventDefault();
  adminVisible=!adminVisible;
  const sec=document.getElementById('admin-section');
  sec.classList.toggle('show',adminVisible);
  if(adminVisible){
    sec.scrollIntoView({behavior:'smooth'});
    if(!chartsInitialized){initCharts();chartsInitialized=true}
  }
}

function initCharts(){
  const isDark=document.documentElement.getAttribute('data-theme')!=='light';
  const textColor=isDark?'rgba(248,244,255,0.5)':'rgba(13,5,32,0.5)';
  const gridColor=isDark?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.05)';
  Chart.defaults.color=textColor;
  Chart.defaults.borderColor=gridColor;

  // Revenue
  new Chart(document.getElementById('revenue-chart'),{
    type:'line',
    data:{
      labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets:[{
        label:'Revenue (₹L)',
        data:[12,15,11,18,22,19,24,28,21,26,24,31],
        borderColor:'#7C3AED',backgroundColor:'rgba(124,58,237,0.1)',
        fill:true,tension:0.4,pointBackgroundColor:'#7C3AED',pointRadius:4,
        borderWidth:2
      },{
        label:'Last Year',
        data:[8,10,9,13,16,14,18,20,17,19,18,22],
        borderColor:'rgba(236,72,153,0.5)',backgroundColor:'rgba(236,72,153,0.05)',
        fill:true,tension:0.4,pointRadius:0,borderWidth:1,borderDash:[4,4]
      }]
    },
    options:{responsive:true,plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:20}}},scales:{y:{beginAtZero:true,grid:{color:gridColor}},x:{grid:{color:gridColor}}}}
  });

  // Category
  new Chart(document.getElementById('category-chart'),{
    type:'doughnut',
    data:{
      labels:['Skincare','Makeup','Fashion','Fragrance','Bags'],
      datasets:[{data:[35,25,20,12,8],backgroundColor:['#7C3AED','#EC4899','#6366F1','#F59E0B','#10B981'],borderWidth:0,hoverOffset:6}]
    },
    options:{responsive:true,plugins:{legend:{position:'bottom',labels:{usePointStyle:true,padding:16}}},cutout:'65%'}
  });

  // Users
  new Chart(document.getElementById('users-chart'),{
    type:'bar',
    data:{
      labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[{label:'Active Users',data:[42000,51000,47000,63000,72000,89000,95000],backgroundColor:'rgba(124,58,237,0.7)',borderRadius:8,borderSkipped:false}]
    },
    options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,grid:{color:gridColor}},x:{grid:{display:false}}}}
  });

  // Products
  new Chart(document.getElementById('products-chart'),{
    type:'bar',
    data:{
      labels:['Vit C Serum','Rose Oud EDP','Gold Cream','Glow Spray','Lip Tint'],
      datasets:[{label:'Units Sold',data:[2847,892,1654,3211,4521],backgroundColor:['#7C3AED','#EC4899','#F59E0B','#10B981','#6366F1'],borderRadius:6,borderSkipped:false}]
    },
    options:{indexAxis:'y',responsive:true,plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,grid:{color:gridColor}},y:{grid:{display:false}}}}
  });
}

// ═══════════════════════════════════════
// NEWSLETTER
// ═══════════════════════════════════════
function subscribeNewsletter(){
  const e=document.getElementById('newsletter-email').value.trim();
  if(!e||!e.includes('@')){showToast('Please enter a valid email address','error');return}
  showToast('Welcome to Glow Club! Check your inbox for a surprise 🎁','success');
  document.getElementById('newsletter-email').value='';
}

// ═══════════════════════════════════════
// THEME TOGGLE (with persistence)
// ═══════════════════════════════════════
function toggleTheme(){
  const html=document.documentElement;
  const isDark=html.getAttribute('data-theme')==='dark';
  const newTheme=isDark?'light':'dark';
  html.setAttribute('data-theme',newTheme);
  localStorage.setItem('gb_theme',newTheme);
  showToast(isDark?'Light mode ☀️':'Dark mode 🌙','info');
}

// ═══════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════
function openMobileMenu(){document.getElementById('mobile-menu').classList.add('open');document.body.style.overflow='hidden'}
function closeMobileMenu(){document.getElementById('mobile-menu').classList.remove('open');document.body.style.overflow=''}

// ═══════════════════════════════════════
// PROFILE DROPDOWN
// ═══════════════════════════════════════
function toggleProfileDrop(){
  const d=document.getElementById('profile-drop');
  d.classList.toggle('show');
}
document.addEventListener('click',e=>{
  const pd=document.getElementById('profile-drop');
  if(pd&&!pd.closest('.nav-icon-btn')&&!e.target.closest('#profile-drop')){pd.classList.remove('show')}
});

// ═══════════════════════════════════════
// MISC
// ═══════════════════════════════════════
function scrollToTop(){window.scrollTo({top:0,behavior:'smooth'})}
function showUserProfile(){showToast('User profile — sign in to access your full profile! 👤','info');openAuth()}

// ═══════════════════════════════════════
// KEYBOARD SHORTCUTS
// ═══════════════════════════════════════
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeProductModal();closeAuth();closeCart();closeSearch();closeMobileMenu()}
  if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();openSearch()}
});

// ═══════════════════════════════════════
// GSAP ANIMATIONS
// ═══════════════════════════════════════
window.addEventListener('load',()=>{
  if(typeof gsap==='undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  
  // Hero entrance
  gsap.from('.hero-badge',{opacity:0,y:30,duration:0.8,delay:0.2,ease:'back.out(1.7)'});
  gsap.from('.hero-title',{opacity:0,y:50,duration:1,delay:0.4,ease:'power3.out'});
  gsap.from('.hero-subtitle',{opacity:0,y:30,duration:0.8,delay:0.7,ease:'power2.out'});
  gsap.from('.hero-cta-group',{opacity:0,y:30,duration:0.8,delay:0.9,ease:'power2.out'});
  gsap.from('.hero-slides-nav',{opacity:0,y:20,duration:0.6,delay:1.1});
  
  // Parallax on hero
  gsap.to('.hero-slides',{
    scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true},
    y:150
  });
  
  // Section headers
  // gsap.utils.toArray('.section-header').forEach(h=>{
  //   gsap.from(h,{opacity:0,y:40,duration:0.8,scrollTrigger:{trigger:h,start:'top 85%',toggleActions:'play none none none'}});
  // });
  
  // Stagger product cards
  ScrollTrigger.batch('.product-card',{
    start:'top 90%',
    onEnter:batch=>gsap.from(batch,{opacity:0,y:40,stagger:0.08,duration:0.6,ease:'power2.out'}),
  });

  // Magnetic buttons
  document.querySelectorAll('.btn-primary,.btn-ghost').forEach(btn=>{
    btn.addEventListener('mousemove',e=>{
      const r=btn.getBoundingClientRect();
      const x=e.clientX-r.left-r.width/2;
      const y=e.clientY-r.top-r.height/2;
      gsap.to(btn,{x:x*0.3,y:y*0.3,duration:0.3,ease:'power2.out'});
    });
    btn.addEventListener('mouseleave',()=>gsap.to(btn,{x:0,y:0,duration:0.5,ease:'elastic.out(1,0.5)'}));
  });

  // Counter section parallax
  gsap.to('.aurora-orb-1',{
    scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:2},
    y:200,x:50
  });
  gsap.to('.aurora-orb-2',{
    scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:3},
    y:-150,x:-30
  });
});

// ═══════════════════════════════════════
// SKELETON LOADING
// ═══════════════════════════════════════
function showSkeletons(){
  const grid=document.getElementById('products-grid');
  if(!grid) return;
  grid.innerHTML=Array(8).fill(0).map(()=>`
    <div class="skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton skeleton-line med"></div>
      <div class="skeleton skeleton-line short"></div>
    </div>`).join('');
}

// ═══════════════════════════════════════
// PRODUCT COMPARISON
// ═══════════════════════════════════════
function toggleCompare(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const idx=compareList.findIndex(x=>x.id===id);
  if(idx>=0){
    compareList.splice(idx,1);
    showToast('Removed from comparison','info');
  } else {
    if(compareList.length>=3){showToast('Max 3 products can be compared','error');return}
    compareList.push(p);
    showToast(`${p.name.substring(0,22)}... added to compare ⚖️`,'info');
  }
  renderCompareBar();
  renderProducts();
  initScrollReveal();
}

function renderCompareBar(){
  const bar=document.getElementById('compare-bar');
  const row=document.getElementById('compare-items-row');
  if(compareList.length===0){bar.classList.remove('show');return}
  bar.classList.add('show');
  const slots=compareList.map(p=>`
    <div class="compare-slot">
      <img src="${p.img}" alt="${p.name}">
      <span style="font-size:0.78rem;color:var(--text-primary);max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name.substring(0,18)}</span>
      <span class="compare-slot-x" onclick="toggleCompare(${p.id})">✕</span>
    </div>`).join('');
  const empties=Array(3-compareList.length).fill('<div class="compare-empty-slot">+ Add product</div>').join('');
  row.innerHTML=slots+empties;
  document.getElementById('compare-btn').disabled=compareList.length<2;
}

function clearCompare(){
  compareList=[];
  renderCompareBar();
  renderProducts();
  initScrollReveal();
}

function openCompareModal(){
  if(compareList.length<2){showToast('Add at least 2 products to compare','error');return}
  const attrs=['brand','price','rating','reviews','category','stock'];
  const attrLabels={brand:'Brand',price:'Price',rating:'Rating',reviews:'Reviews',category:'Category',stock:'Stock'};
  const thead=`<tr><th>Feature</th>${compareList.map(p=>`<th><img class="compare-prod-img" src="${p.img}"><br><span style="font-size:0.85rem">${p.name.substring(0,24)}</span></th>`).join('')}</tr>`;
  const rows=attrs.map(a=>`<tr><td><strong>${attrLabels[a]}</strong></td>${compareList.map(p=>`<td>${a==='price'?'₹'+p[a].toLocaleString():p[a]}</td>`).join('')}</tr>`).join('');
  document.getElementById('compare-table-wrap').innerHTML=`<table class="compare-table"><thead>${thead}</thead><tbody>${rows}</tbody></table>`;
  document.getElementById('compare-modal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeCompareModal(){
  document.getElementById('compare-modal').classList.remove('open');
  document.body.style.overflow='';
}

// ═══════════════════════════════════════
// SWIPE SUPPORT (MOBILE)
// ═══════════════════════════════════════
let touchStartX=0;
document.addEventListener('touchstart',e=>touchStartX=e.touches[0].clientX,{passive:true});
document.addEventListener('touchend',e=>{
  const diff=touchStartX-e.changedTouches[0].clientX;
  if(Math.abs(diff)>80){
    const cs=document.getElementById('cart-sidebar');
    if(diff<0&&cs.classList.contains('open')) closeCart();
  }
});

// ═══════════════════════════════════════
// RESIZE HANDLER
// ═══════════════════════════════════════
window.addEventListener('resize',()=>{
  const mn=document.getElementById('mobile-nav');
  if(window.innerWidth<=768) mn.style.display='block';
  else mn.style.display='none';
});
if(window.innerWidth<=768) document.getElementById('mobile-nav').style.display='block';

// ═══════════════════════════════════════
// TILT EFFECT ON PRODUCT CARDS (DESKTOP)
// ═══════════════════════════════════════
window.addEventListener('load',()=>{
  if(typeof VanillaTilt!=='undefined'&&window.innerWidth>768){
    setTimeout(()=>{
      VanillaTilt.init(document.querySelectorAll('.glass-card,.stat-card'),{
        max:8,speed:300,glare:true,'max-glare':0.1,perspective:1000
      });
    },2000);
  }
});
/* =====================================================
   QUICK VIEW — Premium
===================================================== */

let quickQty = 1;
let quickCurrentProduct = null;
let quickSelectedColor = 0;
let quickImageBaseTransform = 'none';

// Dummy color palettes assigned deterministically per product
const QUICK_COLOR_SETS = [
  [{n:'Berry Rose',h:'#C2185B'},{n:'Midnight',h:'#1A1A2E'},{n:'Champagne Gold',h:'#D4AF37'},{n:'Ivory',h:'#F5F0E6'}],
  [{n:'Classic Black',h:'#111111'},{n:'Nude Beige',h:'#E8C9A8'},{n:'Deep Plum',h:'#5B2A5C'}],
  [{n:'Rose Gold',h:'#E0BFB8'},{n:'Silver',h:'#C0C0C0'},{n:'Onyx',h:'#0D0D0D'},{n:'Blush',h:'#F4C2C2'}]
];

function getQuickColors(p){
  return QUICK_COLOR_SETS[p.id % QUICK_COLOR_SETS.length];
}

function getQuickHighlights(p){
  const base=[
    `✦ ${p.brand} signature formulation`,
    `✦ Rated ${p.rating}★ by ${p.reviews.toLocaleString()}+ customers`,
    p.category==='Skincare'||p.category==='Makeup'?'✦ Dermatologically tested & cruelty-free':'✦ Premium handcrafted materials',
    p.isNew?'✦ Newly launched — limited early stock':'✦ Bestselling, restocked weekly'
  ];
  return base;
}

// Simulated multi-angle views (Front / Zoom Detail / Side / Tilted Angle)
// built purely with CSS transforms + object-position on the SAME photo,
// since only one real photograph exists per product.
const ANGLE_VARIANTS = [
  { label:'Front',  transform:'none',                     objectPosition:'center' },
  { label:'Zoom',   transform:'scale(1.45)',               objectPosition:'center 35%' },
  { label:'Side',   transform:'scale(1.05) scaleX(-1)',    objectPosition:'center' },
  { label:'Angle',  transform:'scale(1.2) rotate(-5deg)',  objectPosition:'center' }
];

function getQuickGallery(p){
  return ANGLE_VARIANTS.map(v => ({ src:p.img, ...v }));
}

function getEstimatedDeliveryText(){
  const opts={ day:'numeric', month:'short' };
  const start=new Date(); start.setDate(start.getDate()+2);
  const end=new Date(); end.setDate(end.getDate()+5);
  return `Get it between ${start.toLocaleDateString('en-IN',opts)} – ${end.toLocaleDateString('en-IN',opts)}`;
}

function getRecommendedProducts(p){
  let recs=PRODUCTS.filter(x=>x.category===p.category && x.id!==p.id);
  if(recs.length<4){
    recs=recs.concat(PRODUCTS.filter(x=>x.id!==p.id && !recs.includes(x)));
  }
  return recs.slice(0,8);
}

function recommendCardHTML(p){
  return `
  <div class="recommend-card" onclick="openQuickView(${p.id})">
    <div class="recommend-card-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
    </div>
    <div class="recommend-card-info">
      <div class="recommend-card-brand">${p.brand}</div>
      <div class="recommend-card-name">${p.name}</div>
      <div class="recommend-card-rating">⭐ ${p.rating} <span>(${p.reviews.toLocaleString()})</span></div>
      <div class="recommend-card-price">₹${p.price.toLocaleString()}${p.original>p.price?` <span>₹${p.original.toLocaleString()}</span>`:''}</div>
      <button class="recommend-card-btn" onclick="event.stopPropagation();addToCart(${p.id})">🛒 Add to Cart</button>
    </div>
  </div>`;
}

function openQuickView(id){

    const product = PRODUCTS.find(p => p.id === id);

    if(!product) return;

    quickCurrentProduct = product;
    quickQty = 1;
    quickSelectedColor = 0;

    document.getElementById("quick-qty-value").textContent = quickQty;

    // Gallery + zoom (simulated angle shots)
    const gallery = getQuickGallery(product);
    const mainImg = document.getElementById("quick-image");
    mainImg.src = gallery[0].src;
    quickImageBaseTransform = gallery[0].transform;
    mainImg.style.transform = gallery[0].transform;
    mainImg.style.objectPosition = gallery[0].objectPosition;

    const thumbs = document.getElementById("quick-thumbs");
    thumbs.innerHTML = gallery.map((g,i)=>
      `<img src="${g.src}" style="transform:${g.transform};object-position:${g.objectPosition}" class="${i===0?'active':''}" title="${g.label} view" onclick="setQuickMainImage('${g.src}','${g.transform}','${g.objectPosition}',this)">`
    ).join('');

    // Media badges
    let mediaBadges='';
    if(product.isNew) mediaBadges+='<span class="quick-media-badge new">New</span>';
    if(product.isSale) mediaBadges+=`<span class="quick-media-badge sale">-${product.discount}%</span>`;
    document.getElementById("quick-media-badges").innerHTML = mediaBadges;

    // Reset video state
    document.getElementById("quick-video-frame").classList.remove('open');
    document.getElementById("quick-video-trigger").textContent='▶ Watch Product Video';

    document.getElementById("quick-brand").textContent = product.brand;

    document.getElementById("quick-title").textContent = product.name;

    document.getElementById("quick-rating").innerHTML =
        `⭐ ${product.rating} (${product.reviews.toLocaleString()} Reviews)`;

    document.getElementById("quick-price").innerHTML =
        `₹${product.price.toLocaleString()}
         <span style="text-decoration:line-through;
         opacity:.5;
         font-size:1rem;
         margin-left:10px;">
         ₹${product.original.toLocaleString()}
         </span>`;
    document.getElementById("quick-sticky-price").innerHTML =
        `₹${product.price.toLocaleString()} <span style="text-decoration:line-through;opacity:.5;font-size:0.85rem;margin-left:6px">₹${product.original.toLocaleString()}</span>`;

    document.getElementById("quick-desc").textContent = product.desc;

    // Highlights
    document.getElementById("quick-highlights").innerHTML =
        getQuickHighlights(product).map(h=>`<li>${h}</li>`).join('');

    // Colors
    const colors = getQuickColors(product);
    const colorWrap = document.getElementById("quick-colors");
    colorWrap.innerHTML = colors.map((c,i)=>
      `<div class="color-swatch${i===0?' active':''}" style="background:${c.h}" title="${c.n}" onclick="selectQuickColor(${i},'${c.n}',this)"></div>`
    ).join('');
    document.getElementById("quick-color-selected").textContent = colors[0].n;

    // Sizes
    const sizeWrap = document.getElementById("quick-sizes");
    sizeWrap.innerHTML = product.sizes.map((size,i)=>
      `<div class="size-pill${i===0?' active':''}" onclick="selectQuickSize(this)">${size}</div>`
    ).join('');

    // Delivery
    document.getElementById("quick-delivery-date").textContent = getEstimatedDeliveryText();

    // Recommendations
    const recs = getRecommendedProducts(product);
    document.getElementById("quick-recommend-scroll").innerHTML = recs.map(p=>recommendCardHTML(p)).join('');

    document.getElementById("quick-cart-btn").onclick = ()=>{
        addToCart(product.id, quickQty);
        closeQuickView();
    };
    document.getElementById("quick-buy-btn").onclick = ()=>{
        addToCart(product.id, quickQty);
        closeQuickView();
        openCart();
    };

    addToRecentlyViewed(id);

    document
    .getElementById("quick-view-overlay")
    .classList.add("active");

}

function closeQuickView(){

    document
    .getElementById("quick-view-overlay")
    .classList.remove("active");

    document.getElementById("quick-video-frame").classList.remove('open');

}

function changeQuickQty(value){

    quickQty += value;

    if(quickQty < 1) quickQty = 1;

    document.getElementById("quick-qty-value").textContent = quickQty;

}

function setQuickMainImage(src,transform,objectPosition,el){
    const img = document.getElementById('quick-image');
    img.src = src;
    quickImageBaseTransform = transform || 'none';
    img.style.transform = quickImageBaseTransform;
    img.style.objectPosition = objectPosition || 'center';
    document.querySelectorAll('.quick-thumbs img').forEach(t=>t.classList.remove('active'));
    if(el) el.classList.add('active');
}

function selectQuickColor(i,name,el){
    quickSelectedColor = i;
    document.getElementById('quick-color-selected').textContent = name;
    document.querySelectorAll('.color-swatch').forEach(s=>s.classList.remove('active'));
    if(el) el.classList.add('active');
}

function selectQuickSize(el){
    document.querySelectorAll('#quick-sizes .size-pill').forEach(s=>s.classList.remove('active'));
    el.classList.add('active');
}

function toggleQuickVideo(){
    const frame = document.getElementById('quick-video-frame');
    const trigger = document.getElementById('quick-video-trigger');
    frame.classList.toggle('open');
    trigger.textContent = frame.classList.contains('open') ? '✕ Close Video' : '▶ Watch Product Video';
}

// Zoom on hover (desktop only) — delegated since modal markup loads after this script
document.addEventListener('mousemove',(e)=>{
  if(window.innerWidth<=900) return;
  const wrap = e.target.closest && e.target.closest('#quick-zoom-wrap');
  const img = document.getElementById('quick-image');
  if(!wrap || !img) return;
  const rect = wrap.getBoundingClientRect();
  const x = ((e.clientX-rect.left)/rect.width)*100;
  const y = ((e.clientY-rect.top)/rect.height)*100;
  img.style.transformOrigin = `${x}% ${y}%`;
  img.style.transform = `${quickImageBaseTransform} scale(2)`;
});
document.addEventListener('mouseleave',(e)=>{
  if(e.target && e.target.id==='quick-zoom-wrap'){
    document.getElementById('quick-image').style.transform = quickImageBaseTransform;
  }
},true);