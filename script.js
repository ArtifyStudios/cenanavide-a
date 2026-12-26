(function(){
var S={c:0,p:0},NUM="573166311528";
var ua=navigator.userAgent||"",ib=document.getElementById("ib");
var mob=/Android|iPhone|iPad|iPod/i.test(ua),ext=/^https?:$/.test(location.protocol)&&!/claude|anthropic/.test(location.host);
function xurl(){return /Android/i.test(ua)?"intent://"+location.host+location.pathname+location.search+"#Intent;scheme=https;package=com.android.chrome;end":"x-safari-"+location.href;}
function go(){setTimeout(function(){if(document.visibilityState==="visible"){document.getElementById("ibu").value=location.href;ib.hidden=false;}},1500);}
if(mob&&ext){var bn=document.getElementById("bn"),ba=document.getElementById("bna"),ia=document.getElementById("iba");ba.href=xurl();ia.href=xurl();ba.onclick=go;ia.onclick=go;bn.hidden=false;document.getElementById("bnx").onclick=function(){bn.hidden=true;};}
if(/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Snapchat|TikTok|musical_ly|Line\/|MicroMessenger|; wv\)/i.test(ua)&&/^https?:$/.test(location.protocol)&&!/claude|anthropic/.test(location.host)){
  var tried=false;try{tried=sessionStorage.getItem("ext")==="1";}catch(e){}
  if(/Android/i.test(ua)&&!tried){try{sessionStorage.setItem("ext","1");}catch(e){}
    location.href="intent://"+location.host+location.pathname+location.search+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(location.href)+";end";}
  var u=document.getElementById("ibu");u.value=location.href;ib.hidden=false;
  document.getElementById("ibc").onclick=function(){var m=document.getElementById("ibm"),ok=false;u.select();u.setSelectionRange(0,999);try{ok=document.execCommand("copy");}catch(e){}m.textContent=ok?"Enlace copiado. Pégalo en tu navegador.":"Mantén presionado el enlace y cópialo.";};
  document.getElementById("ibx").onclick=function(e){e.preventDefault();ib.hidden=true;};
}
function fmt(v){return "$"+String(v).replace(/\B(?=(\d{3})+(?!\d))/g,".");}
function val(n){var l=document.querySelectorAll('input[name="'+n+'"]'),i,v="";for(i=0;i<l.length;i++){if(l[i].checked){v=l[i].value;}}return v;}
function upd(){
  var n=S.c+S.p,f=val("m")==="f",min=f?5:2,pr=f?33000:35000,tn=document.getElementById("tn"),tt=document.getElementById("tt"),ms=document.getElementById("ms"),b=document.getElementById("send");
  document.getElementById("oc").textContent=S.c;document.getElementById("op").textContent=S.p;
  ms.className="msg";document.getElementById("tx").value="";
  if(n<1){tt.textContent="Elige tus platos";tn.textContent="$0";ms.textContent="";b.className="btn off";b.removeAttribute("href");return;}
  tt.textContent=n+(n===1?" plato":" platos");tn.textContent=fmt(n*pr);
  if(n<min){ms.className="msg bad";ms.textContent=f?"El pack familiar es desde 5 platos en adelante. Agrega más platos o elige Individual.":"El plato individual se pide desde 2 platos en adelante. Agrega más platos.";b.className="btn off";b.removeAttribute("href");return;}
  ms.textContent=f?"Ahorras "+fmt(n*2000)+" frente al precio individual.":(n>=5?"Con "+n+" platos puedes elegir Pack familiar y ahorrar "+fmt(n*2000)+".":"");
  var parts=[];if(S.c>0)parts.push(S.c+" de cerdo");if(S.p>0)parts.push(S.p+" de pollo");
  var nm=document.getElementById("nom").value.trim();
  var modo=f?"Pack familiar":"Individual",precio=fmt(pr);
  var ac=[].map.call(document.querySelectorAll('input[name="r"]:checked,input[name="a"]:checked'),function(x){return x.value;}),pf=document.getElementById("pref").value.trim();
  var msg="¡Hola Ana María! 🎄 Quiero reservar "+n+" platos ("+parts.join(" y ")+") en modalidad "+modo+" a "+precio+" c/u, para el "+val("d")+". Total estimado: "+fmt(n*pr)+"."+(ac.length?" Acompañamientos: "+ac.join("; ")+".":" Acompañamientos por confirmar.")+(pf?" Preferencias: "+pf+".":"")+(nm?" Mi nombre: "+nm+".":"")+" ¿Me ayudas con el anticipo?";
  document.getElementById("tx").value=msg;b.className="btn";b.href="https://wa.me/"+NUM+"?text="+encodeURIComponent(msg);
}
document.addEventListener("click",function(e){var t=e.target.closest("button[data-k]");if(!t)return;S[t.dataset.k]=Math.max(0,Math.min(100,S[t.dataset.k]+Number(t.dataset.d)));upd();});
document.addEventListener("change",upd);document.addEventListener("input",function(e){if(e.target&&e.target.type==="radio")upd();});document.addEventListener("click",function(e){if(e.target&&e.target.type==="radio")upd();});document.getElementById("nom").addEventListener("input",upd);document.getElementById("pref").addEventListener("input",upd);document.getElementById("cp").addEventListener("click",function(){var t=document.getElementById("tx"),m=document.getElementById("cpm");if(!t.value){m.textContent="Primero elige tus platos.";return;}t.select();t.setSelectionRange(0,9999);var ok=false;try{ok=document.execCommand("copy");}catch(e){}if(!ok&&navigator.clipboard){navigator.clipboard.writeText(t.value).then(function(){m.textContent="Mensaje copiado. Pégalo en WhatsApp.";},function(){m.textContent="Mantén presionado el texto y cópialo.";});return;}m.textContent=ok?"Mensaje copiado. Pégalo en WhatsApp.":"Mantén presionado el texto y cópialo.";});
upd();
})();
