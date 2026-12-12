/* ESTATE demo: listings as records, search over their fields, agent portal. Sample data. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get(k,d){try{const v=localStorage.getItem('estate.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('estate.'+k,JSON.stringify(v))}catch(e){}}};
function listings(){let l=S.get('listings',null);if(!l){l=JSON.parse(JSON.stringify(LISTINGS));S.set('listings',l)}return l}
function saveL(l){S.set('listings',l)}
function enquiries(){let e=S.get('enq',null);if(!e){e=JSON.parse(JSON.stringify(ENQUIRIES));S.set('enq',e)}return e}
function saveE(e){S.set('enq',e)}
function money(n,unit){return Number(n).toLocaleString('en-US')+' EGP'+(unit==='Rent'?'/month':'')}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),1700)}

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
    <nav class="nav"><a href="#/search" class="${active==='search'?'on':''}">Search</a><a href="#/portal" class="${active==='portal'?'on':''}">Agent portal</a></nav>
    <div class="sp"></div>
    <a class="btn btn--ghost btn--sm" href="#/portal">${enquiries().filter(e=>e.status==='open').length} enquiries</a>
  </div></header>`;
}
function filterBar(){
  return `<div class="filters">
    <div class="f"><label>Purpose</label><select id="fPurpose">${['Any','Sale','Rent'].map(v=>`<option ${filters.purpose===v?'selected':''}>${v}</option>`).join('')}</select></div>
    <div class="f"><label>Type</label><select id="fType">${['Any',...TYPES].map(v=>`<option ${filters.type===v?'selected':''}>${v}</option>`).join('')}</select></div>
    <div class="f"><label>City</label><select id="fCity">${['Any',...CITIES].map(v=>`<option ${filters.city===v?'selected':''}>${v}</option>`).join('')}</select></div>
    <div class="f"><label>Min bedrooms</label><select id="fBeds">${['Any','1','2','3','4','5'].map(v=>`<option ${filters.beds===v?'selected':''}>${v}</option>`).join('')}</select></div>
    <div class="f"><label>Max price (EGP)</label><input id="fMax" inputmode="numeric" placeholder="Any" value="${filters.max}"></div>
    <button class="btn btn--ghost btn--sm" id="reset">Reset</button>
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
    <div class="hero"><h1>Property, described properly.</h1>
      <p>Every listing here is a record with its own fields, status and agent. Filters run on those fields, so a filter can only offer what the data actually holds. Sample listings.</p></div>
    ${filterBar()}
    <div class="results" id="results">${list.length?list.map(l=>`
      <a class="lcard" href="#/listing/${l.id}">
        <div class="lcard__media">${photo(l,0)}<span class="lcard__badge">${l.status}</span></div>
        <div class="lcard__body">
          <span class="price">${money(l.price,l.purpose)}</span>
          <h3>${l.title}</h3>
          <span class="meta">${l.district}, ${l.city} · ${l.area} m² · ${l.ref}</span>
          <div class="facts">${l.beds?`<span>${l.beds} beds</span>`:''}<span>${l.baths} baths</span><span>${l.type}</span><span>${l.purpose}</span></div>
        </div></a>`).join(''):'<div class="empty">No listings match those filters.</div>'}
    </div>
    <div class="ftr">${list.length} of ${listings().length} listings shown · ESTATE demo, sample data, no real properties.</div>
  </div>`;
}
function listing(id){
  const l=listings().find(x=>x.id===id);
  if(!l)return `${header('search')}<div class="wrap"><div class="empty">Listing not found.</div></div>`;
  return `${header('search')}<div class="wrap">
    <div class="detail">
      <div>
        <div class="gmain" id="gmain">${photo(l,0)}</div>
        <div class="gthumbs" style="margin-top:8px">${[0,1,2].map(i=>`<button class="${i===0?'on':''}" data-photo="${i}">${photo(l,i)}</button>`).join('')}</div>
        <div class="panel" style="margin-top:14px">
          <h2 style="font-size:19px">${l.title}</h2>
          <div class="meta" style="margin-top:4px">${l.district}, ${l.city} · ref ${l.ref} · listed by ${l.agent}</div>
          <div class="kv">
            <div><span>Price</span><b>${money(l.price,l.purpose)}</b></div>
            <div><span>Status</span><b>${l.status}</b></div>
            <div><span>Type</span><b>${l.type}</b></div>
            <div><span>Purpose</span><b>${l.purpose}</b></div>
            <div><span>Bedrooms</span><b>${l.beds||'—'}</b></div>
            <div><span>Bathrooms</span><b>${l.baths}</b></div>
            <div><span>Area</span><b>${l.area} m²</b></div>
            <div><span>Age</span><b>${l.age}</b></div>
            <div><span>Floor</span><b>${l.floor}</b></div>
          </div>
          <p style="color:var(--ink-2)">${l.desc}</p>
          <h3 style="font-size:14px;margin:16px 0 8px">Features</h3>
          <div class="facts">${l.features.map(f=>`<span>${f}</span>`).join('')}</div>
        </div>
      </div>
      <div>
        <div class="panel">
          <h3 style="font-size:15px">Enquire about this property</h3>
          <p class="meta" style="margin:6px 0 12px">Goes to ${l.agent} and lands in the portal inbox.</p>
          <div class="field"><label>Name</label><input id="eName"></div>
          <div class="field"><label>Phone</label><input id="ePhone" inputmode="tel" placeholder="01xxxxxxxxx"></div>
          <div class="field"><label>Message</label><textarea id="eNote" rows="3"></textarea></div>
          <button class="btn btn--primary" id="send" style="width:100%">Send enquiry</button>
        </div>
        <div class="panel" style="margin-top:14px">
          <h3 style="font-size:14px">Agent</h3>
          <p style="margin-top:6px">${l.agent}<br><span class="meta">Listings desk · 9am–6pm</span></p>
        </div>
      </div>
    </div></div>`;
}
let portalTab='listings';
function portal(){
  const ls=listings();const es=enquiries();
  const listingRows=`<table><thead><tr><th>Ref</th><th>Property</th><th>City</th><th>Price</th><th>Status</th><th>Agent</th><th></th></tr></thead>
    <tbody>${ls.map(l=>`<tr><td class="mono">${l.ref}</td><td><b style="color:var(--ink)">${l.title}</b><div class="meta">${l.type} · ${l.area} m²</div></td>
      <td>${l.city}</td><td class="mono">${money(l.price,l.purpose)}</td>
      <td><span class="pill pill--${l.status.replace(' ','')}">${l.status}</span></td><td>${l.agent}</td>
      <td><button class="mini" data-status="${l.id}">Change status</button> <button class="mini" data-price="${l.id}">Price</button></td></tr>`).join('')}</tbody></table>`;
  const enqRows=es.length?es.map(e=>`<div style="padding:12px 0;border-bottom:1px solid var(--line)">
      <b style="color:var(--ink)">${e.name}</b> <span class="meta">· ${e.listing} · ${e.phone} · ${e.when}</span>
      <p style="margin-top:4px;font-size:13px">${e.note||'—'}</p>
      ${e.status==='open'?`<button class="mini" style="margin-top:6px" data-enq="${e.id}">Mark handled</button>`:'<span class="pill pill--Sold" style="margin-top:6px;display:inline-block">handled</span>'}
    </div>`).join(''):'<div class="empty">No enquiries yet. Send one from a listing page.</div>';
  return `${header('portal')}<div class="wrap">
    <div class="hero"><h1>Agent portal</h1><p>Listings are edited here, and search reads the same records, so a price or a status cannot go stale on one side.</p></div>
    <div class="tabs"><button class="tab ${portalTab==='listings'?'on':''}" data-tab="listings">Listings (${ls.length})</button>
      <button class="tab ${portalTab==='enq'?'on':''}" data-tab="enq">Enquiries (${es.filter(e=>e.status==='open').length} open)</button>
      <button class="tab ${portalTab==='add'?'on':''}" data-tab="add">Add listing</button></div>
    ${portalTab==='listings'?`<div class="panel" style="padding:6px 8px 8px;overflow-x:auto">${listingRows}</div>`:''}
    ${portalTab==='enq'?`<div class="panel">${enqRows}</div>`:''}
    ${portalTab==='add'?`<div class="panel" style="max-width:560px">
      <div class="field"><label>Title</label><input id="nTitle" placeholder="3-bedroom apartment, Maadi"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="field"><label>Type</label><select id="nType">${TYPES.map(t=>`<option>${t}</option>`).join('')}</select></div>
        <div class="field"><label>Purpose</label><select id="nPurpose"><option>Sale</option><option>Rent</option></select></div>
        <div class="field"><label>City</label><select id="nCity">${CITIES.map(c=>`<option>${c}</option>`).join('')}</select></div>
        <div class="field"><label>District</label><input id="nDistrict" placeholder="Maadi"></div>
        <div class="field"><label>Price (EGP)</label><input id="nPrice" inputmode="numeric" placeholder="4500000"></div>
        <div class="field"><label>Area (m²)</label><input id="nArea" inputmode="numeric" placeholder="150"></div>
        <div class="field"><label>Bedrooms</label><input id="nBeds" inputmode="numeric" value="2"></div>
        <div class="field"><label>Bathrooms</label><input id="nBaths" inputmode="numeric" value="2"></div>
      </div>
      <div class="field"><label>Description</label><textarea id="nDesc" rows="3"></textarea></div>
      <button class="btn btn--primary" id="addL">Add to listings</button>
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
  $('#app').innerHTML=`<div class="demo"><b>ESTATE</b> · Working demo · sample listings, no real properties. Data stays in this browser.</div>${body}<div class="toast" id="toast"></div>`;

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
    if(!name||!phone){toast('Name and phone are required');return}
    const id=location.hash.split('/')[2];const l=listings().find(x=>x.id===id);
    const e=enquiries();e.unshift({id:'e'+Date.now(),listing:l.ref,name,phone,when:'just now',note,status:'open'});saveE(e);
    toast('Enquiry sent to '+l.agent);$('#eName').value='';$('#ePhone').value='';$('#eNote').value=''});
  $$('[data-tab]').forEach(b=>b.onclick=()=>{portalTab=b.dataset.tab;render()});
  $$('[data-status]').forEach(b=>b.onclick=()=>{
    const ls=listings();const l=ls.find(x=>x.id===b.dataset.status);
    const next={Available:'Under offer','Under offer':'Sold',Sold:'Available'}[l.status]||'Available';
    l.status=next;saveL(ls);toast('Status: '+next);render()});
  $$('[data-price]').forEach(b=>b.onclick=()=>{
    const ls=listings();const l=ls.find(x=>x.id===b.dataset.price);
    const v=prompt('New price (EGP)',l.price);if(!v)return;
    l.price=parseInt(v,10)||l.price;saveL(ls);toast('Price updated');render()});
  $$('[data-enq]').forEach(b=>b.onclick=()=>{
    const es=enquiries();const e=es.find(x=>x.id===b.dataset.enq);e.status='handled';saveE(es);render()});
  on('#addL','onclick',()=>{
    const ls=listings();
    const t=$('#nTitle').value.trim(),p=parseInt($('#nPrice').value,10),a=parseInt($('#nArea').value,10);
    if(!t||!p||!a){toast('Title, price and area are required');return}
    ls.unshift({id:'p'+Date.now(),ref:'EST-'+(1050+ls.length),title:t,type:$('#nType').value,purpose:$('#nPurpose').value,
      price:p,beds:parseInt($('#nBeds').value,10)||0,baths:parseInt($('#nBaths').value,10)||1,area:a,city:$('#nCity').value,
      district:$('#nDistrict').value||$('#nCity').value,status:'Available',agent:'Kareem',
      features:['Added in the portal'],age:'—',floor:'—',desc:$('#nDesc').value||'Added from the agent portal in this demo.',photos:1});
    saveL(ls);toast('Listing added');portalTab='listings';render()});
}
window.addEventListener('hashchange',render);
render();
