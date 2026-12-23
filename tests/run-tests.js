"use strict";
const T=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":JSON.stringify(a)+" != "+JSON.stringify(b));};
const ok=(n,c)=>eq(n,!!c,true);
eq("7 facts",T.FACTS.length,7);eq("8 types",T.TYPES.length,8);eq("12 clues",T.CLUES.length,12);
eq("6 problems",T.PROBLEMS.length,6);eq("8 quiz",T.QUIZ.length,8);
for(const f of T.FACTS){ok(f.id+" en",f.en.t&&f.en.b&&f.en.s);ok(f.id+" bn",f.bn.t&&f.bn.b&&f.bn.s);}
for(const t of T.TYPES){ok(t.id+" names",t.en.n&&t.bn.n&&t.en.d&&t.bn.d);ok(t.id+" group",["bari","other"].includes(t.group));}
for(const c of T.CLUES){ok("clue "+c.id,c.en&&c.bn);}
for(const p of T.PROBLEMS){ok(p.id+" text",p.en.n&&p.en.d&&p.bn.n&&p.bn.d);
 for(const k of Object.keys(p.weights))ok(p.id+" clue "+k,T.CLUES.some(c=>c.id===k));}
for(const q of T.QUIZ){eq("quiz opts",q.en.o.length,4);eq("quiz bn opts",q.bn.o.length,4);ok("quiz answer range",q.answer>=0&&q.answer<4);ok("quiz why",q.en.why&&q.bn.why);}
eq("bnNum",T.bnNum("2026"),"২০২৬");
const y=T.yieldCalc(100,"decimal","farm",0);
eq("yield farm ha",y.ha,0.4047);eq("yield farm kg",[y.kgLow,y.kgHigh],[7001,7001]);eq("yield kg/decimal",y.kgPerDecimal,70);
const y2=T.yieldCalc(1,"acre","frg",20);
eq("yield frg kg",[y2.kgLow,y2.kgHigh],[27316,33387]);eq("yield frg value",[y2.valueLow,y2.valueHigh],[546320,667740]);
eq("yield research ha",[T.yieldCalc(1,"hectare","research").kgLow,T.yieldCalc(1,"hectare","research").kgHigh],[90000,95000]);
ok("yield bad area",T.yieldCalc(0,"acre","farm").error);ok("yield bad unit",T.yieldCalc(1,"bigha","farm").error);
ok("yield bad bench",T.yieldCalc(1,"acre","dream").error);ok("yield bad price",T.yieldCalc(1,"acre","farm",-1).error);
eq("seed 100 dec",T.seedCalc(100),{acres:1,seedLowG:50,seedHighG:70,seedlingsLow:6000,seedlingsHigh:8000});
eq("seed 50 dec",T.seedCalc(50),{acres:0.5,seedLowG:25,seedHighG:35,seedlingsLow:3000,seedlingsHigh:4000});
ok("seed bad",T.seedCalc(0).error);
eq("nutrition 100g",T.nutritionCalc(100),{kcal:18,vitC:14,lycopene:2573});
eq("nutrition 50g",T.nutritionCalc(50),{kcal:9,vitC:7,lycopene:1287});ok("nutrition bad",T.nutritionCalc(0).error);
eq("diag tylcv",T.diagnose(["curl","whitefly"]).ranked[0],{id:"tylcv",score:5,pct:71});
eq("diag ber",T.diagnose(["dark-bottom","uneven-water"]).ranked[0],{id:"blossom-end-rot",score:5,pct:100});
eq("diag borer",T.diagnose(["fruit-holes"]).ranked[0].id,"fruit-borer");
eq("diag blight",T.diagnose(["leaf-blotch","white-growth","fruit-rot"]).ranked[0],{id:"late-blight",score:8,pct:100});
eq("diag wilt",T.diagnose(["wilt-wet","stem-ooze"]).ranked[0].id,"bacterial-wilt");
ok("diag none",T.diagnose([]).error);ok("diag bad clue",T.diagnose(["zzz"]).error);
const today="2026-12-23";
eq("log valid",T.validateLog({kind:"harvest",form:"bari-14",grams:5000,tk:0,date:today},today),null);
ok("log future",T.validateLog({kind:"harvest",form:"bari-14",grams:1,tk:0,date:"2027-01-01"},today));
ok("log bad kind",T.validateLog({kind:"press",form:"bari-14",grams:1,tk:0,date:today},today));
ok("log bad form",T.validateLog({kind:"buy",form:"paste",grams:1,tk:0,date:today},today));
ok("log bad grams",T.validateLog({kind:"buy",form:"other",grams:0,tk:0,date:today},today));
eq("totals",T.totals([{kind:"buy",grams:60,tk:300},{kind:"harvest",grams:5000,tk:0},{kind:"sell",grams:4000,tk:800}]),
 {count:3,buy:60,sow:0,harvest:5000,sell:4000,spent:300,earned:800});
eq("import valid",T.validateImport({app:"tomato-bd",version:1,log:[],favs:["bari-14"],best:3},today),null);
ok("import wrong app",T.validateImport({app:"onion-bd",version:1,log:[]},today));
ok("import bad fav",T.validateImport({app:"tomato-bd",version:1,log:[],favs:["zzz"]},today));
ok("import bad best",T.validateImport({app:"tomato-bd",version:1,log:[],best:99},today));
console.log(`${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
