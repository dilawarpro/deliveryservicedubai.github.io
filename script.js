(()=>{
const $=s=>document.querySelector(s), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#yr').textContent=new Date().getFullYear();
Fancybox.bind('[data-fancybox]',{});

/* ---- Confetti on load (brand colours) ---- */
if(!reduce){const c=['#12C2B3','#FFB02E','#FF5A5F','#0A2A5E'];
 setTimeout(()=>{confetti({particleCount:50,disableForReducedMotion:true,spread:80,origin:{x:.2,y:.4},colors:c});confetti({particleCount:50,spread:80,origin:{x:.8,y:.4},colors:c})},600)}

/* ---- GSAP: scroll reveals + counters ---- */
gsap.registerPlugin(ScrollTrigger);
if(!reduce){
 gsap.from('.hero h1,.hero .lead',{y:30,opacity:0,stagger:.12,duration:.8,ease:'power3.out',clearProps:'all'});
 gsap.from('.hero-img',{opacity:0,duration:1,ease:'power2.out',clearProps:'all'});
 ScrollTrigger.batch('.card-s,.step,.gallery a',{start:'top 92%',once:true,onEnter:b=>gsap.fromTo(b,{y:30,opacity:0},{y:0,opacity:1,duration:.6,stagger:.08,ease:'power2.out',overwrite:true})});
}
document.querySelectorAll('[data-n]').forEach(el=>{const o={v:0};
 gsap.to(o,{v:+el.dataset.n,duration:2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 95%'},onUpdate:()=>el.textContent=Math.round(o.v)})});

/* ---- Daily countdown to midnight ---- */
function tick(){const n=new Date(),e=new Date(n);e.setHours(24,0,0,0);let d=Math.floor((e-n)/1000);
 const p=x=>String(x).padStart(2,'0');$('#h').textContent=p(Math.floor(d/3600));$('#m').textContent=p(Math.floor(d%3600/60));$('#s').textContent=p(d%60)}
tick();setInterval(tick,1000);

/* ---- Toastify: recent-order social proof ---- */
const names=['Khalid Al Mansoori','Mariam Al Suwaidi','Saeed Al Nuaimi','Fatima Al Mazrouei','Rashid Al Shamsi','Noura Al Ketbi','Hamdan Al Falasi','Latifa Al Dhaheri','Mohammed Al Marri','Shamsa Al Ameri'];
const items=['ordered biryani delivery from Al Mallah','booked grocery delivery in Dubai Marina','booked medicine delivery in Deira','sent documents from Business Bay to Sharjah','ordered a laptop delivery in JLT','booked garment delivery in Al Barsha'];
const flag='<img src="https://flagcdn.com/w20/ae.png" alt="UAE flag" width="20" style="border-radius:3px;margin-right:6px">';
const pick=a=>a[Math.floor(Math.random()*a.length)];
function toast(){Toastify({text:`${flag}<b>${pick(names)}</b> ${pick(items)} <small class="text-secondary">${Math.ceil(Math.random()*20)} min ago</small>`,escapeMarkup:false,duration:6000,gravity:'bottom',position:'center',close:true,className:'dsd',stopOnFocus:true,offset:{y:16}}).showToast()}
setTimeout(function loop(){toast();setTimeout(loop,16000+Math.random()*10000)},7000);

/* ---- Chatbot: flow tree, suggestions change with topic ---- */
const flows={
 start:{t:"Salam! 👋 I'm the DSD assistant. What would you like delivered in the UAE today?",s:['Food','Groceries','Medicine','Documents','Pricing']},
 Food:{t:"Any restaurant, any emirate. Tell us the place and we collect and deliver it hot, usually in 35 to 60 minutes.",s:['Pricing','How fast?','Book now']},
 Groceries:{t:"Send a list or a store name. Fresh items stay chilled and arrive the same hour.",s:['Pricing','How fast?','Book now']},
 Medicine:{t:"We pick up from any pharmacy, discreetly, day or night. Prescription items need a valid prescription.",s:['Pricing','Coverage','Book now']},
 Documents:{t:"Secure handover with confirmation, ideal for contracts, visas and tenders.",s:['Pricing','Coverage','Book now']},
 Pricing:{t:"You get one fixed price before pickup. First delivery today is 15% off with code DSD15, and the offer ends at midnight.",s:['Book now','How fast?','Coverage']},
 'How fast?':{t:"Dubai: 30 to 60 minutes. Other emirates: same day. Want a rider now?",s:['Book now','Coverage','Pricing']},
 Coverage:{t:"All seven emirates, 24/7: Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah and UAQ.",s:['Book now','Pricing']},
 'Book now':{t:"Great choice! Call or WhatsApp +971 55 168 6939 and mention DSD15 to save 15%.",s:['Call now','WhatsApp','End chat']},
 'Not now':{t:"No problem. Keep our number handy: late-night cravings and urgent documents are our speciality.",s:['Book now','End chat']}
};
const body=$('#cbody'),sug=$('#sug');let started=false,asked=0;
const add=(t,c)=>{const d=document.createElement('div');d.className='msg '+c;d.textContent=t;body.append(d);body.scrollTop=body.scrollHeight};
function show(k){const f=flows[k];add(f.t,'bot');sug.innerHTML='';f.s.forEach(x=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>pickOpt(x);sug.append(b)})}
function end(){add('This conversation has been ended. Please contact our customer support for more details','bot');
 sug.innerHTML='<a href="tel:+971551686939" class="btn btn-call w-100"><i class="fa-solid fa-phone-volume"></i> Call customer support</a>'}
function pickOpt(x){add(x,'me');
 if(x==='Call now'){location.href='tel:+971551686939';return end()}
 if(x==='WhatsApp'){window.open('https://wa.me/971551686939','_blank');return end()}
 if(x==='End chat')return end();
 asked++; if(asked>=4&&x!=='Book now'){show('Pricing');return}  /* nudge toward booking after 4 questions */
 show(flows[x]?x:'Not now')}
$('#cb').onclick=()=>{$('#chat').classList.toggle('open');if(!started){started=true;show('start')}};
$('#cx').onclick=()=>$('#chat').classList.remove('open');
})();