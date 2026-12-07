/* ===== EDIT THESE LINKS LATER (leave "" until you have the real one) ===== */
const CONFIG = {
  formUrl:   "",  // Google Form link, e.g. "https://forms.gle/xxxx"
  whatsapp:  "",  // number with country code, digits only, e.g. "201001234567"
  email:     "",  // e.g. "hello@example.com"
  instagram: ""   // full link, e.g. "https://instagram.com/yourpage"
};
/* ========================================================================= */
const DISC_EN="This product is a dietary supplement and is not intended to diagnose, treat, cure, or prevent any disease. Consult your doctor before use.";
const DISC_AR="هذا المنتج مكمل غذائي وليس مخصصًا لتشخيص أو علاج أو شفاء أو الوقاية من أي مرض. استشر طبيبك قبل الاستخدام.";
const D={
en:{skip:"Skip to content",acad:"A student project · MTI Faculty of Pharmacy",
nav:["Home","What is B12?","Product","Who needs it","Benefits & Dosage","Safety & FAQ","About","References","Order"],
h1:"B12 Vital – Your Daily Energy, In One Molded Tablet",
sub:"Vitamin B12 is essential for energy, nerves, memory, and healthy blood. One small Molded Tablet a day keeps deficiency away.",
b_order:"Order Now",b_learn:"Learn More About B12",
chips:["1000 mcg per Molded Tablet","60 Molded Tablet","Vegan Friendly","Sugar-Free","Gluten-Free"],
hero:[["zap","Boosts Energy","Fights tiredness, fatigue, and weakness caused by B12 deficiency."],["brain","Supports Nerves & Brain","Protects nerve cells, improves focus, memory, and mood."],["drop","Builds Healthy Blood","Helps the body make healthy red blood cells and prevents anemia."]],
what_h:"What is Vitamin B12?",
what_p:"Vitamin B12, also called Cobalamin, is a water-soluble vitamin. The human body cannot make it. We must get it from food like meat, fish, eggs, dairy or supplements.",
does_h:"What does B12 do?",does:["Makes red blood cells.","Protects the nervous system and myelin sheath.","Makes DNA.","Converts food into energy.","Keeps the brain healthy and improves memory."],
sym_h:"Symptoms of B12 deficiency",sym:["Constant tiredness and weakness.","Pale skin and shortness of breath.","Tingling or numbness in hands and feet.","Memory loss, concentration problems, and mood changes.","Hair loss and mouth ulcers.","Megaloblastic anemia."],
why_h:"Why is B12 deficiency common?",why:["Vegetarian and vegan diets.","Older age and reduced absorption after 50.","Stomach diseases, gastritis, and gastric surgery.","Metformin may reduce B12 absorption.","Poor diet and excessive fast food consumption."],
prod_h:"Our Product",spec:[["Active ingredient","Methylcobalamin / Cyanocobalamin 1000 mcg"],["Form","Molded Tablet"],["Pack size","60 Molded Tablet – 2 months supply"],["Dosage","1 Molded Tablet daily"]],
price:"Price: to be announced.",
choose_h:"Why choose B12 Vital?",choose:["High absorption formula – 1000 mcg.","Easy-to-swallow Molded Tablet.","100% vegan – no animal ingredients.","No sugar, gluten, lactose, or GMO.","Made in a GMP-certified facility.","No artificial colors or preservatives."],
use_h:"How to use",use:["Take 1 Molded Tablet daily.","Preferably after breakfast with water.","Do not exceed the recommended dose.","Use regularly for 2–3 months for best results."],
store_h:"Storage",store:"Store in a cool, dry place below 25°C, away from direct sunlight and out of reach of children.",
who_h:"Who needs B12?",who:[["leaf","Vegetarians & Vegans","B12 is found mainly in animal-based foods, so people following vegan diets may need supplementation."],["clock","Adults Over 50","The body's ability to absorb B12 from food may decrease with age."],["drop","People With Anemia","Vitamin B12 deficiency is one possible cause of anemia."],["zap","People Who Feel Tired All the Time","Persistent tiredness may have several causes, including B12 deficiency."],["shield","Diabetic Patients","Long-term use of Metformin may lower B12 levels."],["heart","Pregnant & Breastfeeding Women","Vitamin B12 is important for the baby's development. Supplementation should be discussed with a healthcare professional."]],
ben_h:"Benefits & Dosage",ben_s:"Benefits",ben:["Supports energy metabolism and may help reduce fatigue caused by deficiency.","Supports memory, focus, and mood.","Helps maintain healthy nerve function.","Supports normal red blood cell production.","Supports healthy hair and skin.","Helps maintain normal homocysteine metabolism."],
rda_h:"Recommended daily intake",rda:[["Adults","2.4 mcg"],["Pregnant women","2.6 mcg"],["Breastfeeding women","2.8 mcg"],["People with deficiency","1000 mcg/day, when recommended by a doctor"]],rda_n:"Supplement doses for deficiency should be decided by your doctor.",
tl_h:"When will I feel the difference?",tl:[["Week 1–2","Slight energy improvement."],["Week 3–4","Less tiredness and better focus."],["Month 2–3","Full improvement in blood levels."]],tl_n:"Timeline shown as general project information. Individual results vary and are not guaranteed.",
safe_h:"Safety & FAQ",faq:[["Is B12 safe?","Vitamin B12 is water-soluble, and excess amounts are generally eliminated through urine. It has a high safety profile."],["Are there side effects?","Possible mild side effects include nausea, headache, and mild diarrhea."],["Can I take B12 with other medicines?","Inform your doctor if you take Metformin, stomach acid medicines such as Omeprazole, or antibiotics."],["Can pregnant women use it?","Consult a healthcare professional before use."],["Can children use this product?","This product is intended for adults above 18. Children should consult a pediatrician."],["Does it require a prescription?","It is presented as a dietary supplement, not a prescription drug."]],
disc:DISC_EN,
about_h:"About B12 Vital",about_1:"B12 Vital is a student pharmaceutical project created to raise awareness about Vitamin B12 deficiency, one of the most common but most ignored nutritional deficiencies in Egypt and worldwide.",about_2:"Our mission is simple: to provide a safe, affordable, and effective Vitamin B12 supplement that helps people regain their energy, focus, and health with just one Molded Tablet a day.",
vis_h:"Our vision",vis:"We believe that good health starts with good nutrition. Many people suffer from tiredness, memory problems, and anemia without knowing that the cause is simply a lack of Vitamin B12. B12 Vital was created to solve this problem.",
vals:[["flask","Science First","Every piece of information on this website is based on scientific sources."],["shield","Safety First","Our formula is vegan, sugar-free, and made with high-quality ingredients."],["heart","Affordable For Everyone","Health should not be expensive."]],
ref_h:"References",refs:[["National Institutes of Health (NIH) – Office of Dietary Supplements. Vitamin B12 Fact Sheet for Health Professionals. 2024. Available at: ","http://ods.od.nih.gov"],["World Health Organization (WHO). Nutritional Anaemias: Tools for Effective Prevention and Control. Geneva: WHO; 2017."],["U.S. Food and Drug Administration (FDA). Dietary Supplement Labeling Guide. 2023."],["Green, R., Allen, L.H., Bjørke-Monsen, A.L., et al. Vitamin B12 deficiency. Nature Reviews Disease Primers. 2017; 3: 17040."],["O'Leary, F. & Samman, S. Vitamin B12 in Health and Disease. Nutrients. 2010; 2(3): 299-316."],["British National Formulary (BNF). Cyanocobalamin / Hydroxocobalamin – Indications and Dosage."]],
ord_h:"Order Your B12 Vital Today",ord_p:"Fill in the order form or reach us directly.",
f_h:"Order form",f_name:"Name",f_phone:"Phone number",f_addr:"Address",f_qty:"Quantity (boxes)",
f_btn:"Open order form",f_off:"Order form not connected yet. Fields above are a preview only.",f_on:"The form opens in Google Forms.",
c_wa:"WhatsApp",c_mail:"Email",c_ig:"Instagram",c_off:"link coming soon",rights:"All Rights Reserved."},
ar:{skip:"انتقل إلى المحتوى",acad:"مشروع طلابي · كلية الصيدلة – MTI",
nav:["الرئيسية","ما هو فيتامين B12؟","المنتج","من يحتاج B12؟","الفوائد والجرعة","الأمان والأسئلة","من نحن","المراجع","اطلب الآن"],
h1:"B12 Vital – طاقتك اليومية في كبسولة واحدة",
sub:"فيتامين B12 ضروري للطاقة والأعصاب والذاكرة وصحة الدم. كبسولة صغيرة يوميًا تبعد عنك نقص الفيتامين.",
b_order:"اطلب الآن",b_learn:"اعرف أكثر عن B12",
chips:["1000 مكج في الكبسولة","60 كبسولة","مناسب للنباتيين","خالٍ من السكر","خالٍ من الغلوتين"],
hero:[["zap","يعزز الطاقة","يقاوم التعب والإرهاق والضعف الناتج عن نقص فيتامين B12."],["brain","يدعم الأعصاب والمخ","يحمي الخلايا العصبية ويحسّن التركيز والذاكرة والمزاج."],["drop","يبني دمًا صحيًا","يساعد الجسم على تكوين خلايا الدم الحمراء السليمة ويمنع الأنيميا."]],
what_h:"ما هو فيتامين B12؟",
what_p:"فيتامين B12، ويسمى أيضًا الكوبالامين، فيتامين ذائب في الماء. لا يستطيع جسم الإنسان تصنيعه، لذلك نحصل عليه من أطعمة مثل اللحوم والأسماك والبيض والألبان أو من المكملات.",
does_h:"ماذا يفعل B12؟",does:["يكوّن خلايا الدم الحمراء.","يحمي الجهاز العصبي وغلاف الميالين.","يدخل في تكوين الحمض النووي DNA.","يحوّل الطعام إلى طاقة.","يحافظ على صحة المخ ويحسّن الذاكرة."],
sym_h:"أعراض نقص B12",sym:["تعب وضعف مستمران.","شحوب الجلد وضيق التنفس.","تنميل أو خدر في اليدين والقدمين.","فقدان الذاكرة ومشاكل التركيز وتغيّر المزاج.","تساقط الشعر وقرح الفم.","أنيميا ضخمة الأرومات."],
why_h:"لماذا ينتشر نقص B12؟",why:["اتباع نظام نباتي أو نباتي صرف.","التقدم في العمر وانخفاض الامتصاص بعد سن الخمسين.","أمراض المعدة والتهاب المعدة وجراحات المعدة.","قد يقلل الميتفورمين امتصاص B12.","سوء التغذية والإفراط في الوجبات السريعة."],
prod_h:"منتجنا",spec:[["المادة الفعالة","ميثيل كوبالامين / سيانوكوبالامين 1000 مكج"],["الشكل","كبسولات"],["حجم العبوة","60 كبسولة – تكفي شهرين"],["الجرعة","كبسولة واحدة يوميًا"]],
price:"السعر: سيُعلن لاحقًا.",
choose_h:"لماذا B12 Vital؟",choose:["تركيبة عالية الامتصاص – 1000 مكج.","كبسولة سهلة البلع.","نباتي 100% – بدون مكونات حيوانية.","بدون سكر أو غلوتين أو لاكتوز أو مكونات معدلة وراثيًا.","يُصنع في منشأة حاصلة على شهادة GMP.","بدون ألوان صناعية أو مواد حافظة."],
use_h:"طريقة الاستخدام",use:["تناول كبسولة واحدة يوميًا.","يفضل بعد الإفطار مع الماء.","لا تتجاوز الجرعة الموصى بها.","استخدمه بانتظام لمدة 2–3 أشهر لأفضل نتيجة."],
store_h:"التخزين",store:"يُحفظ في مكان بارد وجاف أقل من 25°م، بعيدًا عن أشعة الشمس المباشرة وعن متناول الأطفال.",
who_h:"من يحتاج إلى B12؟",who:[["leaf","النباتيون","يوجد B12 أساسًا في الأطعمة الحيوانية، لذلك قد يحتاج متبعو النظام النباتي إلى مكمل."],["clock","من تجاوزوا الخمسين","قد تقل قدرة الجسم على امتصاص B12 من الطعام مع التقدم في العمر."],["drop","مرضى الأنيميا","نقص فيتامين B12 أحد الأسباب المحتملة للأنيميا."],["zap","من يشعرون بالتعب طوال الوقت","للتعب المستمر أسباب عديدة، منها نقص B12."],["shield","مرضى السكري","الاستخدام الطويل للميتفورمين قد يخفض مستوى B12."],["heart","الحوامل والمرضعات","فيتامين B12 مهم لنمو الطفل. يجب مناقشة المكملات مع أخصائي الرعاية الصحية."]],
ben_h:"الفوائد والجرعة",ben_s:"الفوائد",ben:["يدعم عملية التمثيل الغذائي للطاقة وقد يساعد على تقليل الإرهاق الناتج عن النقص.","يدعم الذاكرة والتركيز والمزاج.","يساعد على الحفاظ على وظيفة الأعصاب.","يدعم الإنتاج الطبيعي لخلايا الدم الحمراء.","يدعم صحة الشعر والبشرة.","يساعد على الحفاظ على الأيض الطبيعي للهوموسيستين."],
rda_h:"الاحتياج اليومي الموصى به",rda:[["البالغون","2.4 مكج"],["الحوامل","2.6 مكج"],["المرضعات","2.8 مكج"],["المصابون بالنقص","1000 مكج/يوم عند توصية الطبيب"]],rda_n:"يجب أن يحدد طبيبك جرعة المكمل في حالات النقص.",
tl_h:"متى سأشعر بالفرق؟",tl:[["الأسبوع 1–2","تحسّن طفيف في الطاقة."],["الأسبوع 3–4","تعب أقل وتركيز أفضل."],["الشهر 2–3","تحسّن كامل في مستويات الدم."]],tl_n:"الجدول معلومات عامة عن المشروع. تختلف النتائج من شخص لآخر وهي غير مضمونة.",
safe_h:"الأمان والأسئلة الشائعة",faq:[["هل B12 آمن؟","فيتامين B12 ذائب في الماء، وتُطرح الكميات الزائدة عادةً في البول. وهو يتمتع بهامش أمان مرتفع."],["هل له آثار جانبية؟","قد تظهر آثار جانبية خفيفة مثل الغثيان والصداع والإسهال الخفيف."],["هل أستطيع تناوله مع أدوية أخرى؟","أخبر طبيبك إذا كنت تتناول الميتفورمين أو أدوية حموضة المعدة مثل الأوميبرازول أو المضادات الحيوية."],["هل يمكن للحوامل استخدامه؟","استشر أخصائي الرعاية الصحية قبل الاستخدام."],["هل يمكن للأطفال استخدام هذا المنتج؟","المنتج مخصص للبالغين فوق 18 عامًا. يجب على الأطفال استشارة طبيب الأطفال."],["هل يحتاج إلى وصفة طبية؟","يُقدَّم كمكمل غذائي وليس دواءً بوصفة طبية."]],
disc:DISC_AR,
about_h:"عن B12 Vital",about_1:"B12 Vital مشروع صيدلاني طلابي أُنشئ لزيادة الوعي بنقص فيتامين B12، أحد أكثر أنواع النقص الغذائي انتشارًا وإهمالًا في مصر والعالم.",about_2:"رسالتنا بسيطة: تقديم مكمل فيتامين B12 آمن وبسعر مناسب وفعّال، يساعد الناس على استعادة طاقتهم وتركيزهم وصحتهم بكبسولة واحدة يوميًا.",
vis_h:"رؤيتنا",vis:"نؤمن بأن الصحة الجيدة تبدأ من التغذية الجيدة. يعاني كثيرون من التعب ومشاكل الذاكرة والأنيميا دون أن يعرفوا أن السبب قد يكون ببساطة نقص فيتامين B12. وُلد B12 Vital ليحل هذه المشكلة.",
vals:[["flask","العلم أولًا","كل المعلومات في هذا الموقع مبنية على مصادر علمية."],["shield","الأمان أولًا","تركيبتنا نباتية وخالية من السكر ومصنوعة من مكونات عالية الجودة."],["heart","في متناول الجميع","الصحة لا ينبغي أن تكون مكلفة."]],
ref_h:"المراجع",refs:null,
ord_h:"اطلب B12 Vital اليوم",ord_p:"املأ نموذج الطلب أو تواصل معنا مباشرة.",
f_h:"نموذج الطلب",f_name:"الاسم",f_phone:"رقم الهاتف",f_addr:"العنوان",f_qty:"الكمية (عدد العلب)",
f_btn:"افتح نموذج الطلب",f_off:"نموذج الطلب غير مربوط بعد. الحقول أعلاه للمعاينة فقط.",f_on:"سيُفتح النموذج في Google Forms.",
c_wa:"واتساب",c_mail:"البريد الإلكتروني",c_ig:"إنستجرام",c_off:"الرابط قريبًا",rights:"جميع الحقوق محفوظة."}};
D.ar.refs=D.en.refs; /* references stay in English (academic citations) */
const IC={zap:"M13 2 3 14h9l-1 8 10-12h-9z",brain:"M12 5a3 3 0 0 0-5.9.8A3.5 3.5 0 0 0 4 12a3.5 3.5 0 0 0 2 6 3 3 0 0 0 6 1V5zm0 0a3 3 0 0 1 5.9.8A3.5 3.5 0 0 1 20 12a3.5 3.5 0 0 1-2 6 3 3 0 0 1-6 1",drop:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",leaf:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.500-4.800 10-10 10zM2 21c0-3 1.900-5.400 5.100-6C9.500 14.500 12 13 13 12",clock:"M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",heart:"M19 14c1.500-1.500 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z",flask:"M9 2h6M10 2v6L4 20a1.500 1.500 0 0 0 1.300 2h13.400a1.500 1.500 0 0 0 1.300-2L14 8V2M7 15h10"};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const card=([i,t,p])=>`<article><span class="ic"><svg viewBox="0 0 24 24"><path d="${IC[i]}"/></svg></span><h3>${esc(t)}</h3><p>${esc(p)}</p></article>`;
let lang=localStorage.getItem("b12lang")||"en";
function render(){
  const d=D[lang];
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#lang").textContent=lang==="ar"?"English":"العربية";
  $$("[data-k]").forEach(e=>e.textContent=d[e.dataset.k]);
  $$("[data-ul]").forEach(e=>e.innerHTML=d[e.dataset.ul].map(x=>`<li>${esc(x)}</li>`).join(""));
  $$("[data-cards]").forEach(e=>e.innerHTML=d[e.dataset.cards].map(card).join(""));
  const ids=["home","what","product","who","benefits","safety","about","refs","order"];
  $("#menu").innerHTML=d.nav.map((n,i)=>`<a href="#${ids[i]}">${n}</a>`).join("");
  $("[data-spec]").innerHTML=d.spec.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
  $("[data-rda]").innerHTML=d.rda.map(([a,b])=>`<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("");
  $("[data-tl]").innerHTML=d.tl.map(([a,b])=>`<li><b>${esc(a)}</b>${esc(b)}</li>`).join("");
  const open=$$("[data-faq] details").map(x=>x.open);
  $("[data-faq]").innerHTML=d.faq.map(([q,a],i)=>`<details${open[i]?" open":""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  $("[data-refs]").innerHTML=d.refs.map(([t,u])=>`<li>${esc(t)}${u?`<a href="${u}" target="_blank" rel="noopener">${u}</a>`:""}</li>`).join("");
  const c=CONFIG,links=[[c.whatsapp&&"https://wa.me/"+c.whatsapp.replace(/\D/g,""),d.c_wa],[c.email&&"mailto:"+c.email,d.c_mail],[c.instagram,d.c_ig]];
  $("[data-contact]").innerHTML=links.map(([u,t])=>u?`<a class="btn" href="${u}" target="_blank" rel="noopener">${t}</a>`:`<span class="btn off" aria-disabled="true">${t} – ${d.c_off}</span>`).join("");
  $("[data-formbtn]").innerHTML=c.formUrl?`<a class="btn pri" href="${c.formUrl}" target="_blank" rel="noopener">${d.f_btn}</a><small>${d.f_on}</small>`:`<span class="btn pri off" aria-disabled="true">${d.f_btn}</span><small>${d.f_off}</small>`;
  spy();
}
function spy(){const h=location.hash;$$("#menu a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===h))}
$("#lang").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("b12lang",lang)}catch(e){}render()};
$("#burger").onclick=e=>{const m=$("#menu").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",m)};
$("#menu").onclick=e=>{if(e.target.tagName==="A")$("#menu").classList.remove("open")};
addEventListener("hashchange",spy);
render();
