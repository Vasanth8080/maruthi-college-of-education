// Synthetic, no-network smoke test of the actual Astro SSR routes.
// Run after npm ci from the repo root with `node tests/cms-runtime.mjs`.
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const PORT = Number(process.env.COE_TEST_PORT || 48731);
const API = PORT + 1;
const apiBase = 'http://127.0.0.1:' + API;
const base = 'http://127.0.0.1:' + PORT;
const main = { id: 'fixture-a', slug:'fixture-teacher-workshop', institution:'college-of-education', kind:'event', state:'published', verification:'VERIFIED', title:'Synthetic teaching workshop', summary:'A fictional test update.', body:['Synthetic body.'], publishedAt:'2026-12-30', updatedAt:'2026-12-30', images:[{src:apiBase+'/media/blank.png',alt:'Synthetic media'}], sources:[], approvedBy:'PRIVATE_APPROVER', reviewNote:'PRIVATE_REVIEW_NOTE' };
const oldSlug = 'coe-national-achievement-survey-2024';
const wrong = {...main,id:'fixture-b',slug:'wrong-institution',institution:'school',title:'WRONG INSTITUTION'};
const draft = {...main,id:'fixture-c',slug:'hidden-draft',title:'HIDDEN DRAFT',state:'draft'};
const head = {id:'fixture-p',institution:'college-of-education',state:'published',verification:'VERIFIED',name:'Synthetic Principal', role:'Principal'};
const trust = {id:'fixture-t', institution:'group', state:'published', verification:'VERIFIED',name:'Synthetic Trustee',role:'Chairman'};
const notice = {id:'fixture-n', slug:'fixture-circular',institution:'college-of-education',state:'published',verification:'VERIFIED',kind:'circular',title:'Synthetic circular', summary:'Fictional notice.',body:['Fictional notice body.'],publishedAt:'2026-12-30',updatedAt:'2026-12-30',attachments:[{src:apiBase+'/media/notice.pdf',name:'Circular PDF',mimeType:'application/pdf'}]};
const sharedEvent={...main,id:'shared-event',slug:'shared-event',institution:'group',distribution:'shared',title:'Shared event across all websites'};
const sharedNotice={...notice,id:'shared-notice',slug:'shared-notice',institution:'group',distribution:'shared',title:'Shared notice across all websites'};
let current = {...main}, outage = false, withdrawn = false;
const envelope = (items) => ({items,total:items.length,limit:100,offset:0});
const server = http.createServer((req,res) => {
  const u = new URL(req.url,apiBase);
  if (u.pathname.startsWith('/media/')) {
    if (u.pathname.endsWith('.png')) {
      res.writeHead(200,{'content-type':'image/png'});
      return res.end(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aS1kAAAAASUVORK5CYII=', 'base64'));
    }
    res.writeHead(200, {'content-type':'application/pdf'}); return res.end('%PDF-1.4\n% synthetic test only');
  }
  res.setHeader('content-type','application/json');
  const json = data => res.end(JSON.stringify(data));
  if (outage) {res.statusCode=503;return json({error:'PRIVATE_UPSTREAM_ERROR'});}
  switch(u.pathname) {
    case '/api/v1/articles':return json(envelope([...(withdrawn?[]:[current,...(u.searchParams.get('includeShared')==='1'?[sharedEvent]:[])]), wrong,draft]));
    case '/api/v1/articles/shared-event':if(!withdrawn)return json({item:sharedEvent});break;
    case '/api/v1/articles/group-only':return json({item:{...sharedEvent,slug:'group-only',distribution:'single'}});
    case '/api/v1/notices/shared-notice':if(!withdrawn)return json({item:sharedNotice});break;
    case '/api/v1/articles/'+main.slug:if(!withdrawn)return json({item:current});break;
    case '/api/v1/articles/'+wrong.slug:return json({item:wrong});
    case '/api/v1/articles/'+draft.slug:return json({item:draft});
    case '/api/v1/leadership':return json(envelope(u.searchParams.get('institution')==='group'?[trust]:[head]));
    case '/api/v1/notices':return json(envelope([notice,...(!withdrawn&&u.searchParams.get('includeShared')==='1'?[sharedNotice]:[])]));
    case '/api/v1/notices/'+notice.slug:return json({item:notice});
  }
  res.statusCode=404;json({error:'not found'});
});
await new Promise(resolve=>server.listen(API,'127.0.0.1',resolve));
let app;
async function start(configured) {
  const env = {...process.env, MARUTHI_CONTENT_API_URL:configured?apiBase:'', PUBLIC_SHOW_PENDING:'false', ASTRO_DEV_BACKGROUND:'0', NO_PROXY:'127.0.0.1,localhost'};
  app=spawn('./node_modules/.bin/astro',['dev','--ignore-lock','--host','127.0.0.1','--port',String(PORT)],{env,stdio:'pipe'});
  let logs='';app.stdout.on('data',b=>logs+=b);app.stderr.on('data',b=>logs+=b);
  for(let i=0;i<100;i++){if(app.exitCode!==null)break;try {await fetch(base+'/news/');return;}catch{await new Promise(r=>setTimeout(r,250));}}
  throw new Error('Astro did not start: '+logs);
}
async function stop(){if(app && app.exitCode===null){app.kill('SIGTERM');await new Promise(r=>app.once('exit',r));}app=null;}
async function get(path, code=200) {
  const response=await fetch(base+path,{redirect:'manual'});assert.equal(response.status,code,path);
  const body=await response.text();assert(!body.includes('PRIVATE_REVIEW_NOTE'));assert(!body.includes('PRIVATE_APPROVER'));assert(!body.includes('PRIVATE_UPSTREAM_ERROR'));return body;
}

async function browserChecks() {
  if (!process.env.COE_BROWSER_MODULE_ROOT) return;
  const require = createRequire(resolve(process.env.COE_BROWSER_MODULE_ROOT,'package.json'));
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ executablePath:process.env.COE_CHROMIUM_EXECUTABLE, headless:true, args:['--no-sandbox','--disable-dev-shm-usage'] });
  try {
    for (const width of [390,1440]) {
      const context = await browser.newContext({ viewport:{width,height:900} });
      const page = await context.newPage();
      const errors=[];page.on('pageerror',err=>errors.push(String(err)));
      for(const path of ['/','/news/','/news/'+main.slug+'/','/about/','/notices/'+notice.slug+'/']) {
        const r=await page.goto(base+path,{waitUntil:'domcontentloaded'});
        assert.equal(r.status(),200,path);
        assert(await page.getByRole('heading',{level:1}).isVisible(),path);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),'horizontal overflow '+path+' @'+width);
        const blue = await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--royal').trim());
        assert.equal(blue.toLowerCase(),'#235b83','Scholar blue');
        if(path.includes(main.slug)) assert(await page.getByText(main.title,{exact:true}).first().isVisible());
        if(process.env.COE_SCREENSHOT_DIR && (path==='/' || path==='/news/')) await page.screenshot({path:resolve(process.env.COE_SCREENSHOT_DIR,'coe-'+width+'-'+(path==='/'?'home':'news')+'.png'),fullPage:true});
      }
      await context.close();assert.deepEqual(errors,[]);
    }
    console.log('PASS: 10 actual Chromium desktop/mobile renders, headings, Scholar blue, no page errors/horizontal overflow.');
  } finally {await browser.close();}
}
try {
  await start(false);
  assert((await get('/news/')).includes('14 stories'));
  assert((await get('/news/'+oldSlug+'/')).includes('PARAKH Rashtriya Sarvekshan'));
  assert((await get('/sitemap-cms.xml')).includes(oldSlug));
  assert((await get('/about/')).includes('Trust governing body, as of 30 December 2026'));
  await get('/news/not-real/',404);
  await stop();
  await start(true);
  for(const path of ['/','/news/','/student-life/','/news/'+main.slug+'/']) {
    const html=await get(path);assert(html.includes(main.title),path);assert(!html.includes('WRONG INSTITUTION'));assert(!html.includes('HIDDEN DRAFT'));
  }
  for(const path of ['/about/','/mandatory-disclosures/']) assert((await get(path)).includes(trust.name));
  assert((await get('/')).includes(head.name));
  assert((await get('/news/')).includes(notice.title));
  assert((await get('/notices/'+notice.slug+'/')).includes('Circular PDF'));
  assert((await get('/sitemap-cms.xml')).includes(main.slug));
  assert((await get('/sitemap-cms.xml')).includes(notice.slug));
  assert((await get('/news/')).includes(sharedEvent.title));assert((await get('/news/shared-event/')).includes('https://maruthiinstitutions.org/news/shared-event/'));assert((await get('/notices/shared-notice/')).includes('https://maruthiinstitutions.org/notices/shared-notice/'));assert(!(await get('/sitemap-cms.xml')).includes(sharedEvent.slug));await get('/news/group-only/',404);
  await browserChecks();
  await get('/news/'+wrong.slug+'/',404);await get('/news/'+draft.slug+'/',404);await get('/news/'+oldSlug+'/',404);
  current={...current,title:'Edited synthetic title',updatedAt:'2026-12-31'};
  assert((await get('/news/'+main.slug+'/')).includes(current.title));
  assert((await get('/')).includes(current.title));
  withdrawn=true;await get('/news/shared-event/',404);await get('/notices/shared-notice/',404);
  await get('/news/'+main.slug+'/',404);
  assert(!(await get('/news/')).includes(current.title));
  assert(!(await get('/sitemap-cms.xml')).includes(main.slug));
  outage=true;
  assert((await get('/news/',503)).includes('temporarily unavailable'));
  await get('/news/'+oldSlug+'/',503);await get('/sitemap-cms.xml',503);
  const home=await get('/');assert(home.includes('Ready'));assert(home.includes('temporarily unavailable'));assert(!home.includes(current.title));
  assert(!(await get('/about/')).includes('Dr. P. S. Shanmugaboopathi'));
  console.log('PASS: legacy fallback, scoped publication, leadership, notices, sitemap, edited content, withdrawal, outage and private-field suppression.');
} finally {await stop();await new Promise(resolve=>server.close(resolve));}
