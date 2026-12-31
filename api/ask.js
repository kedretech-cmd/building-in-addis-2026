// Ask my 2026 — Google Gemini, answers ONLY from the archive facts below.
// Requires env GEMINI_API_KEY (free tier). Without it, returns 503 and the
// page falls back to answering from its on-page archive data.
const FACTS = `
Kedre Seman, founder of KEDRE TECH, Addis Ababa, Ethiopia. 2026 archive:
- kedre.pro.et: primary site, 96 Amharic blogs published by 30 Dec 2026 (3/day), 76 pages indexed on Google.
- Applywork (applywork.cv): CV builder, 46 templates, preview exactly matches A4 PDF/DOCX, Gemini AI writing help, Google sign-in, manual Telebirr/CBE/USDT payment with screenshot + admin unlock.
- aitopia.cv: 7 Amharic AI tools powered by Gemini (business names, Facebook captions, CV headlines, product descriptions, sales messages, business ideas), PWA, phone-first.
- CodeMen (codemen.cv): code/software marketplace relaunched 27 Dec 2026; any user sells ZIP files with screenshots, seller ID verification, ratings/comments, Telebirr/CBE/USDT payment, PWA + APK.
- alichocommunication.gov.et: government communication office site live 28 Dec 2026; dated news archive with photos, multi-photo sliders, video news, sign-in comments, Continue with Google, PWA push notifications.
- amjtrading.cv: import/export & logistics company website + PWA, quote-based products.
- kedre.tech: agency home, 16 portfolio projects, 2 Amharic blogs/day, web push.
- Daily content machine: Facebook posts, Instagram carousels, LinkedIn, 6 Telegram posts/day, daily Reels (Day 81 posted 30 Dec 2026). Views rose 95% in one week while followers did not move — lesson: measure followers/comments, stop formats that don't change them.
- Lessons: build for how money moves (Telebirr/CBE/USDT, not cards); Amharic is a moat; phone-first or invisible; measure what matters.
- 2027: turn shipped products into income, more indexed pages, marketplace sales.
No phone number, no private details. Do not invent numbers, prices, dates or facts beyond this list.`;
const buckets = new Map();
function limited(ip){
  const now=Date.now(),hits=(buckets.get(ip)||[]).filter(t=>now-t<600000);
  if(hits.length>=20){buckets.set(ip,hits);return true}
  hits.push(now);buckets.set(ip,hits);return false;
}
function send(res,status,obj){res.statusCode=status;res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(obj))}
module.exports = async (req,res)=>{
  if(req.method!=='POST')return send(res,405,{error:'method_not_allowed'});
  let body=req.body; if(typeof body==='string'){try{body=JSON.parse(body)}catch(_){body=null}}
  const q=body&&typeof body.q==='string'?body.q.trim().slice(0,300):'';
  if(q.length<2)return send(res,400,{error:'bad_question'});
  const ip=String(req.headers['x-forwarded-for']||'unknown').split(',')[0].trim();
  if(limited(ip))return send(res,429,{error:'rate_limited'});
  const key=process.env.GEMINI_API_KEY;
  if(!key)return send(res,503,{error:'not_configured'});
  const model=process.env.GEMINI_MODEL||'gemini-3.1-flash-lite';
  try{
    const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),20000);
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
      method:'POST',signal:ctrl.signal,
      headers:{'Content-Type':'application/json','x-goog-api-key':key},
      body:JSON.stringify({
        systemInstruction:{parts:[{text:'You are the "Ask my 2026" assistant on Kedre Seman\'s archive site. Answer in first person as Kedre, warmly and briefly (2-4 sentences), ONLY from these facts. If the question is outside the facts, say so honestly and steer back to the archive. Never invent numbers, prices or dates.\n'+FACTS}]},
        contents:[{role:'user',parts:[{text:q}]}],
        generationConfig:{temperature:0.6,maxOutputTokens:400}
      })});
    clearTimeout(t);
    const data=await r.json().catch(()=>null);
    const answer=data&&data.candidates&&data.candidates[0]&&data.candidates[0].content
      ? data.candidates[0].content.parts.map(p=>p.text||'').join('').trim() : '';
    if(r.status!==200||!answer)return send(res,502,{error:'ai_error'});
    return send(res,200,{ok:true,answer,model});
  }catch(e){return send(res,504,{error:'ai_timeout'})}
};
