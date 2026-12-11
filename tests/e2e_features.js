const {chromium}=require('playwright');
// End-to-end check of the help-desk features on the agent desk: queue views, keyboard shortcuts, routing,
// collision warnings (a demo teammate and a real second tab), customer history, CSAT from the portal, and Reports.
// Needs Playwright (npm i -D playwright). Serve the repo root first:  python -m http.server 8000   then:  node tests/e2e_features.js
const B=process.env.PHAROS_URL || 'http://localhost:8000/';
const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m); if(!c) process.exitCode=1;};
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1360,height:900},colorScheme:'light',reducedMotion:'reduce'});
const errs=[]; await ctx.route('**/*workers.dev/**', r=>r.abort()); await ctx.route('**/localhost:11434/**', r=>r.abort());
const desk=await ctx.newPage(); desk.on('pageerror',e=>errs.push(String(e)));
const count=async v=>Number((await desk.textContent(`#queue [data-view="${v}"] .count`)).trim());
const text=async s=>(await desk.textContent(s))||'';

// ---------- views ----------
await desk.goto(B+'#triage'); await desk.waitForTimeout(600);
ok(await count('all')===20 && await count('unassigned')===20 && await count('mine')===0,'views count the 20 sample tickets (all unassigned, none mine)');
await desk.click('#queue [data-view="mine"]'); await desk.waitForTimeout(150);
ok((await desk.$$('.qitem')).length===0 && (await text('.qnone')).includes('Nothing in this view'),'an empty view says so');
await desk.click('#queue [data-view="all"]'); await desk.waitForTimeout(150);

// ---------- keyboard shortcuts ----------
const first=await desk.getAttribute('.qitem','data-id');
await desk.keyboard.press('j'); await desk.waitForTimeout(150);
const second=await desk.getAttribute('.qitem[aria-current="true"]','data-id');
ok(second && second!==first,'J moves to the next ticket');
await desk.keyboard.press('k'); await desk.waitForTimeout(150);
ok(await desk.getAttribute('.qitem[aria-current="true"]','data-id')===first,'K moves back');
await desk.keyboard.press('a'); await desk.waitForTimeout(150);
ok(await count('mine')===1 && await count('unassigned')===19,'A assigns the ticket to me, and the views update');
await desk.keyboard.press('n'); await desk.waitForTimeout(150);
ok(await desk.evaluate(()=>document.activeElement?.id==='cmp') && (await desk.getAttribute('.ctabs [data-mode="note"]','aria-selected'))==='true','N opens an internal note and focuses it');
await desk.keyboard.press('Escape'); await desk.evaluate(()=>document.activeElement.blur());
await desk.keyboard.press('r'); await desk.waitForTimeout(150);
ok((await desk.getAttribute('.ctabs [data-mode="reply"]','aria-selected'))==='true','R switches back to the reply');
await desk.evaluate(()=>document.activeElement.blur());
await desk.keyboard.press('Shift+Slash'); await desk.waitForTimeout(150);
ok(!(await desk.$eval('#keys',e=>e.hidden)) && (await text('#keys-list')).includes('Resolve the ticket'),'? shows the shortcut list');
await desk.keyboard.press('Escape'); await desk.waitForTimeout(100);
ok(await desk.$eval('#keys',e=>e.hidden),'Escape closes it');
await desk.keyboard.press('e'); await desk.waitForTimeout(250);
ok(await count('done')===1 && (await text('#toast-root')).includes(`${first} resolved`),'E resolves the ticket, with an undo message');

// ---------- routing ----------
await desk.click('#set-seg [data-set="sample"]'); await desk.waitForTimeout(200);
const sam=await desk.evaluate(()=>{const r=D.sets.sample.results.find(x=>x.category==='refund'); return r.ticket_id;});
await desk.click(`.qitem[data-id="${sam}"]`); await desk.waitForTimeout(200);
const side=await text('#detail .issue-side');
ok(side.includes('Routed to') && side.includes('Billing team') && side.includes('a person approves before sending'),'a refund is routed to Billing, with the rules that fired');
ok(side.includes('Customer') && side.includes('First request from this customer'),'the customer card shows on sample tickets');

// ---------- collision: the demo teammate ----------
ok((await text(`.qitem[data-id="${sam}"] .watch`)).includes('Sam replying'),'the queue shows Sam replying on that ticket');
ok((await text('#presence')).includes('Sam from Billing') && (await desk.$eval('#presence',e=>e.classList.contains('typing'))),'the ticket warns that Sam is replying');
await desk.click('#detail [data-send]:not([data-resolve])'); await desk.waitForTimeout(150);
ok((await text('#detail [data-send]:not([data-resolve])')).includes('Sam is replying. Send anyway?'),'Send asks first when someone else is replying');

// ---------- collision: a real second tab ----------
const desk2=await ctx.newPage(); desk2.on('pageerror',e=>errs.push(String(e)));
await desk2.goto(B+'#triage'); await desk2.waitForTimeout(600);
const other=await desk.evaluate(s=>D.sets.sample.tickets.find(t=>t.id!==s).id, sam);
await desk.click(`.qitem[data-id="${other}"]`); await desk2.click(`.qitem[data-id="${other}"]`);
await desk.waitForTimeout(800);
ok((await text('#presence')).includes('Another agent (your other tab)') && (await text('#presence')).includes('viewing'),'a second tab on the same ticket shows as viewing');
await desk2.fill('#cmp','Typing a reply in the other tab'); await desk.waitForTimeout(800);
ok((await text('#presence')).includes('is replying'),'typing in the other tab shows as replying');
await desk2.close(); await desk.waitForTimeout(400);
ok(await desk.$eval('#presence',e=>e.hidden),'the warning clears when the other tab closes');

// ---------- live requests: customer history, send and resolve, CSAT from the portal ----------
const portal=await ctx.newPage(); portal.on('pageerror',e=>errs.push(String(e)));
async function raise(subject, body){
  await portal.goto(B+'portal/?fresh='+Date.now()+'#new'); await portal.waitForTimeout(400);   // a fresh load each time, so the form is showing
  await portal.fill('#rf-name','Jamie Rivera'); await portal.fill('#rf-email','jamie@rivera.example');
  await portal.fill('#rf-subj',subject); await portal.fill('#rf-body',body);
  await portal.click('#req-form button[type="submit"]'); await portal.waitForTimeout(500);
}
await raise('Slack stopped posting task updates','Our Slack channel stopped getting task updates from Pharos yesterday.');
await raise('How do I add a guest?','Can I invite a client as a guest to one project?');
await desk.click('#set-seg [data-set="live"]'); await desk.waitForTimeout(300);
await desk.click('.qitem[data-id="PH-102"]'); await desk.waitForTimeout(200);
ok((await text('#detail .hist')).includes('PH-101'),"the customer's other request shows in the sidebar");
await desk.click('#detail .hist-item[data-id="PH-101"]'); await desk.waitForTimeout(200);
ok(await desk.getAttribute('.qitem[aria-current="true"]','data-id')==='PH-101','clicking it opens that request');
await desk.fill('#cmp','Hi Jamie,\n\nReconnect Slack under Settings > Integrations and it starts posting again.\n\nBest,\nAlex');
await desk.click('#detail [data-send][data-resolve]'); await desk.waitForTimeout(300);
await portal.goto(B+'portal/#request/PH-101'); await portal.waitForTimeout(400);
ok((await portal.textContent('#req-detail')).includes('How did we do?'),'the portal asks the customer to rate a resolved request');
await portal.fill('#csat-note','Fixed in minutes.'); await portal.click('[data-csat="great"]'); await portal.waitForTimeout(300);
ok((await portal.textContent('#req-detail')).includes('You rated this request Great'),'the rating is saved and confirmed');
await desk.waitForTimeout(400);
await desk.click('.qitem[data-id="PH-101"]'); await desk.waitForTimeout(200);
const rating=await text('#detail .rating');
ok(rating.includes('Great') && rating.includes('Fixed in minutes.'),'the desk shows the rating and the note');

// ---------- reports ----------
await desk.click('#tab-reports'); await desk.waitForTimeout(300);
const kpis=await text('#rep-kpis');
ok(/Requests\s*2/.test(kpis) && /First reply on time\s*100%/.test(kpis) && /Satisfaction\s*100%/.test(kpis),'Reports: 2 requests, first reply on time, satisfaction from the rating');
await desk.click('#rep-seg [data-src="demo"]'); await desk.waitForTimeout(200);
ok(/Tickets\s*56/.test(await text('#rep-kpis')),'Reports: the demo tickets view counts all 56');
ok((await desk.$$('#rep-charts .rep-chart')).length===3 && (await desk.$$('#rep-table tbody tr')).length>10,'three charts and a table view');
const rows=await desk.$$('#rep-charts .rep-chart:first-child .rep-row');
await rows[0].hover(); await desk.waitForTimeout(100);
ok(/tickets? \(\d+%\)/.test(await desk.evaluate(()=>[...document.querySelectorAll('.acc-tip')].find(t=>!t.hidden)?.textContent||'')),'hovering a bar shows its count and share');

ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' | '):''));
await b.close();})();
