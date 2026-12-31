const prices={bundles:{12:65,14:70,16:80,18:90,20:100,22:110,24:120,26:130,28:140,30:150},frontal13x6:{14:125,16:140,18:170,20:200,22:240},frontal13x4:{14:105,16:120,18:140,20:165,22:200},closure7x7:{14:125,16:140,18:170,20:200},closure6x6:{14:100,16:110,18:125,20:145,22:170},closure5x5:{14:90,16:100,18:110,20:130,22:140}};
const dealPrices={3:{12:180,14:195,16:225,18:255,20:285,22:315,24:345,26:375,28:400,30:430},4:{12:230,14:250,16:290,18:330,20:370,22:410,24:450,26:490,28:525,30:560}};
const $=s=>document.querySelector(s);let dealCount=3,laceChoice='none',bag=[];
const lengthSel=$('#bundleLength');function fillLengths(){lengthSel.innerHTML='';Object.keys(dealPrices[dealCount]).forEach(n=>{let o=document.createElement('option');o.value=n;o.textContent=n+'"';lengthSel.append(o)});updateBuilder()}
function currentDeal(){return dealPrices[dealCount][lengthSel.value]}
function laceLabel(){if(laceChoice==='none')return '';return laceChoice==='frontal'?$('#laceType').selectedOptions[0]?.textContent:$('#laceType').selectedOptions[0]?.textContent}
function updateBuilder(){let len=Number(lengthSel.value||12),total=currentDeal();$('#dealLabel').textContent=dealCount+' bundle deal';$('#bundleTotal').textContent='£'+total;$('#summaryText').textContent=dealCount+' bundles · '+len+' inches'+(laceChoice!=='none'?' · '+laceLabel()+' '+$('#laceLength').value+'"':'');}
document.querySelectorAll('[data-count]').forEach(b=>b.addEventListener('click',()=>{dealCount=Number(b.dataset.count);document.querySelectorAll('[data-count]').forEach(x=>x.classList.toggle('selected',x===b));fillLengths()}));
lengthSel.addEventListener('change',updateBuilder);
document.querySelectorAll('[data-lace]').forEach(b=>b.addEventListener('click',()=>{laceChoice=b.dataset.lace;document.querySelectorAll('[data-lace]').forEach(x=>x.classList.toggle('selected',x===b));$('#laceFields').classList.toggle('hidden',laceChoice==='none');let type=$('#laceType');type.innerHTML='';let opts=laceChoice==='frontal'?[['frontal13x6','13×6 HD Frontal'],['frontal13x4','13×4 HD Frontal']]:[['closure7x7','7×7 HD Closure'],['closure6x6','6×6 HD Closure'],['closure5x5','5×5 HD Closure']];opts.forEach(([v,t])=>{let o=document.createElement('option');o.value=v;o.textContent=t;type.append(o)});updateLaceLengths();updateBuilder()}));
function updateLaceLengths(){let key=$('#laceType').value;let sel=$('#laceLength');sel.innerHTML='';Object.keys(prices[key]||{}).forEach(n=>{let o=document.createElement('option');o.value=n;o.textContent=n+'"';sel.append(o)});if(sel.options.length){let closest=[...sel.options].sort((a,b)=>Math.abs(Number(a.value)-Number(lengthSel.value))-Math.abs(Number(b.value)-Number(lengthSel.value)))[0];sel.value=closest.value}}
$('#laceType').addEventListener('change',()=>{updateLaceLengths();updateBuilder()});$('#laceLength').addEventListener('change',updateBuilder);
function money(n){return '£'+n.toLocaleString('en-GB')}
function renderBag(){let ul=$('#bagItems');ul.innerHTML='';bag.forEach((item,i)=>{let li=document.createElement('li');li.textContent=item.title+' — '+money(item.price)+' bundle subtotal'+(item.lace?' · '+item.lace+' (deal price to confirm)':'');let rm=document.createElement('button');rm.textContent='REMOVE';rm.className='remove-item';rm.onclick=()=>{bag.splice(i,1);renderBag()};li.append(rm);ul.append(li)});$('#bagCount').textContent=bag.length;$('#bagTotal').textContent=money(bag.reduce((s,x)=>s+x.price,0));let body=bag.map(x=>x.title+' — '+money(x.price)+' bundle subtotal'+(x.lace?' + '+x.lace+' (please confirm discounted add-on price)':'')).join('%0D%0A');$('#emailOrder').href='mailto:?subject='+encodeURIComponent('Kekehairdos order enquiry')+'&body='+encodeURIComponent('Hello Kekehairdos,%0D%0A%0D%0AI would like to enquire about:%0D%0A'+body+'%0D%0A%0D%0APlease confirm availability, lace deal price, delivery and payment details.')}
$('#addBundle').addEventListener('click',()=>{let len=Number(lengthSel.value),lace=laceChoice==='none'?'':laceLabel()+' '+$('#laceLength').value+'"';bag.push({title:dealCount+' bundles · '+len+'"'+(lace?' · '+lace:''),price:currentDeal(),lace});renderBag();openBag()});
function openBag(){$('#bagDrawer').classList.add('open');$('#backdrop').classList.add('open');$('#bagDrawer').setAttribute('aria-hidden','false')}function closeBag(){$('#bagDrawer').classList.remove('open');$('#backdrop').classList.remove('open');$('#bagDrawer').setAttribute('aria-hidden','true')}
$('#bagOpen').onclick=openBag;$('#bagClose').onclick=closeBag;$('#backdrop').onclick=closeBag;
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.product-card').forEach(card=>card.style.display=b.dataset.filter==='all'||card.dataset.category===b.dataset.filter?'':'none')}));
const slider=$('#lengthSlider');
const lengthMap={
 12:{height:170,landmark:'Around the shoulders'},
 14:{height:200,landmark:'Just below the shoulders'},
 16:{height:230,landmark:'Around the bust'},
 18:{height:260,landmark:'Below the bust'},
 20:{height:290,landmark:'Around the waist'},
 22:{height:320,landmark:'Below the waist'},
 24:{height:350,landmark:'Around the hips'},
 26:{height:380,landmark:'Below the hips'},
 28:{height:410,landmark:'Around the upper thigh'},
 30:{height:430,landmark:'Towards the lower thigh'}
};
function updateLength(){
 const v=Number(slider.value),info=lengthMap[v]||lengthMap[20];
 $('#lengthValue').textContent=v+' inches';
 const photoIndex = v<=14 ? 1 : v<=18 ? 2 : v<=22 ? 3 : v<=26 ? 4 : v<=28 ? 5 : 6;
 const photo = $('#lengthPerson');
 const nextPhoto = 'assets/length-'+photoIndex+'.jpg';
 if (!photo.src.endsWith('/'+nextPhoto)) {
   photo.classList.add('is-changing');
   const preload = new Image();
   preload.onload = () => { photo.src = nextPhoto; photo.classList.remove('is-changing'); };
   preload.onerror = () => photo.classList.remove('is-changing');
   preload.src = nextPhoto;
 }
 photo.alt = 'Back view of a Black woman modelling approximately '+v+' inches of straight hair';
 $('#lengthModel').dataset.length=v;
 $('#lengthLandmark').textContent=info.landmark;
 $('#lengthChoose').textContent='CHOOSE '+v+' INCHES ↗';
 const markerValues=[...document.querySelectorAll('.length-ruler [data-mark]')];const nearest=markerValues.reduce((best,el)=>Math.abs(Number(el.dataset.mark)-v)<Math.abs(Number(best.dataset.mark)-v)?el:best,markerValues[0]);markerValues.forEach(el=>el.classList.toggle('active',el===nearest));
 const bundleOption=[...lengthSel.options].find(o=>Number(o.value)===v);
 if(bundleOption) lengthSel.value=String(v);
 updateBuilder();
}
slider.addEventListener('input',updateLength);
document.querySelectorAll('.length-ruler [data-mark]').forEach(el=>el.addEventListener('click',()=>{slider.value=el.dataset.mark;updateLength()}));
updateLength();
const questions=[{q:'What kind of finish are you looking for?',a:[['A full, natural look','bundle'],['A seamless frontal finish','frontal'],['A classic closure finish','closure']]},{q:'How much volume would you like?',a:[['Natural fullness','3'],['Extra fullness and volume','4']]},{q:'What length are you considering?',a:[['Short to mid length · 12–18 inches','short'],['Long · 20–24 inches','long'],['Extra long · 26–30 inches','extra']]}];let qi=0,answers=[];function showQuestion(){let q=questions[qi];$('#quizStep').textContent='QUESTION 0'+(qi+1)+' / 03';$('#quizBar').style.width=((qi+1)/3*100)+'%';$('#quizQuestion').textContent=q.q;$('#quizOptions').innerHTML='';q.a.forEach(([label,val])=>{let b=document.createElement('button');b.textContent=label;b.onclick=()=>{answers.push(val);qi++;if(qi<3)showQuestion();else showResult()};$('#quizOptions').append(b)});$('#quizResult').classList.add('hidden');$('#quizReset').classList.add('hidden');$('#quizOptions').classList.remove('hidden')}function showResult(){let kind=answers[0],count=answers[1],len=answers[2];let rec=kind==='bundle'?'Raw Vietnamese bundles':kind==='frontal'?'13×6 or 13×4 HD frontal with bundles':'A 7×7, 6×6 or 5×5 HD closure with bundles';let length=len==='short'?'12–18 inches':len==='long'?'20–24 inches':'26–30 inches';$('#quizQuestion').textContent='Your Kekehairdos starting point';$('#quizOptions').classList.add('hidden');$('#quizResult').classList.remove('hidden');$('#quizResult').innerHTML='<strong>'+rec+'</strong><br>Explore '+length+' and consider the '+(count==='3'?'3':'4')+' bundle deal for '+(count==='3'?'a full, natural look.':'extra fullness and volume.')+' Use the bundle builder to check the exact price.';$('#quizReset').classList.remove('hidden')}$('#quizReset').onclick=()=>{qi=0;answers=[];showQuestion()};showQuestion();
$('#menuToggle').onclick=()=>$('#mobileNav').classList.toggle('open');document.querySelectorAll('#mobileNav a').forEach(a=>a.addEventListener('click',()=>$('#mobileNav').classList.remove('open')));
$('#year').textContent=new Date().getFullYear();
fillLengths();