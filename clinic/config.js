// ===== إعدادات العيادة (مشتركة بين صفحة الحجز وصفحة السكرتيرة) =====
// إعدادات مشروع Firebase الخاص بالعيادة: Project settings > Your apps > Web app
const FIREBASE={apiKey:'AIzaSyBQUBEARrGWRyTd_KXwAlfH8SyMymmO4tM',authDomain:'russul-clinic.firebaseapp.com',projectId:'russul-clinic',appId:'1:569104629301:web:c27c9c2b6e79217c8e3b7c'};

// أي تغيير هنا بالدوام أو أنواع الزيارة لازم يتغير بملف firestore.rules همين
const SLOT_MINUTES=15, DAYS_AHEAD=14;
const EVENING=[15*60+30,21*60], MORNING=[9*60,13*60];           // بالدقائق من بداية اليوم
const HOURS={0:EVENING,1:EVENING,2:EVENING,3:EVENING,4:EVENING,5:MORNING}; // 0=الأحد، السبت عطلة
const KINDS=['مراجعة أولى','متابعة حمل','سونار','مراجعة أخرى'];
const STATUS=['جديد','مؤكد','حضرت','ما حضرت','ملغي'];
// ====================================================================

const DAY_NAMES=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const now3=()=>new Date(Date.now()+3*36e5);                       // توقيت بغداد، ينقرا بدوال UTC
const baghdad=n=>new Date(now3().getTime()+n*864e5).toISOString().slice(0,10);
const weekday=s=>new Date(s.slice(0,10)).getUTCDay();
const dayName=s=>DAY_NAMES[weekday(s)];
const shortDate=s=>`${+s.slice(8,10)}/${+s.slice(5,7)}`;
const two=n=>String(n).padStart(2,'0');
// رقم الموعد: 2026-12-24_1530
function slotsOf(date){
  const h=HOURS[weekday(date)], n=now3(), out=[];
  if(!h)return out;
  const passed=date===baghdad(0)?n.getUTCHours()*60+n.getUTCMinutes():-1;
  for(let m=h[0];m<h[1];m+=SLOT_MINUTES)if(m>passed)out.push(`${date}_${two(Math.floor(m/60))}${two(m%60)}`);
  return out;
}
const nextDays=()=>Array.from({length:DAYS_AHEAD},(_,i)=>baghdad(i));
function timeLabel(s){
  const h=+s.slice(11,13);
  return `${h%12||12}:${s.slice(13,15)} ${h<12?'صباحاً':h<15?'ظهراً':h<18?'عصراً':'مساءً'}`;
}
function cleanPhone(v){
  v=v.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-0x660).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-0x6f0).replace(/\D/g,'');
  return v.replace(/^(00)?9640?/,'0');
}
let db=null;
if(FIREBASE.apiKey&&window.firebase){firebase.initializeApp(FIREBASE);db=firebase.firestore()}
