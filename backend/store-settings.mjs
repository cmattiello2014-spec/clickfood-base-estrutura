const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function minute(s,end=false){if(end&&s==='24:00')return 1440;if(typeof s!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))return null;const [h,m]=s.split(':').map(Number);return h*60+m}
export function storeSettings(env,date=new Date()){
 let cfg;try{cfg=typeof env.STORE_CONFIG==='string'?JSON.parse(env.STORE_CONFIG):env.STORE_CONFIG}catch{}
 if(!cfg||!Array.isArray(cfg.openingHours))return {open:false,deliveryFeeCents:null,serviceModes:[]};
 const fee=cfg.deliveryFeeCents;
 const deliveryFeeCents=Number.isSafeInteger(fee)&&fee>=0&&fee<=10000000?fee:null;
 const t=Object.fromEntries(clock.formatToParts(date).map(x=>[x.type,x.value]));
 const now=Number(t.hour)*60+Number(t.minute),prev=days[(days.indexOf(t.weekday)+6)%7];
 const serviceModes=Array.isArray(cfg.serviceModes)?[...new Set(cfg.serviceModes.filter(v=>['delivery','table','pickup'].includes(v)))]:[];
 const open=serviceModes.length>0&&(env.TEST_MODE==='true'||cfg.openingHours.some(row=>{
  if(!row||row.open!==true||!days.includes(row.day))return false;
  const from=minute(row.from),to=minute(row.to,true);
  if(from===null||to===null||from===to)return false;
  return to>from?row.day===t.weekday&&now>=from&&now<to:row.day===t.weekday&&now>=from||row.day===prev&&now<to;
 }));
 return {open,deliveryFeeCents,serviceModes};
}
