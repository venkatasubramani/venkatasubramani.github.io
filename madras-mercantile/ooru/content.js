'use strict';
const chapters=[
 ['Chennai',['George Town','Royapuram','Perambur','Tondiarpet','Triplicane','Mylapore','Adyar','Guindy','Velachery','Porur','Ambattur','Thiruvottiyur']],
 ['Tamil Nadu',['Kanchipuram','Vellore','Tiruchirappalli','Thanjavur','Madurai','Coimbatore','Salem','Tirunelveli']],
 ['Southern India',['Puducherry','Kochi','Bengaluru','Mysuru','Vijayawada','Visakhapatnam','Hyderabad','Warangal']],
 ['Across India',['Mumbai','Pune','Ahmedabad','Jaipur','Delhi','Chandigarh','Srinagar','Leh','Lucknow','Patna','Bhopal','Raipur','Ranchi','Bhubaneswar','Kolkata','Guwahati','Shillong','Imphal','Port Blair']]
];
const places=chapters.flatMap(c=>c[1]), pillars=['Business','Health','Skills'], buildings=['Trading house','Community kitchen','Learning workshop'], tones=['#916225','#3a7053','#426c88'];
const localTrades=['cloth counter','harbour supply store','workshop counter','tool shop','stationery stall','craft stall','grocery shop','parts counter','bookstall','produce stall','supply depot','market stall'];
const lessons=[
 ['Kitchen scale','scale','Place an empty bowl on the scale. Press tare to display zero. Add the ingredient and read the net mass in grams.'],
 ['Measuring jug','jug','Place the jug on a level surface. Pour slowly. Bring your eyes level with the liquid and read the marked volume in millilitres.'],
 ['Spreadsheet','sheet','Enter quantity in A2 and price per item in B2. Type =A2*B2 in C2. Changing either input recalculates the total.']
];
const health=[
 ['Plan a lunch','The kitchen has rice ready. Which addition gives students the widest mix of food groups?','Dal and a seasonal vegetable poriyal','A second serving of plain rice','Papad alone','Pulses add protein and vegetables add variety to a grain-based meal.'],
 ['Stock the drinks station','What should be freely available with everyday meals?','Safe drinking water','Only syrup drinks','Only energy drinks','Water is an everyday drink. Make it easy to reach at the meal counter.'],
 ['Choose a snack','The stall can offer one everyday fruit snack. Which keeps the whole fruit?','Guava slices','Strained sweetened guava juice','Guava-flavoured sweets','Whole fruit retains fibre. A fruit flavour alone does not provide the fruit.'],
 ['Read the shelf','Two packs have different serving sizes. How can students compare added sugar fairly?','Compare grams per 100 g','Compare only the front pictures','Choose the smaller packet automatically','A common quantity makes the label values comparable.'],
 ['Rotate the menu','The canteen already serves rice every day. Which plan introduces a different grain?','Offer ragi dosa on some days','Rename the rice dish','Serve rice on a different plate','Ragi is a millet. Rotating grains is one way to build variety.'],
 ['Serve a shared meal','One student has a known peanut allergy. What should the kitchen team do?','Check ingredients and follow the agreed allergy-safe preparation plan','Pick visible peanuts out after cooking','Assume a small taste is fine','Check ingredients and prevent cross-contact when preparing the agreed alternative.'],
 ['Plan a pulse dish','Which item adds a pulse to idli and vegetables?','Sambar made with dal','Extra coconut oil','A spoon of jaggery','Dal is a pulse. It adds protein and variety to a cereal-based meal.'],
 ['Set up food prep','Before handling ready-to-eat fruit, what comes first?','Wash hands with soap and safe water','Wipe hands on an apron','Put fruit directly on an unwashed board','Handwashing and clean preparation surfaces support food hygiene.'],
 ['Use the grocery budget','Which basket gives the neighbourhood kitchen more variety?','Rice, green gram, greens and banana','Several brands of polished rice','Three flavours of biscuits','Different food groups contribute different nutrients. Local seasonal produce can help vary a menu.']
];
function question(id,p,l){
 const n=places.indexOf(id), ix=(n+l*3)%9, count=5+(n*3+l*2)%12, unit=8+(n+l)%8, cost=unit-3, fixed=6+(n%3)*3;
 const make=(title,prompt,correct,others,why,demo)=>({title,prompt,correct,others,why,demo});
 if(p===1){const [a,b,c,d,e,f]=health[ix];return make(a,b,c,[d,e],f)}
 if(p===2){const demo=(n+l)%3,qty=count*25, bowl=100+n*5;
 if(demo===0)return make('Weigh the stock',l===0?'Your empty bowl weighs '+bowl+' g. Which control resets the display before adding stock?':'The scale reads '+(qty+bowl)+' g including a '+bowl+' g bowl. What is the stock’s net mass?',l===0?'Tare':qty+' g',l===0?['Hold','Power off']:[(qty+bowl)+' g',(qty+2*bowl)+' g'],'Tare subtracts the container. Gross mass minus the bowl equals net mass.',demo);
 if(demo===1)return make('Measure a batch',l===0?'Where should your eyes be when reading a measuring jug?':'A batch needs '+(count*50)+' mL. You have poured '+(count*50-100)+' mL. How much more is needed?',l===0?'Level with the liquid':'100 mL',l===0?['Above the jug','Below the counter']:['50 mL','200 mL'],'Use a level surface and read the marking at eye level. Subtract the volume already poured from the target.',demo);
 return make('Calculate an invoice',l===0?'Quantity is in A2 and unit price in B2. Which formula gives sales revenue?':'Your sheet lists '+count+' items at ₹'+unit+' each. What should the revenue cell show?',l===0?'=A2*B2':'₹'+count*unit,l===0?['=A2+B2','=A2/B2']:['₹'+(count+unit),'₹'+(count*unit+unit)],'Revenue equals quantity multiplied by selling price. A formula recalculates when the inputs change.',demo)}
 const shop=localTrades[n%localTrades.length], money=v=>'₹'+v;
 let data=[
 ['Count revenue','At your '+shop+', '+count+' items sell for ₹'+unit+' each. What is the revenue?',count*unit,count+unit,count*cost,'Multiply units sold by the selling price. Expenses come later.'],
 ['Find gross profit','You buy '+count+' items for ₹'+cost+' each and sell all at ₹'+unit+'. How much gross profit do you earn?',count*3,count*unit,count*cost,'Gross profit is revenue minus the cost of the goods sold.'],
 ['Set the price','An item costs ₹'+cost+'. You want ₹3 gross profit per sale. What selling price meets that target?',unit,cost,cost+6,'Add the target profit per unit to the unit cost.'],
 ['Cover the stall fee','Your stall fee is ₹'+fixed+'. Each sale contributes ₹3 after unit costs. How many sales cover the fee?',fixed/3,fixed,fixed/3+2,'Break-even units equal fixed costs divided by contribution per unit.'],
 ['Count cash','You start with ₹100 and pay ₹'+count*3+' for stock. Before any sales, how much cash remains?',100-count*3,100+count*3,count*3,'Buying stock uses cash immediately even though the items remain in inventory.'],
 ['Plan inventory','You expect '+(count+4)+' orders and already have 4 units. How many more units fill the forecast?',count,count+4,count+8,'Subtract usable stock on hand from the forecast.'],
 ['Allow for waste','You prepare '+count+' portions at ₹'+cost+' each. Two go unsold. What did those unsold portions cost you?',2*cost,2*unit,count*cost,'The cost of waste is the number of wasted portions multiplied by their preparation cost.'],
 ['Close the books','You sell '+count+' items and earn ₹3 per item before a ₹'+fixed+' stall fee. What is net profit?',count*3-fixed,count*3,count*3+fixed,'Subtract the fixed fee from the total contribution.'],
 ['Check a supplier quote','A supplier quotes ₹'+(count*unit)+' for '+count+' items. What is the price per item?',unit,count*unit,unit+3,'Divide the total quoted price by the quantity before comparing suppliers.']
 ][ix];let [a,b,c,d,e,f]=data,fmt=[3,5].includes(ix)?String:money;return make(a,b,fmt(c),[fmt(d),fmt(e)].filter(v=>v!==fmt(c)),f)}

const districtBriefs=[
 'A cloth merchant needs help turning George Town orders into a steady neighbourhood business.',
 'The Royapuram harbour crew needs reliable supplies and a kitchen that can serve a busy shift.',
 'In Perambur, a repair workshop is ready to train its first student apprentices.',
 'Set up a tool counter and a shared lunch kitchen for Tondiarpet’s workshop crews.',
 'Help a Triplicane stationery stall plan for the start of a school term.',
 'A Mylapore craft seller needs to price small batches without losing money.',
 'Build a grocery counter near an Adyar school and design its everyday snack menu.',
 'A Guindy parts supplier wants a clearer system for weighing stock and recording sales.',
 'A Velachery bookstall is preparing for its neighbourhood reading club.',
 'In Porur, turn a small produce stall into a reliable supplier for the community kitchen.',
 'Help an Ambattur depot teach apprentices how to check quantities before dispatch.',
 'Bring the market, kitchen and workshop together for Thiruvottiyur’s community trading day.'
];
