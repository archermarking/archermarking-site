/* Archer Marking: "Email it to us" links.
   A plain mailto: link does nothing when the visitor has no desktop mail app set up
   (common for people who use Gmail or Outlook in a browser). This shows a small
   chooser instead: Gmail, Outlook, the device's mail app, or copy the address. */
(function(){
  var TO='quotes@archermarking.com';
  var css='.amx-bg{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:999}'+
    '.amx{background:#fff;color:#1B1E21;border-radius:10px;max-width:420px;width:100%;padding:22px;font:16px/1.5 "IBM Plex Sans",system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)}'+
    '.amx h3{font:700 22px/1.1 Oswald,Impact,sans-serif;margin:0 0 6px;text-transform:none;letter-spacing:0}'+
    '.amx p{margin:0 0 14px;font-size:14px;color:#4A4F55}'+
    '.amx a,.amx button{display:block;width:100%;min-height:46px;margin:0 0 8px;padding:11px 14px;border:2px solid #1B1E21;border-radius:6px;background:#fff;color:#1B1E21;font:600 16px "IBM Plex Sans",system-ui,sans-serif;text-align:left;text-decoration:none;cursor:pointer}'+
    '.amx a.pri{background:#C9A46E;border-color:#C9A46E}.amx .x{border:0;text-align:center;color:#4A4F55;font-weight:400;margin:4px 0 0}'+
    '.amx .addr{font:600 15px "IBM Plex Mono",monospace;background:#F4F2EE;border-radius:6px;padding:8px 10px;margin-bottom:12px;word-break:break-all}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function parts(href){
    var q=href.split('?')[1]||'',o={su:'',body:''};
    q.split('&').forEach(function(kv){var p=kv.split('=');var v=decodeURIComponent((p[1]||'').replace(/\+/g,' '));if(p[0]==='subject')o.su=v;if(p[0]==='body')o.body=v;});
    return o;
  }
  function open(href){
    var p=parts(href),e=encodeURIComponent;
    var gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+e(TO)+'&su='+e(p.su)+'&body='+e(p.body);
    var outlook='https://outlook.office.com/mail/deeplink/compose?to='+e(TO)+'&subject='+e(p.su)+'&body='+e(p.body);
    var bg=document.createElement('div');bg.className='amx-bg';
    bg.innerHTML='<div class="amx" role="dialog" aria-modal="true" aria-labelledby="amx-h">'+
      '<h3 id="amx-h">'+(p.su?'Email us your spreadsheet':'Email Archer Marking')+'</h3><p>'+(p.su?'Choose how you send email, then attach your Excel or CSV file before you hit send.':'Choose how you send email.')+'</p>'+
      '<div class="addr">'+TO+'</div>'+
      '<a class="pri" target="_blank" rel="noopener" href="'+gmail+'">Open in Gmail</a>'+
      '<a target="_blank" rel="noopener" href="'+outlook+'">Open in Outlook</a>'+
      '<a href="'+href.replace(/"/g,'&quot;')+'">Use my email app</a>'+
      '<button type="button" data-copy>Copy email address</button>'+
      '<button type="button" class="x" data-close>Close</button></div>';
    function close(){bg.remove();document.removeEventListener('keydown',key)}
    function key(ev){if(ev.key==='Escape')close()}
    bg.addEventListener('click',function(ev){
      if(ev.target===bg||ev.target.hasAttribute('data-close'))return close();
      if(ev.target.hasAttribute('data-copy')){var b=ev.target;
        var done=function(){b.textContent='Copied: '+TO};
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(TO).then(done,function(){b.textContent=TO})}else b.textContent=TO;
        return;}
      if(ev.target.tagName==='A')setTimeout(close,300);
    });
    document.addEventListener('keydown',key);
    document.body.appendChild(bg);bg.querySelector('a').focus();
  }
  document.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a[href^="mailto:'+TO+'"]');
    if(!a||a.closest('.amx'))return;
    ev.preventDefault();open(a.getAttribute('href'));
  });
})();
