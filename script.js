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
  ['cartTotal','drawerTotal'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=totalText;});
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
  const phone='6281200000000'; // Ganti dengan nomor WhatsApp toko yang aktif.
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
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}});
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
    if(progress)progress.style.width=pct+'%';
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
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5;
        const y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(900px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave',()=>{card.style.transform='';});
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
 function draw(){const cart=read();const qty=cart.reduce((s,p)=>s+(Number(p.qty)||0),0);const total=cart.reduce((s,p)=>s+(Number(p.price)||0)*(Number(p.qty)||0),0);if(count)count.textContent=qty+' barang';if(sum)sum.textContent=money(total);
  if(!cart.length){list.innerHTML='<p class="cart-empty">Keranjang masih kosong. Silakan pilih produk terlebih dahulu.</p>';return;}
  list.innerHTML=cart.map((p,i)=>`<article class="cart-page-row"><div><h3>${String(p.name).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</h3><p>${p.size?'Size: '+p.size+' · ':''}${money(p.price)} / item</p></div><div class="cart-page-row-side"><button type="button" data-cart-action="minus" data-index="${i}">−</button><span>${p.qty}</span><button type="button" data-cart-action="plus" data-index="${i}">+</button><strong>${money(p.price*p.qty)}</strong><button type="button" data-cart-action="remove" data-index="${i}">Hapus</button></div></article>`).join('');
 }
 list.addEventListener('click',e=>{const b=e.target.closest('button[data-cart-action]');if(!b)return;const c=read(),i=Number(b.dataset.index);if(!c[i])return;if(b.dataset.cartAction==='plus')c[i].qty++;if(b.dataset.cartAction==='minus'){c[i].qty--;if(c[i].qty<=0)c.splice(i,1);}if(b.dataset.cartAction==='remove')c.splice(i,1);write(c);draw();});
 document.getElementById('cartPageCheckout')?.addEventListener('click',()=>{const c=read();if(!c.length){alert('Keranjang masih kosong.');return;}const money=n=>'Rp'+Number(n).toLocaleString('id-ID');const total=c.reduce((s,p)=>s+p.price*p.qty,0);const lines=c.map(p=>'- '+p.name+(p.size?' (Size '+p.size+')':'')+' x'+p.qty+' = '+money(p.price*p.qty)).join('\n');const msg=`Halo Geezmo's Supply, saya ingin memesan:\n${lines}\n\nTotal: ${money(total)}\nMohon konfirmasi ketersediaan dan biaya pengiriman.`;window.open('https://wa.me/6281200000000?text='+encodeURIComponent(msg),'_blank','noopener');});
 draw();window.addEventListener('storage',draw);
})();


// ===== Smooth multi-page navigation fallback =====
// Native cross-document View Transitions are used where supported. Other
// browsers receive a short monochrome curtain before same-site page changes.
(function smoothPageNavigation(){
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsViewTransition=!!(document.startViewTransition && 'startViewTransition' in document);
  if(reduceMotion||supportsViewTransition)return;
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href]');
    if(!link||link.target==='_blank'||link.hasAttribute('download'))return;
    let target;try{target=new URL(link.href,location.href)}catch{return;}
    if(target.origin!==location.origin||target.pathname===location.pathname||target.hash&&target.pathname===location.pathname)return;
    if(!/\.html?$/.test(target.pathname))return;
    event.preventDefault();
    document.body.classList.add('page-leaving');
    window.setTimeout(()=>{location.href=target.href;},220);
  });
})();

// Animate elements entering the viewport with a small stagger, while keeping
// the existing reveal observer and all commerce interactions intact.
(function motionPolish(){
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion)return;
  document.querySelectorAll('.section .kicker,.section-heading,.two-col,.values,.product-card,.service-list article,.policy-grid article,.contact-grid,.cart-page-row').forEach((el,index)=>{
    el.style.setProperty('--motion-delay',Math.min(index%6,5)*55+'ms');
  });
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.animate([
      {opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'translateY(0)'}
    ],{duration:520,delay:parseInt(getComputedStyle(entry.target).getPropertyValue('--motion-delay'))||0,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});observer.unobserve(entry.target);}
  }),{threshold:.08});
  document.querySelectorAll('.section .kicker,.section-heading,.two-col,.values,.product-card,.service-list article,.policy-grid article,.contact-grid,.cart-page-row').forEach(el=>observer.observe(el));
})();
