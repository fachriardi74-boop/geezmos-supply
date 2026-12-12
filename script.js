// Nomor WhatsApp toko (format internasional tanpa 0 di depan & tanpa +)
const WA_NUMBER='6285702836057';
const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
if(menu&&nav){
  menu.addEventListener('click',()=>nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
}
const rupiah=n=>'Rp'+Number(n).toLocaleString('id-ID');
const CART_KEY='geezmos_supply_cart_v1';
let cart=[];
try{cart=JSON.parse(localStorage.getItem(CART_KEY)||'[]');if(!Array.isArray(cart))cart=[];}catch(e){cart=[];}
const drawer=document.getElementById('cartDrawer');
const backdrop=document.getElementById('cartBackdrop');
const itemsEl=document.getElementById('cartItems');
const countEls=[document.getElementById('cartCount'),document.getElementById('headerCartCount')].filter(Boolean);
function saveCart(){try{localStorage.setItem(CART_KEY,JSON.stringify(cart));}catch(e){}}
function itemCount(){return cart.reduce((sum,p)=>sum+p.qty,0);}
function total(){return cart.reduce((sum,p)=>sum+p.price*p.qty,0);}
function renderCart(){
  const count=itemCount();
  countEls.forEach(el=>el.textContent=count);
  const totalText=rupiah(total());
  ['cartTotal','drawerTotal'].forEach(id=>{const el=document.getElementById(id);if(el)tweenMoney(el,total());});
  const cartText=document.getElementById('cartText');
  if(cartText)cartText.textContent=count?`${count} barang dipilih.`:'Belum ada produk di keranjang.';
  if(!itemsEl)return;
  if(!cart.length){itemsEl.innerHTML='<p class="cart-empty">Keranjang masih kosong. Yuk, pilih produk favoritmu.</p>';return;}
  itemsEl.innerHTML=cart.map((p,i)=>`
    <article class="cart-row">
      <div><h3>${escapeHTML(p.name)}</h3>${p.size?`<p>Size: <strong>${escapeHTML(p.size)}</strong></p>`:''}<p>${rupiah(p.price)} / item</p></div>
      <div class="cart-row-side"><strong>${rupiah(p.price*p.qty)}</strong>
        <div class="qty-controls">
          <button type="button" data-action="minus" data-index="${i}" aria-label="Kurangi jumlah">−</button>
          <span>${p.qty}</span>
          <button type="button" data-action="plus" data-index="${i}" aria-label="Tambah jumlah">+</button>
        </div>
        <button class="remove-item" type="button" data-action="remove" data-index="${i}">Hapus</button>
      </div>
    </article>`).join('');
}
// Angka total "menggulung" ke nilai baru (bukan langsung loncat)
function tweenMoney(el,to){
  const from=el._cur;
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  cancelAnimationFrame(el._raf);
  if(from===undefined||from===to||still){el.textContent=rupiah(to);el._cur=to;return;}
  const t0=performance.now(),dur=550;
  el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick');
  const step=now=>{
    const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);
    el._cur=Math.round(from+(to-from)*e);
    el.textContent=rupiah(el._cur);
    if(k<1)el._raf=requestAnimationFrame(step);
  };
  el._raf=requestAnimationFrame(step);
}
window.tweenMoney=tweenMoney;
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){
  const old=document.querySelector('.toast');if(old)old.remove();
  const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);
  setTimeout(()=>t.remove(),2200);
}
function addProduct(btn){
  const name=btn.dataset.name;const price=Number(btn.dataset.price);
  if(!name||!Number.isFinite(price)||price<=0)return;
  const sizeSelect=btn.closest('.product-card')?.querySelector('.product-size');
  const size=sizeSelect?sizeSelect.value:'';
  if(sizeSelect&&!size){toast('Silakan pilih ukuran kaos terlebih dahulu.');sizeSelect.focus();return;}
  const found=cart.find(p=>p.name===name&&(p.size||'')===size);
  if(found)found.qty+=1;else cart.push({name,price,qty:1,...(size?{size}:{})});
  saveCart();renderCart();toast('Produk berhasil ditambahkan ke keranjang.');
}
document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',()=>addProduct(btn)));
function openCart(){
  drawer.classList.add('open');backdrop.classList.add('show');drawer.setAttribute('aria-hidden','false');document.body.classList.add('cart-locked');
  document.getElementById('cartClose').focus();
}
function closeCart(){
  drawer.classList.remove('open');backdrop.classList.remove('show');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('cart-locked');
}
document.getElementById('cartTrigger')?.addEventListener('click',openCart);
document.getElementById('cartClose')?.addEventListener('click',closeCart);
backdrop?.addEventListener('click',closeCart);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('open'))closeCart();});
itemsEl?.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-action]');if(!btn)return;
  const i=Number(btn.dataset.index);if(!cart[i])return;
  if(btn.dataset.action==='plus')cart[i].qty+=1;
  if(btn.dataset.action==='minus'){cart[i].qty-=1;if(cart[i].qty<=0)cart.splice(i,1);}
  if(btn.dataset.action==='remove')cart.splice(i,1);
  saveCart();renderCart();
});
function checkoutWhatsApp(){
  if(!cart.length){toast('Keranjang masih kosong.');return;}
  const phone=WA_NUMBER;
  const lines=cart.map(p=>`- ${p.name}${p.size?` (Size ${p.size})`:''} x${p.qty} = ${rupiah(p.price*p.qty)}`).join('\n');
  const message=`Halo Geezmo's Supply, saya ingin memesan:\n${lines}\n\nTotal: ${rupiah(total())}\nMohon konfirmasi ketersediaan dan biaya pengiriman.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank','noopener');
}
document.getElementById('drawerCheckout')?.addEventListener('click',checkoutWhatsApp);
document.getElementById('checkout')?.addEventListener('click',openCart);
document.getElementById('contactForm')?.addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(e.target);
  const subject=encodeURIComponent("Pesan dari website Geezmo's Supply");
  const body=encodeURIComponent(`Nama: ${d.get('name')}\nKontak: ${d.get('contact')}\nPesan: ${d.get('message')}`);
  window.location.href=`mailto:hello@geezmossupply.com?subject=${subject}&body=${body}`;
});
renderCart();
// Reveal content smoothly as visitors scroll.
const revealTargets=document.querySelectorAll('.section .kicker,.two-col,.values,.section-heading,.product-card,.service-list article,.policy-grid article,.checkout,.contact-grid');
revealTargets.forEach(el=>el.classList.add('reveal-ready'));
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    let i=0;
    entries.forEach(entry=>{if(entry.isIntersecting){
      const el=entry.target;
      el.style.transitionDelay=Math.min(i++,5)*70+'ms';
      requestAnimationFrame(()=>el.classList.add('revealed'));
      observer.unobserve(el);
      window.setTimeout(()=>{el.classList.remove('reveal-ready','revealed');el.style.transitionDelay='';},1200);
    }});
  },{threshold:.12});
  revealTargets.forEach(el=>observer.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('revealed'));}


// ===== Interactive animation enhancements =====
(function(){
  const progress=document.getElementById('scrollProgress');
  const header=document.querySelector('.header');
  const topButton=document.getElementById('backToTop');
  let ticking=false;
  function updateScrollUI(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const pct=max>0?(window.scrollY/max)*100:0;
    if(progress)progress.style.transform='scaleX('+(pct/100)+')';
    if(header)header.classList.toggle('is-scrolled',window.scrollY>24);
    if(topButton)topButton.classList.toggle('visible',window.scrollY>420);
    ticking=false;
  }
  window.addEventListener('scroll',()=>{
    if(!ticking){window.requestAnimationFrame(updateScrollUI);ticking=true;}
  },{passive:true});
  updateScrollUI();
  topButton?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // Open a clean, full-screen preview when a product image is clicked.
  const lightbox=document.getElementById('imageLightbox');
  const lightboxImage=document.getElementById('lightboxImage');
  const lightboxCaption=document.getElementById('lightboxCaption');
  const closeLightbox=()=>{
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden','true');
    document.body.classList.remove('lightbox-locked');
  };
  document.querySelectorAll('.product-photo .product-image').forEach(img=>{
    img.setAttribute('tabindex','0');
    img.setAttribute('role','button');
    img.setAttribute('aria-label','Perbesar '+(img.alt||'foto produk'));
    const open=()=>{
      if(!lightbox||!lightboxImage)return;
      lightboxImage.src=img.src;
      lightboxImage.alt=img.alt;
      if(lightboxCaption)lightboxCaption.textContent=img.alt.toUpperCase();
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden','false');
      document.body.classList.add('lightbox-locked');
      document.getElementById('lightboxClose')?.focus();
    };
    img.addEventListener('click',open);
    img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  });
  document.getElementById('lightboxClose')?.addEventListener('click',closeLightbox);
  lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

  // Give add-to-cart buttons a brief confirmation animation.
  document.querySelectorAll('.add').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const sel=btn.closest('.product-card')?.querySelector('.product-size');
      if(sel&&!sel.value){
        sel.classList.remove('shake');void sel.offsetWidth;sel.classList.add('shake');
        try{sel.focus({preventScroll:true});}catch(e){}
        return;
      }
      btn.classList.add('added');
      const previous=btn.textContent;
      btn.textContent='✓';
      window.setTimeout(()=>{btn.classList.remove('added');btn.textContent=previous;},650);
    });
  });

  // Gentle pointer tilt on product cards (disabled for touch/reduced motion).
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if(!reduceMotion&&finePointer){
    document.querySelectorAll('.product-card').forEach(card=>{
      let raf=0;
      card.addEventListener('pointermove',e=>{
        if(raf)return;
        const cx=e.clientX,cy=e.clientY;
        raf=requestAnimationFrame(()=>{
          raf=0;
          const r=card.getBoundingClientRect();
          const x=(cx-r.left)/r.width-.5;
          const y=(cy-r.top)/r.height-.5;
          card.style.transform=`perspective(900px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-4px)`;
        });
      },{passive:true});
      card.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);raf=0;card.style.transform='';});
    });
  }
})();


// ===== SEAMLESS PRODUCT MARQUEE FIX =====
// Build two identical, sufficiently wide groups. The loop distance is
// measured from the real first group, preventing gaps on wide screens.
(function initSeamlessMarquee(){
  const track = document.querySelector('.marquee-track');
  if (!track) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let resizeTimer;

  function buildMarquee(){
    const original = track.querySelector('.marquee-group');
    if (!original) return;

    // Remove the old duplicate before measuring/rebuilding.
    Array.from(track.querySelectorAll('.marquee-group')).slice(1).forEach(group => group.remove());

    const template = Array.from(original.children).map(item => item.cloneNode(true));
    if (!template.length) return;

    // Ensure one run is wider than the viewport, with an extra card as a safety margin.
    const firstCardWidth = original.querySelector('.marquee-product')?.getBoundingClientRect().width || 280;
    const targetWidth = window.innerWidth + firstCardWidth;
    let guard = 0;
    while (original.getBoundingClientRect().width < targetWidth && guard < 30) {
      template.forEach(item => original.appendChild(item.cloneNode(true)));
      guard++;
    }

    const duplicate = original.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelectorAll('a').forEach(link => link.setAttribute('tabindex', '-1'));
    track.appendChild(duplicate);

    const distance = original.getBoundingClientRect().width;
    track.style.setProperty('--marquee-distance', `${distance}px`);
    track.style.setProperty('--marquee-duration', `${Math.max(22, distance / 55)}s`);

    // Restart cleanly after rebuilding for a resize.
    track.style.animation = 'none';
    void track.offsetWidth;
    track.style.animation = '';
    if (reduceMotion.matches) track.style.animationPlayState = 'paused';
  }

  buildMarquee();
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(buildMarquee, 180);
  }, { passive: true });

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener('change', () => {
      track.style.animationPlayState = reduceMotion.matches ? 'paused' : 'running';
    });
  }
})();


// Multi-page navigation state
(function(){const page=document.body.dataset.page;document.querySelectorAll('#nav a[data-nav]').forEach(a=>{if(a.dataset.nav===page){a.setAttribute('aria-current','page');}});})();

// Dedicated cart page: uses the same localStorage cart as the header drawer.
(function(){
 const list=document.getElementById('cartPageItems');if(!list)return;
 const count=document.getElementById('cartPageCount'),sum=document.getElementById('cartPageTotal');
 function read(){try{const v=JSON.parse(localStorage.getItem('geezmos_supply_cart_v1')||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}}
 function write(v){try{localStorage.setItem('geezmos_supply_cart_v1',JSON.stringify(v));}catch(e){}}
 function money(n){return 'Rp'+Number(n||0).toLocaleString('id-ID');}
 function draw(){const cart=read();const qty=cart.reduce((s,p)=>s+(Number(p.qty)||0),0);const total=cart.reduce((s,p)=>s+(Number(p.price)||0)*(Number(p.qty)||0),0);if(count)count.textContent=qty+' barang';if(sum){if(window.tweenMoney)window.tweenMoney(sum,total);else sum.textContent=money(total);}
  if(!cart.length){list.innerHTML='<p class="cart-empty">Keranjang masih kosong. Silakan pilih produk terlebih dahulu.</p>';return;}
  list.innerHTML=cart.map((p,i)=>`<article class="cart-page-row"><div><h3>${String(p.name).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</h3><p>${p.size?'Size: '+p.size+' · ':''}${money(p.price)} / item</p></div><div class="cart-page-row-side"><button type="button" data-cart-action="minus" data-index="${i}">−</button><span>${p.qty}</span><button type="button" data-cart-action="plus" data-index="${i}">+</button><strong>${money(p.price*p.qty)}</strong><button type="button" data-cart-action="remove" data-index="${i}">Hapus</button></div></article>`).join('');
 }
 list.addEventListener('click',e=>{const b=e.target.closest('button[data-cart-action]');if(!b)return;const c=read(),i=Number(b.dataset.index);if(!c[i])return;if(b.dataset.cartAction==='plus')c[i].qty++;if(b.dataset.cartAction==='minus'){c[i].qty--;if(c[i].qty<=0)c.splice(i,1);}if(b.dataset.cartAction==='remove')c.splice(i,1);write(c);draw();});
 document.getElementById('cartPageCheckout')?.addEventListener('click',()=>{const c=read();if(!c.length){alert('Keranjang masih kosong.');return;}const money=n=>'Rp'+Number(n).toLocaleString('id-ID');const total=c.reduce((s,p)=>s+p.price*p.qty,0);const lines=c.map(p=>'- '+p.name+(p.size?' (Size '+p.size+')':'')+' x'+p.qty+' = '+money(p.price*p.qty)).join('\n');const msg=`Halo Geezmo's Supply, saya ingin memesan:\n${lines}\n\nTotal: ${money(total)}\nMohon konfirmasi ketersediaan dan biaya pengiriman.`;window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(msg),'_blank','noopener');});
 draw();window.addEventListener('storage',draw);
})();


// ===== Navigasi antar halaman: halus & ringan =====
// Browser modern (Chrome/Edge/Safari) memakai cross-document View Transitions
// dari CSS. Browser lain mendapat fade opacity singkat sebelum pindah halaman.
(function smoothPageNavigation(){
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsCrossDocVT=('CSSViewTransitionRule' in window);

  // Jeda animasi tak-berujung ketika halaman akan ditinggalkan
  window.addEventListener('pageswap',()=>document.body.classList.add('is-swapping'));
  // Tombol Back/Forward (bfcache): pastikan halaman tidak tertinggal dalam keadaan "leaving"
  window.addEventListener('pageshow',e=>{
    // Pada navigasi normal, biarkan animasi tirai keluar berjalan sampai selesai.
    // Reset hanya saat halaman dipulihkan dari bfcache (Back/Forward).
    if(!e.persisted)return;
    document.body.classList.remove('page-leaving','is-swapping');
    const c=document.querySelector('.pt-curtain');if(c){c.classList.remove('leaving');c.style.animation='none';c.style.transform='translateY(-101%)';}
  });

  // Prefetch halaman tujuan saat pointer/touch mendekati link (pindah halaman jadi instan)
  const prefetched=new Set();
  const nativeSpec=!!(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules'));
  function prefetch(link){
    if(nativeSpec)return;
    let url;try{url=new URL(link.href,location.href)}catch{return;}
    if(url.origin!==location.origin||!/\.html?$/.test(url.pathname)||url.pathname===location.pathname||prefetched.has(url.href))return;
    prefetched.add(url.href);
    const l=document.createElement('link');l.rel='prefetch';l.href=url.href;l.as='document';document.head.appendChild(l);
  }
  ['pointerover','touchstart'].forEach(ev=>document.addEventListener(ev,e=>{
    const a=e.target.closest&&e.target.closest('a[href]');if(a)prefetch(a);
  },{passive:true}));

  if(reduceMotion)return;
  const curtain=document.querySelector('.pt-curtain');
  if(!curtain)return;
  // Tirai hitam menutup layar dulu, baru pindah halaman
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href]');
    if(!link||link.target==='_blank'||link.hasAttribute('download'))return;
    let target;try{target=new URL(link.href,location.href)}catch{return;}
    if(target.origin!==location.origin||target.pathname===location.pathname)return;
    if(!/\.html?$/.test(target.pathname))return;
    event.preventDefault();
    document.body.classList.add('page-leaving');
    curtain.style.animation='';curtain.style.transform='';
    curtain.classList.add('leaving');
    window.setTimeout(()=>{location.href=target.href;},740);
  });
})();


// ===== ANIMASI TAMBAHAN =====
(function extraMotion(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const root=document.documentElement;
  root.classList.add('anim');window.__animReady=true;
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const desktop=()=>window.innerWidth>800;

  // 1) Pecah judul menjadi kata-kata bertopeng (struktur <em> dll tetap terjaga)
  document.querySelectorAll('main h1,main h2,.section h2').forEach(h=>{
    if(h.closest('.cart-drawer')||h.classList.contains('split'))return;
    const label=h.textContent.replace(/\s+/g,' ').trim();
    const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    let i=0;
    nodes.forEach(n=>{
      if(!n.nodeValue.trim())return;
      const frag=document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(tok=>{
        if(!tok)return;
        if(/^\s+$/.test(tok)){frag.appendChild(document.createTextNode(' '));return;}
        const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');
        const s=document.createElement('span');s.textContent=tok;s.style.setProperty('--i',i++);
        w.appendChild(s);frag.appendChild(w);
      });
      n.parentNode.replaceChild(frag,n);
    });
    h.setAttribute('aria-label',label);h.classList.add('split');
  });

  // 2) Observer tunggal: tambahkan .in-view saat elemen masuk layar
  const targets=document.querySelectorAll('.split,.section-heading,.product-photo,.about-shot,.kinetic,.spin-band');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target);}
    }),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    targets.forEach(t=>io.observe(t));
  }else targets.forEach(t=>t.classList.add('in-view'));

  // 3) Parallax: hero (desktop) dan foto about, hanya saat terlihat
  const heroBanner=document.querySelector('.hero-banner');
  if(heroBanner&&desktop())heroBanner.classList.add('kb');
  const para=[...document.querySelectorAll('.about-shot img')];
  const visible=new Set();
  if(para.length&&'IntersectionObserver' in window){
    const pio=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?visible.add(e.target):visible.delete(e.target);}),{rootMargin:'100px'});
    para.forEach(p=>pio.observe(p));
  }
  let pTick=false;
  function parallax(){
    pTick=false;
    const y=window.scrollY;
    if(heroBanner&&desktop()&&y<window.innerHeight*1.2)heroBanner.style.setProperty('--py',Math.min(y*.04,22).toFixed(1)+'px');
    visible.forEach(img=>{
      const r=img.parentElement.getBoundingClientRect();
      const p=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
      img.style.translate='0 '+(p*-14).toFixed(1)+'px';
    });
  }
  window.addEventListener('scroll',()=>{if(!pTick){pTick=true;requestAnimationFrame(parallax);}},{passive:true});

  // 4) Tombol magnetik (hanya mouse/trackpad)
  if(fine){
    document.querySelectorAll('.btn,.hero-explore,.nav-cta').forEach(el=>{
      let raf=0;
      el.addEventListener('pointermove',e=>{
        if(raf)return;const cx=e.clientX,cy=e.clientY;
        raf=requestAnimationFrame(()=>{raf=0;const r=el.getBoundingClientRect();
          el.style.setProperty('--mx',((cx-r.left-r.width/2)*.18).toFixed(1)+'px');
          el.style.setProperty('--my',((cy-r.top-r.height/2)*.3).toFixed(1)+'px');});
      },{passive:true});
      el.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);raf=0;el.style.removeProperty('--mx');el.style.removeProperty('--my');});
    });
  }

  // 5) Foto produk terbang ke ikon keranjang + badge membal
  const cartBtn=document.getElementById('cartTrigger');
  const badge=document.getElementById('headerCartCount');
  let lastAdd=null,lastAddAt=0;
  document.querySelectorAll('.add').forEach(b=>b.addEventListener('click',()=>{lastAdd=b;lastAddAt=performance.now();},true));
  function fly(btn){
    const img=btn.closest('.product-card')?.querySelector('.product-image');
    if(!img||!cartBtn||!img.animate)return;
    const a=img.getBoundingClientRect(),b=cartBtn.getBoundingClientRect();
    if(!a.width||!b.width)return;
    const c=document.createElement('img');c.src=img.currentSrc||img.src;c.alt='';c.className='fly-clone';
    const size=Math.min(a.width,a.height,180);
    Object.assign(c.style,{left:a.left+(a.width-size)/2+'px',top:a.top+(a.height-size)/2+'px',width:size+'px',height:size+'px'});
    document.body.appendChild(c);
    const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
    const an=c.animate([
      {transform:'translate3d(0,0,0) scale(1)',opacity:1},
      {transform:`translate3d(${dx*.55}px,${dy*.35-60}px,0) scale(.6)`,opacity:.95,offset:.45},
      {transform:`translate3d(${dx}px,${dy}px,0) scale(.08)`,opacity:.1}
    ],{duration:750,easing:'cubic-bezier(.5,0,.75,.4)',fill:'forwards'});
    an.onfinish=()=>{c.remove();};
    an.oncancel=()=>c.remove();
  }
  if(badge&&'MutationObserver' in window){
    new MutationObserver(()=>{
      badge.classList.remove('bump');cartBtn&&cartBtn.classList.remove('ring');
      void badge.offsetWidth;badge.classList.add('bump');cartBtn&&cartBtn.classList.add('ring');
      if(lastAdd&&performance.now()-lastAddAt<400){fly(lastAdd);lastAdd=null;}
    }).observe(badge,{childList:true,characterData:true,subtree:true});
  }
})();


// ===== Teks berjalan: miring tipis mengikuti kecepatan scroll =====
(function kineticScroll(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const band=document.querySelector('.kinetic');if(!band)return;
  let last=window.scrollY,target=0,cur=0,raf=0,vis=true;
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;}).observe(band);
  function loop(){
    cur+=(target-cur)*.12;target*=.9;
    band.style.setProperty('--skew',cur.toFixed(2)+'deg');
    if(Math.abs(cur)>.02||Math.abs(target)>.02)raf=requestAnimationFrame(loop);else{raf=0;band.style.setProperty('--skew','0deg');}
  }
  window.addEventListener('scroll',()=>{
    const y=window.scrollY,v=y-last;last=y;
    if(!vis)return;
    target=Math.max(-7,Math.min(7,-v*.18));
    if(!raf)raf=requestAnimationFrame(loop);
  },{passive:true});
})();


// ===== Hapus item keranjang: baris meluncur keluar dulu =====
document.addEventListener('click',e=>{
  const btn=e.target.closest&&e.target.closest('.remove-item,[data-cart-action="remove"]');
  if(!btn||btn.dataset.go||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const row=btn.closest('.cart-row,.cart-page-row');if(!row)return;
  e.preventDefault();e.stopImmediatePropagation();
  row.classList.add('leaving');
  window.setTimeout(()=>{btn.dataset.go='1';btn.click();},260);
},true);

// ===== Kursor kustom (hanya mouse/trackpad) =====
(function customCursor(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
  const ring=document.createElement('div');
  ring.className='cursor-ring';ring.setAttribute('aria-hidden','true');
  ring.innerHTML='<i><span></span></i>';
  document.body.appendChild(ring);
  const label=ring.querySelector('span');
  let x=0,y=0,tx=0,ty=0,raf=0,shown=false;
  function loop(){
    x+=(tx-x)*.22;y+=(ty-y)*.22;
    ring.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
    raf=(Math.abs(tx-x)>.1||Math.abs(ty-y)>.1)?requestAnimationFrame(loop):0;
  }
  document.addEventListener('pointermove',e=>{
    if(e.pointerType&&e.pointerType!=='mouse')return;
    tx=e.clientX;ty=e.clientY;
    if(!shown){shown=true;x=tx;y=ty;ring.classList.add('on');}
    if(!raf)raf=requestAnimationFrame(loop);
  },{passive:true});
  document.addEventListener('pointerover',e=>{
    const t=e.target;if(!t.closest)return;
    const text=t.closest('input,textarea');
    const view=t.closest('.product-photo');
    const link=t.closest('a,button,select,label,[role="button"]');
    ring.classList.toggle('is-text',!!text);
    ring.classList.toggle('is-view',!!view);
    ring.classList.toggle('is-link',!view&&!!link);
    if(view)label.textContent='VIEW';
  },{passive:true});
  document.documentElement.addEventListener('mouseleave',()=>ring.classList.remove('on'));
  document.documentElement.addEventListener('mouseenter',()=>{if(shown)ring.classList.add('on');});
})();


/* Expandable product details on the product archive page */
document.addEventListener('click', function(event){
  const toggle = event.target.closest('.detail-toggle');
  if (!toggle) return;
  const panel = toggle.nextElementSibling;
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  toggle.querySelector('span').textContent = expanded ? '＋' : '−';
  panel.hidden = expanded;
});


// ===== GALAXY V2: bintang, kilau 4 sudut, komet, debu & objek kosmik (satu <canvas> per area) =====
// Dua tema: LIGHT (Detail Produk, latar terang) dan DARK (Tentang Kami, latar gelap).
(function galaxyFields(){
  const THEMES={
    light:{seed:20260606,ink:'17,17,17',host:'.catalog-hero',center:'.catalog-motion',dens:1,maxK:1.6,
      biasPow:1.5,sparkX:[.34,.98],remapX:null,pl0:'#ffffff',pl1:'#8d8d8d',rock:'rgba(95,95,95,.55)',moon0:'#fafafa',moon1:'#a2a2a2'},
    dark:{seed:20261206,ink:'245,245,245',host:'.brand-motion',center:'.motion-stage',dens:1.25,maxK:2.2,
      biasPow:1.1,sparkX:[.04,.98],remapX:x=>.1+(x-.4)/.57*.88,pl0:'#f4f4f4',pl1:'#5a5a5a',rock:'rgba(170,170,170,.5)',moon0:'#f2f2f2',moon1:'#6a6a6a'}
  };
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU=Math.PI*2;

  function create(canvas,o){
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const hero=canvas.closest(o.host),motion=hero&&hero.querySelector(o.center);
    const fill='rgb('+o.ink+')';
    const ink=a=>'rgba('+o.ink+','+a.toFixed(3)+')';

    const halo=document.createElement('canvas');halo.width=halo.height=64;
    (function(){const g=halo.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
      r.addColorStop(0,'rgba('+o.ink+',.55)');r.addColorStop(.35,'rgba('+o.ink+',.16)');r.addColorStop(1,'rgba('+o.ink+',0)');
      g.fillStyle=r;g.fillRect(0,0,64,64);})();

    let seed=o.seed;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    const rr=(a,b)=>a+(b-a)*rnd();

    let W=0,H=0,dpr=1,cx=0,cy=0;
    let dust=[],small=[],large=[],arms=[],sparks=[],objs=[],comets=[];
    let nextComet=1.2,running=false,visible=true,last=0,t=0;

    function build(){
      seed=o.seed;
      const k=Math.min(o.maxK,Math.max(.55,(W*H)/(980*430)*o.dens));
      dust=[];small=[];large=[];arms=[];sparks=[];objs=[];
      for(let i=0;i<Math.round(130*k);i++)dust.push({x:rnd(),y:rnd(),a:rr(.18,.45),vx:rr(-7,-2),vy:rr(-2,2),s:rnd()<.2?1.6:1,ph:rr(0,TAU),sp:rr(.4,1.2)});
      for(let i=0;i<Math.round(85*k);i++)small.push({x:1-Math.pow(rnd(),o.biasPow),y:rnd(),r:rr(.7,1.5),a:rr(.35,.9),ph:rr(0,TAU),sp:rr(.7,2.2)});
      for(let i=0;i<Math.round(16*k);i++)large.push({x:rr(o.sparkX[0]-.04,1),y:rr(.05,.95),r:rr(1.8,3.2),a:rr(.6,.95),ph:rr(0,TAU),sp:rr(.5,1.1)});
      for(let i=0;i<Math.round(90*k);i++){const arm=i%2,tt=Math.pow(rnd(),.8);
        arms.push({tt,arm,j:rr(-.16,.16),r:rr(.6,1.4),a:rr(.3,.85),ph:rr(0,TAU),sp:rr(.6,1.8)});}
      for(let i=0;i<Math.max(6,Math.round(10*k));i++)sparks.push({x:rr(o.sparkX[0],o.sparkX[1]),y:rr(.06,.94),s:rr(5,12),ph:rr(0,TAU),sp:rr(.5,1.1),rot:rr(-.3,.3)});
      const rm=o.remapX||(x=>x);
      objs.push({type:'ringed',x:rm(.47),y:.2,r:7,ph:rr(0,TAU),tilt:-.35});
      objs.push({type:'ringed',x:rm(.9),y:.82,r:5,ph:rr(0,TAU),tilt:.45});
      objs.push({type:'moon',x:rm(.62),y:.84,r:5,ph:rr(0,TAU)});
      objs.push({type:'ring',x:rm(.4),y:.58,r:3.2,ph:rr(0,TAU)});
      const nRock=o.remapX?8:5;
      for(let i=0;i<nRock;i++)objs.push({type:'rock',x:rm(rr(.42,.97)),y:rr(.1,.92),r:rr(2.2,4),ph:rr(0,TAU),spin:rr(-.5,.5),pts:(function(){const p=[];for(let q=0;q<7;q++)p.push(rr(.7,1.25));return p;})()});
      if(o.remapX){objs.push({type:'ringed',x:.2,y:.78,r:6,ph:rr(0,TAU),tilt:.2});objs.push({type:'ring',x:.33,y:.22,r:2.6,ph:rr(0,TAU)});}
    }

    function resize(){
      const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
      W=r.width;H=r.height;dpr=Math.min(window.devicePixelRatio||1,W<500?1.5:(W*H>900000?1.25:2));
      canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if(motion){const m=motion.getBoundingClientRect();cx=m.left+m.width/2-r.left;cy=m.top+m.height/2-r.top;}else{cx=W*.78;cy=H*.5;}
      build();
      if(still||!running)draw(0,true);
    }

    function spark(x,y,s,a,rot){
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      ctx.globalAlpha=a*.5;ctx.drawImage(halo,-s*1.8,-s*1.8,s*3.6,s*3.6);
      ctx.globalAlpha=a;ctx.beginPath();
      ctx.moveTo(0,-s);ctx.quadraticCurveTo(s*.1,-s*.1,s,0);ctx.quadraticCurveTo(s*.1,s*.1,0,s);
      ctx.quadraticCurveTo(-s*.1,s*.1,-s,0);ctx.quadraticCurveTo(-s*.1,-s*.1,0,-s);ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();ctx.restore();
    }

    function spawnComet(){
      const th=rr(.42,.66);
      const dx=-Math.cos(th),dy=Math.sin(th),sp=rr(430,620),len=rr(130,210);
      comets.push({x:rr(W*.6,W*1.02),y:rr(-30,H*.25),dx,dy,sp,len,age:0,life:rr(1.5,2.2),w:rr(1.8,2.6)});
    }

    function drawObj(ob,time){
      const x=ob.x*W+Math.sin(time*.18+ob.ph)*7,y=ob.y*H+Math.cos(time*.15+ob.ph)*5;
      ctx.save();
      if(ob.type==='ringed'){
        ctx.lineWidth=.9;ctx.strokeStyle=ink(.55);
        ctx.beginPath();ctx.ellipse(x,y,ob.r*2.2,ob.r*.62,ob.tilt,0,TAU);ctx.stroke();
        const g=ctx.createRadialGradient(x-ob.r*.35,y-ob.r*.35,0,x,y,ob.r);g.addColorStop(0,o.pl0);g.addColorStop(1,o.pl1);
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,ob.r,0,TAU);ctx.fill();ctx.strokeStyle=ink(.6);ctx.stroke();
        ctx.strokeStyle=ink(.8);ctx.beginPath();ctx.ellipse(x,y,ob.r*2.2,ob.r*.62,ob.tilt,0,Math.PI);ctx.stroke();
      }else if(ob.type==='moon'){
        const g=ctx.createRadialGradient(x-ob.r*.4,y-ob.r*.4,0,x,y,ob.r);g.addColorStop(0,o.moon0);g.addColorStop(1,o.moon1);
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,ob.r,0,TAU);ctx.fill();ctx.lineWidth=.8;ctx.strokeStyle=ink(.55);ctx.stroke();
        const a=time*.9+ob.ph,mx=x+Math.cos(a)*ob.r*2.6,my=y+Math.sin(a)*ob.r*1.1;
        ctx.fillStyle=ink(.85);ctx.beginPath();ctx.arc(mx,my,1.5,0,TAU);ctx.fill();
      }else if(ob.type==='ring'){
        ctx.lineWidth=1;ctx.strokeStyle=ink(.5+.25*Math.sin(time*.8+ob.ph));ctx.beginPath();ctx.arc(x,y,ob.r,0,TAU);ctx.stroke();
      }else{
        const rot=time*ob.spin+ob.ph;ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();
        ob.pts.forEach((p,i)=>{const a=i/ob.pts.length*TAU,px=Math.cos(a)*ob.r*p,py=Math.sin(a)*ob.r*p;i?ctx.lineTo(px,py):ctx.moveTo(px,py);});
        ctx.closePath();ctx.fillStyle=o.rock;ctx.fill();ctx.lineWidth=.6;ctx.strokeStyle=ink(.6);ctx.stroke();
      }
      ctx.restore();
    }

    function draw(dt,once){
      ctx.clearRect(0,0,W,H);
      const time=once?3:t;
      ctx.fillStyle=fill;
      for(const d of dust){
        if(!once){d.x+=d.vx*dt/W;d.y+=d.vy*dt/H;if(d.x<-.02)d.x=1.02;if(d.x>1.02)d.x=-.02;if(d.y<-.02)d.y=1.02;if(d.y>1.02)d.y=-.02;}
        ctx.globalAlpha=d.a*(.7+.3*Math.sin(time*d.sp+d.ph));ctx.fillRect(d.x*W,d.y*H,d.s,d.s);
      }
      for(const s of small){
        ctx.globalAlpha=s.a*(.45+.55*Math.sin(time*s.sp+s.ph)*.5+.275);
        ctx.beginPath();ctx.arc(s.x*W,s.y*H,s.r,0,TAU);ctx.fill();
      }
      const rot=time*.018,cr=Math.cos(-.35),sr=Math.sin(-.35),RX=W*.52,RY=H*.46;
      for(const s of arms){
        const ang=s.arm*Math.PI+s.tt*5.2+rot+s.j,rad=s.tt;
        const ex=Math.cos(ang)*rad*RX,ey=Math.sin(ang)*rad*RY;
        const x=cx+ex*cr-ey*sr,y=cy+ex*sr+ey*cr;
        if(x<0||x>W||y<0||y>H)continue;
        ctx.globalAlpha=s.a*(.5+.5*Math.sin(time*s.sp+s.ph)*.5+.25);
        ctx.beginPath();ctx.arc(x,y,s.r,0,TAU);ctx.fill();
      }
      for(const s of large){
        const a=s.a*(.55+.45*Math.sin(time*s.sp+s.ph)),x=s.x*W,y=s.y*H;
        ctx.globalAlpha=a*.6;ctx.drawImage(halo,x-s.r*5,y-s.r*5,s.r*10,s.r*10);
        ctx.globalAlpha=a;ctx.beginPath();ctx.arc(x,y,s.r,0,TAU);ctx.fillStyle=fill;ctx.fill();
      }
      for(const s of sparks){
        const p=.5+.5*Math.sin(time*s.sp+s.ph),sz=s.s*(.45+.55*p);
        spark(s.x*W,s.y*H,sz,.35+.6*p,s.rot+Math.sin(time*.3+s.ph)*.12);
      }
      ctx.globalAlpha=1;for(const ob of objs)drawObj(ob,time);
      ctx.globalAlpha=1;
      for(let i=comets.length-1;i>=0;i--){
        const c=comets[i];c.age+=dt;
        const hx=c.x+c.dx*c.sp*c.age,hy=c.y+c.dy*c.sp*c.age,k=c.age/c.life;
        if(k>=1||hx<-c.len||hy>H+c.len){comets.splice(i,1);continue;}
        const fade=Math.min(1,k*6)*Math.min(1,(1-k)*3);
        const tx=hx-c.dx*c.len,ty=hy-c.dy*c.len,nx=-c.dy,ny=c.dx;
        const g=ctx.createLinearGradient(hx,hy,tx,ty);
        g.addColorStop(0,'rgba('+o.ink+','+(.8*fade).toFixed(3)+')');g.addColorStop(1,'rgba('+o.ink+',0)');
        ctx.fillStyle=g;ctx.beginPath();
        ctx.moveTo(hx+nx*c.w*.5,hy+ny*c.w*.5);ctx.lineTo(tx,ty);ctx.lineTo(hx-nx*c.w*.5,hy-ny*c.w*.5);ctx.closePath();ctx.fill();
        ctx.globalAlpha=.7*fade;ctx.drawImage(halo,hx-9,hy-9,18,18);
        ctx.globalAlpha=fade;ctx.beginPath();ctx.arc(hx,hy,c.w*.55,0,TAU);ctx.fillStyle=fill;ctx.fill();ctx.globalAlpha=1;
      }
      ctx.globalAlpha=1;
    }

    function frame(now){
      if(!running)return;
      const dt=Math.min(.05,(now-last)/1000||0);last=now;
      const swapping=document.body.classList.contains('is-swapping');
      if(visible&&!document.hidden&&!swapping){
        t+=dt;nextComet-=dt;
        if(nextComet<=0){spawnComet();if(rnd()<.3)setTimeout(spawnComet,350);nextComet=rr(4.5,8);}
        draw(dt,false);
      }
      requestAnimationFrame(frame);
    }
    function start(){if(running||still)return;running=true;last=performance.now();requestAnimationFrame(frame);}

    if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas);
    window.addEventListener('resize',resize,{passive:true});
    if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;}).observe(canvas);
    document.addEventListener('visibilitychange',()=>{last=performance.now();});
    resize();start();
  }

  document.querySelectorAll('.galaxy-canvas').forEach(c=>create(c,c.closest('.galaxy-dark')?THEMES.dark:THEMES.light));
})();


// ===== Bagian identitas: roket meluncur (klik tombol / otomatis sekali) =====
(function initIdentity(){
  const sec=document.querySelector('.identity');if(!sec)return;
  sec.querySelectorAll('.id-list li').forEach((li,i)=>li.style.setProperty('--d',(0.25+i*0.14)+'s'));
  sec.classList.add('id-ready');
  if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){sec.classList.add('in');o.disconnect();}},{threshold:.18});o.observe(sec);}else sec.classList.add('in');

  const scene=document.getElementById('idScene'),btn=document.getElementById('launchBtn'),count=document.getElementById('rkCount');
  if(!scene||!btn||!count)return;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  let busy=false;
  function tick(t,go){count.className='rk-count';void count.offsetWidth;count.textContent=t;count.className='rk-count pop'+(go?' go':'');}
  async function launch(quick){
    if(busy||reduce)return;busy=true;btn.disabled=true;
    scene.classList.add('shake');
    if(!quick){for(const n of ['3','2','1']){tick(n);await wait(720);}}
    tick('LIFT OFF',true);
    scene.classList.remove('shake');scene.classList.add('fly','boost');
    await wait(1250);
    scene.classList.add('land');scene.classList.remove('fly');
    await wait(60);scene.classList.add('settle');
    await wait(120);scene.classList.remove('boost');
    await wait(1350);
    scene.classList.remove('land','settle');
    btn.disabled=false;busy=false;
  }
  btn.addEventListener('click',()=>launch(false));
  scene.addEventListener('click',()=>launch(false));
  // Peluncuran otomatis satu kali saat adegan terlihat
  if('IntersectionObserver' in window&&!reduce){
    const so=new IntersectionObserver(es=>{if(es[0].isIntersecting&&es[0].intersectionRatio>.6){so.disconnect();setTimeout(()=>launch(true),1600);}},{threshold:[.6]});so.observe(scene);
  }
})();


// ===== GA4: event e-commerce & interaksi (blok mandiri; tidak mengubah logika keranjang) =====
// Memakai nama event rekomendasi GA4 (view_item_list, add_to_cart, view_cart, begin_checkout, dll).
// Tidak ada data pribadi yang dikirim (nama/kontak dari formulir TIDAK dikirim ke GA).
// Untuk mengecek di GA4 DebugView, buka situs dengan tambahan ?ga_debug=1 di URL.
(function ga4Events(){
  const CART_KEY='geezmos_supply_cart_v1',CURRENCY='IDR';
  const debug=/[?&]ga_debug=1/.test(location.search);
  const pageType=(document.body&&document.body.dataset&&document.body.dataset.page)||'unknown';

  function track(name,params){
    const p=Object.assign({page_type:pageType},params||{});
    if(debug){p.debug_mode=true;try{console.log('[GA4]',name,p);}catch(e){}}
    try{if(typeof window.gtag==='function')window.gtag('event',name,p);}catch(e){}
  }
  function readCart(){try{const v=JSON.parse(localStorage.getItem(CART_KEY)||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}}
  const qtyOf=c=>c.reduce((s,p)=>s+(Number(p.qty)||0),0);
  const valueOf=c=>c.reduce((s,p)=>s+(Number(p.price)||0)*(Number(p.qty)||0),0);
  const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  function toItem(p){
    const it={item_id:slug(p.name),item_name:String(p.name||''),price:Number(p.price)||0,quantity:Number(p.qty)||1,
      item_category:/tote|bag/i.test(p.name||'')?'Aksesoris':'Apparel'};
    if(p.size)it.item_variant=String(p.size);
    return it;
  }
  const itemsOf=c=>c.map(toItem);
  function itemFromBtn(btn){
    const sel=btn.closest('.product-card')?.querySelector('.product-size');
    return toItem({name:btn.dataset.name,price:btn.dataset.price,qty:1,size:sel?sel.value:''});
  }

  // 1) Daftar produk dilihat (halaman yang memuat tombol tambah ke keranjang)
  const addBtns=[...document.querySelectorAll('.add[data-name]')];
  if(addBtns.length){
    track('view_item_list',{item_list_id:'katalog_produk',item_list_name:'Katalog Produk',
      items:addBtns.map((b,i)=>Object.assign(itemFromBtn(b),{index:i+1,quantity:undefined}))});
  }

  // 2) add_to_cart (berhasil) / add_to_cart_blocked (ukuran belum dipilih)
  document.addEventListener('click',e=>{
    const btn=e.target.closest&&e.target.closest('.add');if(!btn)return;
    const before=qtyOf(readCart()),item=itemFromBtn(btn);
    setTimeout(()=>{
      if(qtyOf(readCart())>before)track('add_to_cart',{currency:CURRENCY,value:item.price,items:[item]});
      else track('add_to_cart_blocked',{reason:'size_required',item_name:item.item_name});
    },0);
  },true);

  // 3) view_cart: buka drawer keranjang atau halaman Keranjang
  document.getElementById('cartTrigger')?.addEventListener('click',()=>{
    const c=readCart();if(c.length)track('view_cart',{currency:CURRENCY,value:valueOf(c),items:itemsOf(c)});
  });
  if(document.getElementById('cartPageItems')){
    const c=readCart();if(c.length)track('view_cart',{currency:CURRENCY,value:valueOf(c),items:itemsOf(c)});
  }

  // 4) remove_from_cart (tombol hapus di drawer maupun halaman Keranjang)
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-action="remove"],[data-cart-action="remove"],.remove-item');if(!b)return;
    const i=Number(b.dataset.index),c=readCart(),p=c[i];if(!p)return;
    track('remove_from_cart',{currency:CURRENCY,value:(Number(p.price)||0)*(Number(p.qty)||0),items:[toItem(p)]});
  },true);

  // 5) begin_checkout: klik "Checkout via WhatsApp" (drawer & halaman Keranjang)
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#drawerCheckout,#cartPageCheckout');if(!b)return;
    const c=readCart();if(!c.length)return;
    track('begin_checkout',{currency:CURRENCY,value:valueOf(c),items:itemsOf(c),checkout_method:'whatsapp'});
    track('click_whatsapp',{link_url:'https://wa.me/'+WA_NUMBER,click_location:b.id==='cartPageCheckout'?'cart_page':'cart_drawer',value:valueOf(c),currency:CURRENCY});
  },true);

  // 6) view_item: foto produk dibuka (lightbox)
  document.addEventListener('click',e=>{
    const img=e.target.closest&&e.target.closest('.product-photo .product-image');if(!img)return;
    const card=img.closest('.product-card'),btn=card&&card.querySelector('.add[data-name]');if(!btn)return;
    const it=itemFromBtn(btn);track('view_item',{currency:CURRENCY,value:it.price,items:[it]});
  },true);

  // 7) generate_lead: formulir kontak dikirim (tanpa mengirim isi formulir)
  document.getElementById('contactForm')?.addEventListener('submit',()=>track('generate_lead',{lead_source:'contact_form',method:'email'}));

  // 8) Klik tautan WhatsApp biasa & tombol ajakan (CTA)
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    if(/wa\.me|api\.whatsapp\.com/i.test(a.href)){track('click_whatsapp',{link_url:a.href.split('?')[0],click_location:'link',link_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,40)});return;}
    if(a.matches('.nav-cta,.hero-explore,.btn,.under-link,.motion-link,.detail-link,.simple-link')){
      track('cta_click',{cta_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,60),cta_url:a.getAttribute('href')});
    }
  },true);
})();
