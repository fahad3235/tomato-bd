"use strict";
const M=window.TOMATO;
const STR={en:{sub:"Tometo in Bangladesh — Rajshahi–Godagari belt, BARI varieties, honest yield numbers. Offline, no tracking.",tabs:{guide:"Guide",types:"Varieties",helper:"Problem helper",planner:"Planner",log:"Grow log",quiz:"Quiz"},foot:"Estimates are labelled. No live prices, no pesticide dosage advice. Data stays in your browser.",search:"Search varieties…",all:"All",bari:"BARI",other:"BINA / local",empty:"Nothing matches.",fav:"Favourite",helperIntro:"Tick what you see. This is general guidance only — not a diagnosis. Confirm with your DAE office; no pesticide dosage advice.",diagnose:"Show likely problems",noClue:"Tick at least one sign first.",match:"match",yieldT:"Yield estimator",area:"Area",unit:"Unit",decimal:"Decimal",acre:"Acre",hectare:"Hectare",bench:"Benchmark",farm:"Farm average ~17.3 t/ha (BBS)",frg:"FRG 2024 goal 75 ±7.5 t/ha",research:"Research plot 90–95 t/ha (BARI-14 rabi)",priceKg:"Your price (Tk/kg, optional)",calc:"Calculate",seedT:"Seed & seedlings",landDec:"Land (decimal)",nutrition:"Nutrition scaler (raw tomato)",grams:"Grams",invalid:"Please check the values — out of range.",est:"Estimate only — actual results vary by site, season and care.",logEmpty:"No entries yet. Add your first buy, sowing, harvest or sale.",kind:"Kind",formL:"Variety",amount:"Amount (grams)",tk:"Tk (0 if none)",date:"Date",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all data",eraseHint:"Type DELETE to erase",best:"Best score",check:"Check answers",score:"Score",buy:"Buy",sow:"Sow / transplant",harvest:"Harvest",sell:"Sell",otherV:"Other / local seed",totals:"Totals",entries:"entries",spent:"spent Tk",earned:"earned Tk",imported:"Imported.",importErr:"Import rejected: ",erased:"All local data erased.",deleteErr:"Type DELETE exactly to erase."},
bn:{sub:"বাংলাদেশে টমেটো — রাজশাহী–গোদাগাড়ী বলয়, বারি জাত, সৎ ফলন-সংখ্যা। অফলাইন, ট্র্যাকিং নেই।",tabs:{guide:"নির্দেশিকা",types:"জাত",helper:"সমস্যা-সহায়ক",planner:"পরিকল্পনাকারী",log:"চাষ লগ",quiz:"কুইজ"},foot:"অনুমান চিহ্নিত। লাইভ দাম/মাত্রা পরামর্শ নয়। তথ্য ব্রাউজারেই থাকে।",search:"জাত খুঁজুন…",all:"সব",bari:"বারি",other:"বিনা / স্থানীয়",empty:"কিছু মিলল না।",fav:"প্রিয়",helperIntro:"যা দেখছেন তাতে টিক দিন। সাধারণ নির্দেশনা মাত্র — কৃষি অফিসে নিশ্চিত করুন; মাত্রার পরামর্শ নেই।",diagnose:"সম্ভাব্য সমস্যা দেখান",noClue:"আগে অন্তত একটি লক্ষণে টিক দিন।",match:"মিল",yieldT:"ফলন অনুমানকারী",area:"জমির পরিমাণ",unit:"একক",decimal:"শতাংশ",acre:"একর",hectare:"হেক্টর",bench:"মানদণ্ড",farm:"খামার-গড় ~১৭.৩ টন/হেক্টর (বিবিএস)",frg:"এফআরজি ২০২৪ লক্ষ্য ৭৫ ±৭.৫ টন/হেক্টর",research:"গবেষণা প্লট ৯০–৯৫ টন/হেক্টর (বারি-১৪ রবি)",priceKg:"আপনার দাম (টাকা/কেজি, ঐচ্ছিক)",calc:"হিসাব করুন",seedT:"বীজ ও চারা",landDec:"জমি (শতাংশ)",nutrition:"পুষ্টি স্কেলার (কাঁচা টমেটো)",grams:"গ্রাম",invalid:"মানগুলো দেখুন — সীমার বাইরে।",est:"শুধু অনুমান — জায়গা, মৌসুম ও যত্নভেদে আসল ফল বদলায়।",logEmpty:"এখনো এন্ট্রি নেই। প্রথমটি যোগ করুন।",kind:"ধরন",formL:"জাত",amount:"পরিমাণ (গ্রাম)",tk:"টাকা (না থাকলে ০)",date:"তারিখ",add:"এন্ট্রি যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব তথ্য মুছুন",eraseHint:"মুছতে DELETE লিখুন",best:"সেরা স্কোর",check:"উত্তর দেখুন",score:"স্কোর",buy:"কেনা",sow:"বপন / রোপণ",harvest:"ফসল তোলা",sell:"বিক্রি",otherV:"অন্য / স্থানীয় বীজ",totals:"মোট",entries:"এন্ট্রি",spent:"খরচ টাকা",earned:"আয় টাকা",imported:"আমদানি হয়েছে।",importErr:"আমদানি বাতিল: ",erased:"সব স্থানীয় তথ্য মোছা হয়েছে।",deleteErr:"মুছতে ঠিক DELETE লিখুন।"}};
let lang=localStorage.getItem("tomato-lang")==="bn"?"bn":"en";
let tab="guide";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>lang==="bn"?M.bnNum(v):String(v);
function favs(){try{return JSON.parse(localStorage.getItem("tomato-favs")||"[]")}catch{return[]}}
function log(){try{return JSON.parse(localStorage.getItem("tomato-log")||"[]")}catch{return[]}}
function today(){return new Date().toISOString().slice(0,10)}
function render(){
 const s=STR[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("subtitle").textContent=s.sub;$("foot").textContent=s.foot;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("tabs").innerHTML=Object.keys(s.tabs).map(k=>`<button type="button" data-tab="${k}" class="${k===tab?"active":""}">${esc(s.tabs[k])}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 ({guide:renderGuide,types:renderTypes,helper:renderHelper,planner:renderPlanner,log:renderLog,quiz:renderQuiz})[tab]();
}
function cards(items){return `<div class="grid">${items.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("")}</div>`}
function renderGuide(){$("app").innerHTML=cards(M.FACTS);}
function renderTypes(){
 const s=STR[lang];
 $("app").innerHTML=`<div class="row"><input id="q" type="search" placeholder="${esc(s.search)}" aria-label="${esc(s.search)}">
 <select id="grp"><option value="">${esc(s.all)}</option><option value="bari">${esc(s.bari)}</option><option value="other">${esc(s.other)}</option></select></div><div id="list" style="margin-top:1rem"></div>`;
 const draw=()=>{const q=$("q").value.trim().toLowerCase(),g=$("grp").value,f=favs();
  const items=M.TYPES.filter(t=>(!g||t.group===g)&&(!q||(t.en.n+t.bn.n+t.en.d+t.bn.d).toLowerCase().includes(q)));
  $("list").innerHTML=items.length?`<div class="grid">${items.map(t=>`<article class="card"><button type="button" class="fav" data-fav="${t.id}" aria-label="${esc(s.fav)}">${f.includes(t.id)?"★":"☆"}</button><h3>${esc(t[lang].n)}</h3><p>${esc(t[lang].d)}</p></article>`).join("")}</div>`:`<p class="empty">${esc(s.empty)}</p>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{let f2=favs();f2=f2.includes(b.dataset.fav)?f2.filter(x=>x!==b.dataset.fav):[...f2,b.dataset.fav];localStorage.setItem("tomato-favs",JSON.stringify(f2));draw();});};
 $("q").oninput=draw;$("grp").onchange=draw;draw();
}
function renderHelper(){
 const s=STR[lang];
 $("app").innerHTML=`<section class="card"><p>${esc(s.helperIntro)}</p>
 ${M.CLUES.map(c=>`<label style="font-weight:400"><input type="checkbox" class="clue" value="${c.id}" style="width:auto"> ${esc(c[lang])}</label>`).join("")}
 <p><button type="button" id="diag" class="primary">${esc(s.diagnose)}</button></p><div id="dout"></div></section>`;
 $("diag").onclick=()=>{const ids=[...document.querySelectorAll(".clue:checked")].map(x=>x.value);
  const r=M.diagnose(ids);
  if(r.error){$("dout").innerHTML=`<div class="out"><span class="err">${esc(s.noClue)}</span></div>`;return;}
  $("dout").innerHTML=r.ranked.map(x=>{const p=M.PROBLEMS.find(y=>y.id===x.id);
   return `<article class="card" style="margin-top:1rem"><h3>${esc(p[lang].n)} — ${num(x.pct)}% ${esc(s.match)}</h3><p>${esc(p[lang].d)}</p></article>`;}).join("");};
}
function renderPlanner(){
 const s=STR[lang];
 $("app").innerHTML=`<div class="grid">
 <section class="card"><h3>${esc(s.yieldT)}</h3><label>${esc(s.area)}</label><input id="area" type="number" value="100">
 <label>${esc(s.unit)}</label><select id="unit"><option value="decimal">${esc(s.decimal)}</option><option value="acre">${esc(s.acre)}</option><option value="hectare">${esc(s.hectare)}</option></select>
 <label>${esc(s.bench)}</label><select id="bench"><option value="farm">${esc(s.farm)}</option><option value="frg">${esc(s.frg)}</option><option value="research">${esc(s.research)}</option></select>
 <label>${esc(s.priceKg)}</label><input id="priceKg" type="number" value="0">
 <p><button type="button" id="ycalc" class="primary">${esc(s.calc)}</button></p><div id="yout"></div></section>
 <section class="card"><h3>${esc(s.seedT)}</h3><label>${esc(s.landDec)}</label><input id="dec" type="number" value="100">
 <p><button type="button" id="scalc" class="primary">${esc(s.calc)}</button></p><div id="sout"></div></section>
 <section class="card"><h3>${esc(s.nutrition)}</h3><label>${esc(s.grams)}</label><input id="ng" type="number" value="100">
 <p><button type="button" id="ncalc" class="primary">${esc(s.calc)}</button></p><div id="nout"></div></section></div>`;
 const err=el=>{el.innerHTML=`<div class="out"><span class="err">${esc(s.invalid)}</span></div>`;};
 $("ycalc").onclick=()=>{const r=M.yieldCalc($("area").value,$("unit").value,$("bench").value,$("priceKg").value);if(r.error)return err($("yout"));
  $("yout").innerHTML=`<div class="out">${num(r.ha)} ha · ${num(r.kgLow)}–${num(r.kgHigh)} kg (${num(r.kgPerDecimal)} kg/decimal) · Tk ${num(r.valueLow)}–${num(r.valueHigh)}<br><small>${esc(s.est)}</small></div>`;};
 $("scalc").onclick=()=>{const r=M.seedCalc($("dec").value);if(r.error)return err($("sout"));
  $("sout").innerHTML=`<div class="out">${num(r.acres)} acre · seed ${num(r.seedLowG)}–${num(r.seedHighG)} g · seedlings ${num(r.seedlingsLow)}–${num(r.seedlingsHigh)}<br><small>${esc(s.est)}</small></div>`;};
 $("ncalc").onclick=()=>{const r=M.nutritionCalc($("ng").value);if(r.error)return err($("nout"));
  $("nout").innerHTML=`<div class="out">${num(r.kcal)} kcal · vit C ${num(r.vitC)} mg · lycopene ${num(r.lycopene)} µg</div>`;};
}
function renderLog(){
 const s=STR[lang],entries=log(),t=M.totals(entries);
 const varOpts=M.TYPES.map(x=>`<option value="${x.id}">${esc(x[lang].n)}</option>`).join("")+`<option value="other">${esc(s.otherV)}</option>`;
 const nameOf=id=>id==="other"?s.otherV:(M.TYPES.find(x=>x.id===id)||{en:{n:id},bn:{n:id}})[lang].n;
 $("app").innerHTML=`<section class="card"><div class="row">
 <div><label>${esc(s.kind)}</label><select id="kind"><option value="buy">${esc(s.buy)}</option><option value="sow">${esc(s.sow)}</option><option value="harvest">${esc(s.harvest)}</option><option value="sell">${esc(s.sell)}</option></select></div>
 <div><label>${esc(s.formL)}</label><select id="form">${varOpts}</select></div></div>
 <div class="row"><div><label>${esc(s.amount)}</label><input id="grams" type="number" value="1000"></div>
 <div><label>${esc(s.tk)}</label><input id="tk" type="number" value="0"></div>
 <div><label>${esc(s.date)}</label><input id="date" type="date" value="${today()}"></div></div>
 <p><button type="button" id="add" class="primary">${esc(s.add)}</button></p><div id="lmsg"></div></section>
 <section class="card" style="margin-top:1rem"><h3>${esc(s.totals)}</h3>
 ${entries.length?`<p>${num(t.count)} ${esc(s.entries)} · ${esc(s.buy)} ${num(t.buy)} g · ${esc(s.sow)} ${num(t.sow)} g · ${esc(s.harvest)} ${num(t.harvest)} g · ${esc(s.sell)} ${num(t.sell)} g · ${esc(s.spent)} ${num(t.spent)} · ${esc(s.earned)} ${num(t.earned)}</p>
 <ul>${entries.map((e,i)=>`<li>${esc(e.date)} — ${esc(s[e.kind])} ${esc(nameOf(e.form))} ${num(e.grams)} g · Tk ${num(e.tk)} <button type="button" data-del="${i}">✕</button></li>`).join("")}</ul>`
 :`<p class="empty">${esc(s.logEmpty)}</p>`}
 <div class="row"><button type="button" id="exp">${esc(s.export)}</button><button type="button" id="imp">${esc(s.import)}</button></div>
 <label>JSON</label><textarea id="json" rows="4"></textarea>
 <label>${esc(s.eraseHint)}</label><input id="delword" type="text"><p><button type="button" id="erase">${esc(s.erase)}</button></p><div id="dmsg"></div></section>`;
 $("add").onclick=()=>{const e={kind:$("kind").value,form:$("form").value,grams:Number($("grams").value),tk:Number($("tk").value),date:$("date").value};
  const v=M.validateLog(e,today());if(v){$("lmsg").innerHTML=`<span class="err">${esc(s.invalid)} (${esc(v)})</span>`;return;}
  const l=log();l.push(e);localStorage.setItem("tomato-log",JSON.stringify(l));renderLog();};
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=log();l.splice(+b.dataset.del,1);localStorage.setItem("tomato-log",JSON.stringify(l));renderLog();});
 $("exp").onclick=()=>{$("json").value=JSON.stringify({app:"tomato-bd",version:1,log:log(),favs:favs(),best:Number(localStorage.getItem("tomato-best")||0)},null,2);};
 $("imp").onclick=()=>{let o;try{o=JSON.parse($("json").value)}catch{$("dmsg").innerHTML=`<span class="err">${esc(s.importErr)}json</span>`;return;}
  const v=M.validateImport(o,today());if(v){$("dmsg").innerHTML=`<span class="err">${esc(s.importErr)}${esc(v)}</span>`;return;}
  localStorage.setItem("tomato-log",JSON.stringify(o.log));if(o.favs)localStorage.setItem("tomato-favs",JSON.stringify(o.favs));
  if(o.best!==undefined)localStorage.setItem("tomato-best",String(o.best));renderLog();$("dmsg").textContent=s.imported;};
 $("erase").onclick=()=>{if($("delword").value!=="DELETE"){$("dmsg").innerHTML=`<span class="err">${esc(s.deleteErr)}</span>`;return;}
  ["tomato-log","tomato-favs","tomato-best"].forEach(k=>localStorage.removeItem(k));renderLog();$("dmsg").textContent=s.erased;};
}
function renderQuiz(){
 const s=STR[lang],best=Number(localStorage.getItem("tomato-best")||0);
 $("app").innerHTML=`<p>${esc(s.best)}: ${num(best)}/${num(M.QUIZ.length)}</p>`+M.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>
 ${q[lang].o.map((o,j)=>`<label style="font-weight:400"><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${esc(o)}</label>`).join("")}
 <p class="src" id="why${i}"></p></fieldset>`).join("")+
 `<p><button type="button" id="check" class="primary">${esc(s.check)}</button></p><div id="score" class="out" hidden></div>`;
 $("check").onclick=()=>{let sc=0;M.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);
  if(sel&&+sel.value===q.answer)sc++;$("why"+i).textContent=q[lang].why;});
  if(sc>best)localStorage.setItem("tomato-best",String(sc));
  const el=$("score");el.hidden=false;el.textContent=`${s.score}: ${num(sc)}/${num(M.QUIZ.length)}`;};
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("tomato-lang",lang);render();};
render();
