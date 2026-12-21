(function(){
  var f=document.getElementById('contactForm');
  if(!f) return;
  var L=(f.getAttribute('data-lang')||'ar')==='en';
  var KIND=f.getAttribute('data-kind')||'contact';
  var T={
    ar:{name:'اكتب اسمك (حرفين على الأقل).',email:'اكتب إيميل صحيح.',contact:'اكتب إيميل صحيح أو رقم موبايل صحيح.',company:'اكتب اسم الشركة.',msg:'اكتب رسالة من ١٠ حروف على الأقل.',consent:'لازم توافق على سياسة الخصوصية قبل الإرسال.',sending:'بنبعت…',net:'مفيش اتصال بالسيرفر. اتأكد من الإنترنت وجرّب تاني، أو اكتبلنا على technologybsvi@gmail.com.',rejected:'السيرفر رفض الرسالة (كود {code}). جرّب تاني، أو اكتبلنا على technologybsvi@gmail.com.'},
    en:{name:'Please write your name (at least 2 characters).',email:'Please write a valid email address.',contact:'Please write a valid email address or phone number.',company:'Please write the company name.',msg:'Please write a message of at least 10 characters.',consent:'Please agree to the privacy policy before sending.',sending:'Sending…',net:'No connection to the server. Check your internet and try again, or email us at technologybsvi@gmail.com.',rejected:'The server rejected the message (code {code}). Please try again, or email us at technologybsvi@gmail.com.'}
  }[L?'en':'ar'];
  var ENDPOINT="https://avscreodkuvxhujsynmr.supabase.co/rest/v1/contact_messages";
  var APIKEY="sb_publishable_sQX40u4OcPvBwTkOqsFeuQ_E5Y14SeZ";
  var btn=document.getElementById('sendBtn');
  var consentEl=f.elements.consent;
  var ok=document.getElementById('okBox'), err=document.getElementById('errBox');
  var isEmail=function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
  var isPhone=function(v){ var d=v.replace(/[^0-9]/g,''); return d.length>=7 && d.length<=15 && /^[+0-9()\-\s]+$/.test(v); };
  function show(el,msg){ if(msg) el.querySelector('span').textContent=msg; el.hidden=false; }
  function hide(el){ el.hidden=true; }
  f.addEventListener('submit',function(e){
    e.preventDefault();
    hide(ok); hide(err);
    var el=f.elements;
    var name=(el.name.value||'').trim();
    var msg=(el.message.value||'').trim();
    var contactEl=el.contact, emailEl=el.email, compEl=el.companyName;
    var hasCompany=!!compEl;
    var contact=contactEl?(contactEl.value||'').trim():(emailEl?(emailEl.value||'').trim():'');
    var company=hasCompany?(compEl.value||'').trim():'';
    var problem='';
    if(name.length<2) problem=T.name;
    else if(contactEl && !(isEmail(contact)||isPhone(contact))) problem=T.contact;
    else if(!contactEl && emailEl && !isEmail(contact)) problem=T.email;
    else if(hasCompany && company.length<2) problem=T.company;
    else if(msg.length<10) problem=T.msg;
    else if(consentEl && !consentEl.checked) problem=T.consent;
    if(problem){ show(err, problem); return; }
    var old=btn.textContent;
    btn.disabled=true; btn.textContent=T.sending;
    var body={name:name,email:isEmail(contact)?contact:'',contact:contact,company:company,message:msg,page:location.pathname,kind:KIND,hp:(el.hp?(el.hp.value||''):'')};
    fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','apikey':APIKEY,'Prefer':'return=minimal'},body:JSON.stringify(body)})
    .then(function(r){
      if(r.ok) return;
      return r.text().then(function(t){
        var e=new Error('http'); e.httpStatus=r.status; e.httpBody=t; throw e;
      });
    })
    .then(function(){ f.reset(); show(ok); })
    .catch(function(e){
      if(e && e.httpStatus){ show(err, T.rejected.replace('{code}', e.httpStatus)); }
      else { show(err, T.net); }
    })
    .then(function(){ btn.disabled=false; btn.textContent=old; });
  });
})();
