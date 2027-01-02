import assert from 'node:assert/strict';
import { parseContacts, contactTarget, applyContacts, refreshContacts } from '../src/content/contact-browser.mjs';

const item = (key, channel, value) => ({key, institution: key.startsWith('coe-') ? 'college-of-education' : 'group', channel, label: key, value});
const initial = {version:1, ready:true, retiredKeys:[], items:[
  item('group-general','phone','+919000000001'), item('group-admissions','phone','+919000000002'),
  item('group-transport','phone','+919000000003'), item('coe-email','email','first@example.test'),
  item('coe-admin-email','email','admin@example.test'),
  item('group-management','phone','+919000000004'),
]};
const revised = { ...initial, items: initial.items.map(r=>r.key==='group-general'?{...r,value:'+919000000005'}:r.key==='coe-email'?{...r,value:'second@example.test'}:r) };
const withdrawn = { ...revised, retiredKeys:['group-general','coe-email'], items: revised.items.filter(r=>!['group-general','coe-email'].includes(r.key)) };
assert.equal(parseContacts({...initial,ready:false}),null);
assert.equal(parseContacts({...initial,items:[...initial.items,initial.items[0]]}),null);
assert.equal(parseContacts({...initial,items:[{...initial.items[0],value:'javascript:alert(1)'}]}),null);
assert.equal(parseContacts(initial).has('group-management'),false);
assert.equal(contactTarget(parseContacts(initial),'group-admissions','phone').href,'tel:+919000000002');
assert.equal(contactTarget(parseContacts(initial),'group-transport','phone').href,'tel:+919000000003');
assert.equal(contactTarget(parseContacts(initial),'group-general','phone').display,'+91 90000 00001');
const draft='Synthetic enquiry & Café';
assert.equal(new URL(contactTarget(parseContacts(initial),'group-whatsapp','whatsapp',draft).href).searchParams.get('text'),draft);
assert.equal(contactTarget(parseContacts(initial),'coe-email','email').href,'mailto:first@example.test');

const link = (key,kind,prefix,wa=false) => ({
  dataset:{contactKey:key,contactKind:kind,contactPrefix:prefix},
  attrs:new Map(), hidden:true, textContent:'',
  hasAttribute(k){return k==='data-wa-link'&&wa;}, getAttribute(k){return this.attrs.get(k)},
  removeAttribute(k){this.attrs.delete(k)},setAttribute(k,v){this.attrs.set(k,v)},
});
const general=link('group-general','phone','General: ');
const adm=link('coe-admissions','phone','Admissions: ');
const email=link('coe-email','email','');
const wa=link('group-whatsapp','whatsapp',undefined,true);
const dedicated=link('coe-admissions','phone',''); dedicated.dataset.contactExact='true';
const central=link('group-admissions','phone','');
const placement=link('coe-placement-email','email','');
const optionalOffice=link('coe-office','phone','');
const form={dataset:{},hidden:true},status={hidden:false};
const root={querySelectorAll(sel){return sel==='[data-contact-form]'?[form]:sel==='[data-contact-form-status]'?[status]:sel==='[data-contact-row]'?[]:[general,adm,email,wa,dedicated,central,placement,optionalOffice]}};
const cache=new Map(),storage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)};
const endpoint='https://example.test/api/v1/contacts';
const options={endpoint,root,storage};
const req=payload=>async ()=>new Response(JSON.stringify(payload));
const outage=async()=>{throw Error('fixture outage')};
await refreshContacts({...options,request:outage});
assert(general.hidden&&email.hidden&&form.hidden);
await refreshContacts({...options,request:req(initial)});
assert.equal(general.attrs.get('href'),'tel:+919000000001');
assert.equal(adm.attrs.get('href'),'tel:+919000000002');
assert.equal(form.dataset.whatsapp,'919000000001');assert(!form.hidden&&status.hidden);
wa.attrs.set('href','https://wa.me/919000000001?text='+encodeURIComponent(draft));
await refreshContacts({...options,request:req(revised)});
assert.equal(general.attrs.get('href'),'tel:+919000000005');
assert.equal(email.textContent,'second@example.test');
assert.equal(new URL(wa.attrs.get('href')).pathname,'/919000000005');
assert.equal(new URL(wa.attrs.get('href')).searchParams.get('text'),draft);
assert.equal(form.dataset.whatsapp,'919000000005');
await refreshContacts({...options,request:outage});
assert.equal(general.attrs.get('href'),'tel:+919000000005');
await refreshContacts({...options,request:req(withdrawn)});
assert(general.hidden&&email.hidden&&wa.hidden&&form.hidden&&!status.hidden);
assert.equal(general.attrs.get('href'),undefined); assert.equal(form.dataset.whatsapp,undefined);
await refreshContacts({...options,request:outage});
assert(general.hidden&&email.hidden&&wa.hidden&&form.hidden);
assert.equal(adm.attrs.get('href'),'tel:+919000000002');
await refreshContacts({...options,request:req({...initial,ready:false})});
assert(general.hidden&&form.hidden);
await refreshContacts({...options,request:req({version:1,ready:true,retiredKeys:[],items:[]})});
assert(adm.hidden);
await refreshContacts({...options,request:outage});
assert(adm.hidden);
await refreshContacts({...options,request:req(initial)});
const failingStorage={getItem:k=>cache.get(k),removeItem:k=>cache.delete(k),setItem(){throw Error('fixture quota')}};
await refreshContacts({...options, storage:failingStorage,request:req(withdrawn)});
assert.equal(cache.size,0);
await refreshContacts({...options,storage:failingStorage,request:outage});
assert(general.hidden&&email.hidden&&form.hidden);
// Optional institute routing: absent virgin role may use a labelled shared
// admissions fallback; exact directory rows remain hidden until assigned.
await refreshContacts({...options,request:req(initial)});
assert.equal(adm.attrs.get('href'),'tel:+919000000002');
assert(dedicated.hidden&&placement.hidden&&optionalOffice.hidden);
const assigned={...initial,items:[...initial.items,
  item('coe-admissions','phone','+919000000010'),
  item('coe-office','phone','+919000000012'),
  item('coe-placement-email','email','placement@example.test'),
  item('group-whatsapp','phone','+919000000011'),
]};
await refreshContacts({...options,request:req(assigned)});
assert.equal(dedicated.attrs.get('href'),'tel:+919000000010');
assert.equal(adm.attrs.get('href'),'tel:+919000000010');
assert.equal(central.attrs.get('href'),'tel:+919000000002');
assert.equal(optionalOffice.attrs.get('href'),'tel:+919000000012');
assert.equal(placement.attrs.get('href'),'mailto:placement@example.test');
assert.equal(new URL(wa.attrs.get('href')).pathname,'/919000000011');
assert.equal(form.dataset.whatsapp,'919000000011');
const retired={...initial,retiredKeys:['coe-admissions','group-whatsapp','coe-placement-email','coe-office']};
await refreshContacts({...options,request:req(retired)});
assert(adm.hidden&&dedicated.hidden&&wa.hidden&&form.hidden&&placement.hidden&&optionalOffice.hidden);
assert.equal(central.attrs.get('href'),'tel:+919000000002');
assert.equal(general.attrs.get('href'),'tel:+919000000001');
await refreshContacts({...options,request:outage});
assert(adm.hidden&&wa.hidden&&form.hidden);
assert.equal(parseContacts({...assigned,retiredKeys:['coe-admissions']}),null);
assert.equal(parseContacts({...assigned,retiredKeys:undefined}),null);
await refreshContacts({...options,request:req(assigned)});
assert(!adm.hidden&&!wa.hidden&&!form.hidden);
console.log('Contact directory: revised values, draft routing, withdrawal, cache, missing/malformed snapshots passed');
