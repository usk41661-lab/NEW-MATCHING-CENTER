/* NEW MATCHING CENTER - shared demo site settings
   Settings are stored in this browser's localStorage. Supabase sync/auth is a later step. */
(() => {
  const KEY = 'nmc_site_settings_v1';
  const defaults = {
    siteName: 'NEW MATCHING CENTER',
    announcement: 'PREMIUM STYLE · QUALITY YOU CAN TRUST · CASH ON DELIVERY',
    logoUrl: '',
    bannerUrl: '',
    heroEyebrow: 'THE NEW COLLECTION',
    heroTitle: 'Style that feels like you.',
    heroText: 'Discover thoughtfully selected fashion and everyday essentials. A fresh look, a confident you.',
    whatsapp: '',
    phone: '',
    email: '',
    address: '',
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: ''
  };
  const read = () => {
    try { return { ...defaults, ...(JSON.parse(localStorage.getItem(KEY) || '{}')) }; }
    catch (_) { return { ...defaults }; }
  };
  const write = value => localStorage.setItem(KEY, JSON.stringify(value));
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isAdmin = /(^|\/)admin\.html$/i.test(location.pathname);

  function apply() {
    const s = read();
    document.title = s.siteName || defaults.siteName;
    const top = document.querySelector('.top');
    if (top) top.textContent = s.announcement;
    const brand = document.querySelector('header .brand');
    if (brand) brand.innerHTML = s.logoUrl
      ? `<img src="${esc(s.logoUrl)}" alt="${esc(s.siteName)}" style="max-height:48px;max-width:190px;object-fit:contain">`
      : esc(s.siteName);
    const footerBrand = document.querySelector('footer b');
    if (footerBrand) footerBrand.textContent = s.siteName;
    const footer = document.querySelector('footer');
    if (footer) {
      let contact = footer.querySelector('[data-site-contact]');
      if (!contact) { contact = document.createElement('div'); contact.dataset.siteContact = '1'; footer.appendChild(contact); }
      const bits = [];
      if (s.phone) bits.push(`<a href="tel:${esc(s.phone)}">Phone: ${esc(s.phone)}</a>`);
      if (s.email) bits.push(`<a href="mailto:${esc(s.email)}">Email: ${esc(s.email)}</a>`);
      if (s.address) bits.push(`<span>${esc(s.address)}</span>`);
      const socials = [['Facebook',s.facebook],['Instagram',s.instagram],['TikTok',s.tiktok],['YouTube',s.youtube]].filter(x=>x[1]);
      contact.innerHTML = `<p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">${bits.join(' · ')}</p><p style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">${socials.map(x=>`<a target="_blank" rel="noopener" href="${esc(x[1])}">${x[0]}</a>`).join('')}</p>`;
      contact.querySelectorAll('a').forEach(a => { a.style.color = '#e5c994'; a.style.textDecoration = 'none'; });
    }
    const hero = document.querySelector('.hero');
    if (hero) {
      const h = hero.querySelector('h1'), eyebrow = hero.querySelector('.eyebrow'), p = hero.querySelector('p');
      if (h) h.textContent = s.heroTitle;
      if (eyebrow) eyebrow.textContent = s.heroEyebrow;
      if (p) p.textContent = s.heroText;
      if (s.bannerUrl) hero.style.background = `linear-gradient(90deg,#101b2bee,#101b2b44),url("${s.bannerUrl.replace(/["\\]/g,'')}") center/cover no-repeat`;
    }
    let wa = document.getElementById('nmcWhatsAppButton');
    if (s.whatsapp) {
      if (!wa) { wa = document.createElement('a'); wa.id='nmcWhatsAppButton'; wa.target='_blank'; wa.rel='noopener'; wa.textContent='WhatsApp'; document.body.appendChild(wa); }
      const num = s.whatsapp.replace(/\D/g,'');
      wa.href = `https://wa.me/${num}`;
      Object.assign(wa.style,{position:'fixed',right:'16px',bottom:'16px',zIndex:'9999',background:'#168a52',color:'#fff',padding:'13px 17px',borderRadius:'30px',fontWeight:'bold',textDecoration:'none',boxShadow:'0 3px 14px #0003'});
    } else if (wa) wa.remove();
  }

  function adminSettings() {
    const main = document.querySelector('main');
    if (!main || document.getElementById('nmcSettingsPanel')) return;
    const s = read();
    const panel = document.createElement('section');
    panel.id = 'nmcSettingsPanel';
    panel.className = 'panel';
    panel.innerHTML = `
      <h2>Website Settings</h2>
      <p style="color:#738096;font-size:13px">Yahan se store ka naam, logo, banner aur contact/social links set karein.</p>
      <form id="nmcSettingsForm">
      <div class="grid">
       <div class="field"><label>Website Name</label><input name="siteName" value="${esc(s.siteName)}"></div>
       <div class="field"><label>Announcement Bar</label><input name="announcement" value="${esc(s.announcement)}"></div>
       <div class="field full"><label>Logo (Gallery se upload karein)</label><input id="nmcLogoFile" type="file" accept="image/*"><img id="nmcLogoPreview" alt="Logo preview" style="display:${s.logoUrl ? 'block' : 'none'};max-width:180px;max-height:100px;object-fit:contain;margin-top:8px"><small id="nmcLogoNote">Phone gallery se logo select karein.</small></div>
       <div class="field full"><label>Homepage Banner (Gallery se upload karein)</label><input id="nmcBannerFile" type="file" accept="image/*"><img id="nmcBannerPreview" alt="Banner preview" style="display:${s.bannerUrl ? 'block' : 'none'};width:100%;max-width:420px;max-height:160px;object-fit:cover;margin-top:8px"><small id="nmcBannerNote">Phone gallery se banner select karein.</small></div>
       <div class="field"><label>Banner Small Heading</label><input name="heroEyebrow" value="${esc(s.heroEyebrow)}"></div>
       <div class="field"><label>Banner Main Heading</label><input name="heroTitle" value="${esc(s.heroTitle)}"></div>
       <div class="field full"><label>Banner Description</label><textarea name="heroText">${esc(s.heroText)}</textarea></div>
       <div class="field"><label>WhatsApp Number (country code ke saath)</label><input name="whatsapp" value="${esc(s.whatsapp)}" placeholder="923001234567"></div>
       <div class="field"><label>Phone Number</label><input name="phone" value="${esc(s.phone)}"></div>
       <div class="field"><label>Email</label><input name="email" type="email" value="${esc(s.email)}"></div>
       <div class="field"><label>Address</label><input name="address" value="${esc(s.address)}"></div>
       <div class="field"><label>Facebook URL</label><input name="facebook" type="url" value="${esc(s.facebook)}"></div>
       <div class="field"><label>Instagram URL</label><input name="instagram" type="url" value="${esc(s.instagram)}"></div>
       <div class="field"><label>TikTok URL</label><input name="tiktok" type="url" value="${esc(s.tiktok)}"></div>
       <div class="field"><label>YouTube URL</label><input name="youtube" type="url" value="${esc(s.youtube)}"></div>
      </div>
      <div class="actions"><button type="submit">Save Website Settings</button><button type="button" class="secondary" id="nmcResetSettings">Reset Settings</button></div>
      <p id="nmcSettingsMsg" style="font-size:13px;color:#26734d"></p>
      </form>`;
    const tabs = main.querySelector('.tabs');
    if (tabs) {
      const tab = document.createElement('button'); tab.className='tab'; tab.type='button'; tab.textContent='Website Settings';
      tab.addEventListener('click', () => {
        main.querySelectorAll('section.panel').forEach(x=>x.classList.add('hidden'));
        panel.classList.remove('hidden');
        main.querySelectorAll('.tab').forEach(x=>x.classList.remove('active')); tab.classList.add('active');
      });
      tabs.appendChild(tab);
      main.appendChild(panel); panel.classList.add('hidden');
    } else {
      main.appendChild(panel);
    }
    const form = panel.querySelector('form');
    let uploadedLogo = s.logoUrl || '', uploadedBanner = s.bannerUrl || '';
    const compress = async (file, maxSide, quality) => {
      if (!file || !file.type.startsWith('image/')) throw new Error('Image file select karein.');
      const src = await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)});
      const img = await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src});
      const scale=Math.min(1,maxSide/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',quality);
    };
    panel.querySelector('#nmcLogoFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{uploadedLogo=await compress(f,600,.8);const p=panel.querySelector('#nmcLogoPreview');p.src=uploadedLogo;p.style.display='block';panel.querySelector('#nmcLogoNote').textContent='Logo ready: '+f.name;}catch(err){alert(err.message||'Logo load nahi hua.')}});
    panel.querySelector('#nmcBannerFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{uploadedBanner=await compress(f,1600,.78);const p=panel.querySelector('#nmcBannerPreview');p.src=uploadedBanner;p.style.display='block';panel.querySelector('#nmcBannerNote').textContent='Banner ready: '+f.name;}catch(err){alert(err.message||'Banner load nahi hua.')}});
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      delete data.logoUrl; delete data.bannerUrl;
      write({ ...defaults, ...data, logoUrl: uploadedLogo || s.logoUrl || '', bannerUrl: uploadedBanner || s.bannerUrl || '' });
      panel.querySelector('#nmcSettingsMsg').textContent = 'Settings aur selected images is browser mein save ho gayi hain. Store page refresh karein.';
    });
    panel.querySelector('#nmcResetSettings').addEventListener('click', () => {
      if (!confirm('Website settings reset karni hain?')) return;
      localStorage.removeItem(KEY); form.reset(); panel.querySelector('#nmcSettingsMsg').textContent='Default settings restore ho gayi.';
    });
  }

  if (isAdmin) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adminSettings);
    else adminSettings();
  } else {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
    else apply();
    window.addEventListener('storage', e => { if (e.key === KEY) apply(); });
  }
})();