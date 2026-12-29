import test from 'node:test';
import assert from 'node:assert/strict';
import {buildDistribution,calculateRemaining,escapeHtml,generatePlan,generateRecipes,TEMPLATES} from '../public/js/engine.js';

function assertClose(recipes,target,tolerance=Math.max(15,target*.03)){
  assert.ok(recipes.length>=3,'expected at least three recipes');
  for(const recipe of recipes){
    assert.ok(Math.abs(recipe.totals.calories-target)<=tolerance,`${recipe.name}: ${recipe.totals.calories} vs ${target}`);
    assert.ok(recipe.totals.protein>0);
    assert.ok(recipe.ingredients.every(i=>i.amount>0&&i.calories>=0&&i.state));
  }
}

test('remaining calories calculation',()=>{
  assert.equal(calculateRemaining(2000,800),1200);
  assert.equal(calculateRemaining(2000,2400),0);
  assert.throws(()=>calculateRemaining(0,0));
});

test('Scenario A: 1200 kcal as one large meal',()=>{
  const [slot]=generatePlan({remaining:1200,distribution:'one',seed:'A'});
  assert.equal(slot.calories,1200);
  assertClose(slot.recipes,1200);
  assert.ok(new Set(slot.recipes.map(r=>r.cuisine)).size>=3);
  assert.ok(new Set(slot.recipes.map(r=>r.proteinSource)).size>=3);
});

test('Scenario B: 1200 kcal as 900 meal + 300 snack',()=>{
  const plan=generatePlan({remaining:1200,distribution:'custom',custom:[{kind:'meal',calories:900},{kind:'snack',calories:300}],seed:'B'});
  assert.deepEqual(plan.map(s=>[s.kind,s.calories]),[['meal',900],['snack',300]]);
  assertClose(plan[0].recipes,900);
  assertClose(plan[1].recipes,300);
});

test('Scenario C: 800 kcal as two meals',()=>{
  const plan=generatePlan({remaining:800,distribution:'two',seed:'C'});
  assert.equal(plan.reduce((a,s)=>a+s.calories,0),800);
  for(const slot of plan)assertClose(slot.recipes,slot.calories);
});

test('Scenario D: at-home eggs, potatoes, cheese, yogurt, bread',()=>{
  const [slot]=generatePlan({remaining:900,distribution:'one',available:['egg','potato','cheese','yogurt','bread'],seed:'D'});
  assertClose(slot.recipes,900);
  const selected=new Set(['egg','potato','cheese','yogurt','bread']);
  for(const recipe of slot.recipes){
    const matched=recipe.ingredients.filter(i=>selected.has(i.id));
    assert.ok(matched.length>=3,`${recipe.name} should primarily use selected ingredients`);
  }
});

test('distribution presets and custom validation',()=>{
  for(const type of ['one','two','mealSnack','twoSnack','three']){
    assert.equal(buildDistribution(1200,type).reduce((a,s)=>a+s.calories,0),1200);
  }
  assert.throws(()=>buildDistribution(1200,'custom',[{kind:'meal',calories:1000}]));
  assert.throws(()=>buildDistribution(1200,'custom',[{kind:'meal',calories:20},{kind:'meal',calories:1180}]));
  assert.throws(()=>buildDistribution(50,'one'));
});

test('exclusions and no tuna',()=>{
  assert.ok(!JSON.stringify(TEMPLATES).toLowerCase().includes('tuna'));
  const recipes=generateRecipes({targetCalories:700,count:6,excluded:['chicken','egg'],seed:'exclude'});
  assert.ok(recipes.every(r=>r.ingredients.every(i=>!['chicken','egg'].includes(i.id))));
});

test('history and disliked ratings reduce repetition',()=>{
  const first=generateRecipes({targetCalories:700,count:4,seed:'repeat'});
  const ratings=Object.fromEntries(first.map(r=>[r.templateId,{disliked:true}]));
  const next=generateRecipes({targetCalories:700,count:4,seed:'repeat',history:first,ratings});
  assert.ok(next.every(r=>!first.some(f=>f.templateId===r.templateId)));
});

test('escapeHtml neutralizes markup',()=>{
  assert.equal(escapeHtml('<img src=x onerror="alert(1)">'),'&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
});
