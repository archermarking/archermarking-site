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
  window.amRowsToCsv=function(rows){
    return rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(',')}).join('\n');
  };
})();
