/* Archer Marking: read a customer's Excel or CSV valve list in the browser.
   Nothing is uploaded to a server; the file is turned into rows here. */
(function(){
  var LIB='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', loading=null;
  function loadLib(){
    if(window.XLSX) return Promise.resolve();
    if(loading) return loading;
    loading=new Promise(function(ok,bad){var s=document.createElement('script');s.src=LIB;s.onload=ok;s.onerror=function(){loading=null;bad(new Error('lib'))};document.head.appendChild(s)});
    return loading;
  }
  /* Returns {sheet, rows} where rows is an array of arrays of strings (first non-empty sheet). */
  window.amReadSheet=function(file){
    if(!file) return Promise.reject(new Error('none'));
    if(file.size>10*1024*1024) return Promise.reject(new Error('big'));
    if(/\.csv$/i.test(file.name)||file.type==='text/csv'){
      return file.text().then(function(t){var rows=parseCsv(t).map(function(r){return r.map(function(c){return c.trim()})}).filter(function(r){return r.some(function(c){return c!==''})});return {sheet:'',rows:rows}});
    }
    return loadLib().then(function(){return file.arrayBuffer()}).then(function(buf){
      var wb=XLSX.read(buf,{type:'array'});
      for(var i=0;i<wb.SheetNames.length;i++){
        var rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[i]],{header:1,raw:false,defval:''})
          .map(function(r){return r.map(function(c){return String(c==null?'':c).trim()})})
          .filter(function(r){return r.some(function(c){return c!==''})});
        if(rows.length) return {sheet:wb.SheetNames[i],rows:rows};
      }
      return {sheet:'',rows:[]};
    });
  };
  function parseCsv(t){var rows=[],r=[],c='',q=false;t=t.replace(/^\uFEFF/,'');
    for(var i=0;i<t.length;i++){var ch=t[i];
      if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
      else if(ch==='"'&&c==='')q=true;else if(ch===','){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);rows.push(r);r=[];c=''}else c+=ch}
    if(c!==''||r.length){r.push(c);rows.push(r)}return rows}

  /* Readable text for quote emails */
  window.amRowsToLines=function(rows){
    if(!rows.length)return '';
    var cnt=function(r){return r.filter(function(c){return String(c).trim()!==''}).length};
    var mx=Math.max.apply(null,rows.map(cnt)),hi=0;
    for(var i=0;i<Math.min(rows.length,15);i++){if(cnt(rows[i])>=Math.max(2,Math.ceil(mx*0.6))){hi=i;break}}
    var title=rows.slice(0,hi).map(function(r){return r.filter(Boolean).join(' ')}).filter(Boolean).join(' / ');
    var head=rows[hi],body=rows.slice(hi+1);
    if(!body.length){body=rows.slice(hi);head=[]}
    var pre=title?'File title: '+title+'\n':'';
    return body.map(function(r,i){
      var parts=[];r.forEach(function(c,k){c=String(c).trim();if(!c)return;var h=String(head[k]||'').trim();parts.push(h?h+': '+c:c)});
      return (i+1)+'. '+parts.join(' · ');
    }).filter(function(l){return !/^\d+\. $/.test(l)}).join('\n').replace(/^/,pre);
  };
  window.amNiceDate=function(v){
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');if(!m)return v||'';
    var mo=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return mo[+m[2]-1]+' '+(+m[3])+', '+m[1];
  };
  window.amNicePhone=function(v){
    var d=String(v||'').replace(/\D/g,'');if(d.length===11&&d[0]==='1')d=d.slice(1);
    return d.length===10?'('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6):String(v||'');
  };
  window.amFormData=function(pairs){var fd=new FormData();pairs.forEach(function(p){if(p[1]!=null&&String(p[1]).trim()!=='')fd.append(p[0],String(p[1]).trim())});return fd};
  window.amRowsToCsv=function(rows){
    return rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(',')}).join('\n');
  };
})();
