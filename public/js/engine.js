// Smart Meal AI local recipe engine.
// Nutrition values are generic per-100g/ml reference estimates, not brand labels.

export const INGREDIENTS = {
  egg:{ar:'بيض كامل',en:'Whole eggs',kcal:143,protein:12.6,carbs:0.7,fat:9.5,fiber:0,cost:1.2,unit:'g',state:'raw',pantry:false,subs:['yogurt','cheese']},
  potato:{ar:'بطاطس',en:'Potatoes',kcal:77,protein:2,carbs:17,fat:.1,fiber:2.2,cost:.45,unit:'g',state:'raw',pantry:false,subs:['sweetPotato','rice']},
  sweetPotato:{ar:'بطاطا حلوة',en:'Sweet potatoes',kcal:86,protein:1.6,carbs:20,fat:.1,fiber:3,cost:.7,unit:'g',state:'raw',pantry:false,subs:['potato']},
  rice:{ar:'أرز بسمتي',en:'Basmati rice',kcal:360,protein:7,carbs:79,fat:.6,fiber:1.3,cost:.55,unit:'g',state:'raw/dry',pantry:false,subs:['bulgur']},
  bulgur:{ar:'برغل',en:'Bulgur',kcal:342,protein:12,carbs:76,fat:1.3,fiber:18,cost:.6,unit:'g',state:'raw/dry',pantry:false,subs:['rice','oats']},
  pasta:{ar:'مكرونة',en:'Pasta',kcal:371,protein:13,carbs:75,fat:1.5,fiber:3.2,cost:.65,unit:'g',state:'raw/dry',pantry:false,subs:['rice','bulgur']},
  oats:{ar:'شوفان',en:'Oats',kcal:389,protein:17,carbs:66,fat:7,fiber:10,cost:.8,unit:'g',state:'raw/dry',pantry:false,subs:['bulgur']},
  bread:{ar:'خبز بر',en:'Whole-wheat bread',kcal:247,protein:13,carbs:41,fat:3.4,fiber:7,cost:.7,unit:'g',state:'as served',pantry:false,subs:['tortilla']},
  tortilla:{ar:'تورتيلا',en:'Tortillas',kcal:310,protein:8,carbs:52,fat:7,fiber:3,cost:1.4,unit:'g',state:'as served',pantry:false,subs:['bread']},
  flour:{ar:'دقيق بر',en:'Whole-wheat flour',kcal:340,protein:13,carbs:72,fat:2.5,fiber:11,cost:.35,unit:'g',state:'raw/dry',pantry:true,subs:['oats']},
  chicken:{ar:'صدور دجاج',en:'Chicken breast',kcal:165,protein:31,carbs:0,fat:3.6,fiber:0,cost:2.2,unit:'g',state:'raw',pantry:false,subs:['beef','egg']},
  beef:{ar:'لحم بقري مفروم',en:'Ground beef',kcal:250,protein:26,carbs:0,fat:15,fiber:0,cost:4.5,unit:'g',state:'raw',pantry:false,subs:['chicken','lentils']},
  shrimp:{ar:'روبيان',en:'Shrimp',kcal:99,protein:24,carbs:.2,fat:.3,fiber:0,cost:6,unit:'g',state:'raw',pantry:false,subs:['chicken']},
  lentils:{ar:'عدس',en:'Lentils',kcal:352,protein:25,carbs:60,fat:1,fiber:11,cost:.7,unit:'g',state:'raw/dry',pantry:false,subs:['beans','chickpeas']},
  beans:{ar:'فاصوليا حمراء',en:'Kidney beans',kcal:333,protein:24,carbs:60,fat:.8,fiber:25,cost:.8,unit:'g',state:'raw/dry',pantry:false,subs:['lentils','chickpeas']},
  chickpeas:{ar:'حمص',en:'Chickpeas',kcal:364,protein:19,carbs:61,fat:6,fiber:17,cost:.8,unit:'g',state:'raw/dry',pantry:false,subs:['beans','lentils']},
  yogurt:{ar:'زبادي كامل الدسم',en:'Full-fat yogurt',kcal:97,protein:9,carbs:3.6,fat:5,fiber:0,cost:1.1,unit:'g',state:'as served',pantry:false,subs:['milk','cheese']},
  milk:{ar:'حليب كامل الدسم',en:'Whole milk',kcal:61,protein:3.2,carbs:4.8,fat:3.3,fiber:0,cost:.55,unit:'ml',state:'as served',pantry:false,subs:['yogurt']},
  cheese:{ar:'جبن موزاريلا',en:'Mozzarella cheese',kcal:280,protein:28,carbs:3.1,fat:17,fiber:0,cost:3.2,unit:'g',state:'as served',pantry:false,subs:['feta','yogurt']},
  feta:{ar:'جبن فيتا',en:'Feta cheese',kcal:264,protein:14,carbs:4,fat:21,fiber:0,cost:3.5,unit:'g',state:'as served',pantry:false,subs:['cheese']},
  creamCheese:{ar:'جبن كريمي',en:'Cream cheese',kcal:342,protein:6,carbs:4,fat:34,fiber:0,cost:2.8,unit:'g',state:'as served',pantry:false,subs:['yogurt','cheese']},
  tomato:{ar:'طماطم',en:'Tomatoes',kcal:18,protein:.9,carbs:3.9,fat:.2,fiber:1.2,cost:.6,unit:'g',state:'raw',pantry:false,subs:['pepper']},
  onion:{ar:'بصل',en:'Onions',kcal:40,protein:1.1,carbs:9,fat:.1,fiber:1.7,cost:.35,unit:'g',state:'raw',pantry:true,subs:['pepper']},
  pepper:{ar:'فلفل رومي',en:'Bell peppers',kcal:31,protein:1,carbs:6,fat:.3,fiber:2.1,cost:.9,unit:'g',state:'raw',pantry:false,subs:['tomato','zucchini']},
  zucchini:{ar:'كوسا',en:'Zucchini',kcal:17,protein:1.2,carbs:3.1,fat:.3,fiber:1,cost:.6,unit:'g',state:'raw',pantry:false,subs:['pepper','carrot']},
  carrot:{ar:'جزر',en:'Carrots',kcal:41,protein:.9,carbs:10,fat:.2,fiber:2.8,cost:.45,unit:'g',state:'raw',pantry:false,subs:['zucchini']},
  spinach:{ar:'سبانخ',en:'Spinach',kcal:23,protein:2.9,carbs:3.6,fat:.4,fiber:2.2,cost:1.2,unit:'g',state:'raw',pantry:false,subs:['zucchini']},
  cucumber:{ar:'خيار',en:'Cucumber',kcal:15,protein:.7,carbs:3.6,fat:.1,fiber:.5,cost:.5,unit:'g',state:'raw',pantry:false,subs:['tomato']},
  lettuce:{ar:'خس',en:'Lettuce',kcal:15,protein:1.4,carbs:2.9,fat:.2,fiber:1.3,cost:.8,unit:'g',state:'raw',pantry:false,subs:['cucumber']},
  corn:{ar:'ذرة',en:'Corn',kcal:96,protein:3.4,carbs:21,fat:1.5,fiber:2.4,cost:.9,unit:'g',state:'cooked/drained',pantry:false,subs:['peas']},
  peas:{ar:'بازلاء',en:'Peas',kcal:81,protein:5.4,carbs:14,fat:.4,fiber:5.7,cost:.9,unit:'g',state:'cooked/drained',pantry:false,subs:['corn']},
  oliveOil:{ar:'زيت زيتون',en:'Olive oil',kcal:884,protein:0,carbs:0,fat:100,fiber:0,cost:3.5,unit:'ml',state:'as served',pantry:true,subs:['butter']},
  butter:{ar:'زبدة',en:'Butter',kcal:717,protein:.9,carbs:.1,fat:81,fiber:0,cost:3,unit:'g',state:'as served',pantry:true,subs:['oliveOil']},
  peanutButter:{ar:'زبدة فول سوداني',en:'Peanut butter',kcal:588,protein:25,carbs:20,fat:50,fiber:6,cost:2.2,unit:'g',state:'as served',pantry:false,subs:['yogurt']},
  dates:{ar:'تمر',en:'Dates',kcal:282,protein:2.5,carbs:75,fat:.4,fiber:8,cost:2,unit:'g',state:'as served',pantry:false,subs:['banana']},
  banana:{ar:'موز',en:'Banana',kcal:89,protein:1.1,carbs:23,fat:.3,fiber:2.6,cost:.6,unit:'g',state:'raw',pantry:false,subs:['apple','dates']},
  apple:{ar:'تفاح',en:'Apple',kcal:52,protein:.3,carbs:14,fat:.2,fiber:2.4,cost:.9,unit:'g',state:'raw',pantry:false,subs:['banana']},
  popcorn:{ar:'ذرة فشار',en:'Popcorn kernels',kcal:387,protein:13,carbs:78,fat:4.5,fiber:15,cost:.8,unit:'g',state:'raw/dry',pantry:false,subs:['oats']},
  honey:{ar:'عسل',en:'Honey',kcal:304,protein:.3,carbs:82,fat:0,fiber:.2,cost:5,unit:'g',state:'as served',pantry:true,subs:['dates']},
  cocoa:{ar:'كاكاو',en:'Cocoa powder',kcal:228,protein:20,carbs:58,fat:14,fiber:37,cost:3,unit:'g',state:'raw/dry',pantry:true,subs:['dates']},
  tomatoPaste:{ar:'معجون طماطم',en:'Tomato paste',kcal:82,protein:4.3,carbs:19,fat:.5,fiber:4.1,cost:1,unit:'g',state:'as served',pantry:true,subs:['tomato']},
  garlic:{ar:'ثوم',en:'Garlic',kcal:149,protein:6.4,carbs:33,fat:.5,fiber:2.1,cost:1.5,unit:'g',state:'raw',pantry:true,subs:['onion']},
  lemon:{ar:'ليمون',en:'Lemon',kcal:29,protein:1.1,carbs:9,fat:.3,fiber:2.8,cost:.8,unit:'g',state:'raw',pantry:true,subs:['yogurt']},
  tahini:{ar:'طحينة',en:'Tahini',kcal:595,protein:17,carbs:21,fat:54,fiber:9,cost:3,unit:'g',state:'as served',pantry:false,subs:['yogurt','peanutButter']}
};

const T=(id,name,cuisine,protein,form,minutes,equipment,items,steps)=>({id,name,cuisine,protein,form,minutes,equipment,items,steps,kind:'meal'});
const S=(id,name,cuisine,protein,form,minutes,equipment,items,steps)=>({id,name,cuisine,protein,form,minutes,equipment,items,steps,kind:'snack'});

export const TEMPLATES=[
T('keema-bulgur','كيمة لحم هندية مع برغل وخضار','هندي','beef','skillet',35,['مقلاة واسعة','قدر'],[['beef',180],['bulgur',90],['peas',120],['tomato',180],['onion',100],['oliveOil',12],['garlic',8]],['حمّر البصل والثوم في الزيت حتى يذبلا.','أضف اللحم وفتّته حتى يتحمّر ويتبخر ماؤه.','أضف الطماطم والبهارات الهندية المتوفرة واترك الصلصة تتكثف.','اسلق البرغل في ماء مملح ثم اخلطه مع البازلاء.','قدّم الكيمة فوق البرغل مع عصرة ليمون إن توفرت.']),
T('saudi-chicken-tray','صينية دجاج وخضار على الطريقة السعودية','سعودي','chicken','tray',50,['صينية فرن','فرن'],[['chicken',220],['potato',300],['carrot',150],['zucchini',180],['onion',100],['tomatoPaste',35],['oliveOil',15]],['تبّل الدجاج والخضار بمعجون الطماطم والزيت والبهارات المشكلة.','رتّبها في صينية مع قليل من الماء وغطّها.','اخبزها حتى ينضج الدجاج ثم اكشفها للتحمير.','قدّمها ساخنة مع سلطة خيار إن رغبت.']),
T('feta-pasta','مكرونة كريمية بالفيتا والسبانخ','متوسطي','dairy','pasta',25,['قدر','مقلاة'],[['pasta',110],['feta',70],['yogurt',150],['spinach',120],['tomato',180],['oliveOil',10],['garlic',6]],['اسلق المكرونة واحتفظ بكوب من ماء السلق.','شوّح الثوم والطماطم والسبانخ حتى تذبل.','اخفض النار وقلّب الزبادي والفيتا مع ماء السلق حتى تصبح صلصة.','اخلط المكرونة وقدّمها فورًا.']),
T('egg-okonomiyaki','فطيرة بيض وخضار على الطريقة الآسيوية','آسيوي','egg','skillet',25,['مقلاة غير لاصقة','وعاء'],[['egg',200],['flour',70],['cabbageOrZucchini',0],['zucchini',220],['carrot',100],['cheese',50],['oliveOil',10]],['اخفق البيض مع الدقيق وقليل من الماء والملح.','اخلط الخضار المبشورة والجبن.','اطهُ الخليط في مقلاة مدهونة على نار هادئة حتى يتماسك.','اقلبه بحذر وحمّر الوجه الثاني.']),
T('loaded-potato-beef','بطاطس محشية باللحم والجبن','أمريكي','beef','loaded potato',45,['فرن أو قلاية هوائية','مقلاة'],[['potato',420],['beef',150],['cheese',60],['yogurt',100],['corn',100],['onion',70]],['اخبز البطاطس حتى تلين تمامًا.','حمّر اللحم والبصل والذرة وتبّلها.','افتح البطاطس واهرِس لبّها مع الزبادي.','احشها باللحم والجبن وأعدها للفرن حتى يذوب الجبن.']),
T('chicken-quesadilla','كاساديا دجاج وذرة وفلفل','مكسيكي','chicken','quesadilla',25,['مقلاة'],[['tortilla',120],['chicken',180],['cheese',70],['corn',100],['pepper',120],['yogurt',80]],['اشوِ الدجاج وقطّعه شرائح وتبّله بالبابريكا والكمون.','احشِ التورتيلا بالدجاج والجبن والذرة والفلفل.','حمّرها من الجهتين حتى تذوب الجبن وتقرمش.','قدّمها مع الزبادي المتبل.']),
T('lentil-soup-bread','شوربة عدس كثيفة مع خبز محمص','شرق أوسطي','lentils','soup',35,['قدر','خلاط اختياري'],[['lentils',110],['potato',180],['carrot',150],['onion',100],['oliveOil',12],['bread',70],['lemon',30]],['شوّح البصل والجزر في الزيت.','أضف العدس والبطاطس والماء واطهُ حتى يلين الكل.','اهرِس جزئيًا لتبقى كثيفة ومشبعة.','قدّمها مع الليمون والخبز المحمص.']),
T('turkish-eggs','بيض تركي بالزبادي والزبدة الحارة','تركي','egg','skillet',20,['مقلاة','وعاء'],[['egg',200],['yogurt',250],['bread',110],['butter',15],['garlic',5],['cucumber',150]],['اخلط الزبادي مع الثوم والملح واتركه بحرارة الغرفة.','اسلق البيض أو اقلِه بحيث يبقى الصفار طريًا.','ذوّب الزبدة مع بابريكا أو شطة.','ضع البيض فوق الزبادي واسكب الزبدة وقدّمه مع الخبز.']),
T('shrimp-pasta','مكرونة روبيان بالثوم والليمون','إيطالي','shrimp','pasta',25,['قدر','مقلاة'],[['pasta',120],['shrimp',200],['zucchini',180],['tomato',180],['oliveOil',15],['garlic',8],['lemon',30]],['اسلق المكرونة واحتفظ بماء السلق.','شوّح الروبيان سريعًا وارفعه.','اطهُ الخضار والثوم ثم أعد الروبيان.','اخلط المكرونة وماء السلق والليمون.']),
T('bean-burrito-bowl','طبق أرز وفاصوليا مكسيكي','مكسيكي','beans','rice bowl',30,['قدر','مقلاة'],[['rice',90],['beans',90],['corn',120],['pepper',150],['cheese',45],['yogurt',100],['tomato',150]],['اطهُ الأرز والفاصوليا المنقوعة حتى تلين.','شوّح الفلفل والذرة ببهارات مكسيكية.','رتّب المكونات في طبق عميق.','أضف الجبن والزبادي والطماطم.']),
T('chickpea-curry','كاري حمص وبطاطس مع أرز','هندي','chickpeas','curry',40,['قدر'],[['chickpeas',100],['potato',250],['rice',75],['tomato',200],['onion',100],['yogurt',100],['oliveOil',12]],['شوّح البصل والبهارات ثم الطماطم.','أضف الحمص المنقوع والبطاطس والماء.','اطهُ حتى تلين البطاطس ويتكثف الكاري.','قلّب الزبادي بعيدًا عن الغليان وقدّمه مع الأرز.']),
T('beef-shawarma-wrap','راب شاورما لحم بصلصة طحينة','شرق أوسطي','beef','wrap',30,['مقلاة'],[['tortilla',110],['beef',190],['potato',220],['tahini',35],['yogurt',80],['tomato',130],['lettuce',80]],['تبّل اللحم واشوِه على نار عالية.','اخبز شرائح البطاطس حتى تتحمر.','اخلط الطحينة والزبادي والليمون والماء.','لفّ المكونات وحمّر الراب.']),
T('chicken-biryani','برياني دجاج منزلي مبسط','هندي','chicken','rice',50,['قدر بغطاء'],[['chicken',220],['rice',100],['yogurt',130],['onion',140],['peas',100],['oliveOil',15],['tomato',150]],['حمّر البصل حتى يذهب لونه.','تبّل الدجاج بالزبادي والبهارات واطهُه جزئيًا.','أضف الأرز المنقوع والماء والبازلاء.','غطِّ القدر على نار هادئة حتى ينضج الأرز.']),
T('egg-potato-hash','هاش بطاطس وبيض وجبن','أمريكي','egg','skillet',30,['مقلاة واسعة'],[['potato',380],['egg',200],['cheese',55],['pepper',150],['onion',100],['oliveOil',12]],['حمّر مكعبات البطاطس في الزيت حتى تقرمش.','أضف البصل والفلفل وتبّل.','اصنع فراغات واكسر البيض فيها وغطِّ المقلاة.','رش الجبن وقدّمها عندما يتماسك البيض.']),
T('yogurt-potato-bake','صينية بطاطس بالزبادي والجبن والبيض','متوسطي','egg','casserole',45,['صينية فرن'],[['potato',420],['egg',150],['yogurt',220],['cheese',60],['spinach',100],['onion',80]],['اسلق شرائح البطاطس نصف سلقة.','اخفق البيض والزبادي والملح والفلفل.','رتّب البطاطس والسبانخ واسكب الخليط.','اخبز حتى يتماسك ثم أضف الجبن للتحمير.']),
T('cheese-omelette-sandwich','ساندويتش أومليت جبن وخضار مشبع','أمريكي','egg','sandwich',18,['مقلاة'],[['bread',130],['egg',200],['cheese',60],['tomato',150],['lettuce',70],['yogurt',70]],['اصنع أومليت سميكًا بالبيض الكامل.','حمّص الخبز وادهنه بزبادي متبل.','ضع الأومليت والجبن والخضار.','اضغط الساندويتش في المقلاة حتى يذوب الجبن.']),
T('potato-cheese-soup','شوربة بطاطس وجبن كريمية','أمريكي','dairy','soup',35,['قدر'],[['potato',450],['milk',300],['cheese',70],['carrot',120],['onion',100],['butter',12],['bread',60]],['شوّح البصل والجزر في الزبدة.','أضف البطاطس والماء واطهُ حتى تلين.','اهرِس جزئيًا ثم أضف الحليب والجبن.','قدّمها مع خبز محمص.']),
T('bulgur-lentil-pilaf','مجدرة برغل وعدس ببصل مكرمل','شرق أوسطي','lentils','pilaf',40,['قدر','مقلاة'],[['bulgur',100],['lentils',90],['onion',180],['oliveOil',18],['yogurt',150],['cucumber',180]],['اسلق العدس حتى يقترب من النضج.','كرمل البصل ببطء في الزيت.','أضف البرغل وماء العدس واطهُ على نار هادئة.','قدّمها مع البصل والزبادي والخيار.']),
T('italian-beef-pasta','مكرونة لحم بصلصة طماطم غنية','إيطالي','beef','pasta',35,['قدر','مقلاة عميقة'],[['pasta',115],['beef',180],['tomato',250],['carrot',100],['onion',100],['cheese',40],['oliveOil',10]],['حمّر اللحم والبصل والجزر.','أضف الطماطم واترك الصلصة تتكثف.','اسلق المكرونة واخلطها مع الصلصة.','قدّمها مع الجبن.']),
T('asian-chicken-rice','دجاج آسيوي بالخضار والأرز','آسيوي','chicken','rice bowl',30,['مقلاة واسعة','قدر'],[['chicken',210],['rice',90],['carrot',130],['zucchini',180],['pepper',130],['oliveOil',12],['garlic',7]],['اطهُ الأرز.','شوّح الدجاج على نار عالية ثم ارفعه.','اطهُ الخضار سريعًا مع الثوم والزنجبيل إن توفر.','أعد الدجاج وقدّمه فوق الأرز.']),
T('saudi-jareesh-style','جريش مبسط بالدجاج والزبادي','سعودي','chicken','porridge',55,['قدر ثقيل'],[['bulgur',110],['chicken',200],['yogurt',200],['onion',120],['butter',15],['milk',150]],['اسلق الدجاج وفتّته واحتفظ بالمرق.','اطهُ البرغل في المرق مع التقليب حتى يلين.','أضف الدجاج والحليب ثم الزبادي تدريجيًا.','قدّمه مع بصل محمر بالزبدة.']),
T('homemade-pizza','بيتزا منزلية بالخضار والجبن','إيطالي','dairy','pizza',40,['فرن','صينية'],[['flour',150],['cheese',90],['tomatoPaste',45],['pepper',130],['onion',80],['oliveOil',12],['yogurt',80]],['اعجن الدقيق والزبادي والملح واترك العجينة ترتاح.','افردها وادهنها بصلصة الطماطم.','أضف الخضار والجبن.','اخبز على حرارة عالية حتى تتحمر الحواف.']),
T('turkish-beef-pide','فطيرة لحم تركية مفتوحة','تركي','beef','flatbread',45,['فرن','مقلاة'],[['flour',140],['beef',170],['tomato',160],['pepper',120],['onion',100],['cheese',45],['yogurt',70]],['اعجن الدقيق والزبادي واتركه يرتاح.','اطهُ اللحم مع الخضار حتى يجف.','افرد العجينة على شكل قارب واحشها.','اخبزها ثم أضف الجبن في النهاية.']),
T('mediterranean-chickpea-salad','سلطة حمص وبرغل مشبعة بالفيتا','متوسطي','chickpeas','salad bowl',25,['قدر','وعاء كبير'],[['chickpeas',100],['bulgur',75],['feta',60],['cucumber',220],['tomato',220],['oliveOil',15],['lemon',35]],['اطهُ الحمص والبرغل وبرّدهما قليلًا.','قطّع الخضار واخلطها مع الليمون والزيت.','أضف الحمص والبرغل والفيتا.','اتركها عشر دقائق لتتشرب النكهة.']),
T('egg-fried-rice','أرز مقلي بالبيض والخضار','آسيوي','egg','rice',22,['مقلاة واسعة'],[['rice',95],['egg',200],['peas',130],['carrot',120],['onion',80],['oliveOil',14]],['اطهُ الأرز وبرّده قليلًا.','اصنع بيضًا مخفوقًا وارفعه.','شوّح الخضار ثم الأرز على نار عالية.','أعد البيض وتبّل وقدّم.']),
T('chicken-potato-curry','كاري دجاج وبطاطس كريمي','هندي','chicken','curry',40,['قدر'],[['chicken',210],['potato',320],['yogurt',150],['tomato',200],['onion',110],['oliveOil',13],['rice',60]],['شوّح البصل والبهارات والطماطم.','أضف الدجاج والبطاطس والماء.','اطهُ حتى تلين البطاطس.','قلّب الزبادي وقدّمه مع أرز.']),
T('bean-cheese-quesadilla','كاساديا فاصوليا وجبن وذرة','مكسيكي','beans','quesadilla',25,['مقلاة','قدر'],[['tortilla',120],['beans',85],['cheese',75],['corn',110],['pepper',130],['yogurt',90]],['اطهُ الفاصوليا واهرِس جزءًا منها.','احشِ التورتيلا بالفاصوليا والجبن والخضار.','حمّرها من الجهتين.','قدّمها مع زبادي متبل.']),
T('saudi-margoug-style','مرقوق خضار ولحم مبسط','سعودي','beef','stew',60,['قدر واسع'],[['beef',180],['flour',110],['potato',250],['zucchini',180],['carrot',130],['tomato',220],['onion',110]],['اطهُ اللحم مع البصل والطماطم حتى يقترب من النضج.','أضف الخضار والماء.','أضف رقائق عجين الدقيق والماء تدريجيًا.','اتركه على نار هادئة حتى تتكثف المرقة.']),
T('yogurt-egg-bread-bowl','وعاء خبز وبيض وزبادي بالأعشاب','متوسطي','egg','bowl',20,['مقلاة'],[['bread',120],['egg',180],['yogurt',220],['cheese',45],['cucumber',180],['tomato',160]],['حمّص مكعبات الخبز.','اقلِ البيض أو اسلقه.','اخلط الزبادي مع ملح وأعشاب متوفرة.','رتّب الخبز والخضار والبيض واسكب الزبادي.']),

S('yogurt-banana','زبادي كامل الدسم بالموز والعسل','متوسطي','dairy','yogurt bowl',8,['وعاء'],[['yogurt',220],['banana',110],['honey',12],['oats',20]],['اخلط الزبادي والعسل.','أضف الموز والشوفان وقدّمه باردًا.']),
S('dates-yogurt','تمر محشو بزبادي وقرفة','شرق أوسطي','dairy','dates',10,['وعاء'],[['dates',70],['yogurt',150],['peanutButter',18]],['اخلط الزبادي وزبدة الفول السوداني.','احشِ التمر بالخليط ورش قرفة إن توفرت.']),
S('popcorn-cheese','فشار منزلي بالجبن','أمريكي','dairy','popcorn',12,['قدر بغطاء'],[['popcorn',55],['butter',10],['cheese',25]],['سخّن القدر وأضف الذرة وغطّه مع الهز.','ذوّب الزبدة وقلّبها مع الفشار.','رش الجبن المبشور فورًا.']),
S('banana-oat-pancakes','بان كيك موز وشوفان بالكاكاو','أمريكي','egg','pancakes',18,['مقلاة'],[['banana',120],['oats',55],['egg',100],['cocoa',10],['yogurt',80]],['اهرِس الموز واخلطه مع البيض والشوفان والكاكاو.','اطهُ أقراصًا صغيرة على نار هادئة.','قدّمها مع الزبادي.']),
S('date-yogurt-mousse','موس زبادي بالتمر والهيل','شرق أوسطي','dairy','dessert',12,['خلاط'],[['yogurt',240],['dates',65],['milk',60],['cocoa',5]],['انقع التمر في الحليب الدافئ.','اخلطه مع الزبادي حتى يصبح كريميًا.','برّده قليلًا وقدّمه.']),
S('apple-peanut-yogurt','تفاح بزبدة فول سوداني وزبادي','أمريكي','dairy','fruit bowl',8,['وعاء'],[['apple',180],['peanutButter',28],['yogurt',130]],['اخلط الزبادي وزبدة الفول السوداني.','قدّمه غموسًا لشرائح التفاح.']),
S('rice-pudding','رز بالحليب بالهيل','شرق أوسطي','dairy','dessert',30,['قدر'],[['rice',35],['milk',320],['dates',45],['yogurt',60]],['اطهُ الأرز في الحليب على نار هادئة مع التقليب.','أضف التمر المفروم والهيل.','برّده وقلّب الزبادي قبل التقديم.']),
S('egg-cheese-toast','توست بيض وجبن صغير','أمريكي','egg','toast',12,['مقلاة'],[['bread',70],['egg',100],['cheese',35],['tomato',100]],['اقلِ البيض وحمّص الخبز.','ضع الجبن والطماطم وقدّمه ساخنًا.']),
S('hummus-veg','حمص مهروس مع خضار وخبز','شرق أوسطي','chickpeas','dip',20,['خلاط'],[['chickpeas',65],['tahini',22],['yogurt',70],['cucumber',180],['bread',45]],['اخلط الحمص المطهو والطحينة والزبادي والليمون.','قدّمه مع الخيار والخبز المحمص.']),
S('oat-date-bites','كرات شوفان وتمر وزبدة فول سوداني','أمريكي','peanut','energy bites',15,['وعاء'],[['oats',60],['dates',70],['peanutButter',35],['cocoa',8]],['اهرِس التمر واخلطه ببقية المكونات.','شكّل كرات وبرّدها حتى تتماسك.']),
S('sweet-potato-yogurt','بطاطا حلوة مشوية بزبادي وقرفة','متوسطي','dairy','baked snack',40,['فرن'],[['sweetPotato',280],['yogurt',140],['honey',10]],['اخبز البطاطا حتى تلين.','افتحها وأضف الزبادي والعسل والقرفة.']),
S('fruit-cheese-plate','طبق فاكهة وجبن وزبادي','متوسطي','dairy','plate',8,['طبق'],[['apple',150],['banana',90],['cheese',45],['yogurt',100]],['قطّع الفاكهة ورتّبها مع الجبن.','قدّم الزبادي بجانبها.'])
].map(t=>({...t,items:t.items.filter(([id,g])=>INGREDIENTS[id]&&g>0)}));

export function escapeHtml(value=''){
  return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

export function calculateRemaining(target,consumed){
  const t=Number(target),c=Number(consumed);
  if(!Number.isFinite(t)||!Number.isFinite(c)||t<=0||c<0) throw new Error('Invalid calorie values');
  return Math.max(0,Math.round(t-c));
}

export const DISTRIBUTIONS={
  one:{label:'وجبة واحدة كبيرة',slots:[['meal',1]]},
  two:{label:'وجبتان',slots:[['meal',.64],['meal',.36]]},
  mealSnack:{label:'وجبة + سناك',slots:[['meal',.77],['snack',.23]]},
  twoSnack:{label:'وجبتان + سناك',slots:[['meal',.55],['meal',.32],['snack',.13]]},
  three:{label:'ثلاث وجبات أصغر',slots:[['meal',.4],['meal',.35],['meal',.25]]}
};

export function buildDistribution(remaining,type='one',custom=null){
  const total=Math.round(Number(remaining));
  if(!Number.isFinite(total)||total<100||total>5000) throw new Error('Remaining calories must be between 100 and 5000');
  let slots;
  if(type==='custom'){
    if(!Array.isArray(custom)||custom.length<1||custom.length>5) throw new Error('Custom distribution needs 1–5 slots');
    slots=custom.map(s=>({kind:s.kind==='snack'?'snack':'meal',calories:Math.round(Number(s.calories))}));
    if(slots.some(s=>!Number.isFinite(s.calories)||s.calories<50)) throw new Error('Each slot must be at least 50 kcal');
    const sum=slots.reduce((a,s)=>a+s.calories,0);
    if(Math.abs(sum-total)>1) throw new Error(`Custom slots total ${sum}, expected ${total}`);
    return slots;
  }
  const preset=DISTRIBUTIONS[type];
  if(!preset) throw new Error('Unknown distribution');
  slots=preset.slots.map(([kind,ratio])=>({kind,calories:Math.round(total*ratio)}));
  slots[0].calories+=total-slots.reduce((a,s)=>a+s.calories,0);
  return slots;
}

function nutritionFor(items){
  const totals={calories:0,protein:0,carbs:0,fat:0,fiber:0,cost:0,grams:0};
  const detailed=items.map(([id,amount])=>{
    const ing=INGREDIENTS[id],f=amount/100;
    const row={id,nameAr:ing.ar,nameEn:ing.en,amount,unit:ing.unit,state:ing.state,calories:ing.kcal*f,protein:ing.protein*f,carbs:ing.carbs*f,fat:ing.fat*f,fiber:ing.fiber*f,cost:(ing.cost||0)*f,substitutions:(ing.subs||[]).map(s=>INGREDIENTS[s]?.ar).filter(Boolean)};
    for(const k of ['calories','protein','carbs','fat','fiber','cost']) totals[k]+=row[k];
    totals.grams+=amount;
    return row;
  });
  return {items:detailed,totals};
}

function satietyScore(totals){
  const proteinDensity=totals.protein/Math.max(1,totals.calories)*100;
  const fiberDensity=totals.fiber/Math.max(1,totals.calories)*100;
  const volume=totals.grams/Math.max(1,totals.calories);
  return Math.max(1,Math.min(10,Math.round((proteinDensity*.55+fiberDensity*1.4+volume*2.2)*10)/10));
}

function scaleTemplate(template,target){
  const base=nutritionFor(template.items).totals.calories;
  const factor=target/base;
  let items=template.items.map(([id,g])=>[id,Math.max(3,Math.round(g*factor))]);
  // Fine-tune with the largest flexible ingredient to land close to target.
  for(let i=0;i<12;i++){
    const current=nutritionFor(items).totals.calories;
    const diff=target-current;
    if(Math.abs(diff)<=Math.max(4,target*.006)) break;
    const candidates=items.map(([id,g],idx)=>({id,g,idx,kcal:INGREDIENTS[id].kcal/100})).filter(x=>x.kcal>0).sort((a,b)=>b.g-a.g);
    const c=candidates[0];
    const delta=Math.round(diff/c.kcal);
    if(!delta) break;
    items[c.idx][1]=Math.max(3,c.g+delta);
  }
  const {items:detailed,totals}=nutritionFor(items);
  return {
    id:`${template.id}-${target}-${Math.round(totals.calories)}`,
    templateId:template.id,name:template.name,cuisine:template.cuisine,proteinSource:template.protein,form:template.form,kind:template.kind,
    targetCalories:target,minutes:template.minutes,equipment:template.equipment,steps:template.steps,
    ingredients:detailed.map(r=>({...r,amount:Math.round(r.amount),calories:Math.round(r.calories),protein:+r.protein.toFixed(1),carbs:+r.carbs.toFixed(1),fat:+r.fat.toFixed(1),fiber:+r.fiber.toFixed(1),cost:+r.cost.toFixed(2)})),
    totals:{calories:Math.round(totals.calories),protein:+totals.protein.toFixed(1),carbs:+totals.carbs.toFixed(1),fat:+totals.fat.toFixed(1),fiber:+totals.fiber.toFixed(1),costEstimate:+totals.cost.toFixed(2),grams:Math.round(totals.grams)},
    satiety:satietyScore(totals),
    estimateNote:'القيم الغذائية والتكلفة تقديرات عامة وليست بيانات ملصق منتج محدد.'
  };
}

function hashSeed(value){let h=2166136261;for(const c of String(value)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function seededRandom(seed){let s=seed||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}

export function generateRecipes({targetCalories,kind='meal',count=4,available=[],excluded=[],history=[],ratings={},seed=Date.now()}={}){
  const target=Math.round(Number(targetCalories));
  if(!Number.isFinite(target)||target<50||target>2500) throw new Error('Invalid recipe calorie target');
  const availableSet=new Set(available),excludedSet=new Set(excluded);
  const recent=new Set(history.slice(-30).map(h=>h.templateId||h));
  const rand=seededRandom(hashSeed(seed));
  let pool=TEMPLATES.filter(t=>t.kind===kind);
  pool=pool.filter(t=>!t.items.some(([id])=>excludedSet.has(id)));
  if(availableSet.size){
    const scored=pool.map(t=>{
      const nonPantry=t.items.filter(([id])=>!INGREDIENTS[id].pantry);
      const matched=nonPantry.filter(([id])=>availableSet.has(id));
      const base=nutritionFor(t.items);
      const matchedCalories=matched.reduce((sum,[id,g])=>sum+INGREDIENTS[id].kcal*g/100,0);
      return {t,ratio:nonPantry.length?matched.length/nonPantry.length:1,calorieRatio:matchedCalories/base.totals.calories,missing:nonPantry.filter(([id])=>!availableSet.has(id)).length};
    }).filter(x=>x.ratio>=.6&&x.calorieRatio>=.55);
    pool=scored.sort((a,b)=>b.calorieRatio-a.calorieRatio||a.missing-b.missing).map(x=>x.t);
  }
  const ranked=pool.map(t=>{
    const rating=ratings[t.id]||{};
    let score=rand()*10;
    if(recent.has(t.id)) score-=18;
    if(rating.disliked||rating.hidden) score-=100;
    if(rating.favorite) score+=5;
    score+=((rating.taste||0)+(rating.satiety||0))*1.2;
    return {t,score};
  }).sort((a,b)=>b.score-a.score);
  const chosen=[],usedProtein=new Set(),usedCuisine=new Set();
  for(const {t} of ranked){
    if(chosen.length>=count) break;
    if(chosen.length<Math.min(3,count)&&(usedProtein.has(t.protein)||usedCuisine.has(t.cuisine))&&ranked.length>count+3) continue;
    chosen.push(t);usedProtein.add(t.protein);usedCuisine.add(t.cuisine);
  }
  for(const {t} of ranked){if(chosen.length>=count)break;if(!chosen.includes(t))chosen.push(t)}
  return chosen.map(t=>scaleTemplate(t,target));
}

export function generatePlan({remaining,distribution='one',custom=null,available=[],excluded=[],history=[],ratings={},seed=Date.now(),countPerSlot=4}={}){
  const slots=buildDistribution(remaining,distribution,custom);
  return slots.map((slot,index)=>({
    ...slot,index,
    recipes:generateRecipes({targetCalories:slot.calories,kind:slot.kind,count:countPerSlot,available,excluded,history,ratings,seed:`${seed}-${index}-${slot.kind}`})
  }));
}
