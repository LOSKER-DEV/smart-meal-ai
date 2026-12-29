import {INGREDIENTS,DISTRIBUTIONS,buildDistribution,calculateRemaining,generatePlan} from './engine.js';

const $=id=>document.getElementById(id);
const state={
  distribution:'one',
  custom:[{kind:'meal',calories:900},{kind:'snack',calories:300}],
  available:new Set(),excluded:new Set(),
  history:load('smartMealHistory',[]),
  ratings:load('smartMealRatings',{})
};
function load(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function save(){localStorage.setItem('smartMealHistory',JSON.stringify(state.history.slice(-200)));localStorage.setItem('smartMealRatings',JSON.stringify(state.ratings))}
function el(tag,text,className){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(className)n.className=className;return n}
function button(text,onClick,pressed){const b=el('button',text);b.type='button';if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));b.addEventListener('click',onClick);return b}

function syncRemaining(){try{$('remaining').value=calculateRemaining($('target').value,$('consumed').value)}catch{} updatePreview()}
function remaining(){return Number($('remaining').value)}

function renderDistributions(){
  const box=$('distributionOptions');box.replaceChildren();
  for(const [key,value] of Object.entries(DISTRIBUTIONS)){
    const b=button(value.label,()=>{state.distribution=key;renderDistributions();updatePreview()});
    b.className='chip';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(state.distribution===key));box.append(b);
  }
  const custom=button('توزيع مخصص',()=>{state.distribution='custom';renderDistributions();updatePreview()});
  custom.className='chip';custom.setAttribute('role','radio');custom.setAttribute('aria-checked',String(state.distribution==='custom'));box.append(custom);
  $('customBox').hidden=state.distribution!=='custom';
  renderCustom();
}
function renderCustom(){
  const box=$('customSlots');box.replaceChildren();
  state.custom.forEach((slot,index)=>{
    const row=el('div',undefined,'custom-slot');
    row.append(el('strong',slot.kind==='snack'?'سناك':'وجبة'));
    const range=document.createElement('input');range.type='range';range.min='50';range.max='2000';range.step='10';range.value=slot.calories;range.setAttribute('aria-label','سعرات الجزء');
    const number=document.createElement('input');number.type='number';number.min='50';number.max='2500';number.step='10';number.value=slot.calories;number.setAttribute('aria-label','سعرات الجزء رقمًا');
    const sync=value=>{slot.calories=Number(value);range.value=value;number.value=value;updatePreview()};
    range.addEventListener('input',()=>sync(range.value));number.addEventListener('input',()=>sync(number.value));
    const remove=button('×',()=>{if(state.custom.length>1){state.custom.splice(index,1);renderCustom();updatePreview()}});
    row.append(range,number,remove);box.append(row);
  });
}
function updatePreview(){
  try{
    const slots=buildDistribution(remaining(),state.distribution,state.custom);
    $('slotPreview').textContent='التوزيع: '+slots.map(s=>`${s.kind==='snack'?'سناك':'وجبة'} ${s.calories}`).join(' + ')+' سعرة';
    $('status').textContent='';
  }catch(error){$('slotPreview').textContent='';$('status').textContent=error.message}
  const sum=state.custom.reduce((a,s)=>a+Number(s.calories||0),0);
  $('customTotal').textContent=`المجموع ${sum} / ${remaining()}`;
}

function renderPickers(){
  const common=['egg','potato','rice','bulgur','cheese','yogurt','milk','bread','chicken','beef','lentils','beans','chickpeas','pasta','tortilla','tomato','pepper','zucchini','carrot','spinach','banana','dates','oats','shrimp'];
  for(const [boxId,set,className] of [['availablePicker',state.available,'pick'],['excludedPicker',state.excluded,'pick excluded']]){
    const box=$(boxId);box.replaceChildren();
    for(const id of common){
      const b=button(INGREDIENTS[id].ar,()=>{set.has(id)?set.delete(id):set.add(id);renderPickers()},set.has(id));
      b.className=className;box.append(b);
    }
  }
}

const palettes=[['#d94f16','#ffb020'],['#247a4d','#8bc34a'],['#6a3df0','#e05aa6'],['#0b7285','#38b2ac'],['#8b1e1e','#e07a2f']];
function visual(recipe){
  const v=el('div',recipe.kind==='snack'?'🍮':'🍽️','visual');
  const [a,b]=palettes[[...recipe.templateId].reduce((s,c)=>s+c.charCodeAt(0),0)%palettes.length];
  v.style.setProperty('--c1',a);v.style.setProperty('--c2',b);v.setAttribute('aria-hidden','true');return v;
}
function ratingFor(recipe){return state.ratings[recipe.templateId]||{}}
function updateRating(recipe,patch){state.ratings[recipe.templateId]={...ratingFor(recipe),...patch};save();renderLibrary()}

function recipeCard(recipe){
  const card=el('article',undefined,'recipe');card.append(visual(recipe));
  const body=el('div',undefined,'recipe-body');
  body.append(el('div',`${recipe.cuisine} • ${recipe.kind==='snack'?'سناك':'وجبة'} • ${recipe.minutes} دقيقة`,'meta'));
  body.append(el('h3',recipe.name));
  body.append(el('p',`الهدف ${recipe.targetCalories} سعرة • فعليًا ${recipe.totals.calories} • وزن الطبق التقريبي ${recipe.totals.grams}غ • تكلفة تقديرية ${recipe.totals.costEstimate} ر.س`,'meta'));
  const macros=el('div',undefined,'macros');
  for(const [label,value] of [['بروتين',recipe.totals.protein+'غ'],['كارب',recipe.totals.carbs+'غ'],['دهون',recipe.totals.fat+'غ'],['ألياف',recipe.totals.fiber+'غ']]){
    const m=el('div',undefined,'macro');m.append(el('b',value),el('span',label));macros.append(m);
  }
  body.append(macros);
  body.append(el('strong',`مؤشر الشبع ${recipe.satiety}/10`));
  const bar=el('div',undefined,'satiety');const fill=document.createElement('i');fill.style.width=`${recipe.satiety*10}%`;bar.append(fill);body.append(bar);

  const details=document.createElement('details');details.append(el('summary','المكونات والطريقة والبدائل'));
  const table=document.createElement('table');
  const head=document.createElement('tr');for(const h of ['المكون','الكمية','الحالة','سعرات'])head.append(el('th',h));table.append(head);
  for(const ing of recipe.ingredients){
    const tr=document.createElement('tr');
    tr.append(el('td',$('showEnglish').checked?`${ing.nameAr} (${ing.nameEn})`:ing.nameAr),el('td',`${ing.amount} ${ing.unit}`),el('td',ing.state),el('td',String(ing.calories)));
    table.append(tr);
  }
  details.append(table);
  details.append(el('h4','الطريقة'));
  const steps=document.createElement('ol');for(const step of recipe.steps)steps.append(el('li',step));details.append(steps);
  details.append(el('p',`المعدات: ${recipe.equipment.join('، ')}`));
  const subs=recipe.ingredients.filter(i=>i.substitutions.length).map(i=>`${i.nameAr} ← ${i.substitutions.join(' أو ')}`).join('؛ ');
  if(subs)details.append(el('p',`بدائل من بنده/العثيم: ${subs}`));
  details.append(el('p',recipe.estimateNote,'meta'));
  body.append(details);

  const actions=el('div',undefined,'actions');const r=ratingFor(recipe);
  actions.append(
    button(r.favorite?'★ مفضلة':'☆ مفضلة',e=>{updateRating(recipe,{favorite:!ratingFor(recipe).favorite});e.currentTarget.setAttribute('aria-pressed',String(ratingFor(recipe).favorite))},!!r.favorite),
    button('جرّبتها',e=>{updateRating(recipe,{tried:!ratingFor(recipe).tried});e.currentTarget.setAttribute('aria-pressed',String(ratingFor(recipe).tried))},!!r.tried),
    button('لا تعجبني',e=>{updateRating(recipe,{disliked:!ratingFor(recipe).disliked});e.currentTarget.setAttribute('aria-pressed',String(ratingFor(recipe).disliked))},!!r.disliked),
    button('إخفاء',()=>{updateRating(recipe,{hidden:true});card.remove()})
  );
  body.append(actions);
  for(const [label,key] of [['الطعم','taste'],['الشبع','satiety']]){
    const row=el('div',undefined,'rating');row.append(el('span',label));
    for(let n=1;n<=5;n++)row.append(button(String(n),()=>updateRating(recipe,{[key]:n}),r[key]===n));
    body.append(row);
  }
  card.append(body);return card;
}

function generate(){
  try{
    const plan=generatePlan({remaining:remaining(),distribution:state.distribution,custom:state.custom,available:[...state.available],excluded:[...state.excluded],history:state.history,ratings:state.ratings,seed:Date.now()});
    const results=$('results');results.replaceChildren();
    let generated=0;
    for(const slot of plan){
      results.append(el('h2',`${slot.kind==='snack'?'سناك':'وجبة'} — ${slot.calories} سعرة`,'slot-title'));
      if(!slot.recipes.length){results.append(el('p','لا توجد وصفات مطابقة للمكونات والاستبعادات الحالية. وسّع الاختيارات.','empty'));continue}
      const grid=el('div',undefined,'recipes');
      for(const recipe of slot.recipes){grid.append(recipeCard(recipe));state.history.push({templateId:recipe.templateId,name:recipe.name,kind:recipe.kind,calories:recipe.totals.calories,at:new Date().toISOString()});generated++}
      results.append(grid);
    }
    save();renderLibrary();
    $('status').textContent=generated?`تم توليد ${generated} وصفة ضمن أهداف السعرات.`:'لم يتم العثور على وصفات مطابقة.';
    results.scrollIntoView({behavior:'smooth',block:'start'});
  }catch(error){$('status').textContent=error.message}
}

function renderLibrary(){
  const filter=$('libraryFilter').value,box=$('library');box.replaceChildren();
  const unique=[...new Map(state.history.map(h=>[h.templateId,h])).values()].reverse();
  const rows=unique.filter(h=>{const r=state.ratings[h.templateId]||{};return filter==='all'||(filter==='favorite'&&r.favorite)||(filter==='tried'&&r.tried)||(filter==='hidden'&&r.hidden)});
  if(!rows.length){box.append(el('p','لا توجد عناصر بعد. ولّد أول خطة وستظهر هنا.','empty'));return}
  for(const h of rows){
    const item=el('div',undefined,'library-item');
    item.append(el('strong',h.name),el('div',`${h.kind==='snack'?'سناك':'وجبة'} • ${h.calories} سعرة • ${new Date(h.at).toLocaleDateString('ar-SA')}`,'meta'));
    if(state.ratings[h.templateId]?.hidden)item.append(button('إظهار مجددًا',()=>{state.ratings[h.templateId].hidden=false;save();renderLibrary()}));
    box.append(item);
  }
}

$('target').addEventListener('input',syncRemaining);
$('consumed').addEventListener('input',syncRemaining);
$('remaining').addEventListener('input',updatePreview);
$('addMeal').addEventListener('click',()=>{if(state.custom.length<5){state.custom.push({kind:'meal',calories:300});renderCustom();updatePreview()}});
$('addSnack').addEventListener('click',()=>{if(state.custom.length<5){state.custom.push({kind:'snack',calories:150});renderCustom();updatePreview()}});
$('generate').addEventListener('click',generate);
$('libraryFilter').addEventListener('change',renderLibrary);
$('clearLibrary').addEventListener('click',()=>{
  if(!confirm('حذف سجل الوجبات والمفضلة والتقييمات من هذا المتصفح نهائيًا؟'))return;
  state.history=[];state.ratings={};
  localStorage.removeItem('smartMealHistory');localStorage.removeItem('smartMealRatings');
  renderLibrary();$('status').textContent='تم مسح السجل والتقييمات من هذا المتصفح.';
});
renderDistributions();renderPickers();renderLibrary();updatePreview();
