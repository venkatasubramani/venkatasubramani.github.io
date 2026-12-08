'use strict';
// Hand-drawn isometric tiles use a shared projection so upgrades occupy the same plot.
function paintTown(index,lv){
 const c=document.getElementById('scene').getContext('2d'),W=880,H=410;
 const poly=(points,col)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()};
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const ell=(x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()};
 let seed=33+index;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#89cbd3');grad.addColorStop(.56,'#ffdfa5');grad.addColorStop(1,'#eabb82');c.fillStyle=grad;c.fillRect(0,0,W,H);
 ell(735,58,25,25,'#ffe3a0');
 for(let i=0;i<17;i++){let x=r()*W,y=12+r()*67;ell(x,y,20+r()*23,4+r()*4,'#f4ecd3')}
 for(let i=0;i<76;i++){let x=i*12,y=92-r()*32;rect(x,y,8+r()*17,104-y,'#91b9ad');if(i%7===0)rect(x+3,y-9,2,11,'#91b9ad')}
 rect(0,97,W,H,'#65adb0');for(let i=0;i<400;i++)rect(r()*W,101+r()*300,4+r()*22,1,'#9acac1');
 const land=[[0,166],[176,126],[321,144],[455,119],[664,136],[880,191],[880,410],[0,410]];poly(land,'#dec899');poly(land.map(([x,y])=>[x,y+6]),'#bdd396');
 const xy=(a,b)=>[435+(a-b)*51,119+(a+b)*17],tile=(a,b,dx,dy,col,z=0)=>poly([[a,b],[a+dx,b],[a+dx,b+dy],[a,b+dy]].map(([i,j])=>{let [x,y]=xy(i,j);return [x,y-z]}),col);
 function block(a,b,w,d,h,top,left,right,z=0){let [x,y]=xy(a,b+d),[u,v]=xy(a+w,b+d),[s,t]=xy(a+w,b);poly([[x,y-z],[u,v-z],[u,v-z-h],[x,y-z-h]],left);poly([[u,v-z],[s,t-z],[s,t-z-h],[u,v-z-h]],right);tile(a,b,w,d,top,z+h)}
 for(let a=-4;a<15;a++)for(let b=-4;b<15;b++){let [x,y]=xy(a,b);if(y<150||x< -60||x>940)continue;tile(a,b,.98,.98,['#b9cb8b','#c3cf94','#c1c98a'][Math.floor(r()*3)]);if(a===3||b===4||a===8)tile(a,b,1,1,'#dfc293')}
 function palm(x,y,s){ell(x+4,y+1,12*s,4*s,'#91a77e');poly([[x-2*s,y],[x+2*s,y],[x+5*s,y-30*s],[x+2*s,y-30*s]],'#846647');for(let i=0;i<7;i++){let k=(i-3)*6*s;poly([[x+4*s,y-29*s],[x+k*.6,y-(39-Math.abs(i-3))*s],[x+k,y-(29-Math.abs(i-3)*2)*s],[x+k*.5,y-32*s]],i%2?'#317860':'#498c5d')}}
 function house(a,b,type,level,minor){let w=minor?.76:1.55,d=minor?.75:1.25,h=(minor?14:22)+level*6;let roof=['#ce7753','#6d937b','#7198aa'][type],wall=['#e4ad78','#efe0a7','#c2d3c5'][type];tile(a+.1,b+.1,w+.1,d+.1,'#a7ad83');block(a,b,w,d,h,roof,wall,'#a48c70');block(a-.04,b-.04,w+.08,d+.08,4,roof,'#9e6952','#865e4c',h);for(let k=0;k<(minor?2:4);k++){let [x,y]=xy(a+.14+k*(minor?.3:.33),b+d);rect(x,y-h+5,5,7,'#456968')}if(!minor){let [x,y]=xy(a+.65,b+d);rect(x,y-12,10,13,'#6e6251');if(level){block(a+.25,b+.25,.85,.58,6+level*4,'#edd6ab',wall,'#a98f6f',h+4)}if(type===0){for(let j=0;j<5;j++)tile(a+j*w/5,b+d,w/5,.23,j%2?'#fff0ce':'#bd6051',h-3)}else if(type===1){let [x,y]=xy(a+w,b+.2);rect(x-3,y-h-14,5,11,'#926a53')}else{tile(a+.2,b+.15,.68,.5,'#426477',h+5+level*5)}}}
 let objects=[];for(let a=-4;a<15;a++)for(let b=-4;b<15;b++){let [x,y]=xy(a,b);if(y<155||y>430||x<0||x>880||a===3||a===8||b===4)continue;if([[2,3],[5,3],[5,6]].some(([u,v])=>Math.abs(u-a)<2&&Math.abs(v-b)<2))continue;let chance=r();if(chance<.30)objects.push([y,()=>house(a,b,Math.abs(a+b)%3,0,true)]);else if(chance<.66)objects.push([y,()=>palm(x,y,.72)])}
 ;[[2,3],[5,3],[5,6]].forEach(([a,b],i)=>objects.push([xy(a,b)[1],()=>house(a,b,i,lv[i],false)]));objects.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 for(let n=0;n<3;n++){let x=70+n*300,y=121+(n%2)*5;poly([[x,y],[x+30,y],[x+24,y+5],[x+7,y+5]],'#805b47');poly([[x+13,y-2],[x+13,y-18],[x+23,y-2]],'#fae5ae')}
}
