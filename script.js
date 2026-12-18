
var WA='5542999999999';
var cars=[
{brand:'Mercedes-Benz',name:'AMG GT Coupé',price:1899000,img:'mercedes.jpg',hp:'585 cv',acc:'3,2 s',top:'318 km/h',motor:'V8 biturbo 4.0',desc:'O esportivo definitivo da estrela: capô infinito, ronco de V8 e precisão alemã em cada curva.'},
{brand:'Bentley',name:'Continental GT',price:2799000,img:'bentley.webp',hp:'659 cv',acc:'3,6 s',top:'335 km/h',motor:'W12 6.0',desc:'Luxo artesanal britânico com coração de doze cilindros. Chegar nunca foi tão elegante.'},
{brand:'Jaguar',name:'F-Type R',price:989000,img:'jaguar.webp',hp:'575 cv',acc:'3,5 s',top:'300 km/h',motor:'V8 supercharged 5.0',desc:'O felino mais afiado da Jaguar: design escultural e um ronco que arrepia.'},
{brand:'Audi',name:'R8 V10 Plus',price:2199000,img:'audi.jpg',hp:'610 cv',acc:'3,2 s',top:'330 km/h',motor:'V10 aspirado 5.2',desc:'DNA de pista, tração quattro e um V10 aspirado que gira até 8.700 rpm.'},
{brand:'Aston Martin',name:'DB12',price:2499000,img:'aston.jpg',hp:'680 cv',acc:'3,6 s',top:'325 km/h',motor:'V8 biturbo 4.0',desc:'O super tourer britânico: força bruta vestida de alfaiataria.'},
{brand:'BMW',name:'M8 Competition',price:1599000,img:'bmw.webp',hp:'625 cv',acc:'3,2 s',top:'305 km/h',motor:'V8 biturbo 4.4',desc:'O topo da linha M: luxo de série 8 com alma de carro de corrida.'}
];
function brl(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
/* marquee */
var mqTxt='<span>Ultrapasse seus limites <i>///</i></span><span>Capture momentos ao dirigir <i>///</i></span><span>0 a 100 em 1,8s <i>///</i></span>';
document.getElementById('mq').innerHTML=mqTxt+mqTxt+mqTxt+mqTxt;
/* counters */
document.querySelectorAll('[data-count]').forEach(function(el){
  var end=parseFloat(el.dataset.count),dec=parseInt(el.dataset.dec||0),t0=null;
  function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1);var v=end*(1-Math.pow(1-p,3));
    el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);
});
/* hero parallax */
var heroCar=document.getElementById('heroCar'),heroImg=heroCar.querySelector('img');
document.querySelector('.hero').addEventListener('pointermove',function(e){
  var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
  heroImg.style.transform='rotateY('+(x*10)+'deg) rotateX('+(-y*8)+'deg) translate('+(x*18)+'px,'+(y*14)+'px)';
});
/* accelerator */
var speed=0,holding=false,tStart=0,reached=false,last=performance.now();
var speedEl=document.getElementById('speed'),prog=document.getElementById('prog'),msg=document.getElementById('accelMsg');
function loop(now){
  var dt=(now-last)/1000;last=now;
  if(holding){if(speed===0&&!reached)tStart=now;speed=Math.min(speed+dt*62,350);
    if(speed>=100&&!reached){reached=true;var t=((now-tStart)/1000).toFixed(2).replace('.',',');
      msg.textContent='Você fez 0 a 100 em '+t+'s. O ROADSTER elétrico faz em 1,8s. 😏';}}
  else{speed=Math.max(speed-dt*90,0);if(speed===0)reached=false;}
  speedEl.textContent=Math.round(speed);
  prog.style.strokeDashoffset=754-(754*Math.min(speed,350)/350)*0.75;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
var pedal=document.getElementById('pedal');
pedal.addEventListener('pointerdown',function(e){e.preventDefault();holding=true;pedal.textContent='ACELERANDO…'});
['pointerup','pointerleave','pointercancel'].forEach(function(ev){pedal.addEventListener(ev,function(){holding=false;pedal.textContent='SEGURE PARA ACELERAR'})});
/* brands + grid */
var brands=['Todas'].concat(cars.map(function(c){return c.brand}));
var brandsEl=document.getElementById('brands'),grid=document.getElementById('grid');
brands.forEach(function(b,i){
  var btn=document.createElement('button');btn.className='brand'+(i===0?' on':'');btn.textContent=b;
  btn.onclick=function(){document.querySelectorAll('.brand').forEach(function(x){x.classList.remove('on')});btn.classList.add('on');
    document.querySelectorAll('.card').forEach(function(card){card.classList.toggle('hide',b!=='Todas'&&card.dataset.brand!==b)});};
  brandsEl.appendChild(btn);
});
cars.forEach(function(c,i){
  var d=document.createElement('article');d.className='card reveal';d.dataset.brand=c.brand;
  d.innerHTML='<img src="'+c.img+'" alt="'+c.brand+' '+c.name+'"><div class="card-body">'+
    '<div class="mk">'+c.brand+'</div><h3>'+c.name+'</h3>'+
    '<div class="specs"><span>'+c.hp+'</span><span>0–100 · '+c.acc+'</span><span>'+c.top+'</span></div>'+
    '<div class="price"><small>a partir de</small>'+brl(c.price)+'</div>'+
    '<button class="btn">Explorar</button></div>';
  d.querySelector('button').onclick=function(){openModal(i)};
  grid.appendChild(d);
});
/* modal */
var modal=document.getElementById('modal'),cur=0;
function openModal(i){cur=i;var c=cars[i];
  document.getElementById('mImg').src=c.img;document.getElementById('mImg').alt=c.brand+' '+c.name;
  document.getElementById('mBrand').textContent=c.brand;
  document.getElementById('mName').textContent=c.name;
  document.getElementById('mDesc').textContent=c.desc;
  document.getElementById('mSpecs').innerHTML=
    '<div><span>Motor</span>'+c.motor+'</div><div><span>Potência</span>'+c.hp+'</div>'+
    '<div><span>0 a 100 km/h</span>'+c.acc+'</div><div><span>Velocidade máxima</span>'+c.top+'</div>';
  document.getElementById('mPrice').textContent=brl(c.price);
  document.getElementById('mWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Olá! Tenho interesse no '+c.brand+' '+c.name+' ('+brl(c.price)+') da ROADSTER.');
  modal.classList.add('open');
}
document.getElementById('mClose').onclick=function(){modal.classList.remove('open')};
modal.addEventListener('click',function(e){if(e.target===modal)modal.classList.remove('open')});
document.getElementById('mSim').onclick=function(){modal.classList.remove('open');
  document.getElementById('simModel').value=cur;calcSim();
  document.getElementById('simulador').scrollIntoView({behavior:'smooth'});};
/* interior tabs */
var tabsData=[
{t:'Inteligente',h:'Inteligente',p:'Assistente de condução que lê a estrada à frente, ajusta suspensão e tração em milissegundos e aprende o seu jeito de dirigir.'},
{t:'Intuitivo',h:'Intuitivo',p:'Telas curvas, comandos por voz e gestos: tudo responde sem você tirar os olhos da estrada — nem as mãos do volante.'},
{t:'Futurista',h:'Futurista',p:'Luz ambiente programável, som imersivo de 1.500 W e materiais nobres costurados à mão. O futuro, com cheiro de couro novo.'}
];
var tabsEl=document.getElementById('tabs');
tabsData.forEach(function(tb,i){
  var b=document.createElement('button');b.className='tab'+(i===0?' on':'');b.textContent=tb.t;
  b.onclick=function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    document.getElementById('intTitle').textContent=tb.h;document.getElementById('intText').textContent=tb.p;};
  tabsEl.appendChild(b);
});
document.getElementById('intTitle').textContent=tabsData[0].h;
document.getElementById('intText').textContent=tabsData[0].p;
/* simulator */
var simModel=document.getElementById('simModel'),tdModel=document.getElementById('tdModel');
cars.forEach(function(c,i){
  simModel.innerHTML+='<option value="'+i+'">'+c.brand+' '+c.name+' — '+brl(c.price)+'</option>';
  tdModel.innerHTML+='<option>'+c.brand+' '+c.name+'</option>';
});
function calcSim(){
  var c=cars[simModel.value],downPct=+document.getElementById('simDown').value,
      months=+document.getElementById('simMonths').value,rate=+document.getElementById('simRate').value/100;
  var down=c.price*downPct/100,fin=c.price-down;
  var pmt=fin*rate/(1-Math.pow(1+rate,-months));
  document.getElementById('downOut').textContent=downPct+'% · '+brl(down);
  document.getElementById('monthsOut').textContent=months+' meses';
  document.getElementById('rateOut').textContent=(rate*100).toFixed(1).replace('.',',')+'% a.m.';
  document.getElementById('simMonth').innerHTML=brl(pmt)+'<span>/mês</span>';
  document.getElementById('simDetail').textContent=c.brand+' '+c.name+' de '+brl(c.price)+': entrada de '+brl(down)+' e '+months+' parcelas de '+brl(pmt)+'. Total financiado: '+brl(fin)+'.';
  return {c:c,down:down,months:months,pmt:pmt};
}
['simModel','simDown','simMonths','simRate'].forEach(function(id){document.getElementById(id).addEventListener('input',calcSim)});
calcSim();
document.getElementById('simSend').onclick=function(){var s=calcSim();
  var txt='Olá! Fiz uma simulação na ROADSTER: '+s.c.brand+' '+s.c.name+' ('+brl(s.c.price)+'), entrada de '+brl(s.down)+' e '+s.months+'x de '+brl(s.pmt)+'. Pode me passar mais detalhes?';
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');};
/* test drive */
document.getElementById('tdForm').addEventListener('submit',function(e){e.preventDefault();
  var name=document.getElementById('tdName').value,model=tdModel.value,date=document.getElementById('tdDate').value;
  var nice=date?date.split('-').reverse().join('/'):'';
  var txt='Olá! Sou '+name+' e quero agendar um test drive do '+model+' no dia '+nice+' na ROADSTER de Ponta Grossa.';
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
