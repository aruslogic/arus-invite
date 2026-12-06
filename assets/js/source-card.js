import {templates,demoCouples} from './catalog.js?v=collections2027';
const params=new URLSearchParams(location.search);
const template=templates.find(t=>t.id===params.get('template'))||templates[0];
const paletteIndex=Math.max(0,Math.min(4,Number(params.get('color'))||0));
const [paletteName,bg,ink,accent,stage]=template.palette[paletteIndex];
const [groom,bride,dateText,day,time,venue,families]=demoCouples[templates.indexOf(template)];
const monthNumber={Januari:0,Februari:1,Mac:2,April:3,Mei:4,Jun:5,Julai:6,Ogos:7,September:8,Oktober:9,November:10,Disember:11};
const dateParts=dateText.split(' ');
const date=new Date(Number(dateParts[2]),monthNumber[dateParts[1]],Number(dateParts[0]),0,0,0);
function parseClock(label){const match=label.trim().match(/(\d{1,2})(?:[.:](\d{2}))?\s*(pagi|tengah hari|petang|malam)/i);if(!match)return[11,0];let hour=Number(match[1]),minute=Number(match[2]||0);const part=match[3].toLowerCase();if(part==='tengah hari')hour=hour===12?12:hour+12;else if((part==='petang'||part==='malam')&&hour<12)hour+=12;else if(part==='pagi'&&hour===12)hour=0;return[hour,minute];}
const [startLabel,endLabel]=time.split(' - ');date.setHours(...parseClock(startLabel),0,0);const eventEnd=new Date(date);eventEnd.setHours(...parseClock(endLabel),0,0);if(eventEnd<=date)eventEnd.setDate(eventEnd.getDate()+1);
const dateLong=dateText.toUpperCase();
const page=document.querySelector('#cardPage');
page.classList.add(`theme-${template.id}`);
page.style.setProperty('--paper',bg);page.style.setProperty('--ink',ink);page.style.setProperty('--accent',accent);page.style.setProperty('--wash',stage);
document.querySelector('meta[name="theme-color"]').content=bg;
document.title=`${template.name} � ${groom} & ${bride} | Arus Invite`;
const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
['coverGroom','heroGroom','fullGroom'].forEach(id=>set(id,groom));
['coverBride','heroBride','fullBride'].forEach(id=>set(id,bride));
set('coverDate',dateLong);set('heroTitle','WALIMATULURUS');set('heroDay',day.toUpperCase());set('heroDate',dateText.toUpperCase());set('heroVenue',venue.toUpperCase());set('familyNames',families);set('detailDate',`${day}, ${dateText}`);set('detailTime',time);set('detailVenue',venue);set('detailAddress',`${venue}, Malaysia`);set('schedule',`${time.split(' - ')[0]} � Majlis bermula\n${time.split(' - ')[1]} � Majlis berakhir`);set('galleryInitials',`${groom[0]} � ${bride[0]}`);set('footerNames',`${groom} & ${bride}`);set('hashtag',`#${groom}${bride}`);
const toast=document.querySelector('#toast');let toastTimer;
function say(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800);}
const openButton=document.querySelector('#openCard');
openButton.addEventListener('click',()=>{document.querySelector('#cover').classList.add('is-opening');setTimeout(()=>{document.querySelector('#cover').hidden=true;document.querySelector('#invitation').hidden=false;document.querySelector('#invitation').classList.add('is-visible');window.scrollTo(0,0);},650);});
document.querySelector('#shareButton').addEventListener('click',async()=>{const shareData={title:document.title,text:`Jemputan ${groom} & ${bride} - ${dateText}`,url:location.href};try{if(navigator.share)await navigator.share(shareData);else{await navigator.clipboard.writeText(location.href);say('Pautan jemputan disalin.');}}catch(error){if(error.name!=='AbortError')say('Salin pautan daripada bar alamat.');}});
document.querySelector('#musicToggle').addEventListener('click',()=>say('Muzik pilihan pasangan ditambah selepas tempahan.'));
const dialog=document.querySelector('#detailDialog'),dialogContent=document.querySelector('#dialogContent');
function openDialog(action){let content='';
 if(action==='location')content=`<p class="micro">LOKASI MAJLIS</p><h2>${venue}</h2><p>${venue}, Malaysia</p><div class="dialog-links"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue+', Malaysia')}">Buka Google Maps ?</a><a target="_blank" rel="noopener" href="https://www.waze.com/ul?q=${encodeURIComponent(venue+', Malaysia')}&navigate=yes">Buka Waze ?</a></div>`;
 else if(action==='calendar')content=`<p class="micro">SIMPAN TARIKH</p><h2>${groom} & ${bride}</h2><p>${dateText} � ${time}<br>${venue}</p><button class="outline-action" id="downloadCalendar">MUAT TURUN KALENDAR (.ICS)</button>`;
 else if(action==='rsvp')content=`<p class="micro">MAKLUMAN KEHADIRAN</p><h2>RSVP pasangan</h2><p>Saluran RSVP pasangan diaktifkan selepas nombor hubungan dan pilihan RSVP diterima semasa tempahan. Pratonton ini tidak menghantar atau merekodkan maklum balas.</p>`;
 else if(action==='gift')content=`<p class="micro">TANDA INGATAN</p><h2>Hadiah buat pasangan</h2><p>Maklumat hadiah atau kod QR hanya akan dipaparkan selepas diterima dan disahkan daripada pasangan.</p>`;
 else content=`<p class="micro">HUBUNGI PASANGAN</p><h2>Nombor hubungan belum ditetapkan</h2><p>Maklumat hubungan pasangan dimasukkan selepas tempahan. Pratonton ini tidak menggunakan nombor peribadi.</p>`;
 dialogContent.innerHTML=content;dialog.showModal();document.querySelector('#downloadCalendar')?.addEventListener('click',downloadIcs);
}
function downloadIcs(){const stamp=new Date().toISOString().replaceAll('-','').replaceAll(':','').split('.')[0]+'Z';const fmt=d=>d.toISOString().replaceAll('-','').replaceAll(':','').split('.')[0]+'Z';const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Arus Invite//MS','BEGIN:VEVENT',`UID:${Date.now()}@arusinvite`,`DTSTAMP:${stamp}`,`DTSTART:${fmt(date)}`,`DTEND:${fmt(eventEnd)}`,`SUMMARY:Majlis ${groom} & ${bride}`,`LOCATION:${venue}, Malaysia`,'END:VEVENT','END:VCALENDAR'].join('\r\n');const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));link.download=`jemputan-${groom.toLowerCase()}-${bride.toLowerCase()}.ics`;link.click();URL.revokeObjectURL(link.href);}
document.querySelectorAll('.bottom-nav button').forEach(button=>button.addEventListener('click',()=>openDialog(button.dataset.action)));
document.querySelector('#closeDialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const target=new Date(date);
function countdown(){const n=Math.max(0,target-Date.now()),d=Math.floor(n/86400000),h=Math.floor(n%86400000/3600000),m=Math.floor(n%3600000/60000),s=Math.floor(n%60000/1000);set('days',String(d).padStart(2,'0'));set('hours',String(h).padStart(2,'0'));set('minutes',String(m).padStart(2,'0'));set('seconds',String(s).padStart(2,'0'));}
countdown();setInterval(countdown,1000);

