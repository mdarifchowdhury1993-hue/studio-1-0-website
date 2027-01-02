const toggle=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');toggle?.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const reviewForm=document.getElementById('reviewForm');
reviewForm?.addEventListener('submit',(event)=>{
 event.preventDefault();
 if(!reviewForm.reportValidity()) return;
 const formData=new FormData(reviewForm);
 const name=String(formData.get('name')||'').trim();
 const service=String(formData.get('service')||'').trim();
 const rating=String(formData.get('rating')||'').trim();
 const review=String(formData.get('review')||'').trim();
 const message=[
  'STUDIO 1.0 — Customer Review',
  'নাম: '+name,
  'সেবা: '+service,
  'রেটিং: '+rating+'/5',
  'মতামত: '+review,
  'নোট: এই রিভিউ ওয়েবসাইটে প্রকাশের আগে আমার অনুমতি নেওয়া হবে।'
 ].join('\n');
 const url='https://wa.me/8801728478484?text='+encodeURIComponent(message);
 const fallback=document.getElementById('reviewFallback');
 const status=document.getElementById('reviewStatus');
 if(fallback){fallback.href=url;fallback.hidden=false;}
 if(status) status.textContent='আপনার রিভিউটি WhatsApp-এ পাঠানোর জন্য প্রস্তুত। WhatsApp খুললে Send চাপুন।';
 const win=window.open(url,'_blank','noopener,noreferrer');
 if(!win && status) status.textContent='পপ-আপ ব্লক হয়েছে। নিচের “WhatsApp না খুললে এখানে চাপ দিন” লিংকে চাপ দিন।';
});

const handleImageLoadError=(img)=>{
 if(!img || img.dataset.fallbackApplied==='true') return;
 img.dataset.fallbackApplied='true';
 const fallback=document.createElement('div');
 fallback.className=(img.className?img.className+' ':'')+'image-load-fallback';
 fallback.textContent=img.alt||'ছবিটি এখন লোড করা যাচ্ছে না';
 const computed=getComputedStyle(img);
 fallback.style.width=computed.width;
 fallback.style.height=computed.height;
 fallback.style.minHeight=computed.minHeight==='0px'?'120px':computed.minHeight;
 fallback.setAttribute('role','img');
 fallback.setAttribute('aria-label',fallback.textContent);
 img.replaceWith(fallback);
};
document.querySelectorAll('img:not(.package-image)').forEach(img=>{
 if(img.complete && img.naturalWidth===0) handleImageLoadError(img);
 else img.addEventListener('error',()=>handleImageLoadError(img),{once:true});
});
