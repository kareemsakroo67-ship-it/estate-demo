/* ESTATE demo: listings as records, search over their fields, agent portal. Sample data.
   Bilingual: Arabic (default, RTL) and English. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get(k,d){try{const v=localStorage.getItem('estate.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('estate.'+k,JSON.stringify(v))}catch(e){}}};

let L=S.get('lang','ar'); if(L!=='ar'&&L!=='en')L='ar';

const T={
 en:{
  bar:'Working demo · sample listings, no real properties. Data stays in this browser.',
  navSearch:'Search',navPortal:'Agent portal',enquiries:'enquiries',
  heroT:'Property, described properly.',
  heroS:'Every listing here is a record with its own fields, status and agent. Filters run on those fields, so a filter can only offer what the data actually holds. Sample listings.',
  fPurpose:'Purpose',fType:'Type',fCity:'City',fBeds:'Min bedrooms',fMax:'Max price (EGP)',fReset:'Reset',any:'Any',
  empty:'No listings match those filters.',ftr:(a,b)=>`${a} of ${b} listings shown · ESTATE demo, sample data, no real properties.`,
  beds:'beds',baths:'baths',price:'Price',status:'Status',type:'Type',purpose:'Purpose',bedrooms:'Bedrooms',bathrooms:'Bathrooms',
  area:'Area',age:'Age',floor:'Floor',features:'Features',ref:'ref',listedBy:'listed by',
  enquireT:'Enquire about this property',enquireS:a=>`Goes to ${a} and lands in the portal inbox.`,
  name:'Name',phone:'Phone',message:'Message',sendEnq:'Send enquiry',agent:'Agent',desk:'Listings desk · 9am–6pm',
  notFound:'Listing not found.',
  portalT:'Agent portal',portalS:'Listings are edited here, and search reads the same records, so a price or a status cannot go stale on one side.',
  tabListings:'Listings',tabEnq:'Enquiries',tabAdd:'Add listing',openWord:'open',
  thRef:'Ref',thProp:'Property',thCity:'City',thPrice:'Price',thStatus:'Status',thAgent:'Agent',
  changeStatus:'Change status',priceBtn:'Price',markHandled:'Mark handled',handled:'handled',
  noEnq:'No enquiries yet. Send one from a listing page.',
  addT:'Title',addType:'Type',addPurpose:'Purpose',addCity:'City',addDistrict:'District',addPrice:'Price (EGP)',
  addArea:'Area (m²)',addBeds:'Bedrooms',addBaths:'Bathrooms',addDesc:'Description',addBtn:'Add to listings',
  needNamePhone:'Name and phone are required',enqSent:a=>`Enquiry sent to ${a}`,statusLbl:'Status:',
  priceUpdated:'Price updated',listingAdded:'Listing added',needAdd:'Title, price and area are required',
  newPrice:'New price (EGP)',justNow:'just now',addedFeature:'Added in the portal',
  addedDesc:'Added from the agent portal in this demo.',langBtn:'العربية'
 },
 ar:{
  bar:'تجربة شغالة · وحدات نموذجية، مفيش عقارات حقيقية. البيانات بتفضل على المتصفح ده.',
  navSearch:'البحث',navPortal:'بوابة الوكيل',enquiries:'استفسار',
  heroT:'عقار موصوف صح.',
  heroS:'كل وحدة هنا سجل ليها حقولها وحالتها والوكيل المسؤول. الفلاتر بتشتغل على الحقول دي، فالفلاتر مابتقدمش غير اللي البيانات فعلاً فيه. وحدات نموذجية.',
  fPurpose:'الغرض',fType:'النوع',fCity:'المدينة',fBeds:'أقل عدد غرف',fMax:'أقصى سعر (ج.م)',fReset:'إعادة ضبط',any:'الكل',
  empty:'مفيش وحدات مطابقة للفلاتر دي.',ftr:(a,b)=>`${a} من ${b} وحدة معروضة · تجربة ESTATE، بيانات نموذجية، مفيش عقارات حقيقية.`,
  beds:'غرف',baths:'حمام',price:'السعر',status:'الحالة',type:'النوع',purpose:'الغرض',bedrooms:'غرف النوم',bathrooms:'الحمامات',
  area:'المساحة',age:'العمر',floor:'الدور',features:'المميزات',ref:'رقم',listedBy:'معروضة بواسطة',
  enquireT:'استفسر عن الوحدة دي',enquireS:a=>`بيوصل لـ ${a} وبيتحفظ في صندوق البوابة.`,
  name:'الاسم',phone:'التليفون',message:'الرسالة',sendEnq:'ابعت الاستفسار',agent:'الوكيل',desk:'مكتب الوحدات · ٩ ص – ٦ م',
  notFound:'الوحدة مش موجودة.',
  portalT:'بوابة الوكيل',portalS:'الوحدات بتتعدّل من هنا، والبحث بيقرا نفس السجلات، فالسعر أو الحالة ما يبقوش قديمين في ناحية واحدة.',
  tabListings:'الوحدات',tabEnq:'الاستفسارات',tabAdd:'أضف وحدة',openWord:'مفتوح',
  thRef:'الرقم',thProp:'الوحدة',thCity:'المدينة',thPrice:'السعر',thStatus:'الحالة',thAgent:'الوكيل',
  changeStatus:'غيّر الحالة',priceBtn:'السعر',markHandled:'علّمه اتعالج',handled:'اتعالج',
  noEnq:'مفيش استفسارات لسه. ابعت واحد من صفحة وحدة.',
  addT:'العنوان',addType:'النوع',addPurpose:'الغرض',addCity:'المدينة',addDistrict:'الحي',addPrice:'السعر (ج.م)',
  addArea:'المساحة (م²)',addBeds:'غرف النوم',addBaths:'الحمامات',addDesc:'الوصف',addBtn:'ضيف للوحدات',
  needNamePhone:'الاسم والتليفون مطلوبين',enqSent:a=>`الاستفسار اتبعت لـ ${a}`,statusLbl:'الحالة:',
  priceUpdated:'السعر اتحدّث',listingAdded:'الوحدة اتضافت',needAdd:'العنوان والسعر والمساحة مطلوبين',
  newPrice:'السعر الجديد (ج.م)',justNow:'دلوقتي',addedFeature:'اتضافت من البوابة',
  addedDesc:'اتضافت من بوابة الوكيل في التجربة دي.',langBtn:'English'
 }
};
function t(k,a,b){let v=T[L][k];if(v===undefined)v=T.en[k];if(typeof v==='function')return v(a,b);return v}
function loc(){return L==='ar'?'ar-EG':'en-US'}
function num(n){return Number(n).toLocaleString(loc())}
function f(o,k){return (L==='ar'&&o[k+'Ar'])?o[k+'Ar']:o[k]}
const TYPE_AR={Apartment:'شقة',Duplex:'دوبلكس',Studio:'ستوديو',Penthouse:'بنتهاوس',Villa:'فيلا',Office:'مكتب',Chalet:'شاليه'};
const CITY_AR={'Cairo':'القاهرة','New Cairo':'القاهرة الجديدة','Sheikh Zayed':'الشيخ زايد','6th of October':'٦ أكتوبر','New Capital':'العاصمة الإدارية','Ain Sokhna':'العين السخنة'};
const PURPOSE_AR={Sale:'بيع',Rent:'إيجار'};
const STATUS_AR={Available:'متاح','Under offer':'تحت العرض',Sold:'مبيوع'};
function lbl(map,v){return L==='ar'?(map[v]||v):v}
function money(n,purpose){return num(n)+' '+(L==='ar'?'ج.م':'EGP')+(purpose==='Rent'?(L==='ar'?'/شهر':'/month'):'')}
function setLang(l){L=l;S.set('lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';render()}

function listings(){let l=S.get('listings',null);if(!l||!l.length||l[0].titleAr===undefined){l=JSON.parse(JSON.stringify(LISTINGS));S.set('listings',l)}return l}
function saveL(l){S.set('listings',l)}
function enquiries(){let e=S.get('enq',null);if(!e){e=JSON.parse(JSON.stringify(ENQUIRIES));S.set('enq',e)}return e}
function saveE(e){S.set('enq',e)}
function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),1700)}

/* deterministic placeholder photography: geometric architectural art, labelled as sample */
function photo(l,i){
  const seed=(l.ref.charCodeAt(4)||3)+(i*7);
  const tones=[['#E9E3D6','#C9BFA9','#8E9B86'],['#E4E7E0','#B9C4B4','#7C8C7A'],['#EFE7DC','#D8C4A8','#9C7F55']][seed%3];
  const kind=seed%3;
  const sky=tones[0],wall=tones[1],dark=tones[2];
  if(kind===0) return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice"><rect width="400" height="250" fill="${sky}"/><rect x="0" y="150" width="400" height="100" fill="${wall}"/><g fill="${dark}" opacity=".85"><rect x="40" y="60" width="90" height="90"/><rect x="150" y="40" width="70" height="110"/><rect x="240" y="80" width="120" height="70"/></g><g fill="${sky}"><rect x="52" y="72" width="16" height="20"/><rect x="76" y="72" width="16" height="20"/><rect x="100" y="72" width="16" height="20"/><rect x="160" y="54" width="18" height="24"/><rect x="188" y="54" width="18" height="24"/><rect x="252" y="92" width="22" height="20"/><rect x="286" y="92" width="22" height="20"/><rect x="320" y="92" width="22" height="20"/></g></svg>`;
  if(kind===1) return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice"><rect width="400" height="250" fill="${sky}"/><rect x="30" y="30" width="340" height="190" fill="${wall}" rx="6"/><g fill="${dark}" opacity=".8"><rect x="60" y="70" width="120" height="70" rx="4"/><rect x="220" y="70" width="120" height="70" rx="4"/></g><g fill="${sky}"><rect x="72" y="82" width="96" height="46" rx="3"/><rect x="232" y="82" width="96" height="46" rx="3"/></g><rect x="60" y="160" width="280" height="14" rx="7" fill="${dark}" opacity=".55"/><circle cx="330" cy="190" r="16" fill="${dark}" opacity=".35"/></svg>`;
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice"><rect width="400" height="250" fill="${sky}"/><path d="M0 190 L140 90 L280 190 Z" fill="${wall}"/><path d="M140 190 L260 110 L400 190 Z" fill="${dark}" opacity=".55"/><rect y="190" width="400" height="60" fill="${wall}"/><g fill="${dark}" opacity=".3"><rect x="40" y="205" width="60" height="30" rx="4"/><rect x="120" y="205" width="90" height="30" rx="4"/></g><circle cx="320" cy="60" r="22" fill="${dark}" opacity=".25"/></svg>`;
}

const TYPES=['Apartment','Duplex','Studio','Penthouse','Villa','Office','Chalet'];
const CITIES=['Cairo','New Cairo','Sheikh Zayed','6th of October','New Capital','Ain Sokhna'];
let filters={purpose:'Any',type:'Any',city:'Any',beds:'Any',max:''};

function header(active){
  return `<header class="hdr"><div class="hdr__in">
    <a class="logo" href="#/search"><svg viewBox="0 0 64 64"><path d="M10 54V26L32 10l22 16v28" fill="none" stroke="#1F4D3A" stroke-width="6"/><rect x="26" y="38" width="12" height="16" fill="#B08A4A"/></svg>ESTATE</a>
    <nav class="nav"><a href="#/search" class="${active==='search'?'on':''}">${t('navSearch')}</a><a href="#/portal" class="${active==='portal'?'on':''}">${t('navPortal')}</a></nav>
    <div class="sp"></div>
    <button class="lang" id="langBtn">${t('langBtn')}</button>
    <a class="btn btn--ghost btn--sm" href="#/portal">${num(enquiries().filter(e=>e.status==='open').length)} ${t('enquiries')}</a>
  </div></header>`;
}
function filterBar(){
  const opt=(v,label)=>`<option value="${v}" ${filters.purpose===v?'selected':''}>${label}</option>`;
  return `<div class="filters">
    <div class="f"><label>${t('fPurpose')}</label><select id="fPurpose">${['Any','Sale','Rent'].map(v=>`<option value="${v}" ${filters.purpose===v?'selected':''}>${v==='Any'?t('any'):lbl(PURPOSE_AR,v)}</option>`).join('')}</select></div>
    <div class="f"><label>${t('fType')}</label><select id="fType">${['Any',...TYPES].map(v=>`<option value="${v}" ${filters.type===v?'selected':''}>${v==='Any'?t('any'):lbl(TYPE_AR,v)}</option>`).join('')}</select></div>
    <div class="f"><label>${t('fCity')}</label><select id="fCity">${['Any',...CITIES].map(v=>`<option value="${v}" ${filters.city===v?'selected':''}>${v==='Any'?t('any'):lbl(CITY_AR,v)}</option>`).join('')}</select></div>
    <div class="f"><label>${t('fBeds')}</label><select id="fBeds">${['Any','1','2','3','4','5'].map(v=>`<option value="${v}" ${filters.beds===v?'selected':''}>${v==='Any'?t('any'):num(v)}</option>`).join('')}</select></div>
    <div class="f"><label>${t('fMax')}</label><input id="fMax" inputmode="numeric" placeholder="${t('any')}" value="${filters.max}"></div>
    <button class="btn btn--ghost btn--sm" id="reset">${t('fReset')}</button>
  </div>`;
}
function matches(l){
  if(filters.purpose!=='Any'&&l.purpose!==filters.purpose)return false;
  if(filters.type!=='Any'&&l.type!==filters.type)return false;
  if(filters.city!=='Any'&&l.city!==filters.city)return false;
  if(filters.beds!=='Any'&&l.beds<parseInt(filters.beds,10))return false;
  if(filters.max&&l.price>parseInt(filters.max,10))return false;
  return true;
}
function search(){
  const list=listings().filter(matches);
  return `${header('search')}<div class="wrap">
    <div class="hero"><h1>${t('heroT')}</h1><p>${t('heroS')}</p></div>
    ${filterBar()}
    <div class="results" id="results">${list.length?list.map(l=>`
      <a class="lcard" href="#/listing/${l.id}">
        <div class="lcard__media">${photo(l,0)}<span class="lcard__badge">${lbl(STATUS_AR,f(l,'status'))}</span></div>
        <div class="lcard__body">
          <span class="price">${money(l.price,l.purpose)}</span>
          <h3>${f(l,'title')}</h3>
          <span class="meta">${f(l,'district')}, ${f(l,'city')} · ${num(l.area)} م² · ${l.ref}</span>
          <div class="facts">${l.beds?`<span>${num(l.beds)} ${t('beds')}</span>`:''}<span>${num(l.baths)} ${t('baths')}</span><span>${lbl(TYPE_AR,l.type)}</span><span>${lbl(PURPOSE_AR,l.purpose)}</span></div>
        </div></a>`).join(''):`<div class="empty">${t('empty')}</div>`}
    </div>
    <div class="ftr">${t('ftr',num(list.length),num(listings().length))}</div>
  </div>`;
}
function listing(id){
  const l=listings().find(x=>x.id===id);
  if(!l)return `${header('search')}<div class="wrap"><div class="empty">${t('notFound')}</div></div>`;
  return `${header('search')}<div class="wrap">
    <div class="detail">
      <div>
        <div class="gmain" id="gmain">${photo(l,0)}</div>
        <div class="gthumbs" style="margin-top:8px">${[0,1,2].map(i=>`<button class="${i===0?'on':''}" data-photo="${i}">${photo(l,i)}</button>`).join('')}</div>
        <div class="panel" style="margin-top:14px">
          <h2 style="font-size:19px">${f(l,'title')}</h2>
          <div class="meta" style="margin-top:4px">${f(l,'district')}, ${f(l,'city')} · ${t('ref')} ${l.ref} · ${t('listedBy')} ${f(l,'agent')}</div>
          <div class="kv">
            <div><span>${t('price')}</span><b>${money(l.price,l.purpose)}</b></div>
            <div><span>${t('status')}</span><b>${lbl(STATUS_AR,f(l,'status'))}</b></div>
            <div><span>${t('type')}</span><b>${lbl(TYPE_AR,l.type)}</b></div>
            <div><span>${t('purpose')}</span><b>${lbl(PURPOSE_AR,l.purpose)}</b></div>
            <div><span>${t('bedrooms')}</span><b>${l.beds?num(l.beds):'—'}</b></div>
            <div><span>${t('bathrooms')}</span><b>${num(l.baths)}</b></div>
            <div><span>${t('area')}</span><b>${num(l.area)} م²</b></div>
            <div><span>${t('age')}</span><b>${f(l,'age')}</b></div>
            <div><span>${t('floor')}</span><b>${f(l,'floor')}</b></div>
          </div>
          <p style="color:var(--ink-2)">${f(l,'desc')}</p>
          <h3 style="font-size:14px;margin:16px 0 8px">${t('features')}</h3>
          <div class="facts">${(L==='ar'&&l.featuresAr?l.featuresAr:l.features).map(x=>`<span>${x}</span>`).join('')}</div>
        </div>
      </div>
      <div>
        <div class="panel">
          <h3 style="font-size:15px">${t('enquireT')}</h3>
          <p class="meta" style="margin:6px 0 12px">${t('enquireS',f(l,'agent'))}</p>
          <div class="field"><label>${t('name')}</label><input id="eName"></div>
          <div class="field"><label>${t('phone')}</label><input id="ePhone" inputmode="tel" placeholder="01xxxxxxxxx"></div>
          <div class="field"><label>${t('message')}</label><textarea id="eNote" rows="3"></textarea></div>
          <button class="btn btn--primary" id="send" style="width:100%">${t('sendEnq')}</button>
        </div>
        <div class="panel" style="margin-top:14px">
          <h3 style="font-size:14px">${t('agent')}</h3>
          <p style="margin-top:6px">${f(l,'agent')}<br><span class="meta">${t('desk')}</span></p>
        </div>
      </div>
    </div></div>`;
}
let portalTab='listings';
function portal(){
  const ls=listings();const es=enquiries();
  const listingRows=`<table><thead><tr><th>${t('thRef')}</th><th>${t('thProp')}</th><th>${t('thCity')}</th><th>${t('thPrice')}</th><th>${t('thStatus')}</th><th>${t('thAgent')}</th><th></th></tr></thead>
    <tbody>${ls.map(l=>`<tr><td class="mono">${l.ref}</td><td><b style="color:var(--ink)">${f(l,'title')}</b><div class="meta">${lbl(TYPE_AR,l.type)} · ${num(l.area)} م²</div></td>
      <td>${f(l,'city')}</td><td class="mono">${money(l.price,l.purpose)}</td>
      <td><span class="pill pill--${l.status.replace(' ','')}">${lbl(STATUS_AR,f(l,'status'))}</span></td><td>${f(l,'agent')}</td>
      <td><button class="mini" data-status="${l.id}">${t('changeStatus')}</button> <button class="mini" data-price="${l.id}">${t('priceBtn')}</button></td></tr>`).join('')}</tbody></table>`;
  const enqRows=es.length?es.map(e=>`<div style="padding:12px 0;border-bottom:1px solid var(--line)">
      <b style="color:var(--ink)">${f(e,'name')}</b> <span class="meta">· ${e.listing} · ${e.phone} · ${f(e,'when')}</span>
      <p style="margin-top:4px;font-size:13px">${f(e,'note')||'—'}</p>
      ${e.status==='open'?`<button class="mini" style="margin-top:6px" data-enq="${e.id}">${t('markHandled')}</button>`:`<span class="pill pill--Sold" style="margin-top:6px;display:inline-block">${t('handled')}</span>`}
    </div>`).join(''):`<div class="empty">${t('noEnq')}</div>`;
  return `${header('portal')}<div class="wrap">
    <div class="hero"><h1>${t('portalT')}</h1><p>${t('portalS')}</p></div>
    <div class="tabs"><button class="tab ${portalTab==='listings'?'on':''}" data-tab="listings">${t('tabListings')} (${num(ls.length)})</button>
      <button class="tab ${portalTab==='enq'?'on':''}" data-tab="enq">${t('tabEnq')} (${num(es.filter(e=>e.status==='open').length)} ${t('openWord')})</button>
      <button class="tab ${portalTab==='add'?'on':''}" data-tab="add">${t('tabAdd')}</button></div>
    ${portalTab==='listings'?`<div class="panel" style="padding:6px 8px 8px;overflow-x:auto">${listingRows}</div>`:''}
    ${portalTab==='enq'?`<div class="panel">${enqRows}</div>`:''}
    ${portalTab==='add'?`<div class="panel" style="max-width:560px">
      <div class="field"><label>${t('addT')}</label><input id="nTitle" placeholder="${L==='ar'?'شقة ٣ غرف — المعادي':'3-bedroom apartment, Maadi'}"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="field"><label>${t('addType')}</label><select id="nType">${TYPES.map(v=>`<option value="${v}">${lbl(TYPE_AR,v)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('addPurpose')}</label><select id="nPurpose">${['Sale','Rent'].map(v=>`<option value="${v}">${lbl(PURPOSE_AR,v)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('addCity')}</label><select id="nCity">${CITIES.map(v=>`<option value="${v}">${lbl(CITY_AR,v)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('addDistrict')}</label><input id="nDistrict" placeholder="${L==='ar'?'المعادي':'Maadi'}"></div>
        <div class="field"><label>${t('addPrice')}</label><input id="nPrice" inputmode="numeric" placeholder="4500000"></div>
        <div class="field"><label>${t('addArea')}</label><input id="nArea" inputmode="numeric" placeholder="150"></div>
        <div class="field"><label>${t('addBeds')}</label><input id="nBeds" inputmode="numeric" value="2"></div>
        <div class="field"><label>${t('addBaths')}</label><input id="nBaths" inputmode="numeric" value="2"></div>
      </div>
      <div class="field"><label>${t('addDesc')}</label><textarea id="nDesc" rows="3"></textarea></div>
      <button class="btn btn--primary" id="addL">${t('addBtn')}</button>
    </div>`:''}
  </div>`;
}
function render(){
  const h=(location.hash||'#/search').replace('#/','');
  const parts=h.split('/');
  let body='';
  if(parts[0]==='listing')body=listing(parts[1]);
  else if(parts[0]==='portal')body=portal();
  else body=search();
  $('#app').innerHTML=`<div class="demo"><b>ESTATE</b> · ${t('bar')}</div>${body}<div class="toast" id="toast"></div>`;

  if($('#langBtn'))$('#langBtn').onclick=()=>setLang(L==='ar'?'en':'ar');
  const on=(id,ev,fn)=>{const el=$(id);if(el)el[ev]=fn};
  on('#fPurpose','onchange',e=>{filters.purpose=e.target.value;render()});
  on('#fType','onchange',e=>{filters.type=e.target.value;render()});
  on('#fCity','onchange',e=>{filters.city=e.target.value;render()});
  on('#fBeds','onchange',e=>{filters.beds=e.target.value;render()});
  on('#fMax','onchange',e=>{filters.max=e.target.value;render()});
  on('#reset','onclick',()=>{filters={purpose:'Any',type:'Any',city:'Any',beds:'Any',max:''};render()});
  $$('[data-photo]').forEach(b=>b.onclick=()=>{
    const l=listings().find(x=>x.id===(location.hash.split('/')[2]));
    $('#gmain').innerHTML=photo(l,parseInt(b.dataset.photo,10));
    $$('[data-photo]').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
  on('#send','onclick',()=>{
    const name=$('#eName').value.trim(),phone=$('#ePhone').value.trim(),note=$('#eNote').value.trim();
    if(!name||!phone){toast(t('needNamePhone'));return}
    const id=location.hash.split('/')[2];const l=listings().find(x=>x.id===id);
    const e=enquiries();e.unshift({id:'e'+Date.now(),listing:l.ref,name,nameAr:name,phone,when:'just now',whenAr:t('justNow'),note,noteAr:note,status:'open'});saveE(e);
    toast(t('enqSent',f(l,'agent')));$('#eName').value='';$('#ePhone').value='';$('#eNote').value=''});
  $$('[data-tab]').forEach(b=>b.onclick=()=>{portalTab=b.dataset.tab;render()});
  $$('[data-status]').forEach(b=>b.onclick=()=>{
    const ls=listings();const l=ls.find(x=>x.id===b.dataset.status);
    const next={Available:'Under offer','Under offer':'Sold',Sold:'Available'}[l.status]||'Available';
    l.status=next;saveL(ls);toast(t('statusLbl')+' '+lbl(STATUS_AR,next));render()});
  $$('[data-price]').forEach(b=>b.onclick=()=>{
    const ls=listings();const l=ls.find(x=>x.id===b.dataset.price);
    const v=prompt(t('newPrice'),l.price);if(!v)return;
    l.price=parseInt(v,10)||l.price;saveL(ls);toast(t('priceUpdated'));render()});
  $$('[data-enq]').forEach(b=>b.onclick=()=>{
    const es=enquiries();const e=es.find(x=>x.id===b.dataset.enq);e.status='handled';saveE(es);render()});
  on('#addL','onclick',()=>{
    const ls=listings();
    const ti=$('#nTitle').value.trim(),p=parseInt($('#nPrice').value,10),a=parseInt($('#nArea').value,10);
    if(!ti||!p||!a){toast(t('needAdd'));return}
    ls.unshift({id:'p'+Date.now(),ref:'EST-'+(1050+ls.length),title:ti,titleAr:ti,type:$('#nType').value,purpose:$('#nPurpose').value,
      price:p,beds:parseInt($('#nBeds').value,10)||0,baths:parseInt($('#nBaths').value,10)||1,area:a,city:$('#nCity').value,
      district:$('#nDistrict').value||$('#nCity').value,status:'Available',agent:'Kareem',agentAr:'كريم',
      features:[t('addedFeature')],featuresAr:[t('addedFeature')],age:'—',ageAr:'—',floor:'—',floorAr:'—',
      desc:$('#nDesc').value||t('addedDesc'),descAr:$('#nDesc').value||t('addedDesc'),photos:1});
    saveL(ls);toast(t('listingAdded'));portalTab='listings';render()});
}
document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
window.addEventListener('hashchange',render);
render();
