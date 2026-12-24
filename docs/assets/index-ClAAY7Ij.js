(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const $s={mobility:{nhi:{name:"健保紀錄表",note:"健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",grades:[[0,"檢查過，不會搖"],[1,"已會搖"],[2,"頰舌側水平搖動小於 1 mm"],[3,"頰舌側水平搖動 1 mm 以上"],["D","垂直方向可下壓"]]},miller:{name:"Miller",note:"和健保表的數字不同，這裡的 3 代表垂直也會動。",grades:[[0,"檢查過，只有正常的微小晃動"],[1,"水平搖動增加，最多 1 mm"],[2,"水平搖動超過 1 mm"],[3,"水平和垂直都會搖"]]}},furcation:{hamp:{name:"Hamp",note:"依水平探入的深度分級。健保表記的是幾 mm，目前還不能記。",grades:[[0,"檢查過，探不進根叉"],[1,"水平探入 3 mm 以內"],[2,"水平探入超過 3 mm，沒有貫穿"],[3,"貫穿到另一側"]]},glickman:{name:"Glickman",note:"依骨頭破壞的程度分級。",grades:[[0,"檢查過，沒有根叉病變"],[1,"只影響軟組織，骨頭流失輕微"],[2,"骨頭部分破壞，沒有貫穿"],[3,"貫穿，開口被牙齦蓋住"],[4,"貫穿，看得到開口"]]}}},Ne={mobility:"動搖度",furcation:"根叉"},Ze=Object.keys(Ne),wl={mobility:"nhi",furcation:"hamp"},hp={name:"標準未註明",note:"舊檔沒有寫用哪一套標準。",grades:[0,1,2,3].map(n=>[n,n?"意思未註明":"檢查過，正常"])},Yn=(n,t)=>$s[n][t]??hp,Qo=(n,t,e)=>Yn(n,t).grades.some(([i])=>i===e),Cr=n=>[n.mobility?"M"+n.mobility:"",n.furcation?"FI"+n.furcation:""].filter(Boolean),qe=["近心","正中","遠心"],he=n=>n?"內側":"外側",On=(n,t)=>qe[n?2-t:t],Mr=(n=[])=>n.map(t=>"先看 "+t.n+" "+he(t.j)+On(t.j,t.p)+"，那一點可能是 "+t.tooth+" 號牙。").join(""),hd=n=>n===1||n===4,Al=n=>hd(n.q)?[...n.teeth].reverse():n.teeth,pi=(n,t)=>hd(n)!==!!t?[2,1,0]:[0,1,2],dp=(n,t,e=[0,1,2])=>pi(n,t)[0]!==e[0],wu=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],Au=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Fc={sop:{name:"SOP v3.0 分象限",note:"一次一個象限，外側從門牙往後，繞回後內側回到門牙。"},arch:{name:"全顎，下顎先外側",note:"上顎外側 18 到 28，內側回來。下顎外側 48 到 38，內側回來。"},archInner:{name:"全顎，下顎先內側",note:"上顎外側 18 到 28，內側回來。下顎內側 48 到 38，外側回來。"}},dd=n=>Object.hasOwn(Fc,n);function gs(n,t,e){return{j:t,jaw:e,name:(e??"")+he(t),list:n.map((i,s)=>{const r=n[s-1],a=n[s+1],o=a&&Math.floor(a/10)===Math.floor(i/10)?a>i:i>r;return{n:i,order:o!==!!t?[0,1,2]:[2,1,0]}})}}const Ca=n=>[...n].reverse(),Pa=new Map;function fd(n,t){const e=n+t;if(!Pa.has(e)){const i=Array.from({length:8},(s,r)=>t*10+r+1);Pa.set(e,n==="sop"?[gs(i,0),gs(Ca(i),1)]:[gs(wu,0,"上顎"),gs(Ca(wu),1,"上顎"),gs(Au,+(n==="archInner"),"下顎"),gs(Ca(Au),+(n!=="archInner"),"下顎")])}return Pa.get(e)}const Pn=["buccal","lingual"],rs=["mesial","mid","distal"],pd=n=>({quadrant:Math.floor(n/10),tooth:n,is_missing:!1,is_implant:!1,mobility:null,mobility_scale:wl.mobility,furcation:null,furcation_scale:wl.furcation,report:"pair",measurements:Object.fromEntries(Pn.map((t,e)=>[t,(e?[...rs].reverse():rs).map(i=>({site:i,pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null}))]))});function $r(n){return{q:n,route:"sop",leg:0,at:null,h:[],teeth:Array.from({length:8},(t,e)=>pd(10*n+e+1))}}const yn=n=>n.teeth.filter(t=>!t.is_missing),ze=(n,t)=>n.teeth.find(e=>e.tooth===+t),Qt=(n,t)=>n.measurements[Pn[t]],kn=n=>[...Qt(n,0),...Qt(n,1)],os=n=>n.tooth%10>=6||[14,24].includes(n.tooth),hs=n=>n.teeth[0].report,Kn=n=>hs(n)==="pd"?1:2,Ni=(n,t)=>n.is_implant||t.pd===null?null:n.report==="pd"?t.margin_mm===null?null:t.pd+t.margin_mm:t.al,Fi=(n,t)=>Qt(n,t).map(e=>({...e,al:Ni(n,e)})),Oc=(n,t)=>!!n.skipped?.includes(Pn[t]);function rn(n){return fd(n.route,n.q).map(({list:t,...e})=>({...e,faces:t.map(({n:i,order:s})=>({t:ze(n,i),j:e.j,order:s})).filter(({t:i})=>!i.is_missing)}))}const Bc=(n,t,e)=>fd(n.route,n.q).find(i=>i.j===e&&i.list.some(s=>s.n===+t)).list.find(i=>i.n===+t).order,kc=({t:n,j:t})=>Qt(n,t).filter(e=>e.pd===null).length,Bo=n=>kc(n)>0&&!Oc(n.t,n.j);function ie(n){const t=rn(n),{faces:e}=t[n.leg],i=n.at?e.findIndex(c=>c.t.tooth===n.at):0,s=e.slice(Math.max(0,i)).find(Bo);if(s){const c=s.order.find(l=>Qt(s.t,s.j)[l].pd===null);return{t:s.t,j:s.j,p:c,left:kc(s),order:s.order,leg:n.leg,wait:!1,gaps:[]}}const r=t.slice(0,n.leg+1).flatMap(c=>c.faces.filter(Bo)),a=t.slice(n.leg+1).some(c=>c.faces.some(Bo));if(!r.length&&!a)return null;const o=e.at(-1)??r[0];return{t:o.t,j:o.j,p:o.order[0],left:0,order:o.order,leg:n.leg,wait:!0,gaps:r}}const zc=n=>{const t=ie(n);return!t||t.wait&&!t.gaps.length},Is=n=>yn(n).length&&!ie(n)?3:n.leg?2:n.h.length?1:0;function no(n,t,e){n.leg=t,n.at=null;const i=ie(n);return e&&(i?.wait||i?.t.tooth!==e)&&(n.at=e),n}const fp={pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null};function Da(n,t,e){for(const i of Qt(t,e))Object.assign(i,fp);Pr(t,e,!1),n.h=n.h.filter(i=>i.n!==t.tooth||i.j!==e),is(n,ns(n).filter(i=>i!==Rl(t.tooth,e)))}const Rl=(n,t)=>n+"-"+t,ns=n=>n.loose??[];function is(n,t){t.length?n.loose=[...new Set(t)]:delete n.loose}function Pr(n,t,e){const i=Pn.filter((s,r)=>r===t?e:Oc(n,r));i.length?n.skipped=i:delete n.skipped}function md(n,t,e,i,{pd:s,al:r=null}){const a=Qt(t,e)[i];a.pd===null&&n.h.push({n:t.tooth,j:e,p:i}),Object.assign(a,{pd:s,al:t.report==="pd"?null:r}),Pr(t,e,!1)}const Hc=n=>n.mobility!==null||n.furcation!==null||kn(n).some(t=>t.pd!==null||t.bop!==null||t.pus!==null);function qs(n,t,e){n[t]=e,t==="furcation"&&delete n.furcation_sites;const i=n.unsure?.filter(s=>s!==t);i?.length?n.unsure=i:delete n.unsure}const gd=n=>os(n)?n.tooth%10<6?["mesial","distal"]:n.tooth<30?["buccal","mesial","distal"]:["buccal","lingual"]:[];function pp(n,t,e){const i={...n.furcation_sites};e===null?delete i[t]:i[t]=e;const s=Object.values(i);qs(n,"furcation",s.length?Math.max(...s):null),s.length&&(n.furcation_sites=i)}const qr=(n,t)=>yn(n).filter(e=>e[t]===null&&(t==="mobility"||os(e)&&!e.is_implant));function Vc(n,t){for(const e of qr(n,t))qs(e,t,0);return n}function ta(n,t,e){const i=n.teeth.findIndex(o=>o.tooth===+t),{mobility_scale:s,furcation_scale:r,report:a}=n.teeth[i];n.teeth[i]=Object.assign(pd(+t),{mobility_scale:s,furcation_scale:r,report:a,is_missing:e}),n.h=n.h.filter(o=>o.n!==+t),is(n,ns(n).filter(o=>!o.startsWith(t+"-"))),n.at===+t&&(n.at=null)}function _d(n,t){for(const e of n.flatMap(i=>i.teeth))e.report=t;return n}function xd(n,t){n.h=[],n.at=null,n.leg=0;const e=rn(n),i=r=>r.faces.some(a=>kc(a)<3);for(const r of e)for(const{t:a,j:o,order:c}of r.faces)for(const l of c)Qt(a,o)[l].pd!==null&&n.h.push({n:a.tooth,j:o,p:l});if(t&&e[t.leg])return n.leg=t.leg,ze(n,t.at)&&(n.at=t.at),n;const s=e.findIndex(r=>r.faces.some(Bo));return n.leg=s<0?e.length-1:s&&!i(e[s])?s-1:s,yn(n).length||(n.leg=0),n}function fa(n,t,e=[]){const i=n.flatMap(a=>a.teeth),s=t!=="sop",r=a=>n.some(o=>o.unchecked&&o.teeth.some(c=>a.includes(c)));return(s?[i]:[1,2,3,4].map(a=>i.slice(8*a-8,8*a))).map((a,o)=>{const c={q:s?0:o+1,route:t,leg:0,at:null,h:[],teeth:a};return r(a)&&(c.unchecked=!0),is(c,n.flatMap(ns).filter(l=>a.some(u=>l.startsWith(u.tooth+"-")))),xd(c,e[o])})}const vd=n=>{const t=n.flatMap(e=>e.teeth);return[1,2,3,4].map(e=>({q:e,h:n.flatMap(i=>i.h).filter(i=>Math.floor(i.n/10)===e),teeth:t.slice(8*e-8,8*e).map(i=>({...i,measurements:Object.fromEntries(Pn.map((s,r)=>[s,Fi(i,r)]))}))}))},si={pdMin:1,pdDeep:10,probe:15,recession:5,overlap:4,margin:7,step:5};function zi(n,t){const{pd:e,al:i=null,margin_mm:s=null}=n[t];if(e==null)return"";const r=i!==null&&s===null,a=r?i-e:0,o=Math.max(...[n[t-1],n[t+1]].map(c=>c?.pd==null?0:Math.abs(c.pd-e)));return[e<si.pdMin&&"PD 是 "+e,e>=si.pdDeep&&"PD 有 "+e,i>si.probe&&"AL 超過 "+si.probe,a>=si.recession&&"AL 比 PD 多 "+a,-a>=si.overlap&&"PD 比 AL 多 "+-a,s>=si.margin&&"退縮有 "+s,-s>=si.margin&&"牙齦蓋過 "+-s,o>=si.step&&"和旁邊的點差 "+o].filter(Boolean).join("、")}const as=n=>n.flatMap(t=>t.teeth);function yr(n){const t=n.flatMap(yn),e=t.flatMap(kn),i=e.filter(a=>a.bop!=null),s=e.filter(a=>a.pd!=null),r=i.filter(a=>a.bop).length;return{total:e.length,done:s.length,checked:i.length,positive:r,odd:t.flatMap(a=>[Fi(a,0),Fi(a,1)]).reduce((a,o)=>a+o.filter((c,l)=>zi(o,l)).length,0),deep:s.filter(a=>a.pd>=6).length,missing:32-t.length}}const pa=5;function mp(n){const t=as(n).filter(r=>!r.is_missing),e=r=>!r.is_implant,i=r=>r.map(a=>a.tooth),s=t.filter(r=>kn(r).some(a=>a.pd>=pa));return{teeth:i(s.filter(e)),implants:i(s.filter(r=>r.is_implant)),partial:i(t.filter(r=>e(r)&&!s.includes(r)&&kn(r).some(a=>a.pd===null)))}}function gp(n){const{teeth:t,implants:e,partial:i}=mp(n),s=r=>r.length?"（"+r.join("、")+"）":"";return"PD ≥ "+pa+" mm 共 "+t.length+" 顆牙"+s(t)+(e.length?"，另有植體 "+e.join("、"):"")+(i.length?"。還有 "+i.length+" 顆沒量完":"")}function xn(n,t){if(!n)throw Error(t)}function Ru(n,t){return Number.isInteger(n)&&n>=0&&n<=t}function _p(n,t,e){const i=t+"_scale",s=n[0]?.[i];return xn(n.every(r=>r?.[i]===s),Ne[t]+"混用了不同的分級標準。"),s===void 0?n.some(r=>r?.[t])?null:e:(xn(s===null||Object.hasOwn($s[t],s),Ne[t]+"的分級標準無法辨識。"),s)}const xp=n=>as(n).map(t=>({quadrant:t.quadrant,tooth:t.tooth,is_missing:t.is_missing,mobility:Cu(t.mobility),furcation:Cu(t.furcation),measurements:Object.fromEntries(Object.entries(t.measurements).map(([e,i])=>[e,i.map(s=>({site:s.site,pd:s.pd,al:t.report==="pd"?Ni(t,s):s.al}))]))})),Cu=n=>n==="D"?3:Math.min(n??0,3);function vp(n){const t=as(n),e=t.filter(a=>a.is_implant),i=t.filter(a=>a.report==="pd").flatMap(a=>kn(a).filter(o=>o.pd!==null&&Ni(a,o)===null)),s=[e.length&&e.map(a=>a.tooth).join("、")+" 是植體，標準版沒有這個欄位，看起來會像自然牙。",i.length&&"有 "+i.length+" 點沒有 AL，因為沒報牙齦邊緣，標準版會留空。"].filter(Boolean);return[...Ze.flatMap(a=>{const o=n.flatMap(l=>qr(l,a)).length,c=t.filter(l=>l[a]==="D"||l[a]>3);return[o&&Ne[a]+"還有 "+o+" 顆未記，標準版會照舊寫成 0。",c.length&&c.map(l=>l.tooth).join("、")+" 的"+Ne[a]+"是 "+c[0][a]+"，標準版只有 0 到 3，會寫成 3。"].filter(Boolean)}),...s]}function Mp(n){const t=n[0]?.report;return xn(n.every(e=>e?.report===t),"檔案混用了不同的報法。"),xn(t===void 0||t==="pair"||t==="pd","檔案的報法無法辨識。"),t??(n.some(e=>Object.values(e?.measurements??{}).flat().some(i=>i?.pd!=null&&i.al===null))?"pd":"pair")}const La=(n,...t)=>n==null||t.includes(n);function yp(n,t,e){if(!n)return null;let{pd:i,al:s,margin_mm:r=null,cej:a=null,bop:o=null,pus:c=null}=n;const l=i!==null;if(l&&!Ru(i,19)||!La(o,!0,!1)||!La(c,!0,!1))return null;if(t==="pair"){if((l?!Ru(s,19):s!==null)||r!==null||a!==null)return null}else if(!e&&l&&s!==null&&([r,s]=[s-i,null]),s!==null||!La(a,"hidden")||r!==null&&(!l||!Number.isInteger(r)||i+r<0))return null;return{pd:i,al:s,margin_mm:r,cej:a,bop:o,pus:c}}function Md(n,t=[],e={}){xn(Array.isArray(n)&&n.length===32,"請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。");const i=Object.fromEntries(Ze.map(o=>[o,_p(n,o,e[o])])),s=Mp(n),r=n[0].report!==void 0,a=new Map(n.map(o=>[o?.tooth,o]));return[1,2,3,4].map(o=>{const c=$r(o);for(const u of c.teeth){const h=a.get(u.tooth),f=u.tooth+" 號牙";xn(h&&h.quadrant===o&&typeof h.is_missing=="boolean",f+" 的編號或缺牙狀態有誤。"),u.is_missing=h.is_missing,u.is_implant=h.is_implant??!1,u.report=s,xn(typeof u.is_implant=="boolean"&&!(u.is_implant&&u.is_missing),f+" 的植體狀態有誤。");for(const d of Ze){const g=d+"_scale",x=!(g in h),m=!u.is_missing&&(d==="mobility"||os(u)&&!u.is_implant);let p=h[d],M=!x&&!!h.unsure?.includes?.(d);xn(p===null?!x:Qo(d,i[d],p),f+" 的分級不適用。"),x&&p===0&&(p=null,M=!0),xn(m||p===null,f+(u.is_missing?" 同時有缺牙與檢查資料。":" 的分級不適用。")),u[d]=p,i[d]!==void 0&&(u[g]=i[d]),M&&m&&p===null&&(u.unsure??=[]).push(d)}if(h.furcation_sites){const d=Object.entries(h.furcation_sites);xn(d.length&&d.every(([g,x])=>gd(u).includes(g)&&Qo("furcation",i.furcation,x))&&Math.max(...d.map(([,g])=>g))===u.furcation,f+" 的根叉位置有誤。"),u.furcation_sites={...h.furcation_sites}}h.skipped&&(xn(!u.is_missing&&Array.isArray(h.skipped)&&h.skipped.length&&h.skipped.every(d=>Pn.includes(d)),f+" 的留白記號有誤。"),u.skipped=Pn.filter(d=>h.skipped.includes(d)));for(const[d,g]of Object.entries(u.measurements)){const x=h.measurements?.[d];xn(Array.isArray(x)&&x.length===3,f+" 的位點數量有誤。");for(const m of g){const p=yp(x.find(M=>M?.site===m.site),s,r);xn(p,f+" 的位點或數值有誤。"),xn(!u.is_missing||Object.values(p).every(M=>M===null),f+" 同時有缺牙與檢查資料。"),Object.assign(m,p)}}}const l=t[o-1];return xd(c,l===!0?{leg:1}:l&&typeof l=="object"?l:null)})}function Sp(n){return[1,2,3,4].map(t=>{const e=n.length===4?n[t-1]:n[0],i=yn(e).filter(l=>l.quadrant===t),s=i.flatMap(kn),r=s.filter(l=>l.pd!==null).length,a=ie(e),o=rn(e).slice(0,e.leg+1).flatMap(l=>l.faces).filter(l=>a?.gaps.some(u=>u.t===l.t&&u.j===l.j)),c=s.length?r===s.length?"完成":a?a.wait?o.length?"漏 "+o[0].t.tooth+" "+he(o[0].j):"待繞回":a.t.quadrant===t?a.t.tooth+" "+he(a.j)+On(a.j,a.p):"還沒報完":"其餘留白":"全缺牙";return{q:t,total:s.length,done:r,next:c}})}function yd(n){const t=yr(n),e=t.total-t.done;return`<div class="summaryBox"><b>${t.done} / ${t.total} 位點</b> · 缺牙 ${t.missing} 顆<br>PD ≥ 6 mm 共 ${t.deep} 點<br>${gp(n)}<br>BOP 陽性 ${t.positive} / 已檢 ${t.checked} 點 · 未記 ${t.total-t.checked} 點${t.odd?`<br><span class="warn">數值少見，請再確認 ${t.odd} 點</span>`:""}</div>
 <div class="checkRows">${Sp(n).map(({q:i,total:s,done:r,next:a})=>`<button data-jump="${i}"><b>Q${i}</b><span>${r} / ${s}</span><span>${a}</span></button>`).join("")}</div><p class="auditNote">${e?"還有 "+e+" 個位點未量測，匯出時以 null 保留。":"已無待測位點。"} 未記 BOP 不算陰性。${Ze.map(i=>{const s=n.flatMap(r=>qr(r,i)).length;return s?Ne[i]+"還有 "+s+" 顆未記，不算正常。":""}).join("")}</p>`}function bp(n,t,e){let i=0,s="",r=!1,a=4,o=6;n.innerHTML=`<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;const c=M=>n.querySelector(M),l=c(".cScroll"),u=c(".cRow"),h=c("#cFold"),f=[...n.querySelectorAll(".cSides button")],[d,g]=n.querySelectorAll("select");let x;function m(){for(const[M,v,y,R]of[[d,1,o-1,a],[g,a+1,19,o]])M.innerHTML=Array.from({length:y-v+1},(_,A)=>"<option>"+(v+A)+"</option>").join(""),M.value=R}m(),d.onchange=g.onchange=()=>{a=+d.value,o=+g.value,m(),e(a,o)},f.forEach((M,v)=>M.onclick=()=>{i=v,r=!1,p(!0)}),h.onclick=()=>{r=!r,p(!0)},u.onclick=M=>{const v=M.target.closest("[data-tooth]");v&&t(+v.dataset.tooth)};function p(M){const{s:v,n:y,current:R,draft:_}=x,A=Al(v),C=pi(v.q,i);if(c("#cName").textContent="Q"+v.q+" 判讀"+(_?" · 草稿":""),f.forEach((N,H)=>{N.textContent=he(H),N.setAttribute("aria-pressed",H===i)}),h.textContent=r?"展開":"收合",h.setAttribute("aria-expanded",!r),c("#cBody").hidden=r,r)return;const b=A.map(N=>{const H=i?N.measurements.lingual:N.measurements.buccal;return C.map(z=>H[z])}),E=b.flat().some(N=>N.al>10)?20:10;c(".cLabels small").innerHTML="0<br>"+E;const I=l.scrollLeft;let U="",O="",W=!1;u.innerHTML=A.map((N,H)=>{const z=b[H],tt=st=>'<span class="cValues">'+z.map((gt,vt)=>{const Mt=gt[st],wt=st==="bop",Q=R&&!R.wait&&R.t.tooth===N.tooth&&R.j===i&&R.p===C[vt],K=wt?Mt?"positive":"":st==="al"?"cBlue":Mt>=o?"critical":Mt>=a?"elevated":"",ft=wt?Mt?"出血":Mt===!1?"未出血":"未記錄":Mt==null?"未測":Mt+" mm",Rt=wt?"":zi(i?N.measurements.lingual:N.measurements.buccal,C[vt]);return`<i title="${N.tooth} ${he(i)}${On(i,C[vt])} ${st.toUpperCase()} ${ft}${Rt&&"，請再確認："+Rt}" class="${K} ${Q?"cNext":""} ${Mt==null?"cBlank":""} ${Rt&&"odd"}">${wt?Mt?"●":Mt===!1?"−":"○":Mt??"–"}</i>`}).join("")+"</span>";z.forEach((st,gt)=>{if(N.is_missing||st.al==null){W=!1;return}const vt=(3*H+gt)*24+12,Mt=4+32*st.al/E;U+=(W?"L":"M")+vt+" "+Mt,W=!0,O+='<circle cx="'+vt+'" cy="'+Mt+'" r="2.6"/>'});const ct=Cr(N).join(" ");return`<button class="cTooth ${N.tooth===y?"cActive":""} ${N.is_missing?"cAbsent":""}" data-tooth="${N.tooth}"><strong>${N.tooth} <small>${ct}</small></strong>${N.is_missing?"<span>缺牙</span>":tt("bop")+tt("pd")+tt("al")}</button>`}).join("")+`<svg role="img" aria-label="AL 折線，向下增加，0 至 ${E} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${U}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${O}</g></svg>`;const B=u.querySelector(".cActive");l.scrollLeft=M&&B?B.offsetLeft+(B.offsetWidth-l.clientWidth)/2:I}return(M,v,y,R,_)=>{const A=v+"/"+y+"/"+(_?M.h.length:""),C=A!==s||!l.clientWidth;C&&(i=y),s=A,x={s:M,n:v,current:R,draft:_},p(C)}}const ds=(n,t)=>{const e=t.charCodeAt(0)-n.charCodeAt(0),i=String.fromCharCode(n.charCodeAt(0)+9),s=RegExp("["+n+"-"+i+"]","g");return r=>r.replace(s,a=>String.fromCharCode(a.charCodeAt(0)+e))},Dr=ds("0","０"),Rn=ds("0","₀"),Ep=ds("0","٠"),ma=ds("０","0"),Tp=ds("₀","0"),wp=ds("٠","0"),ga=ds("⑴","①"),ko=n=>wp(Tp(ma(n))),Ap=n=>String.fromCharCode(9312+n-10),Sd=n=>String.fromCharCode(9332+n-10),Je=n=>{const t=ga(ma(n));return t>="①"&&t<="⑩"?t.charCodeAt(0)-9312+10:Number(t)},Rp=[[/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g,"$1外側"],[/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g,"$1內側"],[/(?:buccal|labial|facial)(?:\s*side)?/g,"外側"],[/(?:palatal|lingual)(?:\s*side)?/g,"內側"],[/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g,"外側"],[/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g,"內側"],[/mesi(?:al|o)|近中/g,"近心"],[/dist(?:al|o)|远心|遠中|远中/g,"遠心"],[/mid(?:dle)?|中央|中間|中间|中點/g,"正中"],[/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g,"$2$1"],[/(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,"未出血"],[/(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,"出血"],[/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g,"都"],[/missing|缺失/g,"缺牙"],[/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g,"動搖度"],[/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g,"根叉"],[/(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,(n,t,e)=>t+{one:1,two:2,three:3}[e]],[/(動搖度|根叉)\s*(?:class|grade|degree)/g,"$1"],[/(?:其他|其它|其余|剩下)的?/g,"其餘"],[/下[一1]?(?:[顆颗棵課课刻科克]|[個个]牙?)|\bnext(?:\s*tooth)?/g,"下顆"],[/(?:[這这那][一1]?[顆颗]\s*)?(?:跳過|跳过|略過|略过|\bskip\b)/g,"跳過"],[/跳至|先量|先報|先报|回到/g,"跳到"],[/从/g,"從"],[/(?:開始|开始)?(?:重新報|重新报|重报|重唸|重念)/g,"重報"],[/(從\s*[^\s，,。]{2,4}?)\s*(?:開始|开始)?(?:重報|重來|重来)/g,"$1重報"],[/\bimplant\b|植牙|植体/g,"植體"],[/(?:not?|without|無|无|沒有|没有|沒|没|未)\s*(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿|膿|脓)/g,"未溢膿"],[/(?:有\s*)?(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿)/g,"溢膿"],[/(?:更)?改(?:成|為|为)?/g,"改"],[/(?:沒有|没有|沒|没|無|无)\s*(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)|看不到\s*cej/g,"無退縮"],[/(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)/g,"退縮"],[/(?:牙齦|牙龈)?(?:蓋過|盖过)(?:\s*cej)?/g,"蓋過"],[/[換换]到?([上下])[顎腭颚]/g,"換$1顎"],[/[換换]到?外側/g,"換外側"],[/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g,"不對"],[/[換换]到?內側/g,"換內側"],[/绕回|繞迴|[換换][側邊面]/g,"繞回"],[/重来/g,"重來"],[/上[一1][颗顆]/g,"上一顆"],[/号/g,"號"],[new RegExp("(?<=[0-9一二三四五六七八號])\\s*(?:和|跟|與|及|還有)\\s*(?=[0-9一二三四十])","g"),"、"]],Cp=/^\s*(?:繞回|绕回|繞迴|[換换]到?(?:(?:內|内|外|頰|颊|唇|顎|腭|舌)[側侧]|[上下][顎腭颚])|換側|換邊|換面)/,Pp=n=>Rp.reduce((t,[e,i])=>t.replace(e,i),n.toLowerCase()),Cl=n=>n.replaceAll("動搖度","M").replaceAll("根叉","F").replace(/上一顆|重來/g,"R").replace(/[零〇一二兩三四五六七八九幺]/g,t=>"0012234567891"["零〇一二兩三四五六七八九幺".indexOf(t)]).replace(/十([0-9]?)/g,(t,e)=>Ap(10+Number(e))).replace(/([MF])其餘正常/g,(t,e)=>"其餘"+e+"0").replace(/([MF])正常/g,(t,e)=>e+"0").replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g,"$1x").replace(/([MF][0-9d①-⑩])[度級级]/g,"$1"),Dp=/[0-9①-⑩０-９⑴-⑽]/,ea=/那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g,Lp=/^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞])+$/,Ip=/1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g,ls="[零〇一二兩三四五六七八九幺十0-9０-９⑴-⑽]",Pu=RegExp("(?:"+ls+")+","y"),Du=RegExp("一(?:點|下|會|起|直|樣|定|邊|些|半)|"+ls+"+(?:秒|分鐘|個|次|天|週|歲|年|遍)","y"),Up=RegExp("(?:動搖度|根叉)(?:其餘正常|正常|未檢查|沒檢查|沒有檢查|未記|d|"+ls+"[度級级]?)?|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞]|上一顆|重來|"+ea.source+"|"+ls,"y"),Pl="\\s、,，。；;！!？?",Np=RegExp("["+Pl+"]+|[^"+Pl+"]+","g"),Fp=RegExp("^["+Pl+"]"),Sr="",zo="",Gc="[ "+Sr+"]*",Op="[ 、"+Sr+"]*",Ci="[1-4][1-8]",bd="外側|內側|缺牙|植體|M|F",Bp=RegExp("([2-4]?)([②-⑨])(?=(?: *、 *(?:"+Ci+"|[2-4]?[②-⑨])(?:號牙?)?)*(?:號|"+Gc+"(?:"+bd+")))","g"),kp=RegExp("(?<![0-9])((?:"+Ci+" *、 *)+)(?=[₁-₄][₁-₈])","g"),zp=RegExp("((?:跳到|從) *)(?:("+Ci+")|([2-4]?)([②-⑨]))","g"),Hp=RegExp("((?:"+Ci+Op+")+)(?=[₁-₄][₁-₈]"+Gc+"缺牙)","g"),Ho=n=>n%10-Math.floor(n/10)>=4,Dl=n=>{const t=[];for(let e=0;e<n.length;e+=2)t.push(n.slice(e,e+2).join("/"));return t.join(" ")},br=(n,t)=>{if(t===2)return Dl(n);const e=[];for(let i=0;i<n.length;i+=3)e.push(n.slice(i,i+3).join("/"));return e.join(" ")};function Vp(n,t){const e=[];let i=0;const s=r=>(r.lastIndex=i,r.exec(n)?.[0]??"");for(;i<n.length;){let r="",a="",o;for(;!s(Du)&&(o=s(Up));)[r,i]=[r+o,i+o.length];if(i<n.length){const d=r.match(RegExp("(?:"+ea.source+")+$"))?.[0]??"";[r,a]=[r.slice(0,r.length-d.length),d]}for(r&&e.push({piece:r,code:Cl(r.replace(ea,""))});i<n.length&&((o=s(Du))||!s(Pu));)[a,i]=[a+(o||n[i]),i+(o.length||1)];if(!a)continue;const c=s(Pu),l=Cl(c).length%(t===1?3:2),u=c.slice(0,l),h=!l&&c.length<=6&&i+c.length===n.length,f=RegExp(ls+"$").exec(r)?.[0]??"";e.push({piece:a,lead:f,tight:!!f&&!!c&&a.length===2,code:zo,stretch:a,label:a+(l?u:h?c:""),drop:l||(h?c.length:0),whole:!!c&&!l,talk:a.length>1&&!l,open:!c||/^[上下這那]$/.test(a)&&c.length<2&&i+1===n.length})}return e}const Ed=n=>n.length>42?n.slice(0,40)+"…":n,Gp={"⊖":"負","⊕":"正","⊟":"減","⊞":"加"},Wp={負:"⊖",负:"⊖","-":"⊖","−":"⊖","－":"⊖",minus:"⊖",正:"⊕","+":"⊕","＋":"⊕",plus:"⊕",減:"⊟",减:"⊟",加:"⊞"},jp=n=>n.replace(RegExp("(minus|plus|[負负正減减加]|[-−－+＋])(?=[\\s、,，]*"+ls+")","g"),(t,e,i,s)=>/[-−－+＋]/.test(e)&&/[0-9０-９]$/.test(s.slice(0,i))&&!RegExp("(?:退縮|蓋過)(?:"+ls+"|[-+\\s⊖⊕⊟⊞])*$").test(s.slice(0,i))?e:Wp[e]),Td=n=>n>=10?Sd(+n):Dr(String(+n)),Xp="(1[0-9]|[0-9])\\s*/\\s*(1[0-9]|[0-9])";function $p(n,t,e=2){const i=_=>jn(_,e),s=Pp(ma(n).replaceAll("／","/")),r=(e===1?jp(s):s).replace(e===1?/(?:1[0-9]|[0-9])(?:\s*\/\s*(?:1[0-9]|[0-9]))+/g:RegExp(Xp,"g"),_=>" "+_.split("/").map(A=>Td(A.trim())).join("")+" "),a=[],o=[],c=[];for(const _ of r.match(Np)??[]){if(Fp.test(_)){o.push({piece:_,code:/、/.test(_)?"、":" "});continue}const A=Cl(_.replace(ea,"")).replace(/^((?:[0-9①-⑩]|號牙?)+)沒有$/,"$1缺牙");!A||Lp.test(A)?o.push({piece:_,code:A}):Dp.test(A.replace(Ip,""))?o.push(...Vp(_,e)):(a.push(i(_)),o.push({piece:_,code:Sr}))}let l=o.map(_=>_.code).join("").replace(/([MF]) +(?=[0-9dx①-⑩])/g,"$1").replace(zp,(_,A,C,b,E)=>A+Rn(C??(b||"1")+(Je(E)-10))).replace(Bp,(_,A,C)=>(A||"1")+(Je(C)-10)).replace(RegExp("("+Ci+")(?:號牙?|(?="+Gc+"(?:"+bd+")))","g"),(_,A)=>Rn(A)).replace(/號牙?/g,"").replace(Hp,(_,A,C,b)=>{const E=_.match(RegExp(Ci,"g"));return!t.h.length&&!/[0-9①-⑩０-９⑴-⑽] *$/.test(b.slice(0,C))&&new Set(E).size===E.length&&E.every(I=>Wc(t,I))?_.replace(RegExp(Ci,"g"),Rn):_}).replace(kp,_=>_.replace(RegExp(Ci,"g"),A=>(e===1||Ho(+A)?Rn:Ep)(A)));const u=_=>i(_.map(A=>A.piece).join(""));o.forEach((_,A)=>{if(!_.stretch)return;const C=u(o.slice(0,A)),b=u(o.slice(A+1)),E=i(_.label),I=[];_.whole&&I.push({label:"不收「"+i(_.stretch)+"」，後面的數字照收",text:C+" "+b}),(!_.whole||_.drop)&&I.push({label:"略過這段",text:C+" "+b.slice(_.drop)}),c.push({label:E,note:"聽不懂「"+E+"」，裡面有數字，漏掉的話後面會錯位。",choices:I,said:i(_.stretch),items:[],offset:0,end:0,talk:_.talk?i(_.stretch):null,stretch:_.stretch,lead:_.lead,tight:_.tight,open:_.open&&!/\S/.test(u(o.slice(A+2)))})});const h=[],f=o.findIndex(_=>_.stretch),d=l.indexOf(zo),g=(e===1?qp:wd)(d<0?l:l.slice(0,d),t);if(g.ask){const _=d<0?"":" "+u(o.slice(f));for(const A of g.ask.choices)A.text+=_;h.push({items:[],offset:0,end:0,...g.ask})}l=g.code+(d<0?"":l.slice(d)),e===2&&(l=ga(l));let x="",m=!1,p=!1;const M=new Set,v=new Set,y=new Set,R=new Map;for(const _ of l){if(_==="、"&&(p=!0),_===Sr&&v.add(x.length),_===zo&&R.set(x.length,[...R.get(x.length)??[],c.shift()]),[" ","、",Sr,zo].includes(_)){m=!0;continue}p&&y.add(x.length),p=!1,m&&M.add(x.length),m=!1,x+=_}return{marked:x,starts:M,commas:y,talk:v,unread:R,asks:h,aside:a}}const Wc=(n,t)=>n.teeth.some(e=>!e.is_missing&&String(e.tooth)===t);function qp(n){return{code:n.replace(new RegExp("(?<![0-9①-⑩０-９⑴-⑽₀-₉])(?:1[0-5]|[0-9])(?: +(?:1[0-5]|[0-9])(?![0-9①-⑩０-９⑴-⑽₀-₉]))+(?![0-9①-⑩０-９⑴-⑽₀-₉])","g"),t=>t.trim().split(/ +/).map(Td).join(""))}}function lr(n,t=15){let e=[[]];for(const i of n){const s=Je(i),r=s>10&&i>="①"&&i<="⑩";e=e.flatMap(a=>r?[[...a,s],[...a,10,s-10]]:[[...a,s]]),e.length>64&&(e.length=64)}return e.filter(i=>i.every(s=>s<=t))}function wd(n,t){const e=n.replace(/([MF])[0-9①-⑩]/g,"$1$1");for(const{0:i,index:s}of e.matchAll(/[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g)){const r=e.slice(s+i.length),a=/^ *(?:近心|正中|遠心|都)*未?(?:出血|溢膿)/.test(r)&&i.slice(-2),o=a&&Wc(t,a)?i.slice(0,-2).trimEnd():i,c=Yp(o),l=c??Kp(i,r,t);if(!l)continue;const u=s+(l.skip??0),h=s+(c?o:i).length,f=g=>jn(n.slice(0,u)+" ")+g+jn(" "+n.slice(h)),d=n.slice(0,u)+l.code+n.slice(h);return l.choices?{code:d,ask:{label:Ed(jn(n.slice(u,h)).trim()),note:l.note,choices:l.choices.map(({label:g,insert:x})=>({label:g,text:f(x)}))}}:(n=d,wd(n,t))}return{code:n}}const na=n=>" "+n.map(t=>t>=10?Sd(t):Dr(String(t))).join("")+" ",Ad=n=>n.map(t=>({label:Ed(Dl(t)),insert:Dl(t)}));function Yp(n){const t=n.match(/[0-9①-⑩]+/g)?.find(r=>/[②-⑩]/.test(r)&&r[1]);if(!t)return null;let e=n.indexOf(t);n.slice(0,e).replace(/[ 、]/g,"").length%2&&(e=n.slice(0,e).search(/[^ 、][ 、]*$/));let i=[{values:[],deep:!1}];for(const r of n.slice(e).match(/[^ 、]+/g))for(const a of r){const o=Je(ga(ma(a))),c=o>10&&r[1]&&/[②-⑩]/.test(a),l=({values:u,deep:h},...f)=>({values:[...u,...f],deep:h||a>="①"&&a<="⑩"&&f[0]>15});i=i.flatMap(u=>c?[l(u,o),l(u,10,o-10)]:[l(u,o)]),i.length>64&&(i.length=64)}if(i=i.filter(r=>r.values.length%2===0),!i.length)return null;const s=i.filter(r=>!r.deep);return s.length&&(i=s),i=i.map(r=>r.values),s.length===1?{skip:e,code:na(i[0])}:{skip:e,code:na(i[0]),note:"「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",choices:Ad(i.slice(0,6))}}function Kp(n,t,e){const i=n.match(/[^ 、]+/g);if(i.length<2||!i.every(a=>/^(?:[0-9]|1[0-5])$/.test(a))||!i.some(a=>a[1])||/^[ 、]*(?:[₁-₄]|未?(?:出血|溢膿))/.test(t)&&i.every(a=>Wc(e,a)))return null;const s=i.map(Number),r=[...i.join("")].map(Number);return s.length%2?null:r.length%2?{code:na(s)}:{code:na(r),note:"兩位數有兩種讀法。也可以改打 10/11 這種寫法。",choices:Ad([s,r])}}function jn(n,t=2){return t===1&&(n=n.replace(/[０-９⑴-⑽]+/g,e=>" "+br([...e].map(Je),1)+" ")),ko(ga(n).replace(/([₁-₄][₁-₈])/g," $1號").replace(/([١-٤][١-٨])/g," $1、").replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g,e=>/^[０-９①-⑩]{2}$/.test(e)&&/[０-９]/.test(e)?" "+[...e].map(i=>i>="①"&&i<="⑩"?Je(i):i).join("/")+" ":e)).replace(/[①-⑩]/g,e=>" 十"+" 一二三四五六七八九"[Je(e)-10].trim()+" ").replace(/([MF])x/g,"$1未檢查").replaceAll("R"," 重來 ").replaceAll("下顆"," 下一顆 ").replaceAll("M","動搖度").replaceAll("F","根叉").replace(/[⊖⊕⊟⊞]/g,e=>Gp[e]).replace(/[\u0001\u0002]/g," ")}function ue(n,t){if(!n)throw Error(t)}const $e="[1-4][1-8]",hi="(?:近心|正中|遠心)",Pi="[0-9①-⑩⑴-⑽]",io=n=>n.match(/../g),De=n=>RegExp("^"+n),Ae={signTeeth:De("((?:"+$e+")+)(未)?(出血|溢膿)"),sites:De("((?:"+$e+")+)(外側|內側)("+hi+"+|都)(未)?(出血|溢膿)"),sideless:De("("+$e+")("+hi+"+|都)(未)?(出血|溢膿)"),sign:De("(外側|內側)?("+hi+"+|都)?(未)?(出血|溢膿)"),missing:De("((?:"+$e+")+)缺牙"),implant:De("((?:"+$e+")+)植體"),grade:De("((?:"+$e+")+)([MF])([0-9dx①-⑩])"),entrance:De("("+$e+")?(外側|內側近心|內側遠心|內側|近心|遠心)F([0-9x①-⑩])"),rest:De("其餘([MF])0"),restDry:De("其餘未(出血|溢膿)"),next:De("下顆"),wrap:De("(繞回|換內側|換外側|換[上下]顎)"),notMissing:De("不對(?=((?:"+$e+")+)缺牙)"),back:De("(?:R|重報|不對(?=[0-9①-⑩⑴-⑽]))"),again:De("(從)?("+$e+")(外側|內側)?重報"),jump:De("跳到("+$e+")(外側|內側)?"),skip:De("("+$e+")?(外側|內側)?跳過"),clear:De("("+$e+")清空"),change:De("("+$e+")?(外側|內側)?("+hi+")?改("+Pi+"+)"),margin:De("("+$e+")?(外側|內側)?("+hi+")?(退縮|蓋過)("+Pi+"+)"),signed:De("(?:(?:"+$e+")?(?:外側|內側)?(?:"+hi+")?(?:退縮|蓋過)"+Pi+"*)?[⊖⊕⊟⊞](?:"+Pi+"|[⊖⊕⊟⊞])*"),noMargin:De("("+$e+")?(外側|內側)?("+hi+")?無退縮")},Zp=RegExp("^(?:"+$e+")+缺牙"),Jp=RegExp("從("+$e+")(外側|內側)?重報"),Qp=RegExp("^(?:"+Pi+"\\s*(?=下顆))?(?:下顆)?((?:"+Pi+"|\\s)*)(?:下顆)?\\s*R"),Lu=/[0-9①-⑩]/,zn=/[0-9①-⑩⑴-⑽]/,cr=n=>+(n==="內側"),tm=n=>rs[qe.indexOf(n)];function jc(n,t){let e=structuredClone(n),i=[],s=[],r=[],a=[],o="",c="",l=new Set,u=new Set,h=new Set,f=new Map,d="",g=[],x=[],m=[],p=[];const M=Kn(e),v=M===1,y=T=>{const j=ze(e,T);return ue(j,"請確認目前象限與牙位 "+T),j},R=T=>{let j=y(T);return ue(!j.is_missing,T+" 已標記缺牙"),j},_=(T,j)=>T+" "+he(j),A=e.h.at(-1);let C=A?Qt(y(A.n),A.j)[A.p]:null,b=A?{n:A.n,j:A.j}:null,E=null,I=!1,U=!1;const O=T=>{T?e.straddled=!0:delete e.straddled},W=T=>/^[₀-₉]{2}/.test(c.slice(T)),B=T=>/^[٠-٩]{2}/.test(c.slice(T)),N=T=>/^[０-９]{2}/.test(c.slice(T)),H=T=>W(T)||!N(T)&&yn(e).some(j=>String(j.tooth)===o.slice(T,T+2)),z=()=>{const T=ie(e);return T&&!T.wait?{n:T.t.tooth,j:T.j,p:T.p,step:3-T.left}:null},tt=(T,j=c.length)=>jn(Array.from(c.slice(T,j),(S,$)=>($&&l.has(T+$)?" ":"")+S).join(""),M),ct=T=>[...f.entries()].filter(([j])=>j>=T).reduce((j,[S,$],et,ut)=>j+$.map(it=>" "+it.said).join("")+" "+tt(S,ut[et+1]?.[0]),tt(T,[...f.keys()].find(j=>j>=T))),st=T=>{const j=tt(0,T);return Zp.test(o.slice(T))?j:j.replace(/不對\s*$/," 重來 ")},gt=(T,j,S,$,et)=>{g.push({label:S,note:$,items:[],offset:T,end:T+j,choices:et.map(([ut,it])=>({label:ut,text:st(T)+" "+jn(it,M)+" "+ct(T+j)}))}),i.push(S+" 待確認")},vt=(T,j)=>rn(e)[e.leg].faces.findIndex($=>$.t.tooth===T&&$.j===j),Mt=(T,j,S)=>{const $=a.find(it=>it.n===T&&it.j===j),et=Qt(y(T),j),ut=$?$.stored:et.some(it=>it.pd!==null);return st($?$.offset:S)+(ut?" "+T+"號"+he(j)+"重報 ":" ")},wt=()=>{const T=ns(e);return rn(e).flatMap(j=>j.faces).map(j=>({n:j.t.tooth,j:j.j})).filter(j=>T.includes(Rl(j.n,j.j)))},Q=T=>wt().every(j=>j.n===T.t.tooth&&j.j===T.j),K=T=>{const j=wt(),[S]=j,$=k=>j.some(Y=>Y.n===k.n&&Y.j===k.j),et=a.filter($),ut=j.filter(k=>et.find(Y=>Y.n===k.n&&Y.j===k.j)?.stored??!et.some(Y=>Y.n===k.n&&Y.j===k.j)),{faces:it}=rn(e).find(k=>k.faces.some(Y=>Y.t.tooth===S.n&&Y.j===S.j)),nt=it.slice(it.findIndex(k=>k.t.tooth===S.n)).map(k=>({n:k.t.tooth,j:k.j,t:k.t})).filter(k=>Qt(k.t,k.j).some(Y=>Y.pd!==null)),L=k=>k.n+"號"+he(k.j)+"重報 ";return{label:"從 "+_(S.n,S.j)+" 重報",text:st(et[0]?.offset??T)+" "+(ut.length?nt.every($)&&j.every(k=>k.j===S.j)?"從"+L(S):[...ut].reverse().map(L).join("")+(ut[0].n===S.n&&ut[0].j===S.j?"":"跳到"+S.n+"號"+he(S.j)+" "):"")}},ft=(T,{label:j,note:S,options:$=[],range:et=!1,open:ut=!1,partial:it=!1,fill:nt})=>{const L=z(),k=o.slice(T),Y=k.match(Jp);if(Y){const[,Ut,$t]=Y,pe=vt(+Ut,$t?cr($t):L?.j??ie(e)?.j),Ce=L?vt(L.n,L.j):1/0;if(pe>=0&&pe<=Ce){i.push("放棄後面沒對齊的內容");for(const ln of[...f.keys()])ln<=T+Y.index&&f.delete(ln);const Ln=wt().filter(ln=>{const cn=vt(ln.n,ln.j);return cn>=0&&cn<pe});return et&&Ln.length&&s.push(Ln.map(ln=>_(ln.n,ln.j)).join("、")+" 沒有對齊過，你從 "+Ut+" 重報，請核對。"),T+Y.index}}const pt=k.match(Qp),Ct=wt(),Ft=e.h.at(-1);if(pt&&Ct.length===1&&Ct[0].n===Ft.n&&Ct[0].j===Ft.j&&pt[1].replace(/\s/g,"").length<6){const Ut=T+pt[0].length-1;i.push("放棄後面沒對齊的內容");for(const $t of[...f.keys()])$t<=Ut&&f.delete($t);return Ut}const le=[];et&&Ct.some(Ut=>Ut.n!==L?.n||Ut.j!==L.j)?le.push(K(T)):L?le.push({label:"從這一面重報",text:Mt(L.n,L.j,T)}):le.push({label:"從這裡重報",text:st(T)});for(const Ut of L?p:[])Ut.n===L.n&&Ut.j===L.j&&le.push({label:"前面那句是 "+Ut.tooth+" 號牙，不是深度",text:Ut.text});g.push({label:j,note:S,items:[],offset:T,end:T,halt:!0,since:k.slice(1).match(/下顆|R/g)?.length??0,open:ut,partial:it,at:L&&{n:L.n,j:L.j,p:L.p},choices:[...le,...$]});for(const Ut of nt??[]){const $t=ie(e);if(!$t||$t.wait)break;rt($t,[Ut],T,1)}throw Error(S)},Rt=()=>{const T=ie(e),j=rn(e)[T.leg].faces,S=vt(T.t.tooth,T.j);return j.slice(S+1).find($=>Qt($.t,$.j).every(et=>et.pd===null))?.t.tooth},At=()=>{const T=wt(),j=z()??T.at(-1),[S=j]=T;return S.n!==j.n||S.j!==j.j?_(S.n,S.j)+"到 "+_(j.n,j.j):_(j.n,j.j)},Vt=T=>v?T.left+" 個數字":T.left+" 組",Gt=(T,j,S)=>{const $=ie(e);if(!$||$.wait||$.left===3)return null;const et=Rt(),ut=ct(T+j),it=Q($);return ft(T,{label:S,range:!0,note:_($.t.tooth,$.j)+"還差 "+Vt($)+"就說「"+S+"」。"+(it?"":At()+" 沒有對齊，")+"後面的還沒存。",options:et&&it&&zn.test(ko(ut))&&S==="下一顆"?[{label:$.t.tooth+" 先留白，後面從 "+et+" 照收",text:Mt($.t.tooth,$.j,T)+" 跳到"+et+"號 "+ut}]:[]})},F=()=>{is(e,[]),I=!0,O(!1)},ae=(T,j)=>{const S=io(j[1]).map((et,ut)=>({n:+et,at:T+ut*2})),$=S.findIndex(et=>W(et.at));return{teeth:S,doubtful:z()?$<0?S.length-1:$:0}},kt=T=>{const j=T.slice(1).map((S,$)=>Math.sign(S-T[$]));return j.every(S=>S&&S===j[0])},Bt=(T,j)=>{const{teeth:S,doubtful:$}=ae(T,j),et=z()?.step;return S.every(ut=>H(ut.at))&&(!$||kt(S.map(ut=>ut.n)))&&!(et&&$&&(et+$)%3===0&&S.slice(0,$).every(ut=>!B(ut.at)&&!Ho(ut.n)))},Lt=(T,j,S)=>{const{teeth:$,doubtful:et}=ae(T,j);if(!et)return $.map(nt=>nt.n);const ut=j[0].slice(j[1].length),it=nt=>nt.map(L=>L.n).join("、");return gt(T,j[0].length,it($)+S,it($.slice(0,et))+" 是牙號，還是深度？",Array.from({length:et+1},(nt,L)=>[(L?"深度 "+$.slice(0,L).map(k=>[...String(k.n)].join("/")).join(" ")+"，":"")+it($.slice(L))+" 號"+S,$.map((k,Y)=>(Y<L?Dr:Rn)(String(k.n))).join("")+ut])),[]},te=T=>T==="都"?qe:T.match(RegExp(hi,"g")),V=(T,j,S)=>Qt(T,j).find($=>$.site===tm(S)),ht=T=>{const j=z();return!!j&&te(T).every(S=>On(j.j,j.p)===S||V(y(j.n),j.j,S).pd!==null)},_t={出血:"bop",溢膿:"pus"},bt=(T,j,S,$,et,ut=!0)=>{const it=R(T),nt=te(S).filter(L=>V(it,j,L).pd===null);for(const L of te(S))V(it,j,L)[_t[et]]=!$;nt.length&&!$&&r.push(_(T,j)+nt.join("、")),i.push(_(T,j)+(S==="都"?"三點":S)+" "+$+et),b={n:T,j,said:ut}},D=T=>yn(e).some(j=>j.tooth===T&&kn(j).some(S=>S.pd!==null)),w=T=>(!a.length||z()?.step===0)&&D(T),G=T=>{const j=Math.floor(T/10);return j>=2&&T%10-j<=3},at=T=>{const j=d.match(Ae.signTeeth);if(!j)return null;const S=io(j[1]),$=T+2*S.length-2,et=S.every((nt,L)=>!L||h.has(T+2*L)),ut=!v&&!W($)&&z();if(!et&&(!kt(S)||zn.test(o[T-1]??"")||ut?.step)||ut&&G(+S.at(-1))&&!(S.length>1&&et&&S.every(nt=>D(+nt))))return null;const it=io(j[1]).map((nt,L)=>({n:+nt,offset:T+L*2,depth:null}));return it.every(nt=>H(nt.offset))?{items:it,no:!!j[2],what:j[3],label:it.map(nt=>nt.n).join("、")+(j[2]??"")+j[3],offset:T,end:T+j[0].length}:null},dt=T=>{let j=T,S=T;for(;j>0&&!l.has(j)&&zn.test(o[j-1]);)j--;for(;S<o.length&&zn.test(o[S])&&!(++S!==T&&l.has(S)););return{from:j,to:S}},rt=(T,j,S,$)=>{const{t:et,j:ut,p:it,left:nt}=T,L=et.tooth;if(nt===3){const Y=xt(T.leg),pt=Y.indexOf(L),Ct=e.h.at(-1),Ft=U?pt-1:Ct&&Ct.j===ut&&Y.includes(Ct.n)?Y.indexOf(Ct.n):T.leg&&!e.at?pt-1:e.at?Y.indexOf(e.at)-1:-1,le=Y.slice(Ft+1,pt),Ut=le.filter(pe=>y(pe).is_missing),$t=le.filter(pe=>!y(pe).is_missing);Ut.length&&s.push(Ut.join("、")+" 缺牙，請確認本組屬於 "+L),$t.length&&s.push($t.join("、")+" 之前已經報過，這組記到 "+L+"，請核對")}U=!1;const k=nt<3&&!a.some(Y=>Y.n===L&&Y.j===ut);C=Qt(et,ut)[it],md(e,et,ut,it,{pd:j[0],al:j[1]}),is(e,[...ns(e),Rl(L,ut)]),b={n:L,j:ut},a.push({n:L,j:ut,p:it,step:3-nt,done:nt===1,offset:S,size:$,stored:k}),I=!1,i.push(L+" "+he(ut)[0]+On(ut,it).replace(/心|正/,"")+" "+j.join("/"))},xt=T=>{const j=e.teeth.filter($=>$.is_missing);for(const $ of j)$.is_missing=!1;const S=rn(e)[T].faces.map($=>$.t.tooth);for(const $ of j)$.is_missing=!0;return S},mt=(T,j)=>{const S=Gt(T,j[0].length,"繞回");if(S!==null)return S;const $=ie(e),et=rn(e);ue($,"這裡已經量完"),ue(e.h.length,"請先完成外側三個位點");const ut=$.wait?$.gaps:et.slice(0,e.leg+1).flatMap(k=>k.faces).filter(k=>Qt(k.t,k.j).some(Y=>Y.pd===null)&&!k.t.skipped?.includes(k.j?"lingual":"buccal"));if(ut.length){const k=[...new Set(ut.map(Ft=>Ft.j))].map(Ft=>he(Ft)+" "+ut.filter(le=>le.j===Ft).map(le=>le.t.tooth).join("、")).join("，"),Y=ut[0],pt=wt().length?At():"",Ct="跳到"+Y.t.tooth+"號"+he(Y.j);throw g.push({label:"繞回",note:k+" 還沒報完，還不能換邊。"+(pt&&pt+" 沒有對齊，前面可能漏報了一面。"),items:[],offset:T,end:T,halt:!0,at:{n:Y.t.tooth,j:Y.j},choices:[...pt?[K(T)]:[],{label:"回去報 "+_(Y.t.tooth,Y.j),text:st(T)+" "+Ct+" "},{label:"這幾面留白，換邊",text:st(T)+" "+ut.map(Ft=>Ft.t.tooth+"號"+he(Ft.j)+"跳過").join(" ")+" "+tt(T)}]}),Error(g.at(-1).note)}const it=et[e.leg+1],[,nt]=j;ue(it,"這裡已經量完"),ue(nt==="繞回"||nt==="換內側"&&it.j===1||nt==="換外側"&&it.j===0||it.jaw===nt.slice(1)&&it.jaw!==et[e.leg].jaw,"接下來是"+it.name+"，請確認要去的地方"),no(e,e.leg+1),F(),U=!0;const L=ie(e);return i.push("繞回 "+(L?_(L.t.tooth,L.j):it.name)),C=b=null,null},Et=(T,j)=>{const S=R(T),$=rn(e),et=j?cr(j):ie(e)?.j??$[e.leg].j,ut=$.findIndex(it=>it.j===et&&it.faces.some(nt=>nt.t===S));return{t:S,j:et,leg:ut}},Nt=(T,j,S,$)=>{const et=yt(T,j);if(!et)return null;const{n:ut,j:it}=et,nt=y(ut),L=S.map(Y=>V(nt,it,Y)),k=j[0].replace(RegExp(Pi+"+$"),"")+($??"");return L.some(Y=>Y.pd===null)?ft(T,{label:k,note:_(ut,it)+"還沒有深度，先報深度才能記牙齦邊緣。"}):$&&L.some((Y,pt)=>Y.pd+$[pt]<0)?ft(T,{label:k,note:_(ut,it)+"算出來 AL 會小於 0，有一個量錯了，請重量。",options:[{label:"先不收牙齦邊緣",text:st(T)+" "+ct(T+j[0].length)}]}):(L.forEach((Y,pt)=>Object.assign(Y,$?{margin_mm:$[pt],cej:null}:{margin_mm:null,cej:"hidden"})),i.push(_(ut,it)+S.map((Y,pt)=>$?Y+($[pt]<0?" 蓋 "+-$[pt]:" 退 "+$[pt])+(nt.is_implant?"":"，AL "+Ni(nt,L[pt])):Y+" 看不到 CEJ").join("、")),b={n:ut,j:it},null)},yt=(T,j)=>{const S=+(j[1]??b?.n),$=j[2]?cr(j[2]):S===b?.n?b.j:void 0;if(ue(S,"請先報數，或說出牙號和位置"),R(S),$!==void 0)return{n:S,j:$};const et=j[0].slice(j[1].length);return gt(T,j[0].length,tt(T,T+j[0].length).trim(),S+" 是哪一側？",[...[0,1].map(ut=>[S+" 號"+he(ut),Rn(String(S))+he(ut)+c.slice(T+j[1].length,T+j[1].length+et.length)])]),null},Dt=(T,j)=>Bc(e,T,j).map(S=>On(j,S));try{if(!v)for(const[,T,j]of t.replaceAll("／","/").replace(/[０-９]/g,ko).matchAll(/(\d+)\s*\/\s*(\d+)/g))ue([T,j].every(S=>/^(?:1[0-9]|[0-9])$/.test(S)),"PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。");for({marked:c,starts:l,commas:h,talk:u,unread:f,asks:g,aside:x}=$p(t,e,M),d=o=ko(c);;){let T,j=null;const S=o.length-d.length,$=!v&&zn.test(d[0]??"")&&!W(S);for(const L of $?[S,S+1]:[S]){const k=z(),Y=L>S;u.delete(L)&&k&&(k.step||Y)&&m.push(k.n+"-"+k.j);const pt=f.get(L);if(!pt||j!==null)continue;const[Ct,...Ft]=pt;if(Ct.talk&&!Y){x.push(Ct.talk),k&&(k.step||Ct.tight)&&m.push(k.n+"-"+k.j),Ft.length?f.set(L,Ft):f.delete(L),j=S;continue}j=ft(S,{...Ct,label:Y?Ct.lead+Ct.stretch:Ct.label,options:Ct.choices})}if(j!==null){d=o.slice(j);continue}if(!d)break;const et=L=>L===null?!1:(d=o.slice(L),!0);if(S>=(g.at(-1)?.end??0)&&(!v||W(S))){const L=at(S);if(L){for(const k of L.items)R(k.n);g.push(L)}}const ut=g.at(-1),it=ut?.items.find(L=>L.offset===S);if(it&&!W(S)){const L=z();it.depth=L&&{n:L.n,j:L.j,p:L.p}}const nt=v&&zn.test(d[0])&&!W(S);if(it&&!it.depth)T=[d.slice(0,ut.end-S)],i.push(ut.label+" 待確認");else if(nt){const{to:L}=dt(S),k=ie(e),Y=c.slice(S,L),pt=o.slice(L).match(/^(未)?(出血|溢膿)/);if(ue(k,Mr(p)+"本象限已完成，請切換象限或補註"),k.wait)T=jt(k,S);else{const Ct=Ce=>k.left===3?Ce%3===0:Ce===k.left,Ft=lr(Y),le=Ft.filter(Ce=>Ct(Ce.length)),Ut=o.slice(L-2,L),$t=pt&&L-S>=2&&!le.length&&H(L-2)&&lr(Y.slice(0,-2)).filter(Ce=>!Ce.length||Ct(Ce.length));let pe=le;if($t?.length&&(pe=$t,!$t[0].length)){const Ce=Ut+(pt[1]??"")+pt[2];R(Ut),T=[Ut+pt[0]],g.push({items:[{n:+Ut,offset:S,depth:null}],no:!!pt[1],what:pt[2],label:Ce,offset:S,end:S+T[0].length}),i.push(Ce+" 待確認")}if(!T){!pe.length&&L===o.length&&!f.has(L)&&Ft.some(cn=>cn.length<k.left)&&(pe=Ft.filter(cn=>cn.length<k.left));const Ln=[...Y].map(Je).join(" ");if(pe.length!==1){const cn=ft(S,{label:jn(Y,1).trim(),note:pe.length>1?"「"+Ln+"」有不同的拆法，請選一種。":k.left<3?_(k.t.tooth,k.j)+"還差 "+Vt(k)+"，這段的數量不對。":"「"+Ln+"」不是三個一組，"+_(k.t.tooth,k.j)+" 沒有對齊。",open:L===o.length,partial:L===o.length&&Ft.length===1,fill:L===o.length&&Ft.length===1?Ft[0]:null,options:pe.length>1?pe.slice(0,4).map(or=>({label:br(or,1),text:st(S)+" "+br(or,1)+" "+ct(L)})):[]});if(et(cn))continue}let ln=S;for(const cn of pe[0])rt(ie(e),[cn],ln,1),ln=Math.min(ln+1,L-1);T=[o.slice(S,$t?.length?L-2:L)]}}}else if((T=d.match(Ae.notMissing))&&Bt(S+2,[T[1]+"缺牙",T[1]])){const L=e.h.at(-1)?.n;if(io(T[1]).includes(String(L))){const{j:k}=e.h.at(-1);Da(e,y(L),k),i.push("清掉 "+_(L,k));for(let Y=a.length-1;Y>=0;Y--)a[Y].n===L&&a[Y].j===k&&a.splice(Y,1);C=b=null}}else if((T=d.match(Ae.missing))&&Bt(S,T)){const L=Lt(S,T,"缺牙"),k=L.filter(Y=>Hc(y(Y)));if(k.length)gt(S,T[0].length,L.join("、")+"缺牙",k.join("、")+" 已有檢查資料，標成缺牙會清掉。",[["清掉 "+k.join("、")+" 的資料，標成缺牙",k.map(Y=>Rn(String(Y))+"清空").join("")+L.map(Y=>Rn(String(Y))).join("")+"缺牙"],["略過「"+L.join("、")+"缺牙」",""]]);else for(const Y of L)ta(e,Y,!0),i.push(Y+" 缺牙")}else if((T=d.match(Ae.implant))&&Bt(S,T))for(const L of Lt(S,T,"植體")){const k=R(L);k.furcation!==null?gt(S,T[0].length,L+"植體",L+" 已經記了根叉，植體沒有根叉。",[["清掉根叉，標成植體",Rn(String(L))+"Fx"+Rn(String(L))+"植體"],["略過「"+L+"植體」",""]]):(k.is_implant=!0,delete k.unsure,i.push(L+" 植體"))}else if((T=d.match(Ae.clear))&&W(S)){const L=y(T[1]).tooth;ta(e,L,!1),i.push(L+" 清空"),C=b=null}else if((T=d.match(Ae.entrance))&&(!T[1]||H(S))){const L=T[1]??E;ue(L,"請說出牙號，例如「16 外側根叉二」");const k=R(L),Y=T[3]==="x"?null:Je(T[3]),pt={外側:"buccal",內側:"lingual",近心:"mesial",遠心:"distal"}[T[2].slice(-2)],Ct=Yn("furcation",k.furcation_scale);T[1]&&z()&&!W(S)&&Lt(S,T,""),ue(os(k),L+" 未開放根叉紀錄"),ue(!k.is_implant,L+" 是植體，沒有根叉"),ue(gd(k).includes(pt),L+" 的根叉沒有"+T[2]+"這個入口"),ue(Y===null||Qo("furcation",k.furcation_scale,Y),"根叉目前用「"+Ct.name+"」，沒有 "+Y+" 級"),pp(k,pt,Y),E=L,i.push(L+" "+T[2]+"根叉 "+(Y??"未記"))}else if((T=d.match(Ae.grade))&&Bt(S,T)){const L=T[2]==="F"?"furcation":"mobility",k=T[3]==="d"?"D":T[3]==="x"?null:Je(T[3]),Y=Ne[L]+" "+(k??"未記");for(const pt of Lt(S,T,Y)){const Ct=R(pt),Ft=Yn(L,Ct[L+"_scale"]);if(ue(L==="mobility"||os(Ct),pt+" 未開放根叉紀錄"),L==="furcation"&&Ct.is_implant){gt(S,T[0].length,pt+Y,pt+" 是植體，沒有根叉。",[["不收「"+pt+Y+"」",""]]);continue}ue(k===null||Qo(L,Ct[L+"_scale"],k),Ne[L]+"目前用「"+Ft.name+"」，只能記 "+Ft.grades[0][0]+" 到 "+Ft.grades.at(-1)[0]),qs(Ct,L,k),E=pt,i.push(pt+" "+Y)}}else if(T=d.match(Ae.rest)){const L=T[1]==="F"?"furcation":"mobility",k=qr(e,L).length;Vc(e,L),i.push(Ne[L]+"其餘正常 "+k+" 顆")}else if((T=d.match(Ae.sites))&&Bt(S,T)){const L=cr(T[2]),k=T[4]??"";for(const Y of Lt(S,T,T[2]+T[3]+k+T[5]))bt(Y,L,T[3],k,T[5])}else if(T=d.match(Ae.restDry)){const L=_t[T[1]],k=yn(e).flatMap(kn).filter(Y=>Y.pd!=null&&Y[L]==null);ue(k.length,"沒有已量測而未記"+T[1]+"的位點");for(const Y of k)Y[L]=!1;i.push("其餘 "+k.length+" 點未"+T[1])}else if((T=d.match(Ae.sideless))&&H(S)&&(W(S)||Ho(+T[1])||!ht(T[2])||w(+T[1]))){const L=R(T[1]),k=ie(e),Y=[0,1].filter(Ut=>te(T[2]).every($t=>V(L,Ut,$t).pd!==null)),pt=!W(S)&&!Ho(L.tooth)&&S>0&&zn.test(o[S-1]);if((!k||k.wait)&&Y.length===1&&!pt){bt(L.tooth,Y[0],T[2],T[3]??"",T[4]),d=d.slice(T[0].length);continue}const Ct=R(T[1]).tooth,Ft=T[2]+(T[3]??"")+T[4],le=!W(S)&&ht(T[2]);gt(S,T[0].length,Ct+Ft,k?.wait&&pt?"這一側已經報滿，"+Ct+" 是牙號，還是前面多報了一組？":Ct+" 是哪一側？",[...[0,1].map(Ut=>[Ct+" 號 "+he(Ut)+Ft,Rn(String(Ct))+he(Ut)+Ft]),...le?[["深度 "+[...String(Ct)].join("/")+"，再記"+Ft,Dr(String(Ct))+Ft]]:[]]),k?.wait&&pt&&wt().length&&g.at(-1).choices.unshift({...K(S),label:"前面多報了一組，"+K(S).label})}else if(T=d.match(Ae.sign)){const L=T[3]??"",k=T[4];if(T[1]||T[2]){const Y=T[2];ue(b&&Y,"請說出牙號和位點，例如「16 外側近心出血」");const pt=T[1]?cr(T[1]):b.j,Ct=R(b.n),Ft=te(Y).filter(le=>V(Ct,pt,le).pd===null);if(Ft.length&&!b.said){const le=_(b.n,pt)+Ft.join("、"),Ut=ft(S,{label:T[0],range:!0,note:le+"還沒有數字，可能漏報了一組。",options:[{label:"先不收「"+T[0]+"」",text:st(S)+" "+ct(S+T[0].length)}]});if(et(Ut))continue}bt(b.n,pt,Y,L,k,b.said)}else{ue(C,"請指定"+k+"位點或接在數值對後方");const Y=a.length?e.h.at(-1):A;C[_t[k]]=!L,i.push((a.length?"":"前一批最後一點 ")+_(Y.n,Y.j)+On(Y.j,Y.p)+" "+L+k)}}else if(T=d.match(Ae.next)){if(et(Gt(S,T[0].length,"下一顆")))continue;const L=ie(e);if(L&&!L.wait&&(I||!a.length&&!e.h.length)){const k=_(L.t.tooth,L.j),Y=ft(S,{label:"下一顆",note:k+"還沒有數字就說「下一顆」，可能漏聽了一整面。",options:[{label:k+" 留白，往下一顆",text:st(S)+" 跳過 "+ct(S+T[0].length)},{label:"不收這句「下一顆」",text:st(S)+" "+ct(S+T[0].length)}]});if(et(Y))continue}F()}else if(T=d.match(Ae.wrap)){if(et(mt(S,T)))continue}else if((T=d.match(Ae.skip))&&(!T[1]||W(S))){const L=ie(e),{t:k,j:Y}=T[1]||T[2]?Et(T[1]??L?.t.tooth,T[2]):{t:L?.t,j:L?.j};if(ue(k&&(T[1]||!L.wait),"這一側沒有要跳過的牙"),Qt(k,Y).some(pt=>pt.pd!==null)){const pt=_(k.tooth,Y),Ct=ft(S,{label:tt(S,S+T[0].length).trim(),range:!0,note:pt+"已經有數字，跳過會清掉。",options:[{label:"清掉 "+pt+"，留白",text:Mt(k.tooth,Y,S)+" "+k.tooth+"號"+he(Y)+"跳過 "+ct(S+T[0].length)}]});if(et(Ct))continue}Pr(k,Y,!0),i.push(_(k.tooth,Y)+" 留白"),L&&k===L.t&&Y===L.j&&is(e,[]),I=!1,U=!0,C=b=null}else if(T=d.match(Ae.jump)){if(et(Gt(S,T[0].length,tt(S,S+T[0].length).trim())))continue;const{t:L,j:k,leg:Y}=Et(T[1],T[2]),pt=L.tooth;Qt(L,k).every(Ct=>Ct.pd!==null)?gt(S,T[0].length,"跳到 "+pt,_(pt,k)+"已經有數字了。",[["重報 "+_(pt,k),Rn(String(pt))+he(k)+"重報"],["略過「跳到 "+pt+"」",""]]):(Pr(L,k,!1),no(e,Y,pt),i.push("跳到 "+_(pt,k)),F(),U=!0,I=!1,C=b=null)}else if((T=d.match(Ae.again))&&W(S+!!T[1])){const{t:L,j:k,leg:Y}=Et(T[2],T[3]),pt=rn(e)[Y].faces,Ct=pt.findIndex(Ut=>Ut.t===L),Ft=T[1]?pt.slice(Ct):[pt[Ct]],le=Ft.filter(Ut=>Qt(Ut.t,Ut.j).some($t=>$t.pd!==null));for(const Ut of Ft)Da(e,Ut.t,Ut.j);a=a.filter(Ut=>!Ft.some($t=>$t.t.tooth===Ut.n&&$t.j===Ut.j)),no(e,Y,L.tooth),i.push((T[1]?"從 ":"")+_(L.tooth,k)+" 重報"+(le.length>1?"，清掉 "+le.length+" 面":"")),O(!1),U=!0,I=!1,C=b=null}else if(T=d.match(Ae.back)){ue(e.h.length,"沒有可回退的紀錄");const{n:L,j:k}=e.h.at(-1);Da(e,y(L),k),a=a.filter(Y=>Y.n!==L||Y.j!==k),no(e,rn(e).findIndex(Y=>Y.j===k&&Y.faces.some(pt=>pt.t.tooth===L)),L),I=!1,O(!1),U=!0,i.push("重填 "+_(L,k)),C=b=null}else if((T=d.match(Ae.change))&&(!T[1]||H(S))){const L=S+T[0].length-T[4].length,k=v?dt(L).to:L+2;T[0]=o.slice(S,k);const Y=v?lr(c.slice(L,k)).filter(Ce=>Ce.length===1):[[...T[4].slice(0,2)].map(Je)];ue(Y.length===1&&Y[0].length===M,v?"請說要改成幾 mm":"請說 PD 和 AL 兩個數字");const pt=yt(S,T);if(!pt){d=o.slice(k);continue}const{n:Ct,j:Ft}=pt,le=y(Ct),Ut=T[3]??(T[1]||T[2]||!C?null:qe[rs.indexOf(C.site)]),$t=Ut&&V(le,Ft,Ut);if(ue($t,"請說出是近心、正中還是遠心"),$t.pd===null){const Ce=ft(S,{label:tt(S,S+T[0].length).trim(),note:_(Ct,Ft)+Ut+"還沒有數字，不能改。"});if(et(Ce))continue}const pe=v?$t.pd:$t.pd+"/"+$t.al;ue(!v||$t.margin_mm===null||Y[0][0]+$t.margin_mm>=0,_(Ct,Ft)+Ut+"算出來 AL 會小於 0，請重量"),Object.assign($t,{pd:Y[0][0],al:v?null:Y[0][1]}),i.push(_(Ct,Ft)+Ut+" "+pe+" 改成 "+Y[0].join("/")),C=$t,b={n:Ct,j:Ft}}else if(T=d.match(Ae.signed)){const L=T[0].search(/[⊖⊕⊟⊞][^⊖⊕⊟⊞]*$/)+S+1;let{to:k}=dt(L);for(;k-L<3&&!RegExp(hi).test(T[0])&&dt(L).to===L+1&&dt(k).to===k+1;)k++;T[0]=o.slice(S,k),gt(S,T[0].length,tt(S,S+T[0].length).trim(),"聽到正負號，各家的意思不同，所以沒有記。牙齦退到 CEJ 以下請說「退縮」，蓋過 CEJ 請說「蓋過」，後面只報數字。",[["先不收這段，等一下重說",""]])}else if((T=d.match(Ae.margin)??d.match(Ae.noMargin))&&(!T[1]||H(S)))if(!v)gt(S,T[0].length,tt(S,S+T[0].length).trim(),"現在是 PD、AL 成對報，AL 已經報了，不收牙齦邊緣。",[["不收這段",""]]);else if(T[4]){const L=S+T[0].length-T[5].length,{to:k}=dt(L);T[0]=o.slice(S,k);const Y=yt(S,T);if(!Y){d=o.slice(k);continue}const{n:pt,j:Ct}=Y,Ft=T[3]?[T[3]]:Dt(pt,Ct),le=lr(c.slice(L,k)).filter(Ut=>Ut.length===Ft.length);if(le.length!==1){const Ut=c.slice(L,k),$t=lr(Ut).filter(pe=>pe.length===1);gt(S,T[0].length,tt(S,k).trim(),$t.length===1?T[4]+"是哪一點？":T[4]+"要三個數字，或說出是哪一點。",[...$t.length===1&&!T[3]?Ft.map(pe=>[pe+T[4]+" "+$t[0][0],(T[1]?Rn(T[1]):"")+(T[2]??"")+pe+T[4]+Ut]):[],["不收這段",""]])}else{const Ut=Nt(S,T,Ft,le[0].map($t=>T[4]==="蓋過"&&$t?-$t:$t));if(et(Ut))continue}}else{const L=Nt(S,T,T[3]?[T[3]]:qe,null);if(et(L))continue}else if(W(S)){const L=+d.slice(0,2),k=d.slice(2);R(L),ue(Lu.test(k[0]??"")||zn.test(k[0]??"")||/^(?:下顆|$)/.test(k),L+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");const Y=ie(e);if(!k&&Y?.t.tooth!==L)throw Error(L+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");if(ue(Y,Mr(p)+"本象限已完成，請切換象限或補註"),T=[d.slice(0,2)],Y.wait)T=jt(Y,S);else if(Y.t.tooth!==L){const pt=rn(e)[e.leg].faces,Ct=pt.find(Ut=>Ut.t.tooth===L),Ft=Ct&&Qt(Ct.t,Ct.j).every(Ut=>Ut.pd!==null),le=Gt(S,2,L+"號")??ft(S,{range:!0,label:L+"號",note:"接下來應該是 "+_(Y.t.tooth,Y.j)+"，你說 "+L+"。前面可能多報或少報了一面。",options:Ct?[{label:Ft?"重報 "+_(L,Ct.j):"就從 "+L+" 開始，中間先留白",text:st(S)+" "+(Ft?L+"號"+he(Ct.j)+"重報 ":"跳到"+L+"號 ")+ct(S+2)}]:[]});if(et(le))continue}else if(Y.left<3){if(et(Gt(S,2,L+"號")))continue}else F();I=!1}else if(!v&&zn.test(d[0])&&/^.[^0-9①-⑩]/.test(d)){const L=ie(e),k=L&&!L.wait&&Rt(),Y=d.slice(1).match(Ae.next),pt=ft(S,{range:!0,label:Je(d[0])+(Y?" 下一顆":""),note:(L&&!L.wait?_(L.t.tooth,L.j)+"的":"")+"「"+Je(d[0])+"」沒有成對，漏了一個數字。後面的還沒存。",options:Y&&k&&Q(L)&&zn.test(o.slice(S+1))?[{label:L.t.tooth+" 先留白，後面從 "+k+" 照收",text:Mt(L.t.tooth,L.j,S)+" 跳到"+k+"號 "+ct(S+1+Y[0].length)}]:[]});if(et(pt))continue}else if(!v&&zn.test(d[0])){ue(d.length>1,"最後的「"+Je(d)+"」還沒有成對，請補另一個數字");const L=ie(e);if(ue(L,Mr(p)+"本象限已完成，請切換象限或補註"),L.wait)T=jt(L,S);else{const k=l.has(S+1),{to:Y}=dt(S+k),pt=Y-S-k,Ct=k||l.has(S)||!S,Ft=Ct&&pt>0&&pt%6===0&&Lu.test(c[S+k])&&(k||L.left<3),le=Ft&&(k||e.straddled);if(Ct&&O(Ft),le){const pe=Rt(),Ce=ct(S+k),Ln=ft(S,{label:em(tt(S+k,Y).trim()),range:!0,note:_(L.t.tooth,L.j)+"還差 "+Vt(L)+"，"+(k?"":"連續兩段")+"後面卻是完整的一面，前面可能少報或多報了。",open:Y===o.length,options:[...pe&&Q(L)?[{label:L.t.tooth+" 先留白，後面從 "+pe+" 照收",text:Mt(L.t.tooth,L.j,S)+" 跳到"+pe+"號 "+Ce}]:[],...k?[]:[{label:"沒有少，照順序收",text:st(S)+" "+br([...o.slice(S,Y)].map(Je),2)+" "+ct(Y)}]]});if(et(Ln))continue}const Ut=+d.slice(0,2),$t=d.slice(2).match(/^未?(?:出血|溢膿)/);$t&&!N(S)&&G(Ut)&&w(Ut)&&p.push({n:L.t.tooth,j:L.j,p:L.p,offset:S,tooth:Ut,text:st(S)+" "+Ut+"號"+$t[0]+" "+ct(S+2+$t[0].length)}),rt(L,[Je(d[0]),Je(d[1])],S,2),T=[d.slice(0,2)]}}else if(f.size){const L=[...f.values()][0][0],k=ft(S,{...L,options:L.choices});if(et(k))continue}else throw Error(d.startsWith("不對")?"「不對」後面請接這一面新的數字":"無法解析「"+jn(d.slice(0,10),M).trim()+"」，請確認"+(v?"數字":" PD／AL 成對")+"及口令");d=d.slice(T[0].length),!/(?:出血|溢膿)$/.test(T[0])&&!a.length&&(C=b=null)}if(!i.length&&I){const T=ie(e);i.push("已對齊"+(T&&!T.wait?"，接著報 "+_(T.t.tooth,T.j):""))}ue(i.length||x.length||g.length,"請輸入口令"),ue(!g.length,g[0]?.note??"「"+g[0]?.label+"」可能是牙號，也可能是"+(v?"深度":" PD／AL")+"，請先確認。")}catch(T){throw T.prefix=Ht(d),T}return Ht("");function jt(T,j){if(!T.gaps.length)throw Error(he(T.j)+"已完成，請先說「繞回」");const{t:S,j:$}=T.gaps[0],et=_(S.tooth,$);throw g.push({label:jn(d.slice(0,2),M).trim(),note:"這一側走到底了，"+et+"還空著。",items:[],offset:j,end:j,halt:!0,at:{n:S.tooth,j:$},choices:[{label:"這些數字從 "+et+" 開始",text:st(j)+" 跳到"+S.tooth+"號"+he($)+" "+ct(j)},{label:"先不收這些數字",text:st(j)}]}),Error(g.at(-1).note)}function Ht(T){return{s:e,log:i,warn:s,early:r,asks:g,aside:x,broken:m,maybeTooth:p.filter(j=>a.some(S=>S.n===j.n&&S.j===j.j&&S.offset===j.offset)),source:o,marked:c,starts:l,spans:a,loose:ns(e),tail:T}}}const em=n=>n.length>42?n.slice(0,40)+"…":n,Rd=({marked:n,starts:t})=>Array.from(n,(e,i)=>(t?.has(i)?" ":"")+e);function Ia(n,t,e=[]){const i=Rd(n),s=Kn(n.s);for(const{items:r,no:a,what:o="出血",offset:c,end:l}of[...t].reverse()){if(!r.length)continue;const u=(a?"未":"")+o;i.splice(c,l-c," ",...r.map(({n:h},f)=>e[f]?.map(d=>" "+h+d+u+" ").join("")??Dr(String(h))),e[r.length-1]?"":u)}return jn(i.join(""),s)}function nm(n,t,e,i,s){const r=n.spans.filter(f=>f.n===t&&f.j===e),a=Kn(n.s),o=a===1?"請只報三個 PD":"請只報三組 PD／AL";ue(r.length&&r[0].step===0,"此面從先前批次開始，請改用表格更正"),ue(!/出血|溢膿/.test(i),o);const c=jc(_d([$r(1)],hs(n.s))[0],i);ue(c.spans.length===3&&c.log.length===3,o);const l=r[0].offset,u=Rd(n),h=c.spans.map(({n:f,j:d,p:g})=>{const x=Qt(ze(c.s,f),d)[g];return br(a===1?[x.pd]:[x.pd,x.al],a)});if(s!==r.length*a)ue(RegExp("^"+Pi+"+$").test(n.source.slice(l,l+s))&&l+s<=n.source.length,"範圍跨越指令，請直接修正口令"),u.splice(l,s," "+h.join(a===1?"/":" ")+" ");else if(a===1)u.splice(l,s," "+h.join("/")+" ");else for(let f=r.length-1;f>=0;f--)u.splice(r[f].offset,2," "+h.slice(f,f===r.length-1?3:f+1).join(" ")+" ");return jn(u.join(""),a)}const Er=Array.from("零一二三四五六七八九");function im(){const n=Er.flatMap((t,e)=>[t,...Er.slice(e+1).flatMap(i=>[t,i])]);return Er.map(t=>{const e=n.indexOf(t);return[...n.slice(e),...n.slice(0,e),t].join(" ")})}const _a="下一顆",Cd={"下 一颗":_a,出血:"出血",返回:"繞回",前往:"跳到",跳过:"跳過",重来:"重來"},Pd=JSON.stringify([...im(),...Object.keys(Cd).flatMap(n=>Er.map(t=>[t,n,t].join(" ")))]),Xc=n=>Er.includes(n);function Dd(n,t=!1){let e="";return n.forEach((i,s)=>{if(Xc(i))return e+=i;if(i==="一颗"&&n[s-1]==="下"||i==="下"&&t&&s===n.length-1)return;const r=/^(?:下|一颗)$/.test(i)?_a:Cd[i];r&&(e+=" "+r+" ")}),e.replace(/  +/g," ").trim()}function sm(n,t,e,i=""){const s=[...n],r=a=>a==="下"||a==="一颗";for(const a of t.filter(o=>o<=e)){const o=s.findIndex(u=>(u.start+u.end)/2>a),c=o<0?s.length:o;!(c?r(s[c-1].word):i.endsWith(_a))&&!r(s[c]?.word)&&s.splice(c,0,{word:"一颗",start:a,end:a})}return{words:s,ahead:t.filter(a=>a>e)}}const $c=n=>Array.from(n.replaceAll(_a,"")).filter(Xc).length,rm="一二五",om=1.4,Iu=8;function Ld(n){const t=n.filter(i=>Xc(i.word)),e=t.map(i=>i.end-i.start);return t.flatMap(({word:i},s)=>{if(!rm.includes(i))return[];const r=[...e.slice(Math.max(0,s-Iu),s),...e.slice(s+1,s+1+Iu)].sort((c,l)=>c-l);if(r.length<3)return[];const a=r.length>>1,o=r.length%2?r[a]:(r[a-1]+r[a])/2;return e[s]>o*om?[s]:[]})}const Id=(n,t)=>[n,t].filter(Boolean).join(" ");let Lr;const am=()=>!!Lr;async function Ud(){if(Lr)return;window.Vosk||await new Promise((t,e)=>{const i=document.createElement("script");i.src="./local/vosk.js",i.onload=t,i.onerror=e,document.head.append(i)});let n;Lr=await Promise.race([window.Vosk.createModel(new URL("./local/cn022.tar.gz",location.href).href,-1),new Promise((t,e)=>n=setTimeout(e,12e4))]).finally(()=>clearTimeout(n))}async function lm(n,t,e,{silence:i=8e3,grace:s=1500}={}){const r=new AudioContext;let a,o,c,l,u,h,f=!1,d=!1,g="",x=[],m=0,p=[],M=0,v=0,y=[],R=0;function _(U){m++,M+=U/r.sampleRate,v=performance.now(),y.push(M)}function A(){c&&(c.onaudioprocess=null,c.disconnect()),o?.disconnect(),a?.getTracks().forEach(U=>U.stop()),r.close().catch(()=>{})}function C(){clearTimeout(h),f||(h=setTimeout(()=>E("離線語音沒有回應，已停止聆聽"),i))}function b(U,O){setTimeout(()=>{!f&&!d&&U()&&E(O)},s)}function E(U){d||(d=!0,clearTimeout(u),clearTimeout(h),r.state!=="closed"&&A(),l?.remove(),t(U))}try{let U=function(O,W){if(d)return;m--,R=y.shift()??1/0,C();let B=O.split(/\s+/).filter(Boolean);if(W){const H=sm(W,p,R,g);B=H.words.map(z=>z.word),p=H.ahead}const N=Id(g,Dd(B,!W));if(W){const H=$c(g);x=x.concat(Ld(W).map(z=>H+z)),g=N}n(N,x),f&&m===0&&E()};var I=U;await r.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:!0,echoCancellation:!0}});for(const O of a.getTracks())O.onended=()=>{f||E("麥克風斷線了")},O.onmute=()=>b(()=>O.muted,"麥克風被其他程式占用了");if(r.onstatechange=()=>b(()=>r.state!=="running","裝置暫停了收音"),e?.(a),l=new Lr.KaldiRecognizer(r.sampleRate,Pd),l.setWords(!0),l.on("partialresult",O=>U(O.result.partial)),l.on("result",O=>U(O.result.text,O.result.result||[])),l.on("error",()=>E("辨識錯誤，請核對草稿")),o=r.createMediaStreamSource(a),r.audioWorklet){const O=URL.createObjectURL(new Blob([`
      class Capture extends AudioWorkletProcessor {
        constructor(){
          super()
          this.samples=new Float32Array(4096);this.i=0
          this.port.onmessage=()=>{
            if(this.i)this.port.postMessage(this.samples.slice(0,this.i))
            this.port.postMessage(null);this.closed=true
          }
        }
        process(inputs){
          if(this.closed)return false
          const input=inputs[0][0]
          if(input)for(const sample of input){
            this.samples[this.i++]=sample
            if(this.i===this.samples.length){this.port.postMessage(this.samples);this.i=0}
          }
          return true
        }
      }
      registerProcessor("perio-capture",Capture)
      `],{type:"text/javascript"}));try{await r.audioWorklet.addModule(O),c=new AudioWorkletNode(r,"perio-capture"),c.port.onmessage=({data:W})=>{if(!d){if(W===null){A(),l.retrieveFinalResult();return}_(W.length),l.acceptWaveformFloat(W,r.sampleRate)}}}catch{c=null}finally{URL.revokeObjectURL(O)}}return c||(c=r.createScriptProcessor(4096,1,1),c.onaudioprocess=O=>{f||(_(O.inputBuffer.length),l.acceptWaveform(O.inputBuffer))}),o.connect(c),c.connect(r.destination),C(),{mark(){f||p.push(M+(v?(performance.now()-v)/1e3:0))},stop(){f||(f=!0,clearTimeout(h),m++,c.port?c.port.postMessage("flush"):(A(),l.retrieveFinalResult()),u=setTimeout(()=>E("處理逾時，請核對草稿"),2e4))}}}catch(U){throw A(),l?.remove(),U}}async function cm(n){await Ud();const t=await fetch(n);if(!t.ok)throw Error("音檔無法讀取");const i=(await new OfflineAudioContext(1,1,16e3).decodeAudioData(await t.arrayBuffer())).getChannelData(0),s=new Lr.KaldiRecognizer(16e3,Pd);s.setWords(!0);try{return await new Promise((r,a)=>{let o="",c=[],l=0;const u=setTimeout(()=>a(Error("辨識逾時")),9e4);function h(){if(l>i.length){clearTimeout(u),r({text:o,suspects:c});return}if(l===i.length){l++,s.retrieveFinalResult();return}const f=l;l=Math.min(l+4e3,i.length),s.acceptWaveformFloat(i.slice(f,l),16e3)}s.on("partialresult",h),s.on("result",f=>{const d=f.result.result||[],g=$c(o);c.push(...Ld(d).map(x=>g+x)),o=Id(o,Dd(d.map(x=>x.word))),h()}),s.on("error",()=>{clearTimeout(u),a(Error("辨識失敗"))}),h()})}finally{s.remove()}}const um=[{file:"repeat.wav",seconds:5.2709375,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"fast.wav",seconds:4.2725,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"quadrant.wav",seconds:20.990875,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六",edits:4}],hm=[{file:"repeat.wav",seconds:7.1245,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"八四八四八四八四八四三四八四八四八四八四八四八",edits:12},{file:"fast.wav",seconds:4.5658125,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"四三九三九三九三九三九三九三九三九三九三九三",edits:12},{file:"quadrant.wav",seconds:22.385375,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"四三六六二三三六八三三六六七三三六二三三八三六六八六六八三六六二三六八六六七三三三六三六六八六六",edits:66}];function dm(){return[1,2,3,4].map(n=>{const t=[14,28,38,48][n-1],e=Array.from({length:8},(r,a)=>n*10+a+1).filter(r=>r!==t),i=(r,a)=>[0,1,2].map(o=>{const c=r*7+a*5+o*2,l=r===16&&!a&&o===1?6:r%10>=6?3+c%5:2+c%3,u=l+(l>=6?3:c%2);return l+"/"+u+(l>=5||c%11===0?"出血":"未出血")}).join(" "),s=jc($r(n),[t+"缺牙",...e.map(r=>i(r,0)),"繞回",...e.reverse().map(r=>i(r,1)),n===1?"16根叉一 17動搖度二":""].join(" ")).s;return Ze.reduce(Vc,s)})}function fm(n,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(const i of n){const s=[e[0]+1];for(let r=0;r<t.length;r++)s.push(Math.min(e[r+1]+1,s[r]+1,e[r]+ +(i!==t[r])));e=s}return e.at(-1)}function pm(){const n=r=>document.getElementById(r),t=[um,hm].flatMap((r,a)=>r.map(({expected:o,file:c},l)=>({expected:o,url:"./clips/"+(a?"basic":"neural")+"-"+c,label:(a?"eSpeak NG":"Piper")+" · "+["重複","加速","長句"][l]+" "+o.length+" 碼"}))),e=document.querySelector(".right");e.hidden=!0,e.insertAdjacentHTML("afterend",`<article class="lab">
 <h2>全口測資 · 模擬案例</h2>
 <p>28 顆牙，14、28、38、48 缺牙。試點 16 查看出血和根叉，或按「患者展示」查看剖面。</p>
 <hr>
 <h2>合成語音自測</h2>
 <small>獨立數字音檔，與全口案例分開。比對結果不寫入紀錄。</small>
 <select id="clip" aria-label="合成音檔">${t.map(r=>"<option>"+r.label+"</option>").join("")}</select>
 <audio controls preload="metadata" id="player"></audio>
 <button class="solid" id="testClip">用本機 Vosk 辨識</button>
 <small>首次載入模型約 50 MB，不需麥克風。</small>
 <strong id="score" role="status"></strong>
 <small id="maybe"></small>
 <details open><summary>逐碼核對</summary><div id="truth"></div><div id="heardClip"></div></details>
 </article>`);const i=n("clip"),s=n("testClip");i.onchange=()=>{const r=t[i.selectedIndex];n("player").src=r.url,n("truth").textContent="原文　"+r.expected,n("heardClip").textContent="",n("score").textContent="",n("maybe").textContent=""},i.onchange(),s.onclick=async()=>{const r=t[i.selectedIndex];s.disabled=i.disabled=!0,n("score").textContent="載入模型並辨識中…",n("heardClip").textContent="",n("maybe").textContent="";try{const{text:a,suspects:o}=await cm(r.url),c=a.replace(/[^零一二三四五六七八九]/g,"");n("heardClip").textContent="辨識　"+(c||"無輸出"),n("score").textContent="辨識 "+c.length+" 碼 · 編輯距離 "+fm(r.expected,c),o.length&&(n("maybe").textContent="疑似漏碼，請核對："+o.map(l=>"第 "+(l+1)+" 碼「"+c[l]+"」").join("、"))}catch{n("score").textContent="無法完成辨識，請確認網路與可用記憶體後重試。"}finally{s.disabled=i.disabled=!1}}}function mm(n,t){const e=Math.min(19,210/Math.max(1,t),93/Math.max(1,n-t)),i=142;return{scale:e,cej:i,base:i+t*e,margin:i+(t-n)*e}}function gm(n){const{pd:t,al:e,bop:i}=n,s=t!=null&&e!=null,{scale:r,cej:a,base:o,margin:c}=mm(t??0,e??0),l=c+7,u=o-c,h=(x,m,p,M)=>`<path d="M${x} ${m}V${p} M${x-5} ${m}h10 M${x-5} ${p}h10" stroke="${M}" stroke-width="2" fill="none"/>`,f=`M210 ${c} Q216 ${c+u*.3} 209 ${o} C220 ${o} 237 ${c+u*.6} 241 ${c}Z`,d=`M209 388 L209 ${o} C229 ${o} 232 ${l+Math.max(0,u*.5)} 238 ${l} Q241 ${c-6} 257 ${c+2} C278 ${c+12} 284 ${c+53} 331 ${c+63} Q364 ${c+69} 430 ${c+68} L430 388Z`,g=Array.from({length:Math.ceil(o/r)},(x,m)=>`<rect x="216" y="${o-(m+1)*r}" width="8" height="${(m+1)%5===0?5:1.8}" fill="#233a48"/>`).join("");return`<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${s?"PD "+t+"，AL "+e+" 毫米":"未測量"}，局部牙周剖面示意">
 <defs>
 <linearGradient id="bg" x2=".6" y2="1"><stop stop-color="#0c2534"/><stop offset="1" stop-color="#345464"/></linearGradient>
 <linearGradient id="dentine"><stop stop-color="#c18855"/><stop offset=".46" stop-color="#ffe6ac"/><stop offset=".82" stop-color="#f6d593"/><stop offset=".98" stop-color="#cca466"/><stop offset="1" stop-color="#ffe9bd"/></linearGradient>
 <linearGradient id="ivory" x1="0" y1="0" x2=".8" y2=".9"><stop stop-color="#fff9e6"/><stop offset=".32" stop-color="#e3dfca"/><stop offset=".59" stop-color="#fffef8"/><stop offset=".94" stop-color="#e7d5ac"/><stop offset="1" stop-color="#b49365"/></linearGradient>
 <linearGradient id="pulp"><stop stop-color="#7a342b"/><stop offset=".31" stop-color="#dd6961"/><stop offset=".63" stop-color="#f39b83"/><stop offset="1" stop-color="#98483a"/></linearGradient>
 <linearGradient id="gingiva" x1="0" y1="0" x2="0.6" y2="1"><stop stop-color="#ffb7b2"/><stop offset=".16" stop-color="#e88489"/><stop offset=".56" stop-color="#c25e6a"/><stop offset="1" stop-color="#933d51"/></linearGradient>
 <linearGradient id="deep"><stop stop-color="#5c1624"/><stop offset=".53" stop-color="#b62f44"/><stop offset="1" stop-color="#ef7772"/></linearGradient>
 <linearGradient id="steel"><stop stop-color="#667a86"/><stop offset=".32" stop-color="white"/><stop offset=".57" stop-color="#aebec5"/><stop offset="1" stop-color="#3c515e"/></linearGradient>
 <radialGradient id="blood" cx=".33" cy=".24" r=".79"><stop stop-color="#ff8984"/><stop offset=".32" stop-color="#eb192f"/><stop offset="1" stop-color="#810e22"/></radialGradient>
 <filter id="pore"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 <clipPath id="gumCut"><path d="${d}"/></clipPath>
 </defs>
 <path fill="url(#bg)" d="M0 0H424V380H0Z"/>
 <path fill="url(#dentine)" d="M0 54Q40 64 98 38C175 -3 204 52 210 142 L210 384H0Z"/>
 <path fill="#b8814e" opacity=".23" d="M0 51C105 36 163 -5 190 151 Q151 121 150 384H0Z"/>
 <path fill="url(#pulp)" stroke="#d49963" stroke-width="5" d="M-4 147 Q63 139 110 87 C127 74 93 181 91 218 Q90 328 63 384H4 Q36 297 31 235Q35 206 -4 206Z"/>
 <path fill="none" stroke="#942732" stroke-width="4" opacity=".6" d="M26 390Q64 286 48 226T96 128M52 284Q65 264 71 206"/>
 <path fill="url(#ivory)" stroke="#fff2cf" stroke-width="1.2" d="M-5 46C65 75 102 3 161 22C204 36 212 99 210 142Q182 122 166 75C130 39 76 99 -5 86Z"/>
 <path d="M8 53C70 71 119 2 168 31 Q199 46 201 89" stroke="white" stroke-opacity=".56" stroke-width="4" fill="none"/>
 <path d="M207 142V380" stroke="#fff2ca" stroke-width="6" opacity=".66"/>
 <path d="${d}" fill="url(#gingiva)"/>
 <g clip-path="url(#gumCut)">
 <path d="M207 391 L207 ${o} Q240 ${o} 247 ${c+10} C260 ${c+50} 282 ${c+74} 320 ${c+81} Q284 ${c+88} 266 ${c+127} L236 398" fill="#ffb8a9" opacity=".37"/>
 ${Array.from({length:24},(x,m)=>`<path d="M215 ${o+6+m*8} Q${252+m%4*8} ${o+28+m*8} 345 ${o-35+m*12}" stroke="#ffd9c3" stroke-width="1.3" opacity=".19" fill="none"/>`).join("")}
 <path d="${d}" stroke="#ffcdc2" stroke-width="12" opacity=".5" fill="none"/>
 <path d="${d}" stroke="#ffe7d4" stroke-width="3" opacity=".65" fill="none"/>
 </g>
 <rect width="424" height="380" filter="url(#pore)" opacity=".11"/>
 ${s?`<path d="${f}" fill="url(#deep)"/>
 <g id="probeMove" data-distance="${u+27}"><rect x="216" y="-5" width="8" height="${o+5}" rx="4" fill="url(#steel)"/>${g}</g>
 <path d="M117 142H210" stroke="#6c4c2b" stroke-dasharray="4 3" stroke-width="1.5"/>
 <rect x="20" y="128" width="98" height="27" rx="6" fill="#493824" opacity=".88"/><text x="69" y="146" text-anchor="middle" fill="white" font-size="13">CEJ 釉牙骨質界</text>
 <path d="M187 142V${o} M182 ${o}H219" stroke="#7a4b19" stroke-width="1.5" fill="none"/>
 <path d="M242 ${c}H398M212 ${o}H398" stroke="white" opacity=".73" stroke-dasharray="4 3"/>
 ${h(187,142,o,"#805725")}${h(383,c,o,"#fffaf6")}
 <g font-size="15" font-weight="600" text-anchor="middle">
 <rect x="112" y="${Math.max(164,(o+a)/2-14)}" width="69" height="28" rx="7" fill="#644321"/><text x="146" y="${Math.max(183,(o+a)/2+5)}" fill="#fff2d8">AL ${e}</text>
 <rect x="303" y="${Math.min(336,(o+c)/2-14)}" width="69" height="28" rx="7" fill="#092e3b"/><text x="337" y="${Math.min(355,(o+c)/2+5)}" fill="#89ffec">PD ${t}</text></g>
 <text x="303" y="${c-9}" font-size="13" fill="white">牙齦緣</text>
 ${i?`<g transform="translate(239 ${c-5})"><path d="M-6 4Q-12 -2 -5 -12L1 -21Q3 -15 9 -8C16 6 0 11 -6 4" fill="url(#blood)"/><ellipse cx="-3" cy="-6" rx="2" ry="4" fill="white" opacity=".71"/></g>`:""}`:'<rect width="424" height="380" fill="#081b29" opacity=".57"/><text x="212" y="190" fill="white" text-anchor="middle" font-size="18">此位點尚未量測</text>'}
 </svg>`}const qc="180",zs={ROTATE:0,DOLLY:1,PAN:2},Fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_m=0,Uu=1,xm=2,Nd=1,vm=2,ui=3,Oi=0,Sn=1,tn=2,Li=0,Hs=1,Nu=2,Fu=3,Ou=4,Mm=5,Ki=100,ym=101,Sm=102,bm=103,Em=104,Tm=200,wm=201,Am=202,Rm=203,Ll=204,Il=205,Cm=206,Pm=207,Dm=208,Lm=209,Im=210,Um=211,Nm=212,Fm=213,Om=214,Ul=0,Nl=1,Fl=2,Ys=3,Ol=4,Bl=5,kl=6,zl=7,Fd=0,Bm=1,km=2,Ii=0,zm=1,Hm=2,Vm=3,Gm=4,Wm=5,jm=6,Xm=7,Od=300,Ks=301,Zs=302,Hl=303,Vl=304,xa=306,Gl=1e3,Qi=1001,Wl=1002,qn=1003,$m=1004,so=1005,Jn=1006,Ua=1007,ts=1008,ti=1009,Bd=1010,kd=1011,Ir=1012,Yc=1013,cs=1014,di=1015,Yr=1016,Kc=1017,Zc=1018,Ur=1020,zd=35902,Hd=35899,Vd=1021,Gd=1022,$n=1023,Nr=1026,Fr=1027,Wd=1028,Jc=1029,jd=1030,Qc=1031,tu=1033,Vo=33776,Go=33777,Wo=33778,jo=33779,jl=35840,Xl=35841,$l=35842,ql=35843,Yl=36196,Kl=37492,Zl=37496,Jl=37808,Ql=37809,tc=37810,ec=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,uc=37820,hc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,_c=36285,xc=36286,qm=3200,Ym=3201,Xd=0,Km=1,wi="",Fn="srgb",Js="srgb-linear",ia="linear",_e="srgb",_s=7680,Bu=519,Zm=512,Jm=513,Qm=514,$d=515,tg=516,eg=517,ng=518,ig=519,ku=35044,ro=35048,zu="300 es",Qn=2e3,sa=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hu=1234567;const Tr=Math.PI/180,Or=180/Math.PI;function tr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function eu(n,t){return(n%t+t)%t}function sg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function rg(n,t,e){return n!==t?(e-n)/(t-n):0}function wr(n,t,e){return(1-e)*n+e*t}function og(n,t,e,i){return wr(n,t,1-Math.exp(-e*i))}function ag(n,t=1){return t-Math.abs(eu(n,t*2)-t)}function lg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ug(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hg(n,t){return n+Math.random()*(t-n)}function dg(n){return n*(.5-Math.random())}function fg(n){n!==void 0&&(Hu=n);let t=Hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pg(n){return n*Tr}function mg(n){return n*Or}function gg(n){return(n&n-1)===0&&n!==0}function _g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vg(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Us(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ra={DEG2RAD:Tr,RAD2DEG:Or,generateUUID:tr,clamp:re,euclideanModulo:eu,mapLinear:sg,inverseLerp:rg,lerp:wr,damp:og,pingpong:ag,smoothstep:lg,smootherstep:cg,randInt:ug,randFloat:hg,randFloatSpread:dg,seededRandom:fg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:_g,floorPowerOfTwo:xg,setQuaternionFromProperEuler:vg,normalize:hn,denormalize:Us};class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-o;const p=c*f+l*d+u*g+h*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const R=Math.sqrt(v),_=Math.atan2(R,p*M);m=Math.sin(m*_)/R,o=Math.sin(o*_)/R}const y=o*M;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-o){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-o*d,t[e+2]=l*g+u*d+o*f-c*h,t[e+3]=u*g-o*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new q,Vu=new Bi;class se{constructor(t,e,i,s,r,a,o,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],y=s[7],R=s[2],_=s[5],A=s[8];return r[0]=a*x+o*M+c*R,r[3]=a*m+o*v+c*_,r[6]=a*p+o*y+c*A,r[1]=l*x+u*M+h*R,r[4]=l*m+u*v+h*_,r[7]=l*p+u*y+h*A,r[2]=f*x+d*M+g*R,r[5]=f*m+d*v+g*_,r[8]=f*p+d*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*l-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new se;function qd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mg(){const n=oa("canvas");return n.style.display="block",n}const Gu={};function Br(n){n in Gu||(Gu[n]=!0,console.warn(n))}function yg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Wu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){const n={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Js]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:Wu,fromXYZ:ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Wu,fromXYZ:ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}const fe=Sg();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xs;class bg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=oa("canvas")),xs.width=t.width,xs.height=t.height;const s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eg=0;class nu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oa(s[a].image)):r.push(Oa(s[a]))}else r=Oa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tg=0;const Ba=new q;class bn extends fs{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,i=Qi,s=Qi,r=Jn,a=ts,o=$n,c=ti,l=bn.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=tr(),this.name="",this.source=new nu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gl:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gl:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Od;bn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,i=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(d+1)/2,R=(p+1)/2,_=(u+f)/4,A=(h+x)/4,C=(g+m)/4;return v>y&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=_/i,r=A/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=_/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wg extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new bn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends wg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Yd extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ag extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kr{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ao.subVectors(this.max,ur),vs.subVectors(t.a,ur),Ms.subVectors(t.b,ur),ys.subVectors(t.c,ur),vi.subVectors(Ms,vs),Mi.subVectors(ys,Ms),Vi.subVectors(vs,ys);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Vi.z,Vi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Vi.z,0,-Vi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Vi.y,Vi.x,0];return!ka(e,vs,Ms,ys,ao)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,vs,Ms,ys,ao))?!1:(lo.crossVectors(vi,Mi),e=[lo.x,lo.y,lo.z],ka(e,vs,Ms,ys,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new q,new q,new q,new q,new q,new q,new q,new q],Hn=new q,oo=new Kr,vs=new q,Ms=new q,ys=new q,vi=new q,Mi=new q,Vi=new q,ur=new q,ao=new q,lo=new q,Gi=new q;function ka(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gi.fromArray(n,r);const o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Rg=new Kr,hr=new q,za=new q;class er{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Rg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);const e=hr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(hr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(za)),this.expandByPoint(hr.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const oi=new q,Ha=new q,co=new q,yi=new q,Va=new q,uo=new q,Ga=new q;class Zr{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ha.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Ha);const r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=yi.dot(this.direction),c=-yi.dot(co),l=yi.lengthSq(),u=Math.abs(1-a*a);let h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ha).addScaledVector(co,f),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){Va.subVectors(e,t),uo.subVectors(i,t),Ga.crossVectors(Va,uo);let a=this.direction.dot(Ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,t);const c=o*this.direction.dot(uo.crossVectors(yi,uo));if(c<0)return null;const l=o*this.direction.dot(Va.cross(yi));if(l<0||c+l>a)return null;const u=-o*yi.dot(Ga);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,s,r,a,o,c,l,u,h,f,d,g,x,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,h,f,d,g,x,m)}set(t,e,i,s,r,a,o,c,l,u,h,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,g=o*u,x=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,d=a*h,g=o*u,x=o*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cg,t,Pg)}lookAt(t,e,i){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Si.crossVectors(i,wn),Si.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Si.crossVectors(i,wn)),Si.normalize(),ho.crossVectors(wn,Si),s[0]=Si.x,s[4]=ho.x,s[8]=wn.x,s[1]=Si.y,s[5]=ho.y,s[9]=wn.y,s[2]=Si.z,s[6]=ho.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],v=i[7],y=i[11],R=i[15],_=s[0],A=s[4],C=s[8],b=s[12],E=s[1],I=s[5],U=s[9],O=s[13],W=s[2],B=s[6],N=s[10],H=s[14],z=s[3],tt=s[7],ct=s[11],st=s[15];return r[0]=a*_+o*E+c*W+l*z,r[4]=a*A+o*I+c*B+l*tt,r[8]=a*C+o*U+c*N+l*ct,r[12]=a*b+o*O+c*H+l*st,r[1]=u*_+h*E+f*W+d*z,r[5]=u*A+h*I+f*B+d*tt,r[9]=u*C+h*U+f*N+d*ct,r[13]=u*b+h*O+f*H+d*st,r[2]=g*_+x*E+m*W+p*z,r[6]=g*A+x*I+m*B+p*tt,r[10]=g*C+x*U+m*N+p*ct,r[14]=g*b+x*O+m*H+p*st,r[3]=M*_+v*E+y*W+R*z,r[7]=M*A+v*I+y*B+R*tt,r[11]=M*C+v*U+y*N+R*ct,r[15]=M*b+v*O+y*H+R*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*o*f+i*l*f+s*o*d-i*c*d)+x*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+m*(+e*l*h-e*o*d-r*a*h+i*a*d+r*o*u-i*l*u)+p*(-s*o*u-e*c*h+e*o*f+s*a*h-i*a*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=h*m*l-x*f*l+x*c*d-o*m*d-h*c*p+o*f*p,v=g*f*l-u*m*l-g*c*d+a*m*d+u*c*p-a*f*p,y=u*x*l-g*h*l+g*o*d-a*x*d-u*o*p+a*h*p,R=g*h*c-u*x*c-g*o*f+a*x*f+u*o*m-a*h*m,_=e*M+i*v+s*y+r*R;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/_;return t[0]=M*A,t[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*p-i*f*p)*A,t[2]=(o*m*r-x*c*r+x*s*l-i*m*l-o*s*p+i*c*p)*A,t[3]=(h*c*r-o*f*r-h*s*l+i*f*l+o*s*d-i*c*d)*A,t[4]=v*A,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=y*A,t[9]=(g*h*r-u*x*r-g*i*d+e*x*d+u*i*p-e*h*p)*A,t[10]=(a*x*r-g*o*r+g*i*l-e*x*l-a*i*p+e*o*p)*A,t[11]=(u*o*r-a*h*r-u*i*l+e*h*l+a*i*d-e*o*d)*A,t[12]=R*A,t[13]=(u*x*s-g*h*s+g*i*f-e*x*f-u*i*m+e*h*m)*A,t[14]=(g*o*s-a*x*s-g*i*c+e*x*c+a*i*m-e*o*m)*A,t[15]=(a*h*s-u*o*s+u*i*c-e*h*c-a*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,x=a*u,m=a*h,p=o*h,M=c*l,v=c*u,y=c*h,R=i.x,_=i.y,A=i.z;return s[0]=(1-(x+p))*R,s[1]=(d+y)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(d-y)*_,s[5]=(1-(f+p))*_,s[6]=(m+M)*_,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ss.set(s[0],s[1],s[2]).length();const a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const l=1/r,u=1/a,h=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,e.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Qn,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Qn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sa)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Qn,c=!1){const l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Qn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===sa)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ss=new q,Vn=new Ee,Cg=new q(0,0,0),Pg=new q(1,1,1),Si=new q,ho=new q,wn=new q,Xu=new Ee,$u=new Bi;class ei{constructor(t=0,e=0,i=0,s=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class iu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dg=0;const qu=new q,bs=new Bi,ai=new Ee,fo=new q,dr=new q,Lg=new q,Ig=new Bi,Yu=new q(1,0,0),Ku=new q(0,1,0),Zu=new q(0,0,1),Ju={type:"added"},Ug={type:"removed"},Es={type:"childadded",child:null},Wa={type:"childremoved",child:null};class Ge extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new q,e=new ei,i=new Bi,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new se}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(dr,fo,this.up):ai.lookAt(fo,dr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ai),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ug),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new q(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new q,li=new q,ja=new q,ci=new q,Ts=new q,ws=new q,Qu=new q,Xa=new q,$a=new q,qa=new q,Ya=new Le,Ka=new Le,Za=new Le;class Xn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),li.subVectors(i,e),ja.subVectors(t,e);const a=Gn.dot(Gn),o=Gn.dot(li),c=Gn.dot(ja),l=li.dot(li),u=li.dot(ja),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ya.setScalar(0),Ka.setScalar(0),Za.setScalar(0),Ya.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,i),Za.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector(Ka,r.y),a.addScaledVector(Za,r.z),a}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),li.subVectors(t,e),Gn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Gn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ts.subVectors(s,i),ws.subVectors(r,i),Xa.subVectors(t,i);const c=Ts.dot(Xa),l=ws.dot(Xa);if(c<=0&&l<=0)return e.copy(i);$a.subVectors(t,s);const u=Ts.dot($a),h=ws.dot($a);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(Ts,a);qa.subVectors(t,r);const d=Ts.dot(qa),g=ws.dot(qa);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ws,o);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Qu.subVectors(r,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Qu,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(Ts,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},po={h:0,s:0,l:0};function Ja(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ee{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=eu(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ja(a,r,t+1/3),this.g=Ja(a,r,t),this.b=Ja(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){const i=Kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return fe.workingToColorSpace(sn.copy(this),t),Math.round(re(sn.r*255,0,255))*65536+Math.round(re(sn.g*255,0,255))*256+Math.round(re(sn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(sn.copy(this),e);const i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Fn){fe.workingToColorSpace(sn.copy(this),t);const e=sn.r,i=sn.g,s=sn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(po);const i=wr(bi.h,po.h,e),s=wr(bi.s,po.s,e),r=wr(bi.l,po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new ee;ee.NAMES=Kd;let Ng=0;class ps extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Hs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Il,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class kr extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new q,mo=new Jt;let Fg=0;class on{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Us(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}}class Zd extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Jd extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Re extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Og=0;const Nn=new Ee,Qa=new Ge,As=new q,An=new Kr,fr=new Kr,Xe=new q;class Ye extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?Jd:Zd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(An.min,fr.min),An.expandByPoint(Xe),Xe.addVectors(An.max,fr.max),An.expandByPoint(Xe)):(An.expandByPoint(fr.min),An.expandByPoint(fr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Xe.fromBufferAttribute(o,l),c&&(As.fromBufferAttribute(t,l),Xe.add(As)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new q,c[C]=new q;const l=new q,u=new q,h=new q,f=new Jt,d=new Jt,g=new Jt,x=new q,m=new q;function p(C,b,E){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,E),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,E),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),o[C].add(x),o[b].add(x),o[E].add(x),c[C].add(m),c[b].add(m),c[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){const E=M[C],I=E.start,U=E.count;for(let O=I,W=I+U;O<W;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new q,y=new q,R=new q,_=new q;function A(C){R.fromBufferAttribute(s,C),_.copy(R);const b=o[C];v.copy(b),v.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(_,b);const I=y.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,b=M.length;C<b;++C){const E=M[C],I=E.start,U=E.count;for(let O=I,W=I+U;O<W;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,u=new q,h=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new on(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const th=new Ee,Wi=new Zr,go=new er,eh=new q,_o=new q,xo=new q,vo=new q,tl=new q,Mo=new q,nh=new q,yo=new q;class Ue extends Ge{constructor(t=new Ye,e=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(tl.fromBufferAttribute(h,t),a?Mo.addScaledVector(tl,u):Mo.addScaledVector(tl.sub(e),u))}e.add(Mo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(go.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(go,eh)===null||Wi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(th),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,R=v;y<R;y+=3){const _=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);s=So(this,p,t,i,l,u,h,_,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=So(this,a,t,i,l,u,h,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,R=v;y<R;y+=3){const _=y,A=y+1,C=y+2;s=So(this,p,t,i,l,u,h,_,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,y=m+2;s=So(this,a,t,i,l,u,h,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Bg(n,t,e,i,s,r,a,o){let c;if(t.side===Sn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Oi,o),c===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(yo);return l<e.near||l>e.far?null:{distance:l,point:yo.clone(),object:n}}function So(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,_o),n.getVertexPosition(c,xo),n.getVertexPosition(l,vo);const u=Bg(n,t,e,i,_o,xo,vo,nh);if(u){const h=new q;Xn.getBarycoord(nh,_o,xo,vo,h),s&&(u.uv=Xn.getInterpolatedAttribute(s,o,c,l,h,new Jt)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,o,c,l,h,new Jt)),a&&(u.normal=Xn.getInterpolatedAttribute(a,o,c,l,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new q,materialIndex:0};Xn.getNormal(_o,xo,vo,f.normal),u.face=f,u.barycoord=h}return u}class Jr extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function g(x,m,p,M,v,y,R,_,A,C,b){const E=y/A,I=R/C,U=y/2,O=R/2,W=_/2,B=A+1,N=C+1;let H=0,z=0;const tt=new q;for(let ct=0;ct<N;ct++){const st=ct*I-O;for(let gt=0;gt<B;gt++){const vt=gt*E-U;tt[x]=vt*M,tt[m]=st*v,tt[p]=W,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=_>0?1:-1,u.push(tt.x,tt.y,tt.z),h.push(gt/A),h.push(1-ct/C),H+=1}}for(let ct=0;ct<C;ct++)for(let st=0;st<A;st++){const gt=f+st+B*ct,vt=f+st+B*(ct+1),Mt=f+(st+1)+B*(ct+1),wt=f+(st+1)+B*ct;c.push(gt,vt,wt),c.push(vt,Mt,wt),z+=6}o.addGroup(d,z,b),d+=z,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){const t={};for(let e=0;e<n.length;e++){const i=Qs(n[e]);for(const s in i)t[s]=i[s]}return t}function kg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const zg={clone:Qs,merge:dn};var Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class tf extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new q,ih=new Jt,sh=new Jt;class Wn extends tf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Rs=-90,Cs=1;class Gg extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(Rs,Cs,t,e);s.layers=this.layers,this.add(s);const r=new Wn(Rs,Cs,t,e);r.layers=this.layers,this.add(r);const a=new Wn(Rs,Cs,t,e);a.layers=this.layers,this.add(a);const o=new Wn(Rs,Cs,t,e);o.layers=this.layers,this.add(o);const c=new Wn(Rs,Cs,t,e);c.layers=this.layers,this.add(c);const l=new Wn(Rs,Cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ef extends bn{constructor(t=[],e=Ks,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wg extends us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ef(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jr(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Li});r.uniforms.tEquirect.value=e;const a=new Ue(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Jn),new Gg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Os extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jg={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Os;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class vc extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const nl=new q,Xg=new q,$g=new se;class Ti{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=nl.subVectors(i,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$g.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new er,qg=new Jt(.5,.5),bo=new q;class su{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],v=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-a,d-u,p-g,R-M).normalize(),s[1].setComponents(l+a,d+u,p+g,R+M).normalize(),s[2].setComponents(l+o,d+h,p+x,R+v).normalize(),s[3].setComponents(l-o,d-h,p-x,R-v).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,R-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,R-y).normalize(),e===Qn)s[5].setComponents(l+c,d+f,p+m,R+y).normalize();else if(e===sa)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);const e=qg.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nf extends ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new q,la=new q,rh=new Ee,pr=new Zr,Eo=new er,il=new q,oh=new q;class Yg extends Ge{constructor(t=new Ye,e=new nf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),la.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=aa.distanceTo(la);t.setAttribute("lineDistance",new Re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;rh.copy(s).invert(),pr.copy(t.ray).applyMatrix4(rh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=l){const p=u.getX(x),M=u.getX(x+1),v=To(this,t,pr,c,p,M,x);v&&e.push(v)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(d),p=To(this,t,pr,c,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=l){const p=To(this,t,pr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=To(this,t,pr,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function To(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),e.distanceSqToSegment(aa,la,il,oh)>i)return;il.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(il);if(!(l<t.near||l>t.far))return{distance:l,point:oh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ah=new q,lh=new q;class Kg extends Yg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ah.fromBufferAttribute(e,s),lh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ah.distanceTo(lh);t.setAttribute("lineDistance",new Re(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zg extends ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ch=new Ee,Mc=new Zr,wo=new er,Ao=new q;class uh extends Ge{constructor(t=new Ye,e=new Zg){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;ch.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(ch);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,x=d;g<x;g++){const m=l.getX(g);Ao.fromBufferAttribute(h,m),hh(Ao,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,x=d;g<x;g++)Ao.fromBufferAttribute(h,g),hh(Ao,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hh(n,t,e,i,s,r,a){const o=Mc.distanceSqToPoint(n);if(o<e){const c=new q;Mc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class sf extends bn{constructor(t,e,i=cs,s,r,a,o=qn,c=qn,l,u=Nr,h=1){if(u!==Nr&&u!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class rf extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ru extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function M(){const y=new q,R=new q;let _=0;const A=(e-t)/i;for(let C=0;C<=r;C++){const b=[],E=C/r,I=E*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,W=O*c+o,B=Math.sin(W),N=Math.cos(W);R.x=I*B,R.y=-E*i+m,R.z=I*N,h.push(R.x,R.y,R.z),y.set(B,A,N).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-E),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const E=x[b][C],I=x[b+1][C],U=x[b+1][C+1],O=x[b][C+1];(t>0||b!==0)&&(u.push(E,I,O),_+=3),(e>0||b!==r-1)&&(u.push(I,U,O),_+=3)}l.addGroup(p,_,0),p+=_}function v(y){const R=g,_=new Jt,A=new q;let C=0;const b=y===!0?t:e,E=y===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;const I=g;for(let U=0;U<=s;U++){const W=U/s*c+o,B=Math.cos(W),N=Math.sin(W);A.x=b*N,A.y=m*E,A.z=b*B,h.push(A.x,A.y,A.z),f.push(0,E,0),_.x=B*.5+.5,_.y=N*.5*E+.5,d.push(_.x,_.y),g++}for(let U=0;U<s;U++){const O=R+U,W=I+U;y===!0?u.push(W,W+1,O):u.push(W+1,W,O),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ru(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ou extends ru{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ou(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jg{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Jt:new q);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],r=[],a=[],o=new q,c=new Ee;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function au(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Ro=new q,sl=new au,rl=new au,ol=new au;class Qg extends Jg{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),l=Ro);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),sl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),rl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),ol.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),rl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ol.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(sl.calc(c),rl.calc(c),ol.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Qr extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=t/o,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const M=p*f-a;for(let v=0;v<l;v++){const y=v*h-r;g.push(y,-M,0),x.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const v=M+l*p,y=M+l*(p+1),R=M+1+l*(p+1),_=M+1+l*p;d.push(v,y,_),d.push(y,R,_)}this.setIndex(d),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.width,t.height,t.widthSegments,t.heightSegments)}}class lu extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new q,g=new Jt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const M=p+m,v=M,y=M+i+1,R=M+i+2,_=M+1;o.push(v,y,_),o.push(y,R,_)}}this.setIndex(o),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class va extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new q,f=new q,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const M=[],v=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const _=R/e;h.x=-t*Math.cos(s+_*r)*Math.sin(a+v*o),h.y=t*Math.cos(a+v*o),h.z=t*Math.sin(s+_*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(_+y,1-v),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const v=u[p][M+1],y=u[p][M],R=u[p+1][M],_=u[p+1][M+1];(p!==0||a>0)&&d.push(v,y,_),(p!==i-1||c<Math.PI)&&d.push(y,R,_)}this.setIndex(d),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gs extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class al extends Gs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class t0 extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class e0 extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class of extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yc extends of{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ll=new Ee,dh=new q,fh=new q;class n0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new su,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zr extends tf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class i0 extends n0{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sc extends of{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new i0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class s0 extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ph=new Ee;class r0{constructor(t,e,i=0,s=1/0){this.ray=new Zr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new iu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(t,e=!0,i=[]){return bc(t,this,i,e),i.sort(mh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)bc(t[s],this,i,e);return i.sort(mh),i}}function mh(n,t){return n.distance-t.distance}function bc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)bc(r[a],t,e,!0)}}class gh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class o0 extends fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function _h(n,t,e,i){const s=a0(i);switch(e){case Vd:return n*t;case Wd:return n*t/s.components*s.byteLength;case Jc:return n*t/s.components*s.byteLength;case jd:return n*t*2/s.components*s.byteLength;case Qc:return n*t*2/s.components*s.byteLength;case Gd:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case tu:return n*t*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case ql:return Math.max(n,16)*Math.max(t,8)/4;case jl:case $l:return Math.max(n,8)*Math.max(t,8)/2;case Yl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dc:case fc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _c:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(n){switch(n){case ti:case Bd:return{byteLength:1,components:1};case Ir:case kd:case Yr:return{byteLength:2,components:1};case Kc:case Zc:return{byteLength:2,components:4};case cs:case Yc:case di:return{byteLength:4,components:1};case zd:case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);function af(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function l0(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,L0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,U0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,e1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,a1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,m_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,g_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,__=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,A_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,O_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,z_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:c0,alphahash_pars_fragment:u0,alphamap_fragment:h0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:_0,batching_vertex:x0,begin_vertex:v0,beginnormal_vertex:M0,bsdfs:y0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:D0,common:L0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:e1,envmap_vertex:j0,fog_vertex:X0,fog_pars_vertex:$0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:t1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:o1,lights_physical_pars_fragment:a1,lights_fragment_begin:l1,lights_fragment_maps:c1,lights_fragment_end:u1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:_1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:M1,morphinstance_vertex:y1,morphcolor_vertex:S1,morphnormal_vertex:b1,morphtarget_pars_vertex:E1,morphtarget_vertex:T1,normal_fragment_begin:w1,normal_fragment_maps:A1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:U1,iridescence_pars_fragment:N1,opaque_fragment:F1,packing:O1,premultiplied_alpha_fragment:B1,project_vertex:k1,dithering_fragment:z1,dithering_pars_fragment:H1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:j1,shadowmap_vertex:X1,shadowmask_pars_fragment:$1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:K1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:Q1,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:u_,backgroundCube_frag:h_,cube_vert:d_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distanceRGBA_vert:g_,distanceRGBA_frag:__,equirect_vert:x_,equirect_frag:v_,linedashed_vert:M_,linedashed_frag:y_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:E_,meshlambert_frag:T_,meshmatcap_vert:w_,meshmatcap_frag:A_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:P_,meshphong_frag:D_,meshphysical_vert:L_,meshphysical_frag:I_,meshtoon_vert:U_,meshtoon_frag:N_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:k_,sprite_vert:z_,sprite_frag:H_},Pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Zn={basic:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:dn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:dn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:dn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:dn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:dn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:dn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:dn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:dn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:dn([Pt.common,Pt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:dn([Pt.lights,Pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Zn.physical={uniforms:dn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Co={r:0,b:0,g:0},Xi=new ei,V_=new Ee;function G_(n,t,e,i,s,r,a){const o=new ee(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const R=g(v);R===null?p(o,c):R&&R.isColor&&(p(R,1),y=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===xa)?(u===void 0&&(u=new Ue(new Jr(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Qs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xi.copy(y.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(Xi)),u.material.toneMapped=fe.getTransfer(R.colorSpace)!==_e,(h!==R||f!==R.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ue(new Qr(2,2),new ni({name:"BackgroundMaterial",uniforms:Qs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(R.colorSpace)!==_e,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Co,Qd(n)),i.buffers.color.setClear(Co.r,Co.g,Co.b,y,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:x,addToRenderList:m,dispose:M}}function W_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(E,I,U,O,W){let B=!1;const N=h(O,U,I);r!==N&&(r=N,l(r.object)),B=d(E,O,U,W),B&&g(E,O,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(E,I,U,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,I,U){const O=U.wireframe===!0;let W=i[E.id];W===void 0&&(W={},i[E.id]=W);let B=W[I.id];B===void 0&&(B={},W[I.id]=B);let N=B[O];return N===void 0&&(N=f(c()),B[O]=N),N}function f(E){const I=[],U=[],O=[];for(let W=0;W<e;W++)I[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:E,attributes:{},index:null}}function d(E,I,U,O){const W=r.attributes,B=I.attributes;let N=0;const H=U.getAttributes();for(const z in H)if(H[z].location>=0){const ct=W[z];let st=B[z];if(st===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),ct===void 0||ct.attribute!==st||st&&ct.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(E,I,U,O){const W={},B=I.attributes;let N=0;const H=U.getAttributes();for(const z in H)if(H[z].location>=0){let ct=B[z];ct===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor));const st={};st.attribute=ct,ct&&ct.data&&(st.data=ct.data),W[z]=st,N++}r.attributes=W,r.attributesNum=N,r.index=O}function x(){const E=r.newAttributes;for(let I=0,U=E.length;I<U;I++)E[I]=0}function m(E){p(E,0)}function p(E,I){const U=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;U[E]=1,O[E]===0&&(n.enableVertexAttribArray(E),O[E]=1),W[E]!==I&&(n.vertexAttribDivisor(E,I),W[E]=I)}function M(){const E=r.newAttributes,I=r.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==E[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function v(E,I,U,O,W,B,N){N===!0?n.vertexAttribIPointer(E,I,U,W,B):n.vertexAttribPointer(E,I,U,O,W,B)}function y(E,I,U,O){x();const W=O.attributes,B=U.getAttributes(),N=I.defaultAttributeValues;for(const H in B){const z=B[H];if(z.location>=0){let tt=W[H];if(tt===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor)),tt!==void 0){const ct=tt.normalized,st=tt.itemSize,gt=t.get(tt);if(gt===void 0)continue;const vt=gt.buffer,Mt=gt.type,wt=gt.bytesPerElement,Q=Mt===n.INT||Mt===n.UNSIGNED_INT||tt.gpuType===Yc;if(tt.isInterleavedBufferAttribute){const K=tt.data,ft=K.stride,Rt=tt.offset;if(K.isInstancedInterleavedBuffer){for(let At=0;At<z.locationSize;At++)p(z.location+At,K.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let At=0;At<z.locationSize;At++)m(z.location+At);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let At=0;At<z.locationSize;At++)v(z.location+At,st/z.locationSize,Mt,ct,ft*wt,(Rt+st/z.locationSize*At)*wt,Q)}else{if(tt.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,tt.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let K=0;K<z.locationSize;K++)v(z.location+K,st/z.locationSize,Mt,ct,st*wt,st/z.locationSize*K*wt,Q)}}else if(N!==void 0){const ct=N[H];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(z.location,ct);break;case 3:n.vertexAttrib3fv(z.location,ct);break;case 4:n.vertexAttrib4fv(z.location,ct);break;default:n.vertexAttrib1fv(z.location,ct)}}}}M()}function R(){C();for(const E in i){const I=i[E];for(const U in I){const O=I[U];for(const W in O)u(O[W].object),delete O[W];delete I[U]}delete i[E]}}function _(E){if(i[E.id]===void 0)return;const I=i[E.id];for(const U in I){const O=I[U];for(const W in O)u(O[W].object),delete O[W];delete I[U]}delete i[E.id]}function A(E){for(const I in i){const U=i[I];if(U[E.id]===void 0)continue;const O=U[E.id];for(const W in O)u(O[W].object),delete O[W];delete U[E.id]}}function C(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function j_(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function X_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==$n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==di&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:R,maxSamples:_}}function $_(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Ti,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:i,v=M*4;let y=p.clippingState||null;c.value=y,y=u(g,f,v,d);for(let R=0;R!==v;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(h[v]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function q_(n){let t=new WeakMap;function e(a,o){return o===Hl?a.mapping=Ks:o===Vl&&(a.mapping=Zs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Hl||o===Vl)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Wg(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Bs=4,xh=[.125,.215,.35,.446,.526,.582],Zi=20,cl=new zr,vh=new ee;let ul=null,hl=0,dl=0,fl=!1;const Yi=(1+Math.sqrt(5))/2,Ps=1/Yi,Mh=[new q(-Yi,Ps,0),new q(Yi,Ps,0),new q(-Ps,0,Yi),new q(Ps,0,Yi),new q(0,Yi,-Ps),new q(0,Yi,Ps),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Y_=new q;class yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Y_}=r;ul=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,hl,dl),this._renderer.xr.enabled=fl,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:Yr,format:$n,colorSpace:Js,depthBuffer:!1},s=Sh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K_(r)),this._blurMaterial=Z_(r,t,e)}return s}_compileMaterial(t){const e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,cl)}_sceneToCubeUV(t,e,i,s,r){const c=new Wn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(vh),h.toneMapping=Ii,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new kr({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new Ue(new Jr,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(vh),p=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const R=this._cubeSize;Po(s,y*R,v>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ks||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Po(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,cl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mh[(s-r-1)%Mh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ue(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const p=[];let M=0;for(let A=0;A<Zi;++A){const C=A/x,b=Math.exp(-C*C/2);p.push(b),A===0?M+=b:A<m&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const y=this._sizeLods[s],R=3*y*(s>v-Bs?s-v+Bs:0),_=4*(this._cubeSize-y);Po(e,R,_,3*y,2*y),c.setRenderTarget(e),c.render(h,cl)}}function K_(n){const t=[],e=[],i=[];let s=n;const r=n-Bs+1+xh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Bs?c=xh[a-n+Bs-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let _=0;_<d;_++){const A=_%3*2/3-1,C=_>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(b,x*g*_),v.set(f,m*g*_);const E=[_,_,_,_,_,_];y.set(E,p*g*_)}const R=new Ye;R.setAttribute("position",new on(M,x)),R.setAttribute("uv",new on(v,m)),R.setAttribute("faceIndex",new on(y,p)),t.push(R),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sh(n,t,e){const i=new us(n,t,e);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Po(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Z_(n,t,e){const i=new Float32Array(Zi),s=new q(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function bh(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Eh(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function cu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function J_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Hl||c===Vl,u=c===Ks||c===Zs;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new yh(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new yh(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Q_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function tx(n,t,e,i){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let v=0,y=M.length;v<y;v+=3){const R=M[v+0],_=M[v+1],A=M[v+2];f.push(R,_,_,A,A,R)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){const R=v+0,_=v+1,A=v+2;f.push(R,_,_,A,A,R)}}else return;const m=new(qd(f)?Jd:Zd)(f,1);m.version=x;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function ex(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ix(n,t,e){const i=new WeakMap,s=new Le;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let E=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,_=1;R>t.maxTextureSize&&(_=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*_*4*h),C=new Yd(A,R,_,h);C.type=di,C.needsUpdate=!0;const b=y*4;for(let I=0;I<h;I++){const U=p[I],O=M[I],W=v[I],B=R*_*4*I;for(let N=0;N<U.count;N++){const H=N*b;g===!0&&(s.fromBufferAttribute(U,N),A[B+H+0]=s.x,A[B+H+1]=s.y,A[B+H+2]=s.z,A[B+H+3]=0),x===!0&&(s.fromBufferAttribute(O,N),A[B+H+4]=s.x,A[B+H+5]=s.y,A[B+H+6]=s.z,A[B+H+7]=0),m===!0&&(s.fromBufferAttribute(W,N),A[B+H+8]=s.x,A[B+H+9]=s.y,A[B+H+10]=s.z,A[B+H+11]=W.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Jt(R,_)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function sx(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const lf=new bn,Th=new sf(1,1),cf=new Yd,uf=new Ag,hf=new ef,wh=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function nr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ma(n,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function lx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function cx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(We(e,i))return;Ph.set(i),n.uniformMatrix2fv(this.addr,!1,Ph),je(e,i)}}function ux(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(We(e,i))return;Ch.set(i),n.uniformMatrix3fv(this.addr,!1,Ch),je(e,i)}}function hx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(We(e,i))return;Rh.set(i),n.uniformMatrix4fv(this.addr,!1,Rh),je(e,i)}}function dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function gx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Mx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Th.compareFunction=$d,r=Th):r=lf,e.setTexture2D(t||r,s)}function yx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||uf,s)}function Sx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hf,s)}function bx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cf,s)}function Ex(n){switch(n){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return ux;case 35676:return hx;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return xx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}function Tx(n,t){n.uniform1fv(this.addr,t)}function wx(n,t){const e=nr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ax(n,t){const e=nr(t,this.size,3);n.uniform3fv(this.addr,e)}function Rx(n,t){const e=nr(t,this.size,4);n.uniform4fv(this.addr,e)}function Cx(n,t){const e=nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Px(n,t){const e=nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dx(n,t){const e=nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lx(n,t){n.uniform1iv(this.addr,t)}function Ix(n,t){n.uniform2iv(this.addr,t)}function Ux(n,t){n.uniform3iv(this.addr,t)}function Nx(n,t){n.uniform4iv(this.addr,t)}function Fx(n,t){n.uniform1uiv(this.addr,t)}function Ox(n,t){n.uniform2uiv(this.addr,t)}function Bx(n,t){n.uniform3uiv(this.addr,t)}function kx(n,t){n.uniform4uiv(this.addr,t)}function zx(n,t,e){const i=this.cache,s=t.length,r=Ma(e,s);We(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lf,r[a])}function Hx(n,t,e){const i=this.cache,s=t.length,r=Ma(e,s);We(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function Vx(n,t,e){const i=this.cache,s=t.length,r=Ma(e,s);We(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hf,r[a])}function Gx(n,t,e){const i=this.cache,s=t.length,r=Ma(e,s);We(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cf,r[a])}function Wx(n){switch(n){case 5126:return Tx;case 35664:return wx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Dx;case 5124:case 35670:return Lx;case 35667:case 35671:return Ix;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}class jx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ex(e.type)}}class Xx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}}class $x{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const pl=/(\w+)(\])?(\[|\.)?/g;function Dh(n,t){n.seq.push(t),n.map[t.id]=t}function qx(n,t,e){const i=n.name,s=i.length;for(pl.lastIndex=0;;){const r=pl.exec(i),a=pl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Dh(e,l===void 0?new jx(o,n,t):new Xx(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new $x(o),Dh(e,h)),e=h}}}class Xo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);qx(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Lh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Yx=37297;let Kx=0;function Zx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ih=new se;function Jx(n){fe._getMatrix(Ih,fe.workingColorSpace,n);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(t),o)}else return r}function Qx(n,t){const e=Jx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(n,t){let e;switch(t){case zm:e="Linear";break;case Hm:e="Reinhard";break;case Vm:e="Cineon";break;case Gm:e="ACESFilmic";break;case jm:e="AgX";break;case Xm:e="Neutral";break;case Wm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Do=new q;function ev(){fe.getLuminanceCoefficients(Do);const n=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function iv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function xr(n){return n!==""}function Nh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(rv,av)}const ov=new Map;function av(n,t){let e=oe[t];if(e===void 0){const i=ov.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(n){return n.replace(lv,cv)}function cv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function uv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function hv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case Zs:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function fv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fd:t="ENVMAP_BLENDING_MULTIPLY";break;case Bm:t="ENVMAP_BLENDING_MIX";break;case km:t="ENVMAP_BLENDING_ADD";break}return t}function pv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function mv(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=uv(e),l=hv(e),u=dv(e),h=fv(e),f=pv(e),d=nv(e),g=iv(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),p.length>0&&(p+=`
`)):(m=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),p=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ii?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=Ec(a),a=Nh(a,e),a=Fh(a,e),o=Ec(o),o=Nh(o,e),o=Fh(o,e),a=Oh(a),o=Oh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+a,y=M+p+o,R=Lh(s,s.VERTEX_SHADER,v),_=Lh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(_)||"",B=U.trim(),N=O.trim(),H=W.trim();let z=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,_);else{const ct=Uh(s,R,"vertex"),st=Uh(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+ct+`
`+st)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||H==="")&&(tt=!1);tt&&(I.diagnostics={runnable:z,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(R),s.deleteShader(_),C=new Xo(s,x),b=sv(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Yx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=_,this}let gv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new xv(t),e.set(t,i)),i}}class xv{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}}function vv(n,t,e,i,s,r,a){const o=new iu,c=new _v,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,E,I,U,O){const W=U.fog,B=O.geometry,N=b.isMeshStandardMaterial?U.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),z=H&&H.mapping===xa?H.image.height:null,tt=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ct=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=ct!==void 0?ct.length:0;let gt=0;B.morphAttributes.position!==void 0&&(gt=1),B.morphAttributes.normal!==void 0&&(gt=2),B.morphAttributes.color!==void 0&&(gt=3);let vt,Mt,wt,Q;if(tt){const pt=Zn[tt];vt=pt.vertexShader,Mt=pt.fragmentShader}else vt=b.vertexShader,Mt=b.fragmentShader,c.update(b),wt=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);const K=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Rt=O.isInstancedMesh===!0,At=O.isBatchedMesh===!0,Vt=!!b.map,Gt=!!b.matcap,F=!!H,ae=!!b.aoMap,kt=!!b.lightMap,Bt=!!b.bumpMap,Lt=!!b.normalMap,te=!!b.displacementMap,V=!!b.emissiveMap,ht=!!b.metalnessMap,_t=!!b.roughnessMap,bt=b.anisotropy>0,D=b.clearcoat>0,w=b.dispersion>0,G=b.iridescence>0,at=b.sheen>0,dt=b.transmission>0,rt=bt&&!!b.anisotropyMap,xt=D&&!!b.clearcoatMap,mt=D&&!!b.clearcoatNormalMap,Et=D&&!!b.clearcoatRoughnessMap,Nt=G&&!!b.iridescenceMap,yt=G&&!!b.iridescenceThicknessMap,Dt=at&&!!b.sheenColorMap,jt=at&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,T=!!b.specularColorMap,j=!!b.specularIntensityMap,S=dt&&!!b.transmissionMap,$=dt&&!!b.thicknessMap,et=!!b.gradientMap,ut=!!b.alphaMap,it=b.alphaTest>0,nt=!!b.alphaHash,L=!!b.extensions;let k=Ii;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(k=n.toneMapping);const Y={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:vt,fragmentShader:Mt,defines:b.defines,customVertexShaderID:wt,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:At,batchingColor:At&&O._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&O.instanceColor!==null,instancingMorph:Rt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Js,alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:Gt,envMap:F,envMapMode:F&&H.mapping,envMapCubeUVHeight:z,aoMap:ae,lightMap:kt,bumpMap:Bt,normalMap:Lt,displacementMap:f&&te,emissiveMap:V,normalMapObjectSpace:Lt&&b.normalMapType===Km,normalMapTangentSpace:Lt&&b.normalMapType===Xd,metalnessMap:ht,roughnessMap:_t,anisotropy:bt,anisotropyMap:rt,clearcoat:D,clearcoatMap:xt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Et,dispersion:w,iridescence:G,iridescenceMap:Nt,iridescenceThicknessMap:yt,sheen:at,sheenColorMap:Dt,sheenRoughnessMap:jt,specularMap:Ht,specularColorMap:T,specularIntensityMap:j,transmission:dt,transmissionMap:S,thicknessMap:$,gradientMap:et,opaque:b.transparent===!1&&b.blending===Hs&&b.alphaToCoverage===!1,alphaMap:ut,alphaTest:it,alphaHash:nt,combine:b.combine,mapUv:Vt&&x(b.map.channel),aoMapUv:ae&&x(b.aoMap.channel),lightMapUv:kt&&x(b.lightMap.channel),bumpMapUv:Bt&&x(b.bumpMap.channel),normalMapUv:Lt&&x(b.normalMap.channel),displacementMapUv:te&&x(b.displacementMap.channel),emissiveMapUv:V&&x(b.emissiveMap.channel),metalnessMapUv:ht&&x(b.metalnessMap.channel),roughnessMapUv:_t&&x(b.roughnessMap.channel),anisotropyMapUv:rt&&x(b.anisotropyMap.channel),clearcoatMapUv:xt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ht&&x(b.specularMap.channel),specularColorMapUv:T&&x(b.specularColorMap.channel),specularIntensityMapUv:j&&x(b.specularIntensityMap.channel),transmissionMapUv:S&&x(b.transmissionMap.channel),thicknessMapUv:$&&x(b.thicknessMap.channel),alphaMapUv:ut&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Lt||bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Vt||ut),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ft,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:gt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:k,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:V&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:L&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&b.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)E.push(I),E.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(E,b),v(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function M(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const E=g[b.type];let I;if(E){const U=Zn[E];I=zg.clone(U.uniforms)}else I=b.uniforms;return I}function R(b,E){let I;for(let U=0,O=u.length;U<O;U++){const W=u[U];if(W.cacheKey===E){I=W,++I.usedTimes;break}}return I===void 0&&(I=new mv(n,E,b,r),u.push(I)),I}function _(b){if(--b.usedTimes===0){const E=u.indexOf(b);u[E]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:C}}function Mv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function kh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function o(h,f,d,g,x,m){const p=a(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,x,m){const p=a(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||yv),i.length>1&&i.sort(f||kh),s.length>1&&s.sort(f||kh)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Sv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new zh,n.set(i,[a])):s>=r.length?(a=new zh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function bv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new ee};break;case"SpotLight":e={position:new q,direction:new q,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function Ev(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Tv=0;function wv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Av(n){const t=new bv,e=Ev(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);const s=new q,r=new Ee,a=new Ee;function o(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,v=0,y=0,R=0,_=0,A=0;l.sort(wv);for(let b=0,E=l.length;b<E;b++){const I=l[b],U=I.color,O=I.intensity,W=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*O,h+=U.g*O,f+=U.b*O;else if(I.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(I.sh.coefficients[N],O);A++}else if(I.isDirectionalLight){const N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const H=I.shadow,z=e.get(I);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=I.shadow.matrix,M++}i.directional[d]=N,d++}else if(I.isSpotLight){const N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(U).multiplyScalar(O),N.distance=W,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[x]=N;const H=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,H.updateMatrices(I),I.castShadow&&_++),i.spotLightMatrix[x]=H.matrix,I.castShadow){const z=e.get(I);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=B,y++}x++}else if(I.isRectAreaLight){const N=t.get(I);N.color.copy(U).multiplyScalar(O),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=N,m++}else if(I.isPointLight){const N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const H=I.shadow,z=e.get(I);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=N,g++}else if(I.isHemisphereLight){const N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(O),N.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+R-_,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=A,i.version=Tv++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(v.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Hh(n){const t=new Av(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Rv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Hh(n),t.set(s,[o])):r>=a.length?(o=new Hh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Dv(n,t,e){let i=new su;const s=new Jt,r=new Jt,a=new Le,o=new t0({depthPacking:Ym}),c=new e0,l={},u=e.maxTextureSize,h={[Oi]:Sn,[Sn]:Oi,[tn]:tn},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Cv,fragmentShader:Pv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ye;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let p=this.type;this.render=function(_,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==ui&&this.type===ui,W=p===ui&&this.type!==ui;for(let B=0,N=_.length;B<N;B++){const H=_[B],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const tt=z.getFrameExtents();if(s.multiply(tt),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y)),z.map===null||O===!0||W===!0){const st=this.type!==ui?{minFilter:qn,magFilter:qn}:{};z.map!==null&&z.map.dispose(),z.map=new us(s.x,s.y,st),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const ct=z.getViewportCount();for(let st=0;st<ct;st++){const gt=z.getViewport(st);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),U.viewport(a),z.updateMatrices(H,st),i=z.getFrustum(),y(A,C,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===ui&&M(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,E,I)};function M(_,A){const C=t.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new us(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(A,null,C,d,x,null)}function v(_,A,C,b){let E=null;const I=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)E=I;else if(E=C.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=E.uuid,O=A.uuid;let W=l[U];W===void 0&&(W={},l[U]=W);let B=W[O];B===void 0&&(B=E.clone(),W[O]=B,A.addEventListener("dispose",R)),E=B}if(E.visible=A.visible,E.wireframe=A.wireframe,b===ui?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:h[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=n.properties.get(E);U.light=C}return E}function y(_,A,C,b,E){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===ui)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);const O=t.update(_),W=_.material;if(Array.isArray(W)){const B=O.groups;for(let N=0,H=B.length;N<H;N++){const z=B[N],tt=W[z.materialIndex];if(tt&&tt.visible){const ct=v(_,tt,b,E);_.onBeforeShadow(n,_,A,C,O,ct,z),n.renderBufferDirect(C,null,O,ct,_,z),_.onAfterShadow(n,_,A,C,O,ct,z)}}}else if(W.visible){const B=v(_,W,b,E);_.onBeforeShadow(n,_,A,C,O,B,null),n.renderBufferDirect(C,null,O,B,_,null),_.onAfterShadow(n,_,A,C,O,B,null)}}const U=_.children;for(let O=0,W=U.length;O<W;O++)y(U[O],A,C,b,E)}function R(_){_.target.removeEventListener("dispose",R);for(const C in l){const b=l[C],E=_.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Lv={[Ul]:Nl,[Fl]:kl,[Ol]:zl,[Ys]:Bl,[Nl]:Ul,[kl]:Fl,[zl]:Ol,[Bl]:Ys};function Iv(n,t){function e(){let S=!1;const $=new Le;let et=null;const ut=new Le(0,0,0,0);return{setMask:function(it){et!==it&&!S&&(n.colorMask(it,it,it,it),et=it)},setLocked:function(it){S=it},setClear:function(it,nt,L,k,Y){Y===!0&&(it*=k,nt*=k,L*=k),$.set(it,nt,L,k),ut.equals($)===!1&&(n.clearColor(it,nt,L,k),ut.copy($))},reset:function(){S=!1,et=null,ut.set(-1,0,0,0)}}}function i(){let S=!1,$=!1,et=null,ut=null,it=null;return{setReversed:function(nt){if($!==nt){const L=t.get("EXT_clip_control");nt?L.clipControlEXT(L.LOWER_LEFT_EXT,L.ZERO_TO_ONE_EXT):L.clipControlEXT(L.LOWER_LEFT_EXT,L.NEGATIVE_ONE_TO_ONE_EXT),$=nt;const k=it;it=null,this.setClear(k)}},getReversed:function(){return $},setTest:function(nt){nt?K(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(nt){et!==nt&&!S&&(n.depthMask(nt),et=nt)},setFunc:function(nt){if($&&(nt=Lv[nt]),ut!==nt){switch(nt){case Ul:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case Ol:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case kl:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=nt}},setLocked:function(nt){S=nt},setClear:function(nt){it!==nt&&($&&(nt=1-nt),n.clearDepth(nt),it=nt)},reset:function(){S=!1,et=null,ut=null,it=null,$=!1}}}function s(){let S=!1,$=null,et=null,ut=null,it=null,nt=null,L=null,k=null,Y=null;return{setTest:function(pt){S||(pt?K(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(pt){$!==pt&&!S&&(n.stencilMask(pt),$=pt)},setFunc:function(pt,Ct,Ft){(et!==pt||ut!==Ct||it!==Ft)&&(n.stencilFunc(pt,Ct,Ft),et=pt,ut=Ct,it=Ft)},setOp:function(pt,Ct,Ft){(nt!==pt||L!==Ct||k!==Ft)&&(n.stencilOp(pt,Ct,Ft),nt=pt,L=Ct,k=Ft)},setLocked:function(pt){S=pt},setClear:function(pt){Y!==pt&&(n.clearStencil(pt),Y=pt)},reset:function(){S=!1,$=null,et=null,ut=null,it=null,nt=null,L=null,k=null,Y=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,R=null,_=null,A=new ee(0,0,0),C=0,b=!1,E=null,I=null,U=null,O=null,W=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,H=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=H>=2);let tt=null,ct={};const st=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),vt=new Le().fromArray(st),Mt=new Le().fromArray(gt);function wt(S,$,et,ut){const it=new Uint8Array(4),nt=n.createTexture();n.bindTexture(S,nt),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let L=0;L<et;L++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D($+L,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return nt}const Q={};Q[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Ys),Bt(!1),Lt(Uu),K(n.CULL_FACE),ae(Li);function K(S){u[S]!==!0&&(n.enable(S),u[S]=!0)}function ft(S){u[S]!==!1&&(n.disable(S),u[S]=!1)}function Rt(S,$){return h[S]!==$?(n.bindFramebuffer(S,$),h[S]=$,S===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),S===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function At(S,$){let et=d,ut=!1;if(S){et=f.get($),et===void 0&&(et=[],f.set($,et));const it=S.textures;if(et.length!==it.length||et[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,L=it.length;nt<L;nt++)et[nt]=n.COLOR_ATTACHMENT0+nt;et.length=it.length,ut=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,ut=!0);ut&&n.drawBuffers(et)}function Vt(S){return g!==S?(n.useProgram(S),g=S,!0):!1}const Gt={[Ki]:n.FUNC_ADD,[ym]:n.FUNC_SUBTRACT,[Sm]:n.FUNC_REVERSE_SUBTRACT};Gt[bm]=n.MIN,Gt[Em]=n.MAX;const F={[Tm]:n.ZERO,[wm]:n.ONE,[Am]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[Im]:n.SRC_ALPHA_SATURATE,[Dm]:n.DST_COLOR,[Cm]:n.DST_ALPHA,[Rm]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[Lm]:n.ONE_MINUS_DST_COLOR,[Pm]:n.ONE_MINUS_DST_ALPHA,[Um]:n.CONSTANT_COLOR,[Nm]:n.ONE_MINUS_CONSTANT_COLOR,[Fm]:n.CONSTANT_ALPHA,[Om]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(S,$,et,ut,it,nt,L,k,Y,pt){if(S===Li){x===!0&&(ft(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),S!==Mm){if(S!==m||pt!==b){if((p!==Ki||y!==Ki)&&(n.blendEquation(n.FUNC_ADD),p=Ki,y=Ki),pt)switch(S){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}M=null,v=null,R=null,_=null,A.set(0,0,0),C=0,m=S,b=pt}return}it=it||$,nt=nt||et,L=L||ut,($!==p||it!==y)&&(n.blendEquationSeparate(Gt[$],Gt[it]),p=$,y=it),(et!==M||ut!==v||nt!==R||L!==_)&&(n.blendFuncSeparate(F[et],F[ut],F[nt],F[L]),M=et,v=ut,R=nt,_=L),(k.equals(A)===!1||Y!==C)&&(n.blendColor(k.r,k.g,k.b,Y),A.copy(k),C=Y),m=S,b=!1}function kt(S,$){S.side===tn?ft(n.CULL_FACE):K(n.CULL_FACE);let et=S.side===Sn;$&&(et=!et),Bt(et),S.blending===Hs&&S.transparent===!1?ae(Li):ae(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),a.setFunc(S.depthFunc),a.setTest(S.depthTest),a.setMask(S.depthWrite),r.setMask(S.colorWrite);const ut=S.stencilWrite;o.setTest(ut),ut&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),V(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(S){E!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),E=S)}function Lt(S){S!==_m?(K(n.CULL_FACE),S!==I&&(S===Uu?n.cullFace(n.BACK):S===xm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),I=S}function te(S){S!==U&&(N&&n.lineWidth(S),U=S)}function V(S,$,et){S?(K(n.POLYGON_OFFSET_FILL),(O!==$||W!==et)&&(n.polygonOffset($,et),O=$,W=et)):ft(n.POLYGON_OFFSET_FILL)}function ht(S){S?K(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function _t(S){S===void 0&&(S=n.TEXTURE0+B-1),tt!==S&&(n.activeTexture(S),tt=S)}function bt(S,$,et){et===void 0&&(tt===null?et=n.TEXTURE0+B-1:et=tt);let ut=ct[et];ut===void 0&&(ut={type:void 0,texture:void 0},ct[et]=ut),(ut.type!==S||ut.texture!==$)&&(tt!==et&&(n.activeTexture(et),tt=et),n.bindTexture(S,$||Q[S]),ut.type=S,ut.texture=$)}function D(){const S=ct[tt];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function at(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function dt(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function mt(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Et(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Nt(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function yt(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Dt(S){vt.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),vt.copy(S))}function jt(S){Mt.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),Mt.copy(S))}function Ht(S,$){let et=l.get($);et===void 0&&(et=new WeakMap,l.set($,et));let ut=et.get(S);ut===void 0&&(ut=n.getUniformBlockIndex($,S.name),et.set(S,ut))}function T(S,$){const ut=l.get($).get(S);c.get($)!==ut&&(n.uniformBlockBinding($,ut,S.__bindingPointIndex),c.set($,ut))}function j(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},tt=null,ct={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,R=null,_=null,A=new ee(0,0,0),C=0,b=!1,E=null,I=null,U=null,O=null,W=null,vt.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ft,bindFramebuffer:Rt,drawBuffers:At,useProgram:Vt,setBlending:ae,setMaterial:kt,setFlipSided:Bt,setCullFace:Lt,setLineWidth:te,setPolygonOffset:V,setScissorTest:ht,activeTexture:_t,bindTexture:bt,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Nt,texImage3D:yt,updateUBOMapping:Ht,uniformBlockBinding:T,texStorage2D:mt,texStorage3D:Et,texSubImage2D:at,texSubImage3D:dt,compressedTexSubImage2D:rt,compressedTexSubImage3D:xt,scissor:Dt,viewport:jt,reset:j}}function Uv(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return d?new OffscreenCanvas(D,w):oa("canvas")}function x(D,w,G){let at=1;const dt=bt(D);if((dt.width>G||dt.height>G)&&(at=G/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const rt=Math.floor(at*dt.width),xt=Math.floor(at*dt.height);h===void 0&&(h=g(rt,xt));const mt=w?g(rt,xt):h;return mt.width=rt,mt.height=xt,mt.getContext("2d").drawImage(D,0,0,rt,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+xt+")."),mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,w,G,at,dt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let rt=w;if(w===n.RED&&(G===n.FLOAT&&(rt=n.R32F),G===n.HALF_FLOAT&&(rt=n.R16F),G===n.UNSIGNED_BYTE&&(rt=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.R8UI),G===n.UNSIGNED_SHORT&&(rt=n.R16UI),G===n.UNSIGNED_INT&&(rt=n.R32UI),G===n.BYTE&&(rt=n.R8I),G===n.SHORT&&(rt=n.R16I),G===n.INT&&(rt=n.R32I)),w===n.RG&&(G===n.FLOAT&&(rt=n.RG32F),G===n.HALF_FLOAT&&(rt=n.RG16F),G===n.UNSIGNED_BYTE&&(rt=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RG8UI),G===n.UNSIGNED_SHORT&&(rt=n.RG16UI),G===n.UNSIGNED_INT&&(rt=n.RG32UI),G===n.BYTE&&(rt=n.RG8I),G===n.SHORT&&(rt=n.RG16I),G===n.INT&&(rt=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),G===n.UNSIGNED_INT&&(rt=n.RGB32UI),G===n.BYTE&&(rt=n.RGB8I),G===n.SHORT&&(rt=n.RGB16I),G===n.INT&&(rt=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),G===n.UNSIGNED_INT&&(rt=n.RGBA32UI),G===n.BYTE&&(rt=n.RGBA8I),G===n.SHORT&&(rt=n.RGBA16I),G===n.INT&&(rt=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),w===n.RGBA){const xt=dt?ia:fe.getTransfer(at);G===n.FLOAT&&(rt=n.RGBA32F),G===n.HALF_FLOAT&&(rt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(rt=xt===_e?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(D,w){let G;return D?w===null||w===cs||w===Ur?G=n.DEPTH24_STENCIL8:w===di?G=n.DEPTH32F_STENCIL8:w===Ir&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cs||w===Ur?G=n.DEPTH_COMPONENT24:w===di?G=n.DEPTH_COMPONENT32F:w===Ir&&(G=n.DEPTH_COMPONENT16),G}function R(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==qn&&D.minFilter!==Jn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function _(D){const w=D.target;w.removeEventListener("dispose",_),C(w),w.isVideoTexture&&u.delete(w)}function A(D){const w=D.target;w.removeEventListener("dispose",A),E(w)}function C(D){const w=i.get(D);if(w.__webglInit===void 0)return;const G=D.source,at=f.get(G);if(at){const dt=at[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(D),Object.keys(at).length===0&&f.delete(G)}i.remove(D)}function b(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const G=D.source,at=f.get(G);delete at[w.__cacheKey],a.memory.textures--}function E(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let dt=0;dt<w.__webglFramebuffer[at].length;dt++)n.deleteFramebuffer(w.__webglFramebuffer[at][dt]);else n.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)n.deleteFramebuffer(w.__webglFramebuffer[at]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=D.textures;for(let at=0,dt=G.length;at<dt;at++){const rt=i.get(G[at]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),a.memory.textures--),i.remove(G[at])}i.remove(D)}let I=0;function U(){I=0}function O(){const D=I;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),I+=1,D}function W(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function B(D,w){const G=i.get(D);if(D.isVideoTexture&&ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const at=D.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,D,w);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function N(D,w){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Q(G,D,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function H(D,w){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Q(G,D,w);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function z(D,w){const G=i.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const tt={[Gl]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},ct={[qn]:n.NEAREST,[$m]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Ua]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},st={[Zm]:n.NEVER,[ig]:n.ALWAYS,[Jm]:n.LESS,[$d]:n.LEQUAL,[Qm]:n.EQUAL,[ng]:n.GEQUAL,[tg]:n.GREATER,[eg]:n.NOTEQUAL};function gt(D,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Jn||w.magFilter===Ua||w.magFilter===so||w.magFilter===ts||w.minFilter===Jn||w.minFilter===Ua||w.minFilter===so||w.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,tt[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,tt[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,tt[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ct[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qn||w.minFilter!==so&&w.minFilter!==ts||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function vt(D,w){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",_));const at=w.source;let dt=f.get(at);dt===void 0&&(dt={},f.set(at,dt));const rt=W(w);if(rt!==D.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),dt[rt].usedTimes++;const xt=dt[D.__cacheKey];xt!==void 0&&(dt[D.__cacheKey].usedTimes--,xt.usedTimes===0&&b(w)),D.__cacheKey=rt,D.__webglTexture=dt[rt].texture}return G}function Mt(D,w,G){return Math.floor(Math.floor(D/G)/w)}function wt(D,w,G,at){const rt=D.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,at,w.data);else{rt.sort((yt,Dt)=>yt.start-Dt.start);let xt=0;for(let yt=1;yt<rt.length;yt++){const Dt=rt[xt],jt=rt[yt],Ht=Dt.start+Dt.count,T=Mt(jt.start,w.width,4),j=Mt(Dt.start,w.width,4);jt.start<=Ht+1&&T===j&&Mt(jt.start+jt.count-1,w.width,4)===T?Dt.count=Math.max(Dt.count,jt.start+jt.count-Dt.start):(++xt,rt[xt]=jt)}rt.length=xt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let yt=0,Dt=rt.length;yt<Dt;yt++){const jt=rt[yt],Ht=Math.floor(jt.start/4),T=Math.ceil(jt.count/4),j=Ht%w.width,S=Math.floor(Ht/w.width),$=T,et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,j),n.pixelStorei(n.UNPACK_SKIP_ROWS,S),e.texSubImage2D(n.TEXTURE_2D,0,j,S,$,et,G,at,w.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Q(D,w,G){let at=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=n.TEXTURE_3D);const dt=vt(D,w),rt=w.source;e.bindTexture(at,D.__webglTexture,n.TEXTURE0+G);const xt=i.get(rt);if(rt.version!==xt.__version||dt===!0){e.activeTexture(n.TEXTURE0+G);const mt=fe.getPrimaries(fe.workingColorSpace),Et=w.colorSpace===wi?null:fe.getPrimaries(w.colorSpace),Nt=w.colorSpace===wi||mt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let yt=x(w.image,!1,s.maxTextureSize);yt=_t(w,yt);const Dt=r.convert(w.format,w.colorSpace),jt=r.convert(w.type);let Ht=v(w.internalFormat,Dt,jt,w.colorSpace,w.isVideoTexture);gt(at,w);let T;const j=w.mipmaps,S=w.isVideoTexture!==!0,$=xt.__version===void 0||dt===!0,et=rt.dataReady,ut=R(w,yt);if(w.isDepthTexture)Ht=y(w.format===Fr,w.type),$&&(S?e.texStorage2D(n.TEXTURE_2D,1,Ht,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,yt.width,yt.height,0,Dt,jt,null));else if(w.isDataTexture)if(j.length>0){S&&$&&e.texStorage2D(n.TEXTURE_2D,ut,Ht,j[0].width,j[0].height);for(let it=0,nt=j.length;it<nt;it++)T=j[it],S?et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,T.width,T.height,Dt,jt,T.data):e.texImage2D(n.TEXTURE_2D,it,Ht,T.width,T.height,0,Dt,jt,T.data);w.generateMipmaps=!1}else S?($&&e.texStorage2D(n.TEXTURE_2D,ut,Ht,yt.width,yt.height),et&&wt(w,yt,Dt,jt)):e.texImage2D(n.TEXTURE_2D,0,Ht,yt.width,yt.height,0,Dt,jt,yt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){S&&$&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Ht,j[0].width,j[0].height,yt.depth);for(let it=0,nt=j.length;it<nt;it++)if(T=j[it],w.format!==$n)if(Dt!==null)if(S){if(et)if(w.layerUpdates.size>0){const L=_h(T.width,T.height,w.format,w.type);for(const k of w.layerUpdates){const Y=T.data.subarray(k*L/T.data.BYTES_PER_ELEMENT,(k+1)*L/T.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,k,T.width,T.height,1,Dt,Y)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,T.width,T.height,yt.depth,Dt,T.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Ht,T.width,T.height,yt.depth,0,T.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else S?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,T.width,T.height,yt.depth,Dt,jt,T.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Ht,T.width,T.height,yt.depth,0,Dt,jt,T.data)}else{S&&$&&e.texStorage2D(n.TEXTURE_2D,ut,Ht,j[0].width,j[0].height);for(let it=0,nt=j.length;it<nt;it++)T=j[it],w.format!==$n?Dt!==null?S?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,T.width,T.height,Dt,T.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Ht,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):S?et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,T.width,T.height,Dt,jt,T.data):e.texImage2D(n.TEXTURE_2D,it,Ht,T.width,T.height,0,Dt,jt,T.data)}else if(w.isDataArrayTexture)if(S){if($&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Ht,yt.width,yt.height,yt.depth),et)if(w.layerUpdates.size>0){const it=_h(yt.width,yt.height,w.format,w.type);for(const nt of w.layerUpdates){const L=yt.data.subarray(nt*it/yt.data.BYTES_PER_ELEMENT,(nt+1)*it/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,yt.width,yt.height,1,Dt,jt,L)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Dt,jt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,yt.width,yt.height,yt.depth,0,Dt,jt,yt.data);else if(w.isData3DTexture)S?($&&e.texStorage3D(n.TEXTURE_3D,ut,Ht,yt.width,yt.height,yt.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Dt,jt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,yt.width,yt.height,yt.depth,0,Dt,jt,yt.data);else if(w.isFramebufferTexture){if($)if(S)e.texStorage2D(n.TEXTURE_2D,ut,Ht,yt.width,yt.height);else{let it=yt.width,nt=yt.height;for(let L=0;L<ut;L++)e.texImage2D(n.TEXTURE_2D,L,Ht,it,nt,0,Dt,jt,null),it>>=1,nt>>=1}}else if(j.length>0){if(S&&$){const it=bt(j[0]);e.texStorage2D(n.TEXTURE_2D,ut,Ht,it.width,it.height)}for(let it=0,nt=j.length;it<nt;it++)T=j[it],S?et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Dt,jt,T):e.texImage2D(n.TEXTURE_2D,it,Ht,Dt,jt,T);w.generateMipmaps=!1}else if(S){if($){const it=bt(yt);e.texStorage2D(n.TEXTURE_2D,ut,Ht,it.width,it.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,jt,yt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Dt,jt,yt);m(w)&&p(at),xt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function K(D,w,G){if(w.image.length!==6)return;const at=vt(D,w),dt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);const rt=i.get(dt);if(dt.version!==rt.__version||at===!0){e.activeTexture(n.TEXTURE0+G);const xt=fe.getPrimaries(fe.workingColorSpace),mt=w.colorSpace===wi?null:fe.getPrimaries(w.colorSpace),Et=w.colorSpace===wi||xt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Nt=w.isCompressedTexture||w.image[0].isCompressedTexture,yt=w.image[0]&&w.image[0].isDataTexture,Dt=[];for(let nt=0;nt<6;nt++)!Nt&&!yt?Dt[nt]=x(w.image[nt],!0,s.maxCubemapSize):Dt[nt]=yt?w.image[nt].image:w.image[nt],Dt[nt]=_t(w,Dt[nt]);const jt=Dt[0],Ht=r.convert(w.format,w.colorSpace),T=r.convert(w.type),j=v(w.internalFormat,Ht,T,w.colorSpace),S=w.isVideoTexture!==!0,$=rt.__version===void 0||at===!0,et=dt.dataReady;let ut=R(w,jt);gt(n.TEXTURE_CUBE_MAP,w);let it;if(Nt){S&&$&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,j,jt.width,jt.height);for(let nt=0;nt<6;nt++){it=Dt[nt].mipmaps;for(let L=0;L<it.length;L++){const k=it[L];w.format!==$n?Ht!==null?S?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L,0,0,k.width,k.height,Ht,k.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L,j,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):S?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L,0,0,k.width,k.height,Ht,T,k.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L,j,k.width,k.height,0,Ht,T,k.data)}}}else{if(it=w.mipmaps,S&&$){it.length>0&&ut++;const nt=bt(Dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,j,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(yt){S?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Dt[nt].width,Dt[nt].height,Ht,T,Dt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,j,Dt[nt].width,Dt[nt].height,0,Ht,T,Dt[nt].data);for(let L=0;L<it.length;L++){const Y=it[L].image[nt].image;S?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L+1,0,0,Y.width,Y.height,Ht,T,Y.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L+1,j,Y.width,Y.height,0,Ht,T,Y.data)}}else{S?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,T,Dt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,j,Ht,T,Dt[nt]);for(let L=0;L<it.length;L++){const k=it[L];S?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L+1,0,0,Ht,T,k.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,L+1,j,Ht,T,k.image[nt])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),rt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ft(D,w,G,at,dt,rt){const xt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),Et=v(G.internalFormat,xt,mt,G.colorSpace),Nt=i.get(w),yt=i.get(G);if(yt.__renderTarget=w,!Nt.__hasExternalTextures){const Dt=Math.max(1,w.width>>rt),jt=Math.max(1,w.height>>rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,Et,Dt,jt,w.depth,0,xt,mt,null):e.texImage2D(dt,rt,Et,Dt,jt,0,xt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),V(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,dt,yt.__webglTexture,0,te(w)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,dt,yt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(D,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const at=w.depthTexture,dt=at&&at.isDepthTexture?at.type:null,rt=y(w.stencilBuffer,dt),xt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=te(w);V(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,rt,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,rt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,rt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,D)}else{const at=w.textures;for(let dt=0;dt<at.length;dt++){const rt=at[dt],xt=r.convert(rt.format,rt.colorSpace),mt=r.convert(rt.type),Et=v(rt.internalFormat,xt,mt,rt.colorSpace),Nt=te(w);G&&V(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Et,w.width,w.height):V(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Et,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=i.get(w.depthTexture);at.__renderTarget=w,(!at.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const dt=at.__webglTexture,rt=te(w);if(w.depthTexture.format===Nr)V(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(w.depthTexture.format===Fr)V(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Vt(D){const w=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const at=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){const dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=at}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const at=D.texture.mipmaps;at&&at.length>0?At(w.__webglFramebuffer[0],D):At(w.__webglFramebuffer,D)}else if(G){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=n.createRenderbuffer(),Rt(w.__webglDepthbuffer[at],D,!1);else{const dt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}else{const at=D.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Rt(w.__webglDepthbuffer,D,!1);else{const dt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(D,w,G){const at=i.get(D);w!==void 0&&ft(at.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Vt(D)}function F(D){const w=D.texture,G=i.get(D),at=i.get(w);D.addEventListener("dispose",A);const dt=D.textures,rt=D.isWebGLCubeRenderTarget===!0,xt=dt.length>1;if(xt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=w.version,a.memory.textures++),rt){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Et=0;Et<w.mipmaps.length;Et++)G.__webglFramebuffer[mt][Et]=n.createFramebuffer()}else G.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)G.__webglFramebuffer[mt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(xt)for(let mt=0,Et=dt.length;mt<Et;mt++){const Nt=i.get(dt[mt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&V(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<dt.length;mt++){const Et=dt[mt];G.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const Nt=r.convert(Et.format,Et.colorSpace),yt=r.convert(Et.type),Dt=v(Et.internalFormat,Nt,yt,Et.colorSpace,D.isXRRenderTarget===!0),jt=te(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Dt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),gt(n.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)ft(G.__webglFramebuffer[mt][Et],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et);else ft(G.__webglFramebuffer[mt],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let mt=0,Et=dt.length;mt<Et;mt++){const Nt=dt[mt],yt=i.get(Nt);let Dt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Dt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,yt.__webglTexture),gt(Dt,Nt),ft(G.__webglFramebuffer,D,Nt,n.COLOR_ATTACHMENT0+mt,Dt,0),m(Nt)&&p(Dt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,at.__webglTexture),gt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)ft(G.__webglFramebuffer[Et],D,w,n.COLOR_ATTACHMENT0,mt,Et);else ft(G.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,mt,0);m(w)&&p(mt),e.unbindTexture()}D.depthBuffer&&Vt(D)}function ae(D){const w=D.textures;for(let G=0,at=w.length;G<at;G++){const dt=w[G];if(m(dt)){const rt=M(D),xt=i.get(dt).__webglTexture;e.bindTexture(rt,xt),p(rt),e.unbindTexture()}}}const kt=[],Bt=[];function Lt(D){if(D.samples>0){if(V(D)===!1){const w=D.textures,G=D.width,at=D.height;let dt=n.COLOR_BUFFER_BIT;const rt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(D),mt=w.length>1;if(mt)for(let Nt=0;Nt<w.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);const Et=D.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Nt=0;Nt<w.length;Nt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Nt]);const yt=i.get(w[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,G,at,0,0,G,at,dt,n.NEAREST),c===!0&&(kt.length=0,Bt.length=0,kt.push(n.COLOR_ATTACHMENT0+Nt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(kt.push(rt),Bt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Nt=0;Nt<w.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Nt]);const yt=i.get(w[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function te(D){return Math.min(s.maxSamples,D.samples)}function V(D){const w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(D){const w=a.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function _t(D,w){const G=D.colorSpace,at=D.format,dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Js&&G!==wi&&(fe.getTransfer(G)===_e?(at!==$n||dt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Gt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=V}function Nv(n,t){function e(i,s=wi){let r;const a=fe.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===kd)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Yr)return n.HALF_FLOAT;if(i===Vd)return n.ALPHA;if(i===Gd)return n.RGB;if(i===$n)return n.RGBA;if(i===Nr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===Wd)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===jd)return n.RG;if(i===Qc)return n.RG_INTEGER;if(i===tu)return n.RGBA_INTEGER;if(i===Vo||i===Go||i===Wo||i===jo)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Xl||i===$l||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Kl||i===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Kl)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ql)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===fc||i===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mc||i===gc||i===_c||i===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new rf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ni({vertexShader:Fv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Qr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kv extends fs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Bv,p={},M=e.getContextAttributes();let v=null,y=null;const R=[],_=[],A=new Jt;let C=null;const b=new Wn;b.viewport=new Le;const E=new Wn;E.viewport=new Le;const I=[b,E],U=new s0;let O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let K=R[Q];return K===void 0&&(K=new el,R[Q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Q){let K=R[Q];return K===void 0&&(K=new el,R[Q]=K),K.getGripSpace()},this.getHand=function(Q){let K=R[Q];return K===void 0&&(K=new el,R[Q]=K),K.getHandSpace()};function B(Q){const K=_.indexOf(Q.inputSource);if(K===-1)return;const ft=R[K];ft!==void 0&&(ft.update(Q.inputSource,Q.frame,l||a),ft.dispatchEvent({type:Q.type,data:Q.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let Q=0;Q<R.length;Q++){const K=_[Q];K!==null&&(_[Q]=null,R[Q].disconnect(K))}O=null,W=null,m.reset();for(const Q in p)delete p[Q];t.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Rt=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?Fr:Nr,Rt=M.stencil?Ur:cs);const Vt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new us(f.textureWidth,f.textureHeight,{format:$n,type:ti,depthTexture:new sf(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new us(d.framebufferWidth,d.framebufferHeight,{format:$n,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Q){for(let K=0;K<Q.removed.length;K++){const ft=Q.removed[K],Rt=_.indexOf(ft);Rt>=0&&(_[Rt]=null,R[Rt].disconnect(ft))}for(let K=0;K<Q.added.length;K++){const ft=Q.added[K];let Rt=_.indexOf(ft);if(Rt===-1){for(let Vt=0;Vt<R.length;Vt++)if(Vt>=_.length){_.push(ft),Rt=Vt;break}else if(_[Vt]===null){_[Vt]=ft,Rt=Vt;break}if(Rt===-1)break}const At=R[Rt];At&&At.connect(ft)}}const z=new q,tt=new q;function ct(Q,K,ft){z.setFromMatrixPosition(K.matrixWorld),tt.setFromMatrixPosition(ft.matrixWorld);const Rt=z.distanceTo(tt),At=K.projectionMatrix.elements,Vt=ft.projectionMatrix.elements,Gt=At[14]/(At[10]-1),F=At[14]/(At[10]+1),ae=(At[9]+1)/At[5],kt=(At[9]-1)/At[5],Bt=(At[8]-1)/At[0],Lt=(Vt[8]+1)/Vt[0],te=Gt*Bt,V=Gt*Lt,ht=Rt/(-Bt+Lt),_t=ht*-Bt;if(K.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(_t),Q.translateZ(ht),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),At[10]===-1)Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const bt=Gt+ht,D=F+ht,w=te-_t,G=V+(Rt-_t),at=ae*F/D*bt,dt=kt*F/D*bt;Q.projectionMatrix.makePerspective(w,G,at,dt,bt,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function st(Q,K){K===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(K.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let K=Q.near,ft=Q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),U.near=E.near=b.near=K,U.far=E.far=b.far=ft,(O!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,W=U.far),U.layers.mask=Q.layers.mask|6,b.layers.mask=U.layers.mask&3,E.layers.mask=U.layers.mask&5;const Rt=Q.parent,At=U.cameras;st(U,Rt);for(let Vt=0;Vt<At.length;Vt++)st(At[Vt],Rt);At.length===2?ct(U,b,E):U.projectionMatrix.copy(b.projectionMatrix),gt(Q,U,Rt)};function gt(Q,K,ft){ft===null?Q.matrix.copy(K.matrixWorld):(Q.matrix.copy(ft.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(K.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Or*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Q){return p[Q]};let vt=null;function Mt(Q,K){if(u=K.getViewerPose(l||a),g=K,u!==null){const ft=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Rt=!1;ft.length!==U.cameras.length&&(U.cameras.length=0,Rt=!0);for(let F=0;F<ft.length;F++){const ae=ft[F];let kt=null;if(d!==null)kt=d.getViewport(ae);else{const Lt=h.getViewSubImage(f,ae);kt=Lt.viewport,F===0&&(t.setRenderTargetTextures(y,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(y))}let Bt=I[F];Bt===void 0&&(Bt=new Wn,Bt.layers.enable(F),Bt.viewport=new Le,I[F]=Bt),Bt.matrix.fromArray(ae.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ae.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(kt.x,kt.y,kt.width,kt.height),F===0&&(U.matrix.copy(Bt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Rt===!0&&U.cameras.push(Bt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const F=h.getDepthInformation(ft[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let F=0;F<ft.length;F++){const ae=ft[F].camera;if(ae){let kt=p[ae];kt||(kt=new rf,p[ae]=kt);const Bt=h.getCameraImage(ae);kt.sourceTexture=Bt}}}}for(let ft=0;ft<R.length;ft++){const Rt=_[ft],At=R[ft];Rt!==null&&At!==void 0&&At.update(Rt,K,l||a)}vt&&vt(Q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const wt=new af;wt.setAnimationLoop(Mt),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}}const $i=new ei,zv=new Ee;function Hv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler($i)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const y=v.program;i.uniformBlockBinding(M,y)}function l(M,v){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));const R=v.program;i.updateUBOMapping(M,R);const _=t.render.frame;r[M.id]!==_&&(f(M),r[M.id]=_)}function u(M){const v=h();M.__bindingPointIndex=v;const y=n.createBuffer(),R=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],y=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,A=y.length;_<A;_++){const C=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,E=C.length;b<E;b++){const I=C[b];if(d(I,_,b,R)===!0){const U=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let W=0;for(let B=0;B<O.length;B++){const N=O[B],H=x(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+W,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,v,y,R){const _=M.value,A=v+"_"+y;if(R[A]===void 0)return typeof _=="number"||typeof _=="boolean"?R[A]=_:R[A]=_.clone(),!0;{const C=R[A];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return R[A]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function g(M){const v=M.uniforms;let y=0;const R=16;for(let A=0,C=v.length;A<C;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,I=b.length;E<I;E++){const U=b[E],O=Array.isArray(U.value)?U.value:[U.value];for(let W=0,B=O.length;W<B;W++){const N=O[W],H=x(N),z=y%R,tt=z%H.boundary,ct=z+tt;y+=tt,ct!==0&&R-ct<H.storage&&(y+=R-ct),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=H.storage}}}const _=y%R;return _>0&&(y+=R-_),M.__size=y,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class df{constructor(t={}){const{canvas:e=Mg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=Fn;let _=0,A=0,C=null,b=-1,E=null;const I=new Le,U=new Le;let O=null;const W=new ee(0);let B=0,N=e.width,H=e.height,z=1,tt=null,ct=null;const st=new Le(0,0,N,H),gt=new Le(0,0,N,H);let vt=!1;const Mt=new su;let wt=!1,Q=!1;const K=new Ee,ft=new q,Rt=new Le,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Gt(){return C===null?z:1}let F=i;function ae(P,Z){return e.getContext(P,Z)}try{const P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",it,!1),F===null){const Z="webgl2";if(F=ae(Z,P),F===null)throw ae(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let kt,Bt,Lt,te,V,ht,_t,bt,D,w,G,at,dt,rt,xt,mt,Et,Nt,yt,Dt,jt,Ht,T,j;function S(){kt=new Q_(F),kt.init(),Ht=new Nv(F,kt),Bt=new X_(F,kt,t,Ht),Lt=new Iv(F,kt),Bt.reversedDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),te=new nx(F),V=new Mv,ht=new Uv(F,kt,Lt,V,Bt,Ht,te),_t=new q_(y),bt=new J_(y),D=new l0(F),T=new W_(F,D),w=new tx(F,D,te,T),G=new sx(F,w,D,te),yt=new ix(F,Bt,ht),mt=new $_(V),at=new vv(y,_t,bt,kt,Bt,T,mt),dt=new Hv(y,V),rt=new Sv,xt=new Rv(kt),Nt=new G_(y,_t,bt,Lt,G,d,c),Et=new Dv(y,G,Bt),j=new Vv(F,te,Bt,Lt),Dt=new j_(F,kt,te),jt=new ex(F,kt,te),te.programs=at.programs,y.capabilities=Bt,y.extensions=kt,y.properties=V,y.renderLists=rt,y.shadowMap=Et,y.state=Lt,y.info=te}S();const $=new kv(y,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(N,H,!1))},this.getSize=function(P){return P.set(N,H)},this.setSize=function(P,Z,ot=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,H=Z,e.width=Math.floor(P*z),e.height=Math.floor(Z*z),ot===!0&&(e.style.width=P+"px",e.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(N*z,H*z).floor()},this.setDrawingBufferSize=function(P,Z,ot){N=P,H=Z,z=ot,e.width=Math.floor(P*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(st)},this.setViewport=function(P,Z,ot,lt){P.isVector4?st.set(P.x,P.y,P.z,P.w):st.set(P,Z,ot,lt),Lt.viewport(I.copy(st).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,Z,ot,lt){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,Z,ot,lt),Lt.scissor(U.copy(gt).multiplyScalar(z).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(P){Lt.setScissorTest(vt=P)},this.setOpaqueSort=function(P){tt=P},this.setTransparentSort=function(P){ct=P},this.getClearColor=function(P){return P.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,ot=!0){let lt=0;if(P){let J=!1;if(C!==null){const St=C.texture.format;J=St===tu||St===Qc||St===Jc}if(J){const St=C.texture.type,It=St===ti||St===cs||St===Ir||St===Ur||St===Kc||St===Zc,zt=Nt.getClearColor(),Ot=Nt.getClearAlpha(),qt=zt.r,Zt=zt.g,Wt=zt.b;It?(g[0]=qt,g[1]=Zt,g[2]=Wt,g[3]=Ot,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=qt,x[1]=Zt,x[2]=Wt,x[3]=Ot,F.clearBufferiv(F.COLOR,0,x))}else lt|=F.COLOR_BUFFER_BIT}Z&&(lt|=F.DEPTH_BUFFER_BIT),ot&&(lt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Nt.dispose(),rt.dispose(),xt.dispose(),V.dispose(),_t.dispose(),bt.dispose(),G.dispose(),T.dispose(),j.dispose(),at.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ft),$.removeEventListener("sessionend",le),Ut.stop()};function et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const P=te.autoReset,Z=Et.enabled,ot=Et.autoUpdate,lt=Et.needsUpdate,J=Et.type;S(),te.autoReset=P,Et.enabled=Z,Et.autoUpdate=ot,Et.needsUpdate=lt,Et.type=J}function it(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function nt(P){const Z=P.target;Z.removeEventListener("dispose",nt),L(Z)}function L(P){k(P),V.remove(P)}function k(P){const Z=V.get(P).programs;Z!==void 0&&(Z.forEach(function(ot){at.releaseProgram(ot)}),P.isShaderMaterial&&at.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,ot,lt,J,St){Z===null&&(Z=At);const It=J.isMesh&&J.matrixWorld.determinant()<0,zt=rp(P,Z,ot,lt,J);Lt.setMaterial(lt,It);let Ot=ot.index,qt=1;if(lt.wireframe===!0){if(Ot=w.getWireframeAttribute(ot),Ot===void 0)return;qt=2}const Zt=ot.drawRange,Wt=ot.attributes.position;let ce=Zt.start*qt,ge=(Zt.start+Zt.count)*qt;St!==null&&(ce=Math.max(ce,St.start*qt),ge=Math.min(ge,(St.start+St.count)*qt)),Ot!==null?(ce=Math.max(ce,0),ge=Math.min(ge,Ot.count)):Wt!=null&&(ce=Math.max(ce,0),ge=Math.min(ge,Wt.count));const Pe=ge-ce;if(Pe<0||Pe===1/0)return;T.setup(J,lt,zt,ot,Ot);let be,ve=Dt;if(Ot!==null&&(be=D.get(Ot),ve=jt,ve.setIndex(be)),J.isMesh)lt.wireframe===!0?(Lt.setLineWidth(lt.wireframeLinewidth*Gt()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(J.isLine){let Xt=lt.linewidth;Xt===void 0&&(Xt=1),Lt.setLineWidth(Xt*Gt()),J.isLineSegments?ve.setMode(F.LINES):J.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else J.isPoints?ve.setMode(F.POINTS):J.isSprite&&ve.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Xt=J._multiDrawStarts,Te=J._multiDrawCounts,de=J._multiDrawCount,En=Ot?D.get(Ot).bytesPerElement:1,ms=V.get(lt).currentProgram.getUniforms();for(let Tn=0;Tn<de;Tn++)ms.setValue(F,"_gl_DrawID",Tn),ve.render(Xt[Tn]/En,Te[Tn])}else if(J.isInstancedMesh)ve.renderInstances(ce,Pe,J.count);else if(ot.isInstancedBufferGeometry){const Xt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Te=Math.min(ot.instanceCount,Xt);ve.renderInstances(ce,Pe,Te)}else ve.render(ce,Pe)};function Y(P,Z,ot){P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=Sn,P.needsUpdate=!0,cn(P,Z,ot),P.side=Oi,P.needsUpdate=!0,cn(P,Z,ot),P.side=tn):cn(P,Z,ot)}this.compile=function(P,Z,ot=null){ot===null&&(ot=P),p=xt.get(ot),p.init(Z),v.push(p),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),P!==ot&&P.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const lt=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const St=J.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){const zt=St[It];Y(zt,ot,J),lt.add(zt)}else Y(St,ot,J),lt.add(St)}),p=v.pop(),lt},this.compileAsync=function(P,Z,ot=null){const lt=this.compile(P,Z,ot);return new Promise(J=>{function St(){if(lt.forEach(function(It){V.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){J(P);return}setTimeout(St,10)}kt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let pt=null;function Ct(P){pt&&pt(P)}function Ft(){Ut.stop()}function le(){Ut.start()}const Ut=new af;Ut.setAnimationLoop(Ct),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(P){pt=P,$.setAnimationLoop(P),P===null?Ut.stop():Ut.start()},$.addEventListener("sessionstart",Ft),$.addEventListener("sessionend",le),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(Z),Z=$.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,Z,C),p=xt.get(P,v.length),p.init(Z),v.push(p),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Mt.setFromProjectionMatrix(K,Qn,Z.reversedDepth),Q=this.localClippingEnabled,wt=mt.init(this.clippingPlanes,Q),m=rt.get(P,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){const St=y.xr.getDepthSensingMesh();St!==null&&$t(St,Z,-1/0,y.sortObjects)}$t(P,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(tt,ct),Vt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Vt&&Nt.addToRenderList(m,P),this.info.render.frame++,wt===!0&&mt.beginShadows();const ot=p.state.shadowsArray;Et.render(ot,P,Z),wt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){const St=Z.cameras;if(J.length>0)for(let It=0,zt=St.length;It<zt;It++){const Ot=St[It];Ce(lt,J,P,Ot)}Vt&&Nt.render(P);for(let It=0,zt=St.length;It<zt;It++){const Ot=St[It];pe(m,P,Ot,Ot.viewport)}}else J.length>0&&Ce(lt,J,P,Z),Vt&&Nt.render(P),pe(m,P,Z);C!==null&&A===0&&(ht.updateMultisampleRenderTarget(C),ht.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,Z),T.resetDefaultState(),b=-1,E=null,v.pop(),v.length>0?(p=v[v.length-1],wt===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function $t(P,Z,ot,lt){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)ot=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Mt.intersectsSprite(P)){lt&&Rt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);const It=G.update(P),zt=P.material;zt.visible&&m.push(P,It,zt,ot,Rt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Mt.intersectsObject(P))){const It=G.update(P),zt=P.material;if(lt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Rt.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Rt.copy(It.boundingSphere.center)),Rt.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(zt)){const Ot=It.groups;for(let qt=0,Zt=Ot.length;qt<Zt;qt++){const Wt=Ot[qt],ce=zt[Wt.materialIndex];ce&&ce.visible&&m.push(P,It,ce,ot,Rt.z,Wt)}}else zt.visible&&m.push(P,It,zt,ot,Rt.z,null)}}const St=P.children;for(let It=0,zt=St.length;It<zt;It++)$t(St[It],Z,ot,lt)}function pe(P,Z,ot,lt){const J=P.opaque,St=P.transmissive,It=P.transparent;p.setupLightsView(ot),wt===!0&&mt.setGlobalState(y.clippingPlanes,ot),lt&&Lt.viewport(I.copy(lt)),J.length>0&&Ln(J,Z,ot),St.length>0&&Ln(St,Z,ot),It.length>0&&Ln(It,Z,ot),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Ce(P,Z,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new us(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Yr:ti,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const St=p.state.transmissionRenderTarget[lt.id],It=lt.viewport||I;St.setSize(It.z*y.transmissionResolutionScale,It.w*y.transmissionResolutionScale);const zt=y.getRenderTarget(),Ot=y.getActiveCubeFace(),qt=y.getActiveMipmapLevel();y.setRenderTarget(St),y.getClearColor(W),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Vt&&Nt.render(ot);const Zt=y.toneMapping;y.toneMapping=Ii;const Wt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),wt===!0&&mt.setGlobalState(y.clippingPlanes,lt),Ln(P,ot,lt),ht.updateMultisampleRenderTarget(St),ht.updateRenderTargetMipmap(St),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ge=0,Pe=Z.length;ge<Pe;ge++){const be=Z[ge],ve=be.object,Xt=be.geometry,Te=be.material,de=be.group;if(Te.side===tn&&ve.layers.test(lt.layers)){const En=Te.side;Te.side=Sn,Te.needsUpdate=!0,ln(ve,ot,lt,Xt,Te,de),Te.side=En,Te.needsUpdate=!0,ce=!0}}ce===!0&&(ht.updateMultisampleRenderTarget(St),ht.updateRenderTargetMipmap(St))}y.setRenderTarget(zt,Ot,qt),y.setClearColor(W,B),Wt!==void 0&&(lt.viewport=Wt),y.toneMapping=Zt}function Ln(P,Z,ot){const lt=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,St=P.length;J<St;J++){const It=P[J],zt=It.object,Ot=It.geometry,qt=It.group;let Zt=It.material;Zt.allowOverride===!0&&lt!==null&&(Zt=lt),zt.layers.test(ot.layers)&&ln(zt,Z,ot,Ot,Zt,qt)}}function ln(P,Z,ot,lt,J,St){P.onBeforeRender(y,Z,ot,lt,J,St),P.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(y,Z,ot,lt,P,St),J.transparent===!0&&J.side===tn&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,y.renderBufferDirect(ot,Z,lt,J,P,St),J.side=Oi,J.needsUpdate=!0,y.renderBufferDirect(ot,Z,lt,J,P,St),J.side=tn):y.renderBufferDirect(ot,Z,lt,J,P,St),P.onAfterRender(y,Z,ot,lt,J,St)}function cn(P,Z,ot){Z.isScene!==!0&&(Z=At);const lt=V.get(P),J=p.state.lights,St=p.state.shadowsArray,It=J.state.version,zt=at.getParameters(P,J.state,St,Z,ot),Ot=at.getProgramCacheKey(zt);let qt=lt.programs;lt.environment=P.isMeshStandardMaterial?Z.environment:null,lt.fog=Z.fog,lt.envMap=(P.isMeshStandardMaterial?bt:_t).get(P.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",nt),qt=new Map,lt.programs=qt);let Zt=qt.get(Ot);if(Zt!==void 0){if(lt.currentProgram===Zt&&lt.lightsStateVersion===It)return Tu(P,zt),Zt}else zt.uniforms=at.getUniforms(P),P.onBeforeCompile(zt,y),Zt=at.acquireProgram(zt,Ot),qt.set(Ot,Zt),lt.uniforms=zt.uniforms;const Wt=lt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Wt.clippingPlanes=mt.uniform),Tu(P,zt),lt.needsLights=ap(P),lt.lightsStateVersion=It,lt.needsLights&&(Wt.ambientLightColor.value=J.state.ambient,Wt.lightProbe.value=J.state.probe,Wt.directionalLights.value=J.state.directional,Wt.directionalLightShadows.value=J.state.directionalShadow,Wt.spotLights.value=J.state.spot,Wt.spotLightShadows.value=J.state.spotShadow,Wt.rectAreaLights.value=J.state.rectArea,Wt.ltc_1.value=J.state.rectAreaLTC1,Wt.ltc_2.value=J.state.rectAreaLTC2,Wt.pointLights.value=J.state.point,Wt.pointLightShadows.value=J.state.pointShadow,Wt.hemisphereLights.value=J.state.hemi,Wt.directionalShadowMap.value=J.state.directionalShadowMap,Wt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Wt.spotShadowMap.value=J.state.spotShadowMap,Wt.spotLightMatrix.value=J.state.spotLightMatrix,Wt.spotLightMap.value=J.state.spotLightMap,Wt.pointShadowMap.value=J.state.pointShadowMap,Wt.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=Zt,lt.uniformsList=null,Zt}function or(P){if(P.uniformsList===null){const Z=P.currentProgram.getUniforms();P.uniformsList=Xo.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function Tu(P,Z){const ot=V.get(P);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function rp(P,Z,ot,lt,J){Z.isScene!==!0&&(Z=At),ht.resetTextureUnits();const St=Z.fog,It=lt.isMeshStandardMaterial?Z.environment:null,zt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Js,Ot=(lt.isMeshStandardMaterial?bt:_t).get(lt.envMap||It),qt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Zt=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Wt=!!ot.morphAttributes.position,ce=!!ot.morphAttributes.normal,ge=!!ot.morphAttributes.color;let Pe=Ii;lt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=y.toneMapping);const be=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ve=be!==void 0?be.length:0,Xt=V.get(lt),Te=p.state.lights;if(wt===!0&&(Q===!0||P!==E)){const un=P===E&&lt.id===b;mt.setState(lt,P,un)}let de=!1;lt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Te.state.version||Xt.outputColorSpace!==zt||J.isBatchedMesh&&Xt.batching===!1||!J.isBatchedMesh&&Xt.batching===!0||J.isBatchedMesh&&Xt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Xt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Xt.instancing===!1||!J.isInstancedMesh&&Xt.instancing===!0||J.isSkinnedMesh&&Xt.skinning===!1||!J.isSkinnedMesh&&Xt.skinning===!0||J.isInstancedMesh&&Xt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Xt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Xt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Xt.instancingMorph===!1&&J.morphTexture!==null||Xt.envMap!==Ot||lt.fog===!0&&Xt.fog!==St||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==mt.numPlanes||Xt.numIntersection!==mt.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Wt||Xt.morphNormals!==ce||Xt.morphColors!==ge||Xt.toneMapping!==Pe||Xt.morphTargetsCount!==ve)&&(de=!0):(de=!0,Xt.__version=lt.version);let En=Xt.currentProgram;de===!0&&(En=cn(lt,Z,J));let ms=!1,Tn=!1,ar=!1;const we=En.getUniforms(),In=Xt.uniforms;if(Lt.useProgram(En.program)&&(ms=!0,Tn=!0,ar=!0),lt.id!==b&&(b=lt.id,Tn=!0),ms||E!==P){Lt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",P.projectionMatrix),we.setValue(F,"viewMatrix",P.matrixWorldInverse);const mn=we.map.cameraPosition;mn!==void 0&&mn.setValue(F,ft.setFromMatrixPosition(P.matrixWorld)),Bt.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&we.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Tn=!0,ar=!0)}if(J.isSkinnedMesh){we.setOptional(F,J,"bindMatrix"),we.setOptional(F,J,"bindMatrixInverse");const un=J.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),we.setValue(F,"boneTexture",un.boneTexture,ht))}J.isBatchedMesh&&(we.setOptional(F,J,"batchingTexture"),we.setValue(F,"batchingTexture",J._matricesTexture,ht),we.setOptional(F,J,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",J._indirectTexture,ht),we.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",J._colorsTexture,ht));const Un=ot.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&yt.update(J,ot,En),(Tn||Xt.receiveShadow!==J.receiveShadow)&&(Xt.receiveShadow=J.receiveShadow,we.setValue(F,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(In.envMap.value=Ot,In.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Z.environment!==null&&(In.envMapIntensity.value=Z.environmentIntensity),Tn&&(we.setValue(F,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&op(In,ar),St&&lt.fog===!0&&dt.refreshFogUniforms(In,St),dt.refreshMaterialUniforms(In,lt,z,H,p.state.transmissionRenderTarget[P.id]),Xo.upload(F,or(Xt),In,ht)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Xo.upload(F,or(Xt),In,ht),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&we.setValue(F,"center",J.center),we.setValue(F,"modelViewMatrix",J.modelViewMatrix),we.setValue(F,"normalMatrix",J.normalMatrix),we.setValue(F,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const un=lt.uniformsGroups;for(let mn=0,Ra=un.length;mn<Ra;mn++){const Hi=un[mn];j.update(Hi,En),j.bind(Hi,En)}}return En}function op(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function ap(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,Z,ot){const lt=V.get(P);lt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),V.get(P.texture).__webglTexture=Z,V.get(P.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){const ot=V.get(P);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};const lp=F.createFramebuffer();this.setRenderTarget=function(P,Z=0,ot=0){C=P,_=Z,A=ot;let lt=!0,J=null,St=!1,It=!1;if(P){const Ot=V.get(P);if(Ot.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(F.FRAMEBUFFER,null),lt=!1;else if(Ot.__webglFramebuffer===void 0)ht.setupRenderTarget(P);else if(Ot.__hasExternalTextures)ht.rebindTextures(P,V.get(P.texture).__webglTexture,V.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Wt=P.depthTexture;if(Ot.__boundDepthTexture!==Wt){if(Wt!==null&&V.has(Wt)&&(P.width!==Wt.image.width||P.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(P)}}const qt=P.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const Zt=V.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Zt[Z])?J=Zt[Z][ot]:J=Zt[Z],St=!0):P.samples>0&&ht.useMultisampledRTT(P)===!1?J=V.get(P).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[ot]:J=Zt,I.copy(P.viewport),U.copy(P.scissor),O=P.scissorTest}else I.copy(st).multiplyScalar(z).floor(),U.copy(gt).multiplyScalar(z).floor(),O=vt;if(ot!==0&&(J=lp),Lt.bindFramebuffer(F.FRAMEBUFFER,J)&&lt&&Lt.drawBuffers(P,J),Lt.viewport(I),Lt.scissor(U),Lt.setScissorTest(O),St){const Ot=V.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,ot)}else if(It){const Ot=Z;for(let qt=0;qt<P.textures.length;qt++){const Zt=V.get(P.textures[qt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+qt,Zt.__webglTexture,ot,Ot)}}else if(P!==null&&ot!==0){const Ot=V.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,ot)}b=-1},this.readRenderTargetPixels=function(P,Z,ot,lt,J,St,It,zt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=V.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot){Lt.bindFramebuffer(F.FRAMEBUFFER,Ot);try{const qt=P.textures[zt],Zt=qt.format,Wt=qt.type;if(!Bt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-lt&&ot>=0&&ot<=P.height-J&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+zt),F.readPixels(Z,ot,lt,J,Ht.convert(Zt),Ht.convert(Wt),St))}finally{const qt=C!==null?V.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,Z,ot,lt,J,St,It,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=V.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot)if(Z>=0&&Z<=P.width-lt&&ot>=0&&ot<=P.height-J){Lt.bindFramebuffer(F.FRAMEBUFFER,Ot);const qt=P.textures[zt],Zt=qt.format,Wt=qt.type;if(!Bt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+zt),F.readPixels(Z,ot,lt,J,Ht.convert(Zt),Ht.convert(Wt),0);const ge=C!==null?V.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,ge);const Pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yg(F,Pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.deleteBuffer(ce),F.deleteSync(Pe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,ot=0){const lt=Math.pow(2,-ot),J=Math.floor(P.image.width*lt),St=Math.floor(P.image.height*lt),It=Z!==null?Z.x:0,zt=Z!==null?Z.y:0;ht.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,ot,0,0,It,zt,J,St),Lt.unbindTexture()};const cp=F.createFramebuffer(),up=F.createFramebuffer();this.copyTextureToTexture=function(P,Z,ot=null,lt=null,J=0,St=null){St===null&&(J!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=J,J=0):St=0);let It,zt,Ot,qt,Zt,Wt,ce,ge,Pe;const be=P.isCompressedTexture?P.mipmaps[St]:P.image;if(ot!==null)It=ot.max.x-ot.min.x,zt=ot.max.y-ot.min.y,Ot=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,Zt=ot.min.y,Wt=ot.isBox3?ot.min.z:0;else{const Un=Math.pow(2,-J);It=Math.floor(be.width*Un),zt=Math.floor(be.height*Un),P.isDataArrayTexture?Ot=be.depth:P.isData3DTexture?Ot=Math.floor(be.depth*Un):Ot=1,qt=0,Zt=0,Wt=0}lt!==null?(ce=lt.x,ge=lt.y,Pe=lt.z):(ce=0,ge=0,Pe=0);const ve=Ht.convert(Z.format),Xt=Ht.convert(Z.type);let Te;Z.isData3DTexture?(ht.setTexture3D(Z,0),Te=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ht.setTexture2DArray(Z,0),Te=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(Z,0),Te=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const de=F.getParameter(F.UNPACK_ROW_LENGTH),En=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ms=F.getParameter(F.UNPACK_SKIP_PIXELS),Tn=F.getParameter(F.UNPACK_SKIP_ROWS),ar=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Wt);const we=P.isDataArrayTexture||P.isData3DTexture,In=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){const Un=V.get(P),un=V.get(Z),mn=V.get(Un.__renderTarget),Ra=V.get(un.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ra.__webglFramebuffer);for(let Hi=0;Hi<Ot;Hi++)we&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(P).__webglTexture,J,Wt+Hi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(Z).__webglTexture,St,Pe+Hi)),F.blitFramebuffer(qt,Zt,It,zt,ce,ge,It,zt,F.DEPTH_BUFFER_BIT,F.NEAREST);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||V.has(P)){const Un=V.get(P),un=V.get(Z);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,cp),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,up);for(let mn=0;mn<Ot;mn++)we?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Un.__webglTexture,J,Wt+mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Un.__webglTexture,J),In?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,un.__webglTexture,St,Pe+mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,un.__webglTexture,St),J!==0?F.blitFramebuffer(qt,Zt,It,zt,ce,ge,It,zt,F.COLOR_BUFFER_BIT,F.NEAREST):In?F.copyTexSubImage3D(Te,St,ce,ge,Pe+mn,qt,Zt,It,zt):F.copyTexSubImage2D(Te,St,ce,ge,qt,Zt,It,zt);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else In?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Te,St,ce,ge,Pe,It,zt,Ot,ve,Xt,be.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,St,ce,ge,Pe,It,zt,Ot,ve,be.data):F.texSubImage3D(Te,St,ce,ge,Pe,It,zt,Ot,ve,Xt,be):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,St,ce,ge,It,zt,ve,Xt,be.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,St,ce,ge,be.width,be.height,ve,be.data):F.texSubImage2D(F.TEXTURE_2D,St,ce,ge,It,zt,ve,Xt,be);F.pixelStorei(F.UNPACK_ROW_LENGTH,de),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,En),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ms),F.pixelStorei(F.UNPACK_SKIP_ROWS,Tn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ar),St===0&&Z.generateMipmaps&&F.generateMipmap(Te),Lt.unbindTexture()},this.initRenderTarget=function(P){V.get(P).__webglFramebuffer===void 0&&ht.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ht.setTextureCube(P,0):P.isData3DTexture?ht.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ht.setTexture2DArray(P,0):ht.setTexture2D(P,0),Lt.unbindTexture()},this.resetState=function(){_=0,A=0,C=null,Lt.reset(),T.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Vh={type:"change"},uu={type:"start"},ff={type:"end"},Lo=new Zr,Gh=new Ti,Gv=Math.cos(70*ra.DEG2RAD),He=new q,gn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ml=1e-6;class pf extends o0{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:Fs.ROTATE,TWO:Fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Bi,this._lastTargetPosition=new q,this._quat=new Bi().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gh,this._sphericalDelta=new gh,this._scale=1,this._panOffset=new q,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new q,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jv.bind(this),this._onPointerDown=Wv.bind(this),this._onPointerUp=Xv.bind(this),this._onContextMenu=Qv.bind(this),this._onMouseWheel=Yv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=Zv.bind(this),this._onTouchMove=Jv.bind(this),this._onMouseDown=$v.bind(this),this._onMouseMove=qv.bind(this),this._interceptControlDown=tM.bind(this),this._interceptControlUp=eM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vh),this.update(),this.state=xe.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=gn:i>Math.PI&&(i-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=He.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Lo.origin.copy(this.object.position),Lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lo.direction))<Gv?this.object.lookAt(this.target):(Gh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lo.intersectPlane(Gh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ml||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ml||this._lastTargetPosition.distanceToSquared(this.target)>ml?(this.dispatchEvent(Vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Wv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function jv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Xv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ff),this.state=xe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $v(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xe.DOLLY;break;case zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}break;case zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(uu)}function qv(n){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Yv(n){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(n.preventDefault(),this.dispatchEvent(uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ff))}function Kv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Zv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xe.TOUCH_ROTATE;break;case Fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xe.TOUCH_DOLLY_PAN;break;case Fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(uu)}function Jv(n){switch(this._trackPointer(n),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xe.NONE}}function Qv(n){this.enabled!==!1&&n.preventDefault()}function tM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nM(n,t){const e=new df({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),n.append(e.domElement);const i=new vc,s=new zr(-2,2,1.5,-1.5,.01,50),r=new pf(s,e.domElement);s.position.set(.5,1.65,8),r.enablePan=!1,r.minPolarAngle=.72,r.maxPolarAngle=1.81,r.minAzimuthAngle=-.84,r.maxAzimuthAngle=.84,r.minZoom=.84,r.maxZoom=2.2,r.update(),r.saveState();const a=()=>e.render(i,s);r.addEventListener("change",a);const o=new ResizeObserver(()=>{const v=n.clientWidth,y=n.clientHeight;if(!v||!y)return;const R=Math.max(3.03/v,2.75/y)/2;Object.assign(s,{left:-R*v,right:R*v,top:R*y,bottom:-R*y}),s.updateProjectionMatrix(),e.setSize(v,y),a()});o.observe(n),i.add(new yc(16775669,12820380,1.36));for(const[v,y,R,_]of[[-3,5,4,2.3],[4,2,3,.8],[1,4,-3,1.75]]){const A=new Sc(16775406,_);A.position.set(v,y,R),i.add(A)}const c=new al({color:16775398,roughness:.33,clearcoat:.44,clearcoatRoughness:.18,side:tn}),l=new Gs({color:15254160,roughness:.54,side:tn}),u=new Os;i.add(u);const h=new al({color:16777215,vertexColors:!0,clearcoat:.26,clearcoatRoughness:.32,roughness:.57,side:tn}),f=new al({color:11534360,clearcoat:.78,roughness:.21}),d=new va(.053,20,14),g=new Gs({color:5302233,metalness:.18,roughness:.4}),x=new ou(.062,.122,24),m=new Qr(1,1,192,56);m.setAttribute("color",new on(new Float32Array(m.attributes.position.count*3),3));const p=new Ue(m,h);i.add(p);function M(v,y,R,_){u.clear();const A=v.tooth,C=t.toothShape(A),b=2.03*C.w,E=[10767189,13923708,15570577,15769758,13002092].map(N=>new ee(N)),I=y?[...Qt(v,1)].reverse():Qt(v,0),U=I.map(N=>N.pd==null?0:ra.clamp((N.al-N.pd)*.09,-.35,1.08)),O=y?1:-1;for(let N=-1;N<=1;N++){const H=new Ue(C.crown,c);H.rotation.x=-Math.PI/2,H.scale.y=O,H.position.set(N*b,-.024*Math.abs(N),-.075*Math.abs(N));const z=new Ue(C.root,l);H.add(z),u.add(H)}const W=N=>N*N*(3-2*N);function B(N,H){const z=Math.round(N/b),tt=(N/b-z)*2,ct=Math.abs(tt),st=W(Math.min(1,ct/.65)),gt=z===0?ra.lerp(U[1],U[tt<0?0:2],st)*(1-W(Math.max(0,(ct-.65)/.35))):0,vt=-.065+.25*Math.pow(ct,2.4)-gt,Mt=C.h*(.83-.39*ct**4)-.045*Math.abs(z)-.072*gt,wt=Math.sin(Math.min(1,H/.22)*Math.PI),Q=W(Math.max(0,(H-.12)/.88)),K=vt+.06*wt-(1.86+vt)*Q,ft=Mt+(.22+.2*ct**4)*(1-Math.exp(-H*15))+.064*wt+.105*Math.sin(Q*3.4)-.36*Q*Q;return[N,K,ft]}for(let N=0;N<=56;N++)for(let H=0;H<=192;H++){const z=(H/192-.5)*3.7*b,tt=N/56,ct=N*193+H,st=B(z,tt),gt=Math.min(3.999,tt<.12?tt/.12*3:3+(tt-.12)/.88),vt=E[Math.floor(gt)].clone().lerp(E[Math.floor(gt)+1],gt%1);vt.multiplyScalar(1+.022*Math.sin(73*H+21*N)),m.attributes.position.setXYZ(ct,...st),m.attributes.color.setXYZ(ct,vt.r,vt.g,vt.b)}m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),h.transparent=_,h.opacity=_?.36:1,h.depthWrite=!_,h.needsUpdate=!0,I.forEach((N,H)=>{const z=(H-1)*.65*C.w,[,tt,ct]=B(z,.07);if(N.bop){const st=new Ue(d,f);st.position.set(z,tt+.01,ct+.03),st.scale.set(.9,1.25,.8),u.add(st)}if(H===(y?2-R:R)){const st=new Ue(x,g);st.rotation.z=Math.PI,st.position.set(z,tt+.205,Math.max(ct+.07,C.h+.06)),u.add(st)}}),a()}return{set:M,reset:()=>r.reset(),dispose(){o.disconnect(),r.dispose();for(const v of[m,d,x,h,g,f,c,l])v.dispose();e.dispose(),e.domElement.remove()}}}const Me=n=>document.getElementById(n);function iM(){const n=[1,2,3,4].map($r);for(const[t,e]of[[16,[[4,5],[6,9,!0],[5,7],[3,4],[4,5],[3,4]]],[15,[[3,3],[2,2],[3,4],[3,3],[2,3],[3,3]]],[46,[[5,6],[4,5],[6,7,!0],[3,3],[3,4],[3,4]]]]){const i=n[Math.floor(t/10)-1].teeth[t%10-1];e.forEach(([s,r,a=!1],o)=>Object.assign(Qt(i,+(o>=3))[o%3],{pd:s,al:r,bop:a}))}return n}function mf(n,t,e=!1){const s=vd(n).flatMap(m=>m.teeth).filter(m=>!m.is_missing).filter(m=>Object.values(m.measurements).flat().some(p=>p.pd!=null&&p.al!=null));if(!s.length)return;const r=Me("patient");let a,o,c,l=!1,u,h;const f=s.reduce((m,p)=>m+Object.values(p.measurements).flat().filter(M=>M.pd!=null).length,0);r.innerHTML=`<div class="phead"><div><small>${e?"模擬案例 · 不寫入紀錄":"已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
 <div class="patientBody">
 <div class="patientImage">
 <div class="pModes"><button id="natural">立體牙齦</button><button id="cut">探診剖面</button></div>
 <div id="pScene"></div><div id="pSlice" hidden></div>
 <div class="pTools"><button id="transparent">透視牙根</button><button id="straight">回正</button><button id="playProbe" hidden>▶ 播放探診</button><small id="gesture">拖曳旋轉 · 雙指縮放</small></div>
 </div>
 <div class="patientDetails">
 <div class="pPick"><select aria-label="展示牙位" id="pTooth">${s.map(m=>'<option value="'+m.tooth+'">'+m.tooth+" 號牙</option>").join("")}</select><small>${e?"範例":"已測"} ${f} 個位點</small></div>
 <div id="pSites"></div>
 <div id="pReading"></div>
 </div></div>
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`,r.showModal(),Me("returnChart").onclick=()=>r.close(),r.onclose=()=>{h?.cancel(),u?.dispose(),r.replaceChildren()};try{t.toothShape&&(u=nM(Me("pScene"),t))}catch{}let d=!u;Me("natural").disabled=!u;function g(){h?.cancel(),Me("natural").setAttribute("aria-pressed",!d),Me("cut").setAttribute("aria-pressed",d),Me("pScene").hidden=Me("transparent").hidden=Me("straight").hidden=d,Me("pSlice").hidden=Me("playProbe").hidden=!d,Me("gesture").textContent=d?"探針由牙齦緣到探診底":"拖曳旋轉 · 雙指縮放",d?Me("pSlice").innerHTML=gm(Qt(a,o)[c]):u.set(a,o,c,l)}Me("playProbe").onclick=()=>{h?.cancel();const m=Me("probeMove");m&&(h=m.animate([{transform:"translateY(-"+m.dataset.distance+"px)"},{transform:"translateY(0)"}],{duration:2e3,easing:"ease-in-out",fill:"forwards"}))},Me("natural").onclick=()=>{d=!1,g()},Me("cut").onclick=()=>{d=!0,g()},Me("transparent").onclick=()=>{l=!l,Me("transparent").textContent=l?"顯示牙齦":"透視牙根",g()},Me("straight").onclick=()=>u.reset();function x(){const m=Qt(a,o)[c],p=m.al-m.pd,{quadrant:M}=a;Me("pSites").innerHTML="<div><small>PD / AL</small>"+pi(M,0).map(v=>"<small>"+On(0,v)+"</small>").join("")+"</div>"+[0,1].map(v=>"<div><b>"+he(v)+"</b>"+pi(M,v).map(y=>{const R=Qt(a,v)[y];return'<button data-pick="'+v+y+'" aria-pressed="'+(v===o&&c===y)+'" '+(R.pd==null||R.al==null?"disabled":"")+">"+(R.pd==null?"–":R.pd+" / "+(R.al??"–"))+"</button>"}).join("")+"</div>").join(""),Me("pSites").querySelectorAll("button").forEach(v=>v.onclick=()=>{[o,c]=[...v.dataset.pick].map(Number),x()}),Me("pReading").innerHTML=`<h3>${a.tooth} 號牙 · ${he(o)}${On(o,c)}</h3>
 <div><span>探診深度 PD</span><strong>${m.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${m.al} mm</strong></div>
 <div><span>探診出血</span><strong>${m.bop==null?"未記錄":m.bop?"有":"無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${m.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${p===0?"估計齦緣與交界齊平。":"估計齦緣朝牙"+(p>0?"根":"冠")+"方向 "+Math.abs(p)+" mm。"}</p>`,g()}Me("pTooth").onchange=()=>{a=s.find(M=>M.tooth===+Me("pTooth").value);const m=[...Qt(a,0),...Qt(a,1)],p=m.reduce((M,v,y)=>v.pd!=null&&v.al!=null&&(M<0||v.pd>m[M].pd)?y:M,-1);o=+(p>=3),c=p%3,x()},e&&(Me("pTooth").value="16"),Me("pTooth").onchange()}const sM=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],rM=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],gf=(n,t,e)=>n==null?"#a9c4d4":n>=e?"#ff855f":n>=t?"#ffce65":"#48e8cb";function Wh(n,t,e,i,s,r,a,o){const c=n.tooth,l=c%10,u=c<30,h=c<20||c>40,f=l>=6,d=l===4&&u,g=[0,u?18:14,15,17,17,17,21,20,19][l],x=[0,55,56,67,54,55,56,52,46][l],m=f?u?[[0,-2,1,11],[-7,-15,.93,8],[7,15,.85,7]]:[[-7,-14,.98,9],[7,14,.92,8]]:d?[[-3,-8,1,9],[3,8,.89,8]]:[[0,3,1,12]],M="M-14 0 C-16 7 -22 14 -20 24 "+(f?"Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24":l===3?"Q-6 34 0 37 Q5 36 20 24":l<3?"Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24":"Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24")+" C22 14 16 7 14 0 Q0 -5 -14 0Z",v=n.is_missing?"×":o?Cr(n).join("/"):"";let y="";if(i==="layers"&&s.bone&&(y+='<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>'),i!=="layers"||s.roots)for(const[A,C,b,E]of m){const I=-x*b,U=C<0?4:1,O=`M${A-E} 1 C${A-E} -20 ${C-E*.42} ${I+13} ${C+U-1.6} ${I+1.3} Q${C+U} ${I-2} ${C+U+1.6} ${I+1.3} C${C+E*.68} ${I+17} ${A+E} -20 ${A+E} 1Z`;y+='<path class="radix" d="'+O+'"/><path class="canal" d="M'+A+" 5 Q"+C+" -29 "+(C+U)+" "+(I+7)+'"/>'}(i!=="layers"||s.crowns)&&(y+='<path class="enamel" d="'+M+'"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>'),i==="layers"&&s.gums&&(y+='<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>');const R=[...n.measurements.buccal,...n.measurements.lingual];let _="";return!n.is_missing&&(i!=="layers"||s.findings)&&R.forEach((A,C)=>{if(A[e]==null&&!A.bop)return;const b=(C<3?C-1:4-C)*12;_+='<circle cx="'+b+'" cy="'+(C<3?17:4)+'" r="4.4" fill="'+gf(A[e],r,a)+'" stroke="'+(A.bop?"#ff435d":"#0c2233")+'" stroke-width="'+(A.bop?3:1)+'"/>'}),`<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${t?"hot":""} ${n.is_missing?"absent":""}" style="transform:scaleY(${u?1:-1})"><g transform="scale(${(h?-1:1)*g/20} 1)">${y}${_}</g>${v?'<text y="-14" transform="scale(1 '+(u?1:-1)+')" text-anchor="middle" font-size="'+(n.is_missing?35:13)+'" fill="#ffc6a5">'+v+"</text>":""}</svg>`}const oM=n=>n.is_missing||!Cr(n).length?"":'<em class="toothSigns">'+Cr(n).join("<br>")+"</em>";function aM(n,t){return n.addEventListener("click",e=>{const i=e.target.closest("[data-fdi]");i&&t(+i.dataset.fdi)}),function(i,s,r,a,o,c,l,u,h=4,f=6){const d=R=>i[Math.floor(R/10)-1].teeth[R%10-1],g=a?.n??r?.t.tooth??i[s-1].h.at(-1)?.n??s*10+1,x=a?.j??r?.j??i[s-1].h.at(-1)?.j??0,m=d(g),p=c==="dots"?"dots":c;n.dataset.kind=p;function M(R){return'<div class="panRow">'+R.map(_=>`<button class="panTooth ${g===_?"picked":""}" data-fdi="${_}" aria-label="${_} 號牙${d(_).is_missing?"，缺牙":""}">${Wh(d(_),g===_,o,c,l,h,f)}<span>${_}</span>${oM(d(_))}</button>`).join("")+"</div>"}const v=Math.floor(g/10),y=[m.measurements.buccal,m.measurements.lingual].map((R,_)=>'<div class="siteRow '+(x===_?"onSide":"")+'"><b>'+he(_)[0]+"</b>"+pi(v,_).map(A=>[R[A],A]).map(([A,C])=>`<span class="${A.bop?"bleeding":""} ${r&&!r.wait&&r.t.tooth===g&&r.j===_&&r.p===C?"nextSite":""}" style="color:${gf(A[o],h,f)}">${A.pd==null?"–":A.pd+" / "+(A.al??"–")}</span>`).join("")+"</div>").join("");n.innerHTML=`<div class="panHeader"><b>全口展開</b><span>${u?"2D 備用視圖 · ":""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${M(sM)}${M(rM)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${g}" aria-label="放大牙位 ${g}">${Wh(m,!0,o,c,l,h,f,!0)}</button><div class="readings"><div><b>${g} 號牙　${he(x)}</b><small>${m.is_missing?"缺牙":"PD / AL · mm"}</small></div><div class="siteRow"><i></i>${pi(v,0).map(R=>"<small>"+On(0,R)+"</small>").join("")}</div>${y}</div></div>`}}const _f=document.getElementById("replays");let vn,Ai=[];function lM(n,t=!1){if(!window.MediaRecorder){t&&n.getTracks().forEach(e=>e.stop());return}try{const e=new MediaRecorder(n),i=[],s={stream:n,owned:t,recorder:e,marks:new Map,start:performance.now(),end:0};e.ondataavailable=r=>{r.data.size&&i.push(r.data)},e.onstop=()=>{if(!Ai.includes(s)||!i.length)return;const r=s.url=URL.createObjectURL(new Blob(i,{type:e.mimeType})),a=s.audio=document.createElement("audio");a.src=r,a.controls=!0,a.preload="metadata";const o=document.createElement("div"),c=document.createElement("small");c.textContent="錄音 "+(Ai.indexOf(s)+1)+" · 點上方牙位可定位約略片段";const l=document.createElement("button");l.textContent="刪除",l.onclick=()=>{xf(s),Ai=Ai.filter(u=>u!==s),o.remove()},o.append(c,l,a),_f.append(o)},e.start(),Ai.push(s),vn=s}catch{t&&n.getTracks().forEach(e=>e.stop())}}function cM(n){if(!vn)return;let t=(performance.now()-vn.start)/1e3;for(const e of n)vn.marks.has(e)||vn.marks.set(e,{start:vn.end,end:t}),vn.marks.get(e).end=t;vn.end=t}function hu(){vn&&(vn.recorder.state!=="inactive"&&vn.recorder.stop(),vn.owned&&vn.stream.getTracks().forEach(n=>n.stop()),vn=null)}function xf(n){n.audio?.pause(),n.url&&URL.revokeObjectURL(n.url)}function uM(){hu(),Ai.forEach(xf),Ai=[],_f.replaceChildren()}function hM(n){const t=Ai.findLast(r=>r.audio&&r.marks.has(n));if(!t)return;const{start:e,end:i}=t.marks.get(n),s=document.createElement("audio");return s.src=t.url,s.controls=!0,s.preload="metadata",s.onloadedmetadata=()=>{s.currentTime=Math.max(0,e-1.5)},s.ontimeupdate=()=>{s.currentTime>i+.6&&!s.paused&&s.pause()},s}const vf={web:"瀏覽器語音",local:"離線語音",typed:"打字",tap:"點選",import:"匯入",undo:"復原",example:"範例"},dM=5e3,Mf=["pd","al","margin_mm","cej","bop","pus"],yf=["is_missing","is_implant",...Ze,"furcation_sites","skipped"],Sf=[...Ze.map(n=>n+"_scale"),"report"],fM=["exam_date","exam_stage"],bf=(n,t)=>JSON.stringify(n)===JSON.stringify(t);function gl(n,t,e){const i={},s={};for(const r of e){const[a,o]=[n[r]??null,t[r]??null];bf(a,o)||(i[r]=a,s[r]=o)}return Object.keys(s).length?{from:i,to:s}:null}function pM(n,t){const e=[],i=new Map(n.flatMap(a=>a.teeth).map(a=>[a.tooth,a])),s=t.flatMap(a=>a.teeth),r=gl(i.get(s[0].tooth),s[0],Sf);r&&e.push(r);for(const a of s){const o=i.get(a.tooth);if(o===a)continue;const c=gl(o,a,yf);c&&e.push({tooth:a.tooth,...c});for(const l of Pn)a.measurements[l].forEach((u,h)=>{const f=gl(o.measurements[l][h],u,Mf);f&&e.push({tooth:a.tooth,side:l,site:u.site,...f})})}return e}function Ef(n,t=dM){let e=n.reduce((s,r)=>s+r.changes.length,0),i=0;for(;e-i>t&&n.length>1;)i+=n.shift().changes.length;return i}const mM=n=>n===null||n===!1,_l=n=>Object.values(n.from).some(t=>!mM(t)),Io="空白",gM=n=>n>0?"退縮 "+n:n<0?"蓋過 "+-n:"齊平",jh=n=>n===null?"未記":String(n),Tc={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},Xh=n=>t=>t===null?"未註明":Yn(n,t).name,_M={pd:["PD",n=>n??Io],al:["AL",n=>n??Io],margin_mm:["牙齦邊緣",n=>n===null?Io:gM(n)],cej:["CEJ",n=>n?"看不到":Io],bop:["出血",n=>n===null?"未記":n?"有":"無"],pus:["溢膿",n=>n===null?"未記":n?"有":"無"],is_missing:["缺牙",n=>n?"是":"否"],is_implant:["植體",n=>n?"是":"否"],mobility:[Ne.mobility,jh],furcation:[Ne.furcation,jh],furcation_sites:["根叉入口",n=>n?Object.entries(n).map(([t,e])=>Tc[t]+" "+e).join("、"):"未記"],skipped:["留白",n=>n?n.map(t=>Tc[t]).join("、"):"無"],mobility_scale:["動搖度標準",Xh("mobility")],furcation_scale:["根叉標準",Xh("furcation")],report:["報法",n=>n==="pd"?"只報 PD":"報 PD、AL"],exam_date:["檢查日期",n=>n??"未記"],exam_stage:["術前或術後",n=>({before:"術前",after:"術後"})[n]??"未選"]};function xM({tooth:n,side:t,site:e}){return n?t?n+" "+he(Pn.indexOf(t))+qe[rs.indexOf(e)]:n+" 號牙":"整份"}const vM=n=>xM(n)+"　"+Object.keys(n.to).map(t=>{const[e,i]=_M[t];return e+" "+i(n.from[t])+" → "+i(n.to[t])}).join("，"),MM=n=>n.by.map(t=>vf[t]).join("加")+(n.written==="key"?"，按鍵寫入":""),Hr={pd:n=>Number.isInteger(n)&&n>=0&&n<=19,margin_mm:n=>Number.isInteger(n)&&Math.abs(n)<=38,cej:n=>n==="hidden",mobility:n=>[0,1,2,3,"D"].includes(n),furcation:n=>[0,1,2,3,4].includes(n),furcation_sites:n=>typeof n=="object"&&Object.entries(n).every(([t,e])=>Object.hasOwn(Tc,t)&&Hr.furcation(e)),skipped:n=>Array.isArray(n)&&n.every(t=>Pn.includes(t)),mobility_scale:n=>Object.hasOwn($s.mobility,n),furcation_scale:n=>Object.hasOwn($s.furcation,n),report:n=>["pair","pd"].includes(n),exam_date:du,exam_stage:n=>["before","after"].includes(n)};Hr.al=Hr.pd;for(const n of["bop","pus","is_missing","is_implant"])Hr[n]=t=>typeof t=="boolean";function du(n){if(typeof n!="string"||!/^\d{4}-\d\d-\d\d$/.test(n))return!1;const t=new Date(n+"T00:00:00Z");return!isNaN(t)&&t.toISOString().startsWith(n)}function yM(n){const t=n.side?Mf:n.tooth?yf:[...Sf,...fM],e=Object.keys(n.to);if(!((n.tooth===void 0||Number.isInteger(n.tooth)&&/^[1-4][1-8]$/.test(n.tooth))&&(n.side===void 0?n.site===void 0:n.tooth&&Pn.includes(n.side)&&rs.includes(n.site))&&e.length&&bf([...e].sort(),Object.keys(n.from).sort())&&e.every(l=>t.includes(l)&&[n.from[l],n.to[l]].every(u=>u===null||Hr[l](u)))))throw Error();const{tooth:s,side:r,site:a,from:o,to:c}=n;return JSON.parse(JSON.stringify({tooth:s,side:r,site:a,from:o,to:c}))}function Tf(n){try{return n.map(t=>{const e=new Date(t.at);if(!(!isNaN(e)&&t.by.length&&t.by.every(s=>Object.hasOwn(vf,s))&&[void 0,"key"].includes(t.written)))throw Error();return{at:e.toISOString(),by:[...t.by],...t.written&&{written:t.written},...Number.isInteger(t.sites)&&{sites:t.sites},changes:t.changes.map(yM)}})}catch{return null}}const wf="PerioVoice",$o=2,Ar={before:"術前",after:"術後"},fu=n=>Ar[n]??"未選術前術後",ca=()=>({date:null,stage:null});function mr(n=new Date){const t=e=>String(e).padStart(2,"0");return[n.getFullYear(),t(n.getMonth()+1),t(n.getDate())].join("-")}const SM=(n,t)=>{const e=n[0].teeth[0][t+"_scale"],{name:i,grades:s}=Yn(t,e);return{id:e,name:i,grades:Object.fromEntries(s)}},bM=(n,{exam:t=ca(),history:e=[],dropped:i=0}={},s=new Date)=>({format:wf,version:$o,exported_at:s.toISOString(),exam:{date:t.date,stage:t.stage},scales:Object.fromEntries(Ze.map(r=>[r,SM(n,r)])),teeth:as(n),history:e,history_dropped:i}),EM=n=>["PerioVoice-full",n.date,n.stage].filter(Boolean).join("-")+".json";function Ds(n,t){if(!n)throw Error(t)}function TM(n){if(Array.isArray(n))return{teeth:n,exam:ca(),history:[],dropped:0,version:1};Ds(n?.format===wf,"這不是 PerioVoice 的匯出檔。"),Ds(n.version===$o,n.version>$o?"這個檔案來自較新的版本，請重新整理網頁後再試。":"檔案的格式版本無法辨識。");const{date:t=null,stage:e=null}=n.exam??{};Ds(t===null||du(t),"檔案的檢查日期有誤。"),Ds(e===null||Object.hasOwn(Ar,e),"檔案的術前術後無法辨識。"),Ds(Array.isArray(n.teeth),"檔案裡沒有牙位資料。");for(const r of Ze)Ds(n.scales?.[r]?.id===n.teeth[0]?.[r+"_scale"],Ne[r]+"的分級標準前後不一致。");const i=Tf(n.history??[]),s=Number.isInteger(n.history_dropped)?n.history_dropped:0;return{teeth:n.teeth,exam:{date:t,stage:e},dropped:s+(i?Ef(i):0),history:i,version:$o}}const vr=2,Uo=n=>n.flatMap(t=>t.teeth);function wM(n,t){const e=new Map(Uo(t).map(l=>[l.tooth,l])),i={sites:[],implants:[],gone:[],goneDepth:{},returned:[],absent:[],implanted:[],unmeasured:0,grades:[],gradeSkips:[],mixed:Uo(n)[0].report!==Uo(t)[0].report};for(const l of Uo(n)){const u=e.get(l.tooth);if(l.is_missing||u.is_missing){(l.is_missing&&u.is_missing?i.absent:l.is_missing?i.returned:i.gone).push(l.tooth);const f=kn(l).flatMap(d=>d.pd??[]);!l.is_missing&&f.length&&(i.goneDepth[l.tooth]=Math.max(...f));continue}if(l.is_implant!==u.is_implant){i.implanted.push(l.tooth);continue}const h=l.is_implant?i.implants:i.sites;if(Pn.forEach((f,d)=>Qt(l,d).forEach((g,x)=>{const m=Qt(u,d)[x];if(g.pd===null||m.pd===null){l.is_implant||i.unmeasured++;return}const p=[Ni(l,g),Ni(u,m)];h.push({tooth:l.tooth,side:f,site:g.site,pd:[g.pd,m.pd],al:p.includes(null)?null:p,bop:g.bop===null||m.bop===null?null:[g.bop,m.bop]})})),!l.is_implant)for(const f of Ze){if(l[f]===null||u[f]===null)continue;const d=f+"_scale";l[d]!==u[d]||l[d]===null?i.gradeSkips.includes(f)||i.gradeSkips.push(f):l[f]!==u[f]&&i.grades.push({tooth:l.tooth,kind:f,scale:l[d],grade:[l[f],u[f]]})}}const{sites:s}=i,r=l=>u=>u[l]?u[l][1]-u[l][0]:0,a=(l,u)=>s.filter(h=>u*r(l)(h)>=vr).sort((h,f)=>u*(r(l)(f)-r(l)(h))),o=l=>new Set(s.filter(u=>u.pd[l]>=pa).map(u=>u.tooth)).size,c=s.filter(l=>l.bop);return{...i,teeth:new Set(s.map(l=>l.tooth)).size,deep:[o(0),o(1)],deeper:a("pd",1),shallower:a("pd",-1),alMore:a("al",1),alLess:a("al",-1),alCompared:s.filter(l=>l.al).length,bop:[0,1].map(l=>c.filter(u=>u.bop[l]).length),bopCompared:c.length}}const $h=({date:n,stage:t})=>(n??"日期未記")+"　"+fu(t),Af=n=>n.tooth+" "+he(Pn.indexOf(n.side))+qe[rs.indexOf(n.site)],No=(n,t,e)=>t.length?"<h3>"+n+"（"+t.length+" 點）</h3><ul>"+t.map(i=>"<li>"+Af(i)+"　"+e.toUpperCase()+" <b>"+i[e][0]+" → "+i[e][1]+"</b></li>").join("")+"</ul>":"";function AM(n,t){const e=n,i=[e.gone.length&&"後一次缺牙："+e.gone.map(o=>o in e.goneDepth?o+"（前一次最深 "+e.goneDepth[o]+" mm）":o).join("、"),e.returned.length&&"只有前一次標缺牙："+e.returned.join("、"),e.absent.length&&"兩次都缺牙："+e.absent.join("、"),e.implanted.length&&"只有一次標成植體："+e.implanted.join("、"),e.unmeasured&&"至少有一次沒量到："+e.unmeasured+" 點"].filter(Boolean),s='<div class="exams"><span>前一次<b>'+$h(t[0])+"</b></span><span>後一次<b>"+$h(t[1])+"</b></span></div>",r=i.length?"<h3>沒有拿來比的</h3><p>"+i.join("<br>")+"</p>":"";if(!e.sites.length)return s+'<p class="warn">兩次沒有同時量到的自然牙位點，沒辦法比較。</p>'+r;const a=e.sites.length-e.deeper.length-e.shallower.length;return s+'<div class="summaryBox"><b>PD ≥ '+pa+" mm："+e.deep[0]+" 顆 → "+e.deep[1]+" 顆</b><br>只算兩次都量到的位點，"+e.teeth+" 顆牙、"+e.sites.length+" 點<br>PD 變淺 "+vr+" mm 以上 "+e.shallower.length+" 點 · 變深 "+e.deeper.length+" 點 · 其餘 "+a+" 點差不到 "+vr+" mm<br>"+(e.alCompared?"AL 增加 "+vr+" mm 以上 "+e.alMore.length+" 點 · 減少 "+e.alLess.length+" 點（可比 "+e.alCompared+" 點）":"AL 沒有兩次都有的位點")+"<br>"+(e.bopCompared?"出血 "+e.bop[0]+" 點 → "+e.bop[1]+" 點（兩次都記了的 "+e.bopCompared+" 點）":"出血沒有兩次都記的位點")+'</div><p class="auditNote">同一點重量常差 1 mm，所以差 '+vr+" mm 以上才算變化。這個界線由 AI 提出，還沒有牙醫確認。"+(e.mixed?"兩次的報法不同，AL 一次是報的、一次是算的，請留意。":"")+"</p>"+No("PD 變深",e.deeper,"pd")+No("PD 變淺",e.shallower,"pd")+No("AL 增加",e.alMore,"al")+No("AL 減少",e.alLess,"al")+(e.grades.length?"<h3>分級不同</h3><ul>"+e.grades.map(o=>"<li>"+o.tooth+" "+Ne[o.kind]+"　<b>"+o.grade.join(" → ")+"</b>（"+Yn(o.kind,o.scale).name+"）</li>").join("")+"</ul>":"")+(e.gradeSkips.length?'<p class="warn">'+e.gradeSkips.map(o=>Ne[o]).join("、")+"兩次用的分級標準不同或沒註明，數字不能直接比，所以沒有列。</p>":"")+(e.implants.length?"<h3>植體，不算進上面</h3><ul>"+e.implants.map(o=>"<li>"+Af(o)+"　PD <b>"+o.pd.join(" → ")+"</b></li>").join("")+"</ul>":"")+r}function RM(n,t){return n.date&&t.date&&n.date!==t.date?n.date<t.date?0:1:n.stage&&t.stage&&n.stage!==t.stage?n.stage==="before"?0:1:null}const CM=n=>n.n+"-"+n.j,Rf=n=>n?n.spans.filter(t=>t.done).map(CM):[],Cf=({at:n,label:t})=>(n?"停在 "+n.n+" "+he(n.j)+"，":"")+"「"+t+"」";function Pf(n){if(!n)return null;if(n.asks?.length){const a=Cf(n.asks[0]),o=Mr(n.maybeTooth);return{kind:n.asks[0].partial?"short":n.asks[0].open?"unsaid":"ask",id:"ask-"+a+"-"+(n.asks[0].since??0),text:a+"待確認"+(o&&"。"+o)}}const t=ie(n.s),e=n.tail||"",i=hs(n.s)==="pd",s=i?" 個數字":" 組";if((!t||t.wait)&&(i?/^[0-9①-⑩⑴-⑽]/:/^[0-9①-⑩]{2}/).test(e)&&!/^[₀-₉]/.test(n.marked.slice(-e.length)))return{kind:yn(n.s).some(a=>String(a.tooth)===e)?"unsaid":"extra",id:"extra-"+n.s.h.length,text:(t?he(t.j):"本象限")+"已經滿了，又多收到數字。"+Mr(n.maybeTooth)};if(n.early?.length)return{kind:"ask",id:"early-"+n.early[0],text:n.early[0]+"還沒有數字，前面可能漏報"};const r=/^[0-9①-⑩]$/.test(e);return!r&&(!t||t.wait||t.left===3)?null:{kind:r?"odd":"short",id:r?"odd-"+n.s.h.length:"short-"+t.t.tooth+"-"+t.j,text:!t||t.wait?"多一個數字":t.t.tooth+(t.j?" 內側":" 外側")+"還差 "+t.left+s+(r?"，還有一個數字沒有成對":"")}}const qo={ask:0,extra:0,unsaid:1500,odd:4e3,short:6e3};function PM(n,t){const e=Pf(n);return e&&t>=qo[e.kind]?{...e,tone:e.kind==="short"?"wait":"count"}:null}const DM=n=>n?"inner":"ready",Df=({said:n,draft:t,doubt:e})=>!n||!t||e?"count":zc(t.s)?"end":"partway",Lf=(n,t)=>n.length===1?[]:[1,2,3].map(e=>(t-1+e)%4+1),ya=(n,t)=>Lf(n,t).find(e=>ie(n[e-1]))??null,LM=(n,t,{picked:e,fewWords:i}={})=>ie(n[t-1]??n[0])||e===t&&!i?t:ya(n,t)??t,Sa=n=>yn(n).flatMap(kn).filter(t=>t.pd!=null&&t.bop==null),IM=(n,t)=>Lf(n,t).find(e=>Sa(n[e-1]).length)??null;function UM(n){const t=Sa(n);for(const e of t)e.bop=!1;return t.length}const Vr=n=>!!ie(n)&&zc(n),NM=(n,t,e)=>t.trim()?!!e&&Vr(e.s):Vr(n),FM=n=>n.filter(t=>t.unchecked),Ns=n=>n.teeth.every(t=>!t.is_missing&&!t.is_implant&&!Hc(t)),OM=n=>n.spans.some(({n:t,j:e,p:i})=>zi(Fi(ze(n.s,t),e),i));function BM({recording:n,typed:t,state:e,draft:i,live:s,doubt:r,fewWords:a,more:o}){return n?"stop":t.trim()?i?ie(i.s)?"start":r||i.aside.length||i.maybeTooth.length||OM(i)?"look":"confirm":s&&!s.asks?.length&&/^[0-9]$/.test(s.tail)?"start":"look":a&&!ie(e)&&!o?"full":"start"}const kM={code:"Space",key:" "},zM={code:"",key:"Enter"},If=n=>!n.ctrlKey&&!n.altKey&&!n.metaKey&&!["Tab","Escape","Shift","Control","Alt","Meta","Unidentified","Process","Dead"].includes(n.key)&&!!(n.key||n.code),Gr=(n,t)=>If(t)&&(n.code&&t.code?n.code===t.code:n.key.toLowerCase()===(t.key||"").toLowerCase()),Yo=({key:n,code:t})=>n===" "?"空白鍵":{Enter:"Enter",PageDown:"Page Down",PageUp:"Page Up",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[n]||(n?.length===1?n.toUpperCase():n||t),Uf="perio.way",pu={pair:{name:"每點報 PD、AL",note:"SOP v3.0 的報法，一面六個數字。AL 照報的存。"},pd:{name:"每點只報 PD",note:"一面三個數字。有退縮才加報，例如「三二三 退縮一二一」，AL 由程式算。沒報牙齦邊緣時 AL 留空。"}};function HM(){const n={route:"sop",report:"pair"};try{const t=JSON.parse(localStorage.getItem(Uf))??{};dd(t.route)&&(n.route=t.route),Object.hasOwn(pu,t.report)&&(n.report=t.report)}catch{}return n}const VM=n=>Fc[n[0].route].name+"，"+pu[hs(n[0])].name;function GM(n,t,e){const i={route:t[0].route,report:hs(t[0])},s=t.some(c=>c.h.length),r=(c,l)=>Object.entries(l).map(([u,{name:h,note:f}])=>'<label class="way"><input type="radio" name="'+c+'" value="'+u+'"'+(u===i[c]?" checked":"")+(c==="report"&&s?" disabled":"")+"/><span><b>"+h+"</b><small>"+f+"</small></span></label>").join("");n("<h2>報法</h2><p>預設照 SOP v3.0。其他選項由 AI 提出，還沒有牙醫確認。</p><h3>順序</h3>"+r("route",Fc)+"<p>換順序不會動到已經記好的數字。</p><h3>每點報什麼</h3>"+r("report",pu)+(s?"<p>這份紀錄已經有數字，中途不能換。同一串數字在兩種報法裡意思不同。</p>":"")+'<button class="solid" id="useWay">套用</button>');const a=document.getElementById("modal"),o=c=>a.querySelector('[name="'+c+'"]:checked').value;document.getElementById("useWay").onclick=()=>{const c={route:o("route"),report:o("report")};try{localStorage.setItem(Uf,JSON.stringify(c))}catch{}if(c.route===i.route&&c.report===i.report)return a.close();const l=structuredClone(t);if(c.report!==i.report)for(const u of l.flatMap(h=>h.teeth))u.report=c.report;e(fa(l,c.route))}}const Nf="perio.scales";function ba(){const n={...wl};try{const t=JSON.parse(localStorage.getItem(Nf))??{};for(const e of Ze)Object.hasOwn($s[e],t[e])&&(n[e]=t[e])}catch{}return n}function WM(n,t){try{localStorage.setItem(Nf,JSON.stringify({...ba(),[n]:t}))}catch{}}const Ff=(n,t,e)=>{for(const i of n.flatMap(s=>s.teeth))i[t+"_scale"]=e;return n};function Of(){const n=ba(),t=[1,2,3,4].map(i=>$r(i));for(const i of Ze)Ff(t,i,n[i]);const e=HM();return fa(_d(t,e.report),e.route)}const jM=(n,t)=>{const e=Yn(t,n[t+"_scale"]);return n[t]+"，"+e.grades.find(([i])=>i===n[t])[1]+"（"+e.name+"）"},XM={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},Bf=n=>n.furcation===null?"":n.furcation_sites?Object.entries(n.furcation_sites).map(([t,e])=>XM[t]+" "+e+" 級").join("、"):"入口未記";function $M(n,t){const e=n.teeth[0][t+"_scale"];return Ne[t]+"<small"+(e===null?' class="warn"':"")+">"+Yn(t,e).name+"</small>"}function qM(n,t){return n.is_missing||t==="furcation"&&(!os(n)||n.is_implant)?' title="不適用">—':n.unsure?.includes(t)?' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？':n[t]===null?' title="未記">未記':' class="filled" title="'+jM(n,t)+(t==="furcation"?"。"+Bf(n):"")+'">'+n[t]}function YM(n,t){const e=new Map;for(const i of Ze){if(i==="furcation"&&(!os(t)||t.is_implant))continue;const s=Yn(i,t[i+"_scale"]),r=document.createElement("label"),a=document.createElement("select");r.className="gradeField",r.append(Ne[i]+"（"+s.name+"）",a),a.id=i,a.add(new Option("未記",""));for(const[o,c]of s.grades)a.add(new Option(o+"　"+c,o));if(a.value=t[i]??"",n.append(r),t.unsure?.includes(i)){const o=document.createElement("small");o.className="warn",o.textContent="舊檔寫 0，看不出有沒有檢查，請確認。",n.append(o)}i==="furcation"&&t.furcation!==null&&n.append(Object.assign(document.createElement("small"),{textContent:Bf(t)+"。說「16 外側根叉二」可以記入口。"})),e.set(i,a)}return()=>{const i={};for(const[s,r]of e){const a=Yn(s,t[s+"_scale"]).grades.find(([o])=>String(o)===r.value)?.[0]??null;a!==t[s]&&(i[s]=a)}return i}}function KM(n){const t=n.flatMap(e=>e.teeth);return Ze.map(e=>{const i=t.filter(r=>r.unsure?.includes(e)).length,s=t[0][e+"_scale"]===null;return(i?'<p class="warn">'+Ne[e]+"有 "+i+" 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>":"")+(s?'<p class="warn">'+Ne[e]+"沒有註明分級標準，匯入後請按「分級標準」選擇。</p>":"")}).join("")}function ZM(n,t,e){const i=o=>t.flatMap(c=>c.teeth).filter(c=>c[o]).length;n("<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>"+Ze.map(o=>{const c=t[0].teeth[0][o+"_scale"];return'<label class="gradeField">'+Ne[o]+'<select data-kind="'+o+'">'+(c===null?'<option value="">標準未註明</option>':"")+Object.entries($s[o]).map(([l,u])=>'<option value="'+l+'"'+(l===c?" selected":"")+">"+u.name+"</option>").join("")+'</select></label><div data-about="'+o+'"></div>'}).join("")+'<button class="solid" id="useScales">套用</button>');const s=document.getElementById("modal"),r=[...s.querySelectorAll("[data-kind]")],a=o=>{const c=o.dataset.kind,l=Yn(c,o.value),u=s.querySelector('[data-about="'+c+'"]'),h=t[0].teeth[0][c+"_scale"],f=i(c),d=document.createElement("ul");u.replaceChildren(Object.assign(document.createElement("small"),{textContent:l.note}));for(const[g,x]of l.grades)d.append(Object.assign(document.createElement("li"),{textContent:g+"："+x}));u.append(d),f&&o.value!==(h??"")&&u.append(Object.assign(document.createElement("p"),{className:"warn",textContent:h===null?"已記的 "+f+" 顆數字不變，會當成用這套標準記的。":"數字不能直接換算，已記的 "+f+" 顆會改回未記，請重新分級。可按復原。"}))};for(const o of r)o.onchange=()=>a(o),a(o);document.getElementById("useScales").onclick=()=>{let o=structuredClone(t),c=!1;for(const{dataset:l,value:u}of r){const{kind:h}=l,f=t[0].teeth[0][h+"_scale"];if(u&&(WM(h,u),u!==f)){if(c=!0,f!==null)for(const d of o.flatMap(g=>g.teeth))d[h]&&qs(d,h,null);Ff(o,h,u)}}c?e(o):s.close()}}function JM(n,t,e){const i=Ze.map(r=>[r,qr(t,r)]).filter(([,r])=>r.length);if(!i.length)return n("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");const s=i.map(([r])=>[r]);i.length>1&&s.push(Ze),n("<h2>其餘正常 · "+(t.q?"Q"+t.q:"全口")+"</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>"+i.map(([r,a])=>"<p><b>"+Ne[r]+"未記：</b>"+a.map(o=>o.tooth).join("、")+"</p>").join("")+'<div class="row restRow">'+s.map((r,a)=>'<button class="'+(a===s.length-1?"solid":"")+'">'+(r.length>1?"兩項都":Ne[r[0]]+"其餘")+"正常</button>").join("")+"</div>"),document.getElementById("modal").querySelectorAll(".restRow button").forEach((r,a)=>r.onclick=()=>{const o=structuredClone(t);for(const c of s[a])Vc(o,c);e(o)})}const Ls="perio.record.",qh="perio.keep",Yh=36e5,QM=12,Kh=30,mu=[[1,"1 小時"],[4,"4 小時"],[12,"12 小時"],[72,"3 天"],[168,"7 天"]],xl=n=>mu.find(([t])=>t===n)[1];function ty(n,t=Date.now){const e=s=>n.removeItem(Ls+s),i={hours(){const s=Number(n.getItem(qh));return mu.some(([r])=>r===s)?s:QM},setHours:s=>n.setItem(qh,String(s)),isExpired:s=>t()-s>i.hours()*Yh,get(s){let r;try{r=JSON.parse(n.getItem(Ls+s))}catch{}return Number.isFinite(r?.at)?(r.at=Math.min(r.at,t()),i.isExpired(r.at)?(e(s),null):r):(e(s),null)},put(s,r){const a=t();return n.setItem(Ls+s,JSON.stringify({...r,at:a})),a},drop:e,list(){return Array.from({length:n.length},(r,a)=>n.key(a)).filter(r=>r?.startsWith(Ls)).map(r=>r.slice(Ls.length)).map(r=>({id:r,record:i.get(r)})).filter(r=>r.record).sort((r,a)=>a.record.at-r.record.at)},expiredBy:s=>i.list().filter(({record:r})=>t()-r.at>s*Yh),clear:()=>i.list().forEach(({id:s})=>e(s)),wasRemoved:(s,r)=>s.storageArea===n&&(s.key===null||s.key===Ls+r&&s.newValue===null)};return i}const ne=n=>document.getElementById(n),Ji="perio.tab",ey=500,vl=6e4,ny=5e6,Ml=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),gr=n=>new Date(n).toLocaleString("zh-TW",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}),iy=n=>new Date(n).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1}),sy=n=>({data:as(n),route:n[0].route,sections:n.map(t=>({leg:t.leg,at:t.at,h:t.h,loose:ns(t),straddled:!!t.straddled,unchecked:!!t.unchecked}))});function ry({data:n,route:t,sections:e=[]}){const i=fa(Md(n,[],ba()),dd(t)?t:"sop",e);return i.forEach((s,r)=>{const a=e[r]??{},o=l=>l.n+"-"+l.j+"-"+l.p,c=new Set(s.h.map(o));a.h?.length===s.h.length&&new Set(a.h.map(o)).size===s.h.length&&a.h.every(l=>c.has(o(l)))&&(s.h=a.h.map(({n:l,j:u,p:h})=>({n:l,j:u,p:h}))),is(s,a.loose??[]),a.straddled&&(s.straddled=!0),a.unchecked&&(s.unchecked=!0)}),i}async function kf(n){if(n.size>ny)throw Error("檔案超過 5 MB。");let t;try{t=JSON.parse(await n.text())}catch{throw Error("無法解析 JSON，原紀錄未變更。")}const{teeth:e,...i}=TM(t);return{...i,all:Md(e,[],ba())}}function _r(n,t,e=!1){return navigator.locks?new Promise(i=>{const s=new AbortController,r=setTimeout(()=>s.abort(),1500);let a=!1;navigator.locks.request(Ji+"."+n,e?{steal:e}:{signal:s.signal},()=>(clearTimeout(r),a=!0,new Promise(o=>i(o)))).catch(o=>a?t():i(o.name==="AbortError"?null:()=>{}))}):Promise.resolve(()=>{})}async function Zh(){const{held:n=[]}=await navigator.locks?.query()??{};return new Set(n.map(t=>t.name.slice(Ji.length+1)))}function oy(n){let t=null,e=null;if(n.save)try{e=sessionStorage,t=ty(localStorage),t.hours()}catch{t=null}let i=null,s=()=>{},r=!0,a=[],o=0,c="",l=ca(),u=!1,h=null,f=[],d=0,g=new Set,x=null,m=null,p=Date.now(),M=!1,v=!1,y=!1,R=!1,_=!1;const A=({all:V,text:ht})=>!!ht.trim()||!!f.length||!!l.date||!!l.stage||!V.every(Ns);function C(){const V=ne("saved");if(V.classList.toggle("warn",v),!t)return V.textContent="僅此頁，請匯出備份";if(v)return V.textContent="沒有存到，請匯出備份";const ht=document.createElement("span"),_t=document.createElement("b"),bt=n.read().text.trim();ht.className="wide",ht.textContent="，沒用就自動清除。限模擬資料",_t.textContent=M?K({exam:l,started:h})+"。":"",V.replaceChildren(_t,(bt&&M?"草稿已存，還沒確認":M?"已存":"自動存")+"，留 "+xl(t.hours()),ht)}function b(){if(clearTimeout(m),m=null,!t||r)return;const V=n.read();p=Date.now(),A(V)&&(h??=p);try{A(V)?t.put(i,{v:1,...sy(V.all),q:V.q,exam:l,dated:u,started:h,history:f,dropped:d,draft:V.text.trim()?{text:V.text,by:[...g],flagged:[...V.flagged],missed:[...V.missed]}:null}):t.drop(i),M=A(V),v=!1}catch{v=!0}C()}function E(V,ht){!V.length&&!ht||(f.push({at:new Date().toISOString(),by:g.size?[...g]:["tap"],...x&&{written:x},...ht,changes:V}),d+=Ef(f))}function I(){if(r)return;const{all:V,q:ht,text:_t}=n.read(),bt=V.length!==a.length||V.some((G,at)=>G!==a[at]);if(bt){const G=a.every(Ns);E(pM(a,V).filter(at=>at.tooth||!G)),a=V.slice(),!u&&!V.every(Ns)&&(l={...l,date:l.date??mr()},u=!0)}const D=bt||ht!==o||c&&!_t.trim(),w=_t!==c;o=ht,c=_t,_t.trim()||(g.clear(),x=null),D?b():w&&!m&&(m=setTimeout(b,ey))}function U(V,ht){r=!0,y=!1,clearTimeout(m),m=null,l=V.exam??ca(),u=V.dated??!!l.date,h=V.started??null,f=V.history??[],d=V.dropped??0,n.load(V);const _t=n.read();if(a=_t.all.slice(),o=_t.q,c=_t.text,g=new Set(V.draft?.by??[]),x=null,r=!1,!ht)return b();p=ht,M=!0,C()}const O=()=>U({all:Of(),q:1});function W(V){const ht=Tf(V.history??[]),{date:_t=null,stage:bt=null}=V.exam??{},D=V.draft;return{all:ry(V),q:[1,2,3,4].includes(V.q)?V.q:1,exam:{date:du(_t)?_t:null,stage:Object.hasOwn(Ar,bt)?bt:null},dated:!!V.dated,started:Number.isFinite(V.started)?V.started:Date.parse(ht?.[0]?.at)||V.at,history:ht??[],dropped:V.dropped||0,draft:D?.text?.trim()?{text:D.text,by:D.by??[],flagged:D.flagged??[],missed:D.missed??[]}:null}}const B=V=>{try{return W(V)}catch{return null}};async function N(V,ht){const _t=t.get(V),bt=_t&&B(_t);if(!bt)return!1;const D=await _r(V,tt,ht);return D?(H(),i=V,s=D,e.setItem(Ji,i),U(bt),!0):!1}function H(){b(),s()}async function z(){const V=Ml(),ht=await _r(V,tt);H(),i=V,s=ht??(()=>{}),e.setItem(Ji,i),O()}async function tt(){r=!0,clearTimeout(m),i=Ml(),e.setItem(Ji,i),s=await _r(i,tt)??(()=>{}),O(),n.dialog("<h2>這份紀錄搬走了</h2><p>它已經在另一個分頁打開，請到那裡繼續。這個分頁現在是空白的。</p>")}function ct(){const V=xl(t.hours());O(),n.dialog("<h2>紀錄已自動清除</h2><p>這份紀錄超過 "+V+"沒有使用，已經從這台裝置清掉。要改保留多久，請到「紀錄管理」。</p>")}function st(){if(r||!t)return;const V=n.read();V.busy?p=Date.now():t.isExpired(p)&&A(V)&&ct(),t.list()}function gt(V){return V.preventDefault?.(),V.stopImmediatePropagation?.(),!0}function vt(V){return V.key==="Tab"&&(R=!0),R?!1:(V.repeat||n.refuse?.(),gt(V))}function Mt(V,ht){if(r||!t)return!1;if(y&&!ne("modal").open&&(y=!1),y)return ht&&vt(V);const _t=n.read();if(_t.busy)return!1;if(t.isExpired(p))st();else if(A(_t)&&Q(p))ft();else return Date.now()-p<=vl||(M?b():p=Date.now()),!1;return _=!ht,ht&&y?vt(V):gt(V)}const wt=V=>(_=!1,Mt(V,!0)),Q=V=>Date.now()-V>Kh*vl;function K({exam:V,started:ht}){const _t=ht&&mr(new Date(ht));return(V.date?"檢查日期 "+V.date:"檢查日期未記")+(V.stage?"，"+Ar[V.stage]:"")+(ht?"，"+(_t===V.date?iy(ht):gr(ht))+" 開始":"")}function ft(V=!1){const ht=Q(p),_t=n.read(),bt=yr(_t.all);if(n.dialog((ht?"<h2>還是同一位嗎？</h2><p>這份紀錄超過 "+Kh+" 分鐘沒有使用。</p>":"<h2>接回剛才的紀錄</h2>")+"<p><b>"+K({exam:l,started:h})+"</b><br>最後使用 "+gr(p)+"<br>已量 "+bt.done+" / "+bt.total+" 點，停在 Q"+_t.q+"</p>"+(_t.text.trim()?'<p class="warn">還有一段草稿沒有確認'+(V?"，已經放回報數區":"")+"。它還不算紀錄，請核對後再寫入。</p>":"")+(l.date&&l.date!==mr()?"<p>接著量的數值也會算在這個檢查日期。</p>":"")+'<button id="resume" class="solid">'+(ht?"同一位，接著做":"繼續這份紀錄")+'</button><button id="nextPatient">下一位，另開一份</button>'+(ht?"":'<button id="reviewOld">核對或清空</button>')+"<p>另開一份時，這一份會留在裝置上。</p>"),ne("resume").onclick=()=>{y=!1,b(),ne("modal").close()},ne("nextPatient").onclick=z,!ht)return ne("reviewOld").onclick=()=>{ne("modal").close(),kt()};y=!0,R=!1,ne("close").remove()}const Rt=V=>{const ht=B(V);if(!ht)return null;const _t=yr(ht.all);return K(ht)+"，"+_t.done+" / "+_t.total+" 點"+(ht.draft?"，有草稿還沒確認":"")+"，最後使用 "+gr(V.at)};function At(V,ht,_t){V.replaceChildren(...t.list().filter(bt=>bt.id!==i).map(({id:bt,record:D})=>{const w=document.createElement("div"),G=document.createElement("span"),at=Rt(D);if(w.className="savedRow",G.textContent=(at??"有一份讀不出來，"+gr(D.at))+(ht.has(bt)?"。另一個分頁還開著":""),w.append(G),at){const rt=document.createElement("button");rt.textContent=ht.has(bt)?"搬到這裡":_t.open,rt.className=_t.main?"solid":"",rt.onclick=async()=>{rt.disabled=!0,!await N(bt,ht.has(bt))&&(rt.disabled=!1,G.textContent="這份打不開。可能剛被清除，或另一個分頁正在用。")},w.append(rt)}if(ht.has(bt))return w;const dt=document.createElement("button");return dt.className="danger",dt.textContent="刪除",dt.onclick=()=>{if(dt.textContent!=="刪除")return t.drop(bt),w.remove();dt.textContent="確定刪除？"},w.append(dt),w}))}function Vt(){const V="perio.tab.v1."+location.pathname;try{const ht=JSON.parse(e.getItem(V));if(e.removeItem(V),!ht)return null;const _t=ht.places??ht.wrapped?.map(bt=>({leg:+!!bt}));return B({...ht,sections:_t?.map((bt,D)=>({...bt,loose:ht.loose?.[D],unchecked:ht.unchecked?.[D]}))})}catch{return null}}async function Gt(){if(a=n.read().all.slice(),!t)return r=!1,C();let V=e.getItem(Ji),ht=V&&await _r(V,tt);ht?i=V:(V=null,i=Ml(),ht=await _r(i,tt)),s=ht??(()=>{}),e.setItem(Ji,i);const _t=V&&t.get(V),bt=_t&&B(_t)||Vt();if(r=!1,a=n.read().all.slice(),addEventListener("pagehide",()=>m&&b()),document.addEventListener("visibilitychange",()=>document.hidden?m&&b():st()),addEventListener("pointerdown",w=>{_=!1,Mt(w,!1)},!0),addEventListener("keydown",wt,!0),addEventListener("keyup",w=>y&&!R&&w.preventDefault(),!0),addEventListener("click",w=>{_?gt(w):Mt(w,!1),_=!1},!0),addEventListener("storage",w=>{t.wasRemoved(w,i)&&M&&!n.read().busy?(O(),n.dialog("<h2>紀錄已清除</h2><p>另一個分頁清除了這台裝置上的紀錄，或這份已經超過保留時間。</p>")):C()}),setInterval(st,vl/2),C(),bt)return U(bt,_t?.at),ft(!0);const D=await Zh();!t.list().some(w=>w.id!==i)||A(n.read())||ne("modal").open||(n.dialog('<h2>這台裝置上有先前的紀錄</h2><p>選一份繼續，或開新的一份。沒選的會留到保留時間到為止。</p><div id="others"></div><button id="newRecord">開新的一份</button>'),At(ne("others"),D,{open:"繼續這份",main:!0}),ne("newRecord").onclick=()=>ne("modal").close(),y=!0,R=!1)}const F=()=>'<div class="examFields"><label>檢查日期<input type="date" id="examDate" max="'+mr()+'"/></label><label>術前或術後<select id="examStage"><option value="">未選</option>'+Object.entries(Ar).map(([V,ht])=>'<option value="'+V+'">'+ht+"</option>").join("")+'</select></label><small id="examNote" class="warn" role="status"></small></div>';function ae(){const V=ne("examDate"),ht=ne("examStage"),_t=bt=>{const D={},w={};for(const G of["date","stage"])bt[G]!==l[G]&&(D["exam_"+G]=l[G],w["exam_"+G]=bt[G]);Object.values(D).some(Boolean)&&E([{from:D,to:w}]),l=bt,u=!0,b()};V.value=l.date??"",ht.value=l.stage??"",V.onchange=()=>{const bt=V.value>mr()||!!V.validity?.badInput;if(ne("examNote").textContent=bt?"日期不對或晚於今天，沒有更改。":"",bt)return V.value=l.date??"";_t({...l,date:V.value||null})},ht.onchange=()=>_t({...l,stage:ht.value||null})}function kt(){if(!n.idle()||(n.dialog("<h2>全口核對</h2>"+yd(n.read().all)+'<div id="unchecked"></div>'+F()+'<div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button id="compare">前後比較</button><button id="changes">修改紀錄</button>'+(t?'<button id="another">下一位，另開一份</button>':"")+'<button class="danger" id="resetChart">清除</button></div>'+(t?'<label class="keep">沒有使用多久就自動清除<select id="keep">'+mu.map(([_t,bt])=>'<option value="'+_t+'">'+bt+"</option>").join("")+'</select></label><p class="auditNote">紀錄、草稿和修改紀錄都存在這台裝置的瀏覽器裡，沒有加密，也不會傳出去。別人用同一個瀏覽器就看得到。共用裝置用完請按「清除」。只能放模擬資料。</p><div id="others"></div>':'<p class="auditNote">這個頁面不會自動存，關掉前請匯出完整版。只能放模擬資料。</p>')),n.jump(),ae(),ne("saveFile").onclick=n.exportFile,ne("importFile").onclick=n.importFile,ne("compare").onclick=te,ne("changes").onclick=Lt,ne("resetChart").onclick=Bt,!t))return;ne("another").onclick=z,ne("keep").value=t.hours();const V=ne("others"),ht=async()=>{const _t=await Zh();V.isConnected&&(At(V,_t,{open:"打開"}),V.childElementCount&&V.prepend(Object.assign(document.createElement("h3"),{textContent:"這台裝置上的其他紀錄"})))};ne("keep").onchange=()=>{const _t=+ne("keep").value,bt=()=>{try{t.setHours(_t)}catch{v=!0}C()},D=t.expiredBy(_t).filter(G=>G.id!==i).length;if(!D)return bt(),ht();const w=xl(_t);n.dialog("<h2>保留時間改成 "+w+"？</h2><p>這台裝置上另外 "+D+" 份已經超過 "+w+'沒有使用，改了會馬上刪除，找不回來。</p><button id="shorten" class="danger">改成 '+w+"，刪除 "+D+' 份</button><button id="keepLonger">不要改</button>'),ne("shorten").onclick=()=>{bt(),kt()},ne("keepLonger").onclick=kt},ht()}function Bt(){if(!n.idle())return;const V=t?t.list().filter(ht=>ht.id!==i).length:0;n.dialog('<h2>清除紀錄</h2><p>清掉的紀錄、草稿和修改紀錄都找不回來。要留著請先匯出完整版。</p><button id="erase" class="danger">清空這一份</button>'+(t?'<button id="eraseAll" class="danger">全部清除'+(V?"，含另外 "+V+" 份":"")+'</button><p class="auditNote">「全部清除」會清掉這台裝置上的每一份，其他開著的分頁也會清空，正在錄音的分頁除外。按鍵、提示音等設定和離線語音模型會留著。</p>':"")),ne("erase").onclick=O,t&&(ne("eraseAll").onclick=()=>{t.clear(),O()})}function Lt(){n.dialog('<h2>修改紀錄</h2><p>程式沒有帳號，只知道在這台裝置上什麼時候改了哪裡，不知道是誰改的。完整版匯出會帶著這份紀錄。</p><div class="examFields"><label>牙位<select id="onlyTooth"><option value="">全部</option></select></label><label class="tick"><input type="checkbox" id="onlyFixes"/>只看改掉原有數值的</label></div><div id="log"></div>');const V=new Set(f.flatMap(_t=>_t.changes.map(bt=>bt.tooth)).filter(Boolean));for(const _t of[...V].sort((bt,D)=>bt-D))ne("onlyTooth").add(new Option(_t+" 號牙",_t));const ht=()=>{const _t=+ne("onlyTooth").value,bt=ne("onlyFixes").checked,D=f.map(w=>({e:w,changes:w.changes.filter(G=>(!_t||G.tooth===_t)&&(!bt||_l(G)))})).filter(({e:w,changes:G})=>G.length||!_t&&!bt&&w.sites).reverse();ne("log").replaceChildren(...D.map(({e:w,changes:G})=>{const at=document.createElement("details"),dt=document.createElement("summary"),rt=G.filter(_l).length,xt=G.length-rt;dt.textContent=gr(w.at)+"　"+MM(w)+"　"+[w.sites!==void 0&&"帶入 "+w.sites+" 點",xt&&"新增 "+xt+" 處",rt&&"改 "+rt+" 處"].filter(Boolean).join("、"),at.append(dt);const mt=()=>{if(at.childElementCount>1)return;const Et=document.createElement("ul");Et.append(...G.map(Nt=>Object.assign(document.createElement("li"),{textContent:vM(Nt),className:_l(Nt)?"fixed":""}))),at.append(Et)};return at.ontoggle=mt,G.length&&G.length<=6&&(at.open=!0,mt()),at})),D.length||(ne("log").textContent=f.length?"沒有符合的修改。":"還沒有修改。"),d&&ne("log").append(Object.assign(document.createElement("p"),{textContent:"更早的 "+d+" 處已經刪掉，因為紀錄太長。"}))};ne("onlyTooth").onchange=ne("onlyFixes").onchange=ht,ht()}function te(){const V=n.read(),ht=t?t.list().filter(xt=>xt.id!==i):[],_t=[null,null];let bt=null;const D='<option value="">請選擇</option><option value="file">選檔案</option>'+(V.all.every(Ns)?"":'<option value="now">目前這份</option>')+ht.map(({id:xt,record:mt})=>[xt,Rt(mt)]).filter(([,xt])=>xt).map(([xt,mt])=>'<option value="'+xt+'">裝置上：'+mt+"</option>").join("");n.dialog("<h2>前後比較</h2><p>選兩次檢查。程式不知道是不是同一位病人，請自己核對。</p>"+[0,1].map(xt=>'<div class="pick"><label>第 '+(xt+1)+' 份<select data-source="'+xt+'">'+D+'</select></label><input type="file" data-file="'+xt+'" accept=".json,application/json" aria-label="第 '+(xt+1)+' 份的檔案"/><small data-note="'+xt+'" role="status"></small></div>').join("")+'<div id="result"></div>');const w=ne("modal"),G=(xt,mt)=>w.querySelector("[data-"+xt+'="'+mt+'"]'),at=()=>{if(!_t[0]||!_t[1])return ne("result").replaceChildren();const xt=RM(_t[0].exam,_t[1].exam),[mt,Et]=bt??xt===1?[_t[1],_t[0]]:_t,Nt=[xt===null&&"看不出哪一次在前，請確認順序，不對就按「前後對調」。",xt!==null&&bt!==null&&bt!==(xt===1)&&"現在的順序和檢查日期或術前術後相反。",mt.exam.stage==="after"&&Et.exam.stage==="before"&&"前一次是術後、後一次是術前，請核對有沒有選錯。",JSON.stringify(as(mt.all))===JSON.stringify(as(Et.all))&&"兩份的內容一樣，可能選到同一份。"].filter(Boolean);ne("result").innerHTML=Nt.map(yt=>'<p class="warn">'+yt+"</p>").join("")+AM(wM(mt.all,Et.all),[mt.exam,Et.exam])+'<button id="flip">前後對調</button>',ne("flip").onclick=()=>{bt=!(bt??xt===1),at()}},dt=xt=>{const mt=G("source",xt).value,Et=G("file",xt);if(bt=null,_t[xt]=null,Et.hidden=mt!=="file",G("note",xt).textContent="",!mt)return at();if(mt==="now")_t[xt]={all:V.all,exam:l};else if(mt!=="file"){const Nt=t.get(mt);_t[xt]=Nt&&B(Nt)}else if(Et.files[0])return rt(xt,Et.files[0]);at()},rt=async(xt,mt)=>{try{const Et=await kf(mt);if(G("file",xt)?.files[0]!==mt)return;_t[xt]=Et,G("note",xt).textContent=(Et.exam.date??"沒有檢查日期")+"，"+fu(Et.exam.stage)}catch(Et){G("note",xt)&&(G("note",xt).textContent=Et.message)}ne("result")&&at()};for(const xt of[0,1])G("source",xt).onchange=G("file",xt).onchange=()=>dt(xt);V.all.every(Ns)||(G("source",1).value="now"),dt(0),dt(1)}return{start:Gt,sync:I,write:b,manage:kt,clearDialog:Bt,examHtml:F,wireExam:ae,from:V=>g.add(V),guardKey:wt,byKey:()=>x="key",atRisk:({busy:V,text:ht})=>V||(!t||v)&&!!ht.trim(),file:()=>bM(n.read().all,{exam:l,history:f,dropped:d}),fileName:()=>EM(l),take({all:V,exam:ht,history:_t,dropped:bt}){const D=[..._t??[]];D.push({at:new Date().toISOString(),by:["import"],sites:yr(V).done,changes:[]}),U({all:V,q:V.length===1?Math.floor((ie(V[0])?.t.tooth??11)/10):V.find(w=>ie(w))?.q??1,exam:ht,dated:!0,history:D,dropped:bt})}}}const _n=(n,t,e,i="")=>{const s=Object.assign(document.createElement(t),{textContent:e,className:i});return n.append(s),s},ay=n=>Math.floor(n/10),ly=({n,j:t,p:e})=>n+" "+he(t)+On(t,e),Jh=n=>n.map(t=>ly(t.depth)+" "+[...String(t.n)].join("/")).join("、");function cy(n,t){const{asks:e}=n,[i]=e,{items:s}=i,r=(i.no?"未":"")+(i.what??"出血"),a=e.flatMap(u=>u.items),o=[],c=document.createElement("section");if(c.className="ask",i.choices){_n(c,"b",i.note),i.at?_n(c,"small","停在 "+i.at.n+" "+he(i.at.j)):i.label&&_n(c,"small","聽到的是「"+i.label+"」");for(const{label:u,text:h}of i.choices)_n(c,"button",u).onclick=()=>t(h);return c}const l=u=>{const{n:h,depth:f}=s[u],d=u===s.length-1,g=s.slice(0,u).map(M=>M.n);c.replaceChildren(),_n(c,"b",d&&!f?h+" 號牙哪裡"+r+"？":d?"「"+i.label+"」的 "+h+" 是深度，還是 "+h+" 號牙？":"前面的 "+h+" 是深度，還是 "+h+" 號牙？"),d&&e.length>1&&_n(c,"small","共 "+e.length+" 處要確認，先看第一處。"),g.length&&_n(c,"small",(f?h+" 選牙號的話，":"")+"會接著問前面的 "+g.join("、")+"。"),f&&(_n(c,"button",(u?"都是深度，記成 ":"深度，記成 ")+Jh(s.slice(0,u+1))).onclick=()=>t(Ia(n,[i],o)),d&&e.length>1&&e.every(M=>M.items.length)&&a.every(M=>M.depth)&&(_n(c,"button","全部 "+e.length+" 處都是深度").onclick=()=>t(Ia(n,e)),_n(c,"small",Jh(a)))),_n(c,"span",h+" 號牙，請點選"+r+"的位點，可複選");const x=new Set,m=_n(c,"div","","askSites");for(const M of[0,1])for(const v of pi(ay(h),M)){const y=he(M)+On(M,v),R=_n(m,"button",y);R.setAttribute("aria-pressed",!1),R.onclick=()=>{x.delete(y)||x.add(y),R.setAttribute("aria-pressed",x.has(y)),p.disabled=!x.size}}const p=_n(c,"button","記為 "+h+" 號牙"+r);p.disabled=!0,p.onclick=()=>{o[u]=[...x],u?l(u-1):t(Ia(n,[i],o))}};return l(s.length-1),c}const uy={fewWords:!0,available:()=>!0,ready:am,load:Ud,async start(n){let t=!1;const e=await lm(n.text,i=>t?n.ended(i):n.broken(i),n.capture);return{stop(){t=!0,e.stop()},mark:e.mark}}},Qh={"not-allowed":"麥克風沒有開放使用，請到瀏覽器設定允許","service-not-allowed":"這個瀏覽器不允許使用語音辨識","audio-capture":"找不到麥克風","language-not-supported":"這個瀏覽器不支援中文語音",network:"網路斷線，瀏覽器語音無法使用"},td=()=>globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,hy={fewWords:!1,available:()=>!!td(),ready:()=>!0,load:async()=>{},async start(n,{quiet:t=15e3,retry:e=150,limit:i=3,closing:s=4e3}={}){const r=/Android/i.test(globalThis.navigator?.userAgent||"");let a="",o="",c=!1,l=!1,u=!1,h=!1,f=0,d,g;const x=()=>[a,o].filter(Boolean).join(" ");function m(R){u||(u=!0,clearTimeout(g),R())}function p(R){clearTimeout(g),g=setTimeout(()=>{try{R.abort?.()}catch{}v(R,"")},t)}function M(){h&&(h=!1,n.resumed?.())}function v(R,_){if(u||R!==d)return;d=null,clearTimeout(g);const A=!!o.trim();a=x(),o="";const C=c;if(c=!1,l)return m(()=>n.ended(C?"保留未定稿語音，請逐點核對":void 0));if(Qh[_])return m(()=>n.broken(Qh[_]));if(f=A?0:f+1,f>=i)return m(()=>n.broken("一段時間沒有聽到聲音，已停止聆聽"));h=!0,n.paused?.(r&&A),g=setTimeout(()=>{try{y()}catch{m(()=>n.broken("瀏覽器語音無法重新啟動"))}},e)}function y(){const R=d=new(td());let _="";R.lang="zh-TW",R.continuous=!r,R.interimResults=!0,R.onstart=()=>R===d&&M(),R.onresult=A=>{if(u||R!==d)return;M(),l||p(R);const C=Array.from(A.results).filter(E=>E[0].transcript.trim()),b=r?C.slice(-1):C;o=b.map(E=>E[0].transcript).join(" "),c=b.some(E=>!E.isFinal),n.text(x(),[])},R.onerror=A=>_=A.error,R.onend=()=>v(R,_),p(R),R.start()}try{y()}catch(R){throw u=!0,clearTimeout(g),R}return n.capture&&globalThis.navigator?.mediaDevices?.getUserMedia({audio:!0}).then(R=>{u?R.getTracks().forEach(_=>_.stop()):n.capture(R,!0)}).catch(()=>{}),{stop(){if(l||u)return;l=!0;const R=d;if(!R)return m(()=>n.ended());clearTimeout(g),g=setTimeout(()=>v(R,""),s),R.stop()}}}},to={web:hy,local:uy},gu={ready:{name:"開始聽了",notes:[[660,0,.08],[990,.1,.12]]},inner:{name:"開始聽了，從內側開始",notes:[[880,0,.06],[880,.1,.06],[1320,.2,.14]]},face:{name:"收到一面（三組）",notes:[[1320,0,.07]]},count:{name:"數量不對，或有地方要核對",notes:[[520,0,.16],[520,.22,.24]]},wait:{name:"一面還沒報完，正在等",volume:.12,notes:[[1100,0,.06],[880,.12,.1]]},partway:{name:"停止，這一側還有牙沒報",notes:[[740,0,.32]]},end:{name:"停止，這一側報完了",notes:[[990,0,.08],[660,.1,.12]]},saved:{name:"已寫入",notes:[[660,0,.08],[830,.1,.08],[1100,.2,.16]]},lost:{name:"語音自己停了一下，正在接回",notes:[[440,0,.14]],always:!0},alarm:{name:"語音中斷，後面的數字沒有收到",notes:[0,.3,.6,1.1,1.4,1.7].map((n,t)=>[t%2?620:930,n,.24]),always:!0}},dy=.3,fy=n=>Math.max(...gu[n].notes.map(([,t,e])=>t+e));let Ri,ed=0,Ea=!1;try{Ea=localStorage.getItem("perio.sound")==="off"}catch{}const zf=()=>Ea;function py(n){Ea=n;try{localStorage.setItem("perio.sound",n?"off":"on")}catch{}}function ir(){try{Ri??=new AudioContext,Ri.state!=="running"&&Ri.resume().catch(()=>{})}catch{}}function ke(n,t=1,e=!1){const{notes:i,always:s,volume:r=dy}=gu[n];if(Ea&&!s&&!e||(ir(),!Ri))return!1;try{for(let a=0;a<t;a++){const o=Math.max(Ri.currentTime+.01,ed);for(const[c,l,u]of i){const h=Ri.createOscillator(),f=Ri.createGain();h.frequency.value=c,f.gain.setValueAtTime(0,o+l),f.gain.linearRampToValueAtTime(r,o+l+.008),f.gain.setValueAtTime(r,o+l+u-.02),f.gain.linearRampToValueAtTime(0,o+l+u),h.connect(f).connect(Ri.destination),h.start(o+l),h.stop(o+l+u)}ed=o+fy(n)+.07}return!0}catch{return!1}}const Hf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Vf=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Vf(s);i.appendChild(r)}),i},my=(n,t={})=>{const i={...Hf,...t};return Vf(["svg",i,n])};const gy=(...n)=>{const t=new Set;for(const e of n)if(typeof e=="string")for(const i of e.split(/\s+/))i&&t.add(i);return[...t].join(" ")};const _y=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1};const xy=n=>{let t="",e=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){e=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=e?i.toUpperCase():i,e=!1}return t};const vy=n=>{const t=xy(n);return t.charAt(0).toUpperCase()+t.slice(1)};const My=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),nd=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],id=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=vy(s),a=e[r];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const o=My(n),c=_y(o)?{}:{"aria-hidden":"true"},l={...Hf,"data-lucide":s,...c,...i,...o},u=nd(o),h=nd(i),f=gy("lucide",`lucide-${s}`,...u,...h);f&&Object.assign(l,{class:f});const d=my(a,l);return n.parentNode?.replaceChild(d,n)};const yy=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const Sy=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];const by=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const Ey=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Ty=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];const wy=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Ay=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];const Ry=[["path",{d:"M5 12h14"}]];const Cy=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const Py=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Dy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Ly=[["path",{d:"M3 9h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const Iy=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Gf=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document,inTemplates:s}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach(a=>id(a,{nameAttr:t,icons:n,attrs:e})),s&&Array.from(i.querySelectorAll("template")).forEach(o=>Gf({icons:n,nameAttr:t,attrs:e,root:o.content,inTemplates:s})),t==="data-lucide"){const a=i.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>id(o,{nameAttr:"icon-name",icons:n,attrs:e})))}},yl=new WeakMap;function Sl(n){if(yl.has(n))return yl.get(n);const t=n.attributes.position,e=n.attributes.normal,i=n.index,s=[],r=[],a=new Map,o=i?i.count:t.count,c=[new q,new q,new q],l=c.map(()=>new q),u=new q,h=new q;function f(g,x,m,p,M,v){const y=Math.round(m*1e3)*1e6+Math.round(g*30)*500+Math.round(x*30);a.has(y)||(a.set(y,!0),s.push(g,x,m),r.push(p,M,v))}for(let g=0;g<o;g+=3){for(let M=0;M<3;M++){const v=i?i.getX(g+M):g+M;c[M].fromBufferAttribute(t,v),l[M].fromBufferAttribute(e,v)}const x=Math.min(c[0].z,c[1].z,c[2].z),m=Math.max(c[0].z,c[1].z,c[2].z),p=.092;for(let M=Math.ceil(x/p)*p;M<m;M+=p)for(let v=0;v<3;v++){const y=c[v],R=(v+1)%3,_=c[R];if(y.z<=M==_.z<=M)continue;const A=(M-y.z)/(_.z-y.z);u.lerpVectors(y,_,A),h.lerpVectors(l[v],l[R],A),f(u.x,u.y,u.z,h.x,h.y,h.z)}}const d=new Ye;return d.setAttribute("position",new Re(s,3)),d.setAttribute("normal",new Re(r,3)),yl.set(n,d),d}function bl(n){return new ni({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{tint:{value:new ee(n)},size:{value:2}},vertexShader:`uniform float size;varying float intensity;
  void main(){
    vec3 n=normalize(normalMatrix*normal);
    float edge=pow(1.-abs(n.z),1.6);
    intensity=.12+.27*max(0.,n.z)+.76*edge;
    gl_PointSize=size*(.7+.47*edge);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform vec3 tint;varying float intensity;
  void main(){
    float d=length(gl_PointCoord-vec2(.5));
    gl_FragColor=vec4(tint,intensity*(1.-smoothstep(.28,.5,d)));
    #include <colorspace_fragment>
  }`})}class Uy extends Ue{constructor(t,e,i=!1,s=!1,r=1e4){const a=new Ye;super(a,e),this.isMarchingCubes=!0;const o=this,c=new Float32Array(36),l=new Float32Array(36),u=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(M){this.resolution=M,this.isolation=80,this.size=M,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const v=r*3;this.positionArray=new Float32Array(v*3);const y=new on(this.positionArray,3);y.setUsage(ro),a.setAttribute("position",y),this.normalArray=new Float32Array(v*3);const R=new on(this.normalArray,3);if(R.setUsage(ro),a.setAttribute("normal",R),this.enableUvs){this.uvArray=new Float32Array(v*2);const _=new on(this.uvArray,2);_.setUsage(ro),a.setAttribute("uv",_)}if(this.enableColors){this.colorArray=new Float32Array(v*3);const _=new on(this.colorArray,3);_.setUsage(ro),a.setAttribute("color",_)}a.boundingSphere=new er(new q,1)};function h(M,v,y){return M+(v-M)*y}function f(M,v,y,R,_,A,C,b,E,I){const U=(y-C)/(b-C),O=o.normal_cache;c[v+0]=R+U*o.delta,c[v+1]=_,c[v+2]=A,l[v+0]=h(O[M+0],O[M+3],U),l[v+1]=h(O[M+1],O[M+4],U),l[v+2]=h(O[M+2],O[M+5],U),u[v+0]=h(o.palette[E*3+0],o.palette[I*3+0],U),u[v+1]=h(o.palette[E*3+1],o.palette[I*3+1],U),u[v+2]=h(o.palette[E*3+2],o.palette[I*3+2],U)}function d(M,v,y,R,_,A,C,b,E,I){const U=(y-C)/(b-C),O=o.normal_cache;c[v+0]=R,c[v+1]=_+U*o.delta,c[v+2]=A;const W=M+o.yd*3;l[v+0]=h(O[M+0],O[W+0],U),l[v+1]=h(O[M+1],O[W+1],U),l[v+2]=h(O[M+2],O[W+2],U),u[v+0]=h(o.palette[E*3+0],o.palette[I*3+0],U),u[v+1]=h(o.palette[E*3+1],o.palette[I*3+1],U),u[v+2]=h(o.palette[E*3+2],o.palette[I*3+2],U)}function g(M,v,y,R,_,A,C,b,E,I){const U=(y-C)/(b-C),O=o.normal_cache;c[v+0]=R,c[v+1]=_,c[v+2]=A+U*o.delta;const W=M+o.zd*3;l[v+0]=h(O[M+0],O[W+0],U),l[v+1]=h(O[M+1],O[W+1],U),l[v+2]=h(O[M+2],O[W+2],U),u[v+0]=h(o.palette[E*3+0],o.palette[I*3+0],U),u[v+1]=h(o.palette[E*3+1],o.palette[I*3+1],U),u[v+2]=h(o.palette[E*3+2],o.palette[I*3+2],U)}function x(M){const v=M*3;o.normal_cache[v]===0&&(o.normal_cache[v+0]=o.field[M-1]-o.field[M+1],o.normal_cache[v+1]=o.field[M-o.yd]-o.field[M+o.yd],o.normal_cache[v+2]=o.field[M-o.zd]-o.field[M+o.zd])}function m(M,v,y,R,_){const A=R+1,C=R+o.yd,b=R+o.zd,E=A+o.yd,I=A+o.zd,U=R+o.yd+o.zd,O=A+o.yd+o.zd;let W=0;const B=o.field[R],N=o.field[A],H=o.field[C],z=o.field[E],tt=o.field[b],ct=o.field[I],st=o.field[U],gt=o.field[O];B<_&&(W|=1),N<_&&(W|=2),H<_&&(W|=8),z<_&&(W|=4),tt<_&&(W|=16),ct<_&&(W|=32),st<_&&(W|=128),gt<_&&(W|=64);const vt=Ny[W];if(vt===0)return 0;const Mt=o.delta,wt=M+Mt,Q=v+Mt,K=y+Mt;vt&1&&(x(R),x(A),f(R*3,0,_,M,v,y,B,N,R,A)),vt&2&&(x(A),x(E),d(A*3,3,_,wt,v,y,N,z,A,E)),vt&4&&(x(C),x(E),f(C*3,6,_,M,Q,y,H,z,C,E)),vt&8&&(x(R),x(C),d(R*3,9,_,M,v,y,B,H,R,C)),vt&16&&(x(b),x(I),f(b*3,12,_,M,v,K,tt,ct,b,I)),vt&32&&(x(I),x(O),d(I*3,15,_,wt,v,K,ct,gt,I,O)),vt&64&&(x(U),x(O),f(U*3,18,_,M,Q,K,st,gt,U,O)),vt&128&&(x(b),x(U),d(b*3,21,_,M,v,K,tt,st,b,U)),vt&256&&(x(R),x(b),g(R*3,24,_,M,v,y,B,tt,R,b)),vt&512&&(x(A),x(I),g(A*3,27,_,wt,v,y,N,ct,A,I)),vt&1024&&(x(E),x(O),g(E*3,30,_,wt,Q,y,z,gt,E,O)),vt&2048&&(x(C),x(U),g(C*3,33,_,M,Q,y,H,st,C,U)),W<<=4;let ft,Rt,At,Vt=0,Gt=0;for(;Fo[W+Gt]!=-1;)ft=W+Gt,Rt=ft+1,At=ft+2,p(c,l,u,3*Fo[ft],3*Fo[Rt],3*Fo[At]),Gt+=3,Vt++;return Vt}function p(M,v,y,R,_,A){const C=o.count*3;if(o.positionArray[C+0]=M[R],o.positionArray[C+1]=M[R+1],o.positionArray[C+2]=M[R+2],o.positionArray[C+3]=M[_],o.positionArray[C+4]=M[_+1],o.positionArray[C+5]=M[_+2],o.positionArray[C+6]=M[A],o.positionArray[C+7]=M[A+1],o.positionArray[C+8]=M[A+2],o.material.flatShading===!0){const b=(v[R+0]+v[_+0]+v[A+0])/3,E=(v[R+1]+v[_+1]+v[A+1])/3,I=(v[R+2]+v[_+2]+v[A+2])/3;o.normalArray[C+0]=b,o.normalArray[C+1]=E,o.normalArray[C+2]=I,o.normalArray[C+3]=b,o.normalArray[C+4]=E,o.normalArray[C+5]=I,o.normalArray[C+6]=b,o.normalArray[C+7]=E,o.normalArray[C+8]=I}else o.normalArray[C+0]=v[R+0],o.normalArray[C+1]=v[R+1],o.normalArray[C+2]=v[R+2],o.normalArray[C+3]=v[_+0],o.normalArray[C+4]=v[_+1],o.normalArray[C+5]=v[_+2],o.normalArray[C+6]=v[A+0],o.normalArray[C+7]=v[A+1],o.normalArray[C+8]=v[A+2];if(o.enableUvs){const b=o.count*2;o.uvArray[b+0]=M[R+0],o.uvArray[b+1]=M[R+2],o.uvArray[b+2]=M[_+0],o.uvArray[b+3]=M[_+2],o.uvArray[b+4]=M[A+0],o.uvArray[b+5]=M[A+2]}o.enableColors&&(o.colorArray[C+0]=y[R+0],o.colorArray[C+1]=y[R+1],o.colorArray[C+2]=y[R+2],o.colorArray[C+3]=y[_+0],o.colorArray[C+4]=y[_+1],o.colorArray[C+5]=y[_+2],o.colorArray[C+6]=y[A+0],o.colorArray[C+7]=y[A+1],o.colorArray[C+8]=y[A+2]),o.count+=3}this.addBall=function(M,v,y,R,_,A){const C=Math.sign(R);R=Math.abs(R);const b=A!=null;let E=new ee(M,v,y);if(b)try{E=A instanceof ee?A:Array.isArray(A)?new ee(Math.min(Math.abs(A[0]),1),Math.min(Math.abs(A[1]),1),Math.min(Math.abs(A[2]),1)):new ee(A)}catch{E=new ee(M,v,y)}const I=this.size*Math.sqrt(R/_),U=y*this.size,O=v*this.size,W=M*this.size;let B=Math.floor(U-I);B<1&&(B=1);let N=Math.floor(U+I);N>this.size-1&&(N=this.size-1);let H=Math.floor(O-I);H<1&&(H=1);let z=Math.floor(O+I);z>this.size-1&&(z=this.size-1);let tt=Math.floor(W-I);tt<1&&(tt=1);let ct=Math.floor(W+I);ct>this.size-1&&(ct=this.size-1);let st,gt,vt,Mt,wt,Q,K,ft,Rt,At,Vt;for(vt=B;vt<N;vt++)for(wt=this.size2*vt,ft=vt/this.size-y,Rt=ft*ft,gt=H;gt<z;gt++)for(Mt=wt+this.size*gt,K=gt/this.size-v,At=K*K,st=tt;st<ct;st++)if(Q=st/this.size-M,Vt=R/(1e-6+Q*Q+At+Rt)-_,Vt>0){this.field[Mt+st]+=Vt*C;const Gt=Math.sqrt((st-W)*(st-W)+(gt-O)*(gt-O)+(vt-U)*(vt-U))/I,F=1-Gt*Gt*Gt*(Gt*(Gt*6-15)+10);this.palette[(Mt+st)*3+0]+=E.r*F,this.palette[(Mt+st)*3+1]+=E.g*F,this.palette[(Mt+st)*3+2]+=E.b*F}},this.addPlaneX=function(M,v){const y=this.size,R=this.yd,_=this.zd,A=this.field;let C,b,E,I,U,O,W,B=y*Math.sqrt(M/v);for(B>y&&(B=y),C=0;C<B;C++)if(O=C/y,I=O*O,U=M/(1e-4+I)-v,U>0)for(b=0;b<y;b++)for(W=C+b*R,E=0;E<y;E++)A[_*E+W]+=U},this.addPlaneY=function(M,v){const y=this.size,R=this.yd,_=this.zd,A=this.field;let C,b,E,I,U,O,W,B,N=y*Math.sqrt(M/v);for(N>y&&(N=y),b=0;b<N;b++)if(O=b/y,I=O*O,U=M/(1e-4+I)-v,U>0)for(W=b*R,C=0;C<y;C++)for(B=W+C,E=0;E<y;E++)A[_*E+B]+=U},this.addPlaneZ=function(M,v){const y=this.size,R=this.yd,_=this.zd,A=this.field;let C,b,E,I,U,O,W,B,N=y*Math.sqrt(M/v);for(N>y&&(N=y),E=0;E<N;E++)if(O=E/y,I=O*O,U=M/(1e-4+I)-v,U>0)for(W=_*E,b=0;b<y;b++)for(B=W+b*R,C=0;C<y;C++)A[B+C]+=U},this.setCell=function(M,v,y,R){const _=this.size2*y+this.size*v+M;this.field[_]=R},this.getCell=function(M,v,y){const R=this.size2*y+this.size*v+M;return this.field[R]},this.blur=function(M=1){const v=this.field,y=v.slice(),R=this.size,_=this.size2;for(let A=0;A<R;A++)for(let C=0;C<R;C++)for(let b=0;b<R;b++){const E=_*b+R*C+A;let I=y[E],U=1;for(let O=-1;O<=1;O+=2){const W=O+A;if(!(W<0||W>=R))for(let B=-1;B<=1;B+=2){const N=B+C;if(!(N<0||N>=R))for(let H=-1;H<=1;H+=2){const z=H+b;if(z<0||z>=R)continue;const tt=_*z+R*N+W,ct=y[tt];U++,I+=M*(ct-I)/U}}}v[E]=I}},this.reset=function(){for(let M=0;M<this.size3;M++)this.normal_cache[M*3]=0,this.field[M]=0,this.palette[M*3]=this.palette[M*3+1]=this.palette[M*3+2]=0},this.update=function(){this.count=0;const M=this.size-2;for(let v=1;v<M;v++){const y=this.size2*v,R=(v-this.halfsize)/this.halfsize;for(let _=1;_<M;_++){const A=y+this.size*_,C=(_-this.halfsize)/this.halfsize;for(let b=1;b<M;b++){const E=(b-this.halfsize)/this.halfsize,I=A+b;m(E,C,R,I,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}}const Ny=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Fo=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),ua=n=>Math.max(0,Math.min(1,n));function Oo(n){return n=ua(n),n*n*(3-2*n)}function Fy(n,t,e=.045){const i=ua(.5+.5*(t-n)/e);return n*i+t*(1-i)-e*i*(1-i)}const El=new Map;let qi;function Tl(n,t,e,i){const s=n+":"+t;if(El.has(s))return El.get(s);const r=48;qi??=new Uy(r,new kr,!1,!1,26e3),qi.reset(),qi.isolation=0;const a=n>=5,o=n===3&&t,c=[1,.79,.51][n-5],l=(t?[1.37,1.39,1.77,1.34,1.38,1.43,1.34,1.12]:[1.23,1.33,1.56,1.42,1.43,1.39,1.32,1.09])[n],u=e*(a?.81:t?.74:.63),h=i*(a?.8:.86),f=a?t?[[l*.98,-.347*c,.285*c,.156,.206,.1,-.035],[l*.88,.312*c,.215*c,.15,.164,-.028,.014],[l,.014,-.45*c,.229,.184,.045,.145]]:[[l,-.337*c,0,.181,.364,.119,.03],[l*.93,.31*c,0,.184,.303,.038,-.025]]:o?[[l,0,.242,.188,.18,.063,-.034],[l*.92,0,-.22,.173,.165,.053,.018]]:[[l,.048,n===2?.095:-.028,u,h,n===1?.123:.068,n===1?-.052:.018]],d=o?.57:n===5?.245:n===6?.32:.45,g=.8,x=1.26,m=-.87;for(let M=0;M<r;M++){const v=-(M*2/r-1)*x-m,y=Math.max(0,v/l),R=.93-.16*Oo(y/d),_=Oo((y-d+.26)/.43),A=f.map(([C,b,E,I,U,O,W])=>{const B=ua(v/C),N=Oo((B-.62)/.38),H=f.length>1?Oo((B-d+.32)/.95)**.55:B,z=(1-.31*B-.36*B*B)*Math.sqrt(ua((1-B)/.11));return[b*H+O*N,E*H+W*N,I,U,z,C]});for(let C=0;C<r;C++)for(let b=0;b<r;b++){const E=(b*2/r-1)*g,I=(C*2/r-1)*g;let U=10;for(const[O,W,B,N,H,z]of A){const tt=(E-O)/B,ct=(I-W)/N,st=a||n===3?.13*Math.exp(-ct*ct*9):0,gt=Math.sqrt(tt*tt*(1+st)+ct*ct);U=Fy(U,Math.max((gt-H)*Math.min(B,N),v-z))}f.length>1&&_<1&&(U=(Math.hypot(E/u,I/h)-R)*u*(1-_)+U*_),qi.field[b+r*(C+r*M)]=-Math.max(U,-v+.085)}}qi.update();const p=new Ye;for(const M of["position","normal"])p.setAttribute(M,new on(qi.geometry.attributes[M].array.slice(0,qi.count*3),3));return p.scale(g,g,x),p.translate(0,0,m),El.set(s,p),p}function Oy(n,t){let e;try{e=new df({antialias:!0,alpha:!0})}catch{return{unavailable:!0,reset(){},zoom(){},update(){}}}e.setPixelRatio(Math.min(2,devicePixelRatio)),n.append(e.domElement);const i=new vc,s=new zr(-5,5,5,-5,.1,100),r=new pf(s,e.domElement);r.enablePan=!1,r.minZoom=.7,r.maxZoom=2.4,s.position.set(0,-3,20),r.update(),r.saveState();const a=new Os;i.add(a,new yc(16775935,13404313,1.7));for(let[B,N,H,z]of[[-4,6,8,2.1],[5,-4,4,.65]]){let tt=new Sc(16777215,z);tt.position.set(B,N,H),i.add(tt)}const o=[[.47,2.54],[1.33,2.33],[2,1.87],[2.43,1.14],[2.68,.33],[2.84,-.62],[2.92,-1.72],[2.94,-2.78]],c=(B,N,H=0)=>new q(B,N,H),l=new Qg([...o.map(([B,N])=>c(-B,N)).reverse(),...o.map(([B,N])=>c(B,N))]);function u(B,N,H,z){let tt=[],ct=[],st=[];for(let Mt=0;Mt<=B;Mt++)for(let wt=0;wt<N;wt++){let[Q,K,ft,Rt]=H(Mt/B,wt*2*Math.PI/N);tt.push(Q,K,ft),st.push(Rt,Rt,Rt);let At=Mt*N+wt,Vt=Mt*N+(wt+1)%N;Mt&&ct.push(At-N,Vt-N,At,Vt-N,Vt,At)}let gt=new Ye;gt.setAttribute("position",new Re(tt,3)),gt.setAttribute("color",new Re(st,3)),gt.setIndex(ct),gt.computeVertexNormals();let vt=new Ue(gt,new Gs({color:z,vertexColors:!0,side:tn,roughness:.38}));return a.add(vt),vt}const h=u(340,80,(B,N)=>{let H=Math.max(0,Math.min(1,(B-.04)/.92)),z=l.getPoint(H),tt=l.getTangent(H),ct=(B-.04-.92*H)*23;z.addScaledVector(tt,ct);let st=(.62+.23*Math.abs(H*2-1)+.035*Math.cos(H*30*Math.PI))*Math.sqrt(Math.max(0,1-(ct/.92)**2)),gt=st*Math.cos(N);return[z.x-tt.y*gt,z.y+tt.x*gt,st*Math.sin(N)*.78-.53,.88-.38*Math.max(0,Math.sin(N))**8]},15700123);function f(B,N,H,z,tt,ct,st){const gt=B.geometry.attributes.position,vt=[];function Mt(K,ft){let Rt=K*H+ft%H;vt.push(gt.getX(Rt),gt.getY(Rt),gt.getZ(Rt))}for(let K of z)for(let ft=0;ft<H;ft++)Mt(K,ft),Mt(K,ft+1);for(let K=0;K<H;K+=tt)for(let ft=0;ft<N;ft++)Mt(ft,K),Mt(ft+1,K);const wt=new Ye;wt.setAttribute("position",new Re(vt,3));const Q=new Kg(wt,new nf({color:ct,transparent:!0,opacity:st,depthWrite:!1,depthTest:!1}));return B.add(Q),Q}const d=f(h,340,80,Array.from({length:35},(B,N)=>N*10),8,6597053,.26),g=new va(.073,12,8),x=new lu(.085,.118,24);function m(B,N,H,z,tt,ct){const st=new Ue(N,new kr({color:H,transparent:!0,depthWrite:!1,depthTest:!1,side:tn}));return st.position.set(z,tt,ct),st.renderOrder=5,B.add(st),st}const p=new Ue(h.geometry,new Gs({color:15193773,transparent:!0,opacity:.52,depthWrite:!1,side:tn}));p.position.z=-.94,p.scale.set(.99,.99,1.25),a.add(p);const v=new ni({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}",side:tn}),y=bl(12381951),R=bl(8505085),_=bl(5767130),A=new kr({visible:!1}),C=[y,R,_];let b=1;const E=new Gs({color:16770488,roughness:.6,side:tn});let I="";const U=[];for(let B of[-1,1])o.forEach(([N,H],z)=>{let tt=z>=5,ct=z<3,st=[.47,.41,.45,.42,.43,.57,.54,.5][z],gt=[.33,.32,.4,.49,.5,.59,.57,.52][z];const vt=Gt=>Math.sign(Gt)*Math.abs(Gt)**(ct?.74:.62);let Mt=u(68,96,(Gt,F)=>{let ae=Gt>.55,kt=ae?Math.cos((Gt-.55)/.45*Math.PI/2):.66+.34*Math.sin(Gt/.55*Math.PI/2),Bt=kt*vt(Math.cos(F)),Lt=kt*vt(Math.sin(F)),te=(_t,bt,D)=>Math.exp(-((Bt-_t)**2+(Lt-bt)**2)/D),V=0;if(ct)V=.22*te(0,.22,z===2?.34:.5)+.08*te(.55,.3,.22)+.08*te(-.55,.3,.22);else for(let _t of[-1,1])V+=tt?.18*te(.46,_t*.47,.16)+.21*te(-.46,_t*.47,.16):.23*te(0,_t*.48,.23);let ht=ae?.57+.16*Math.sqrt(1-kt*kt)+V-.07*te(0,0,.2):-.28+.85*Gt/.55;return[Bt*st,Lt*gt,ht,ae?.78+V*1.1-.17*te(0,0,.12):.36+.44*Gt/.55]},16775658);Mt.position.set(B*N,H,0);let wt=l.getTangent((7.5+B*(z+.5))/15);Mt.rotation.z=Math.atan2(wt.y,wt.x);let Q=document.createElement("button");Q.className="number",n.append(Q);let K=f(Mt,68,96,[0,22,38,48,55,61],8,10280685,.52),ft=Array.from({length:6},(Gt,F)=>{let ae=F<3?0:1,kt=B*(ae?1:-1)*(1-F%3)*st*.62,Bt=(ae?-1:1)*gt*.83;return[m(Mt,g,16777215,kt,Bt,.42),m(Mt,x,16733289,kt,Bt,.42)]}),Rt=document.createElement("span");Rt.className="badge",n.append(Rt);const At=new Ue(new Ye,E);Mt.add(At);const Vt={roots:At,w:st,h:gt,solid:Mt.material,lines:K,marks:ft,badge:Rt,mesh:Mt,label:Q,side:B,i:z,pos:c(B*N-wt.y*(gt+.57),H+wt.x*(gt+.57),.4)};Q.onclick=()=>t(Vt.n),U.push(Vt)});function O(){if(!(!n.clientWidth||!n.clientHeight)){for(const B of C)B.uniforms.size.value=e.getPixelRatio()*Math.min(3.6,Math.max(1.55,b*s.zoom*.042));s.updateMatrixWorld(),e.render(i,s);for(let{label:B,pos:N,mesh:H,badge:z,marks:tt}of U){if(!z.hidden){let st=H.position.clone().applyMatrix4(a.matrixWorld).project(s);z.style.left=(st.x+1)*50+"%",z.style.top=(1-st.y)*50+"%"}for(let[,st]of tt)st.visible&&st.quaternion.copy(H.getWorldQuaternion(new Bi).invert().multiply(s.quaternion));let ct=N.clone().applyMatrix4(a.matrixWorld).project(s);B.style.left=(ct.x+1)*50+"%",B.style.top=(1-ct.y)*50+"%"}}}new ResizeObserver(()=>{if(!n.clientWidth||!n.clientHeight)return;let B=n.clientWidth,N=n.clientHeight,H=Math.max(10/B,8.65/N)/2;Object.assign(s,{left:-B*H,right:B*H,top:N*H,bottom:-N*H}),s.updateProjectionMatrix(),b=1/(2*H),e.setSize(B,N),O()}).observe(n),r.addEventListener("change",O);let W;return e.domElement.onpointerdown=B=>W=[B.clientX,B.clientY],e.domElement.onclick=B=>{if(!W||Math.hypot(B.clientX-W[0],B.clientY-W[1])>5)return;let N=new r0,H=n.getBoundingClientRect();N.setFromCamera({x:2*(B.clientX-H.left)/H.width-1,y:1-2*(B.clientY-H.top)/H.height},s);let z=N.intersectObjects(U.flatMap(tt=>[tt.mesh,...tt.roots.visible?[tt.roots]:[]]),!1)[0];z&&t(U.find(tt=>tt.mesh===z.object||tt.roots===z.object).n)},{toothShape(B){const N=U.find(H=>H.i===B%10-1);return{crown:N.mesh.geometry,root:Tl(N.i,B<30,N.w,N.h),w:N.w,h:N.h}},profiles(B){const N=U.find(Q=>Q.i===B%10-1&&Q.side===([1,4].includes(Math.floor(B/10))?-1:1));if(!N)return;const H=B<30,z=new vc,tt=n.clientWidth||480,ct=n.clientHeight||410,st=new zr(-2.15,2.15,1.48,-1.48,.1,25);st.position.set(0,0,10),z.add(new yc(16775922,11836301,1.72));const gt=new Sc(16777215,2.5);gt.position.set(-3,5,4),z.add(gt);const vt=N.solid.clone();vt.color.set(16775661),vt.visible=!0,vt.vertexColors=!1;for(const Q of[-1,1]){const K=new Ue(N.mesh.geometry,vt),ft=new Ue(Tl(N.i,H,N.w,N.h),E);K.add(ft),ft.scale.x=N.side,K.rotation.order="XYZ",K.rotation.x=H?Math.PI/2:-Math.PI/2,K.rotation.z=Q===-1?H?.17:Math.PI+.17:Math.PI/2+.06,K.position.set(Q*1.02,H?-.37:.37,0),z.add(K)}const Mt=document.createElement("canvas");Mt.width=640,Mt.height=440;const wt=Mt.getContext("2d");return e.setSize(640/e.getPixelRatio(),440/e.getPixelRatio(),!1),e.render(z,st),wt.drawImage(e.domElement,0,0),e.setSize(tt,ct),vt.dispose(),O(),Mt},reset:()=>{r.reset(),O()},zoom:B=>{s.zoom=ra.clamp(s.zoom*B,.7,2.4),s.updateProjectionMatrix(),O()},update(B,N,H,z,tt,ct){const st=z==="wire",gt=z==="radio",vt=z==="layers",Mt=z==="dots",wt=gt||vt||Mt,Q=z!=="solid"&&(!vt||ct.findings);I!==z&&(s.position.set(Mt?5:0,Mt?-12:wt?-15:-3,Mt?17:wt?13:20),s.zoom=1,s.updateProjectionMatrix(),r.update(),r.saveState(),I=z),h.material.visible=z==="solid"||vt&&ct.gums,h.material.transparent=vt,h.material.opacity=vt?.55:1,h.material.depthWrite=!vt,d.visible=st,p.visible=vt&&ct.bone,a.scale.y=B>2?-1:1;for(let K of U){let{mesh:ft,label:Rt,side:At,i:Vt}=K,Gt=K.n=(B>2?At<0?4:3:At<0?1:2)*10+Vt+1,F=N[Math.floor(Gt/10)-1].teeth[Vt];ft.visible=!0,ft.material=Mt?A:gt&&!F.is_missing?v:K.solid,K.solid.visible=!st&&!F.is_missing&&(!vt||ct.crowns),K.roots.visible=wt&&!F.is_missing&&(!vt||ct.roots),wt&&(K.roots.material=Mt?A:gt?v:E,K.roots.geometry=Tl(Vt,B<=2,K.w,K.h),K.roots.scale.x=At),Mt&&(K.cloud||(K.cloud=new uh(Sl(ft.geometry),y),K.fibers=new uh(Sl(K.roots.geometry),R),ft.add(K.cloud),K.roots.add(K.fibers)),K.cloud.material=Gt===H?_:y,K.fibers.material=Gt===H?_:R,K.fibers.geometry=Sl(K.roots.geometry)),K.cloud&&(K.cloud.visible=K.fibers.visible=Mt&&!F.is_missing),K.lines.visible=st,K.lines.material.color.set(F.is_missing?8820133:Gt===H?3211215:10610170),K.lines.material.opacity=F.is_missing?.18:Gt===H?.95:.55,K.badge.textContent=F.is_missing?"×":Cr(F).join(" "),K.badge.hidden=!Q||!K.badge.textContent;const ae=[...F.measurements.buccal,...F.measurements.lingual];K.marks.forEach(([kt,Bt],Lt)=>{let te=ae[Lt],V=te[tt];kt.visible=Q&&!F.is_missing&&V!=null,kt.material.color.set(V>=6?16744532:V>=4?16764763:3467207),Bt.visible=Q&&!F.is_missing&&te.bop===!0}),K.solid.color.set(Gt===H?2344117:F.measurements.buccal[0].pd!=null?12185314:16775658),Rt.textContent=Gt,Rt.className="number"+(H===Gt?" active":"")+(F.is_missing?" missing":"")}O()}}}Gf({icons:{Box:by,CircleHelp:Ey,Download:wy,RotateCcw:Dy,Plus:Py,Minus:Ry,AudioLines:Sy,Mic:Ay,ArrowRight:yy,Undo2:Iy,CornerDownLeft:Ty,Play:Cy,Table2:Ly}});const X=n=>document.getElementById(n),Ie=X("words"),Fe=X("modal"),Mn=X("preview");let me=Of(),Yt=1,sr=[],ye,_u=!1,Kt;const mi=()=>me.length===1,ii=()=>mi()?0:Yt-1,Se=()=>me[ii()],Di=["右上","左上","左下","右下"],an=["外側","內側"],Wf=(n=ii())=>mi()?"全口":Di[n],Wr=n=>Math.floor(n/10),Ta=(n,t)=>t.pd==null?"·":hs(Se())==="pd"?t.pd+(t.margin_mm===null?"":xu(t)):t.pd+"/"+t.al,xu=n=>n.cej==="hidden"?"看不到":n.margin_mm===null?"–":n.margin_mm>0?"退"+n.margin_mm:n.margin_mm<0?"蓋"+-n.margin_mm:"平";function vu(n){if(Tt&&!Kt){const t=Tt.spans.findLast(e=>e.n===n);if(t)return sp(n,t.j)}en()&&(Yt=Math.floor(n/10),Dn(),wc(ze(Se(),n)))}const Bn=Oy(X("scene"),vu);let jf=[4,6];const By=bp(X("clinical"),vu,(n,t)=>{jf=[n,t],Dn()}),ky=aM(X("pan"),vu);Bn.unavailable&&(X("views").querySelector('[data-view="radio"]').textContent="牙根圖");X("plus").onclick=()=>Bn.zoom(1.2);X("minus").onclick=()=>Bn.zoom(.83);X("reset").onclick=Bn.reset;document.querySelectorAll(".wave").forEach(n=>n.innerHTML=[6,13,8,20,12,28,16,42,23,14,34,20,11,25,14,7].map((t,e)=>'<div style="height:'+t+"px;animation-delay:-"+e*.13+'s"></div>').join(""));function en(){if(Kt||Ie.value.trim()){let n=X("pending");n||(n=document.createElement("div"),n.id="pending",n.className="warn",n.role="status",Mn.prepend(n)),n.textContent=Kt?"請先停止錄音。":"還有草稿，請先確認寫入或取消。",Mn.scrollTop=0;let t=X("pendingHint");return t||(t=document.createElement("button"),t.id="pendingHint",document.body.append(t),t.onclick=()=>{(Kt?X("mic"):Mn).scrollIntoView({block:"center"}),t.remove()}),t.textContent=Kt?"錄音中 · 回到麥克風":"草稿尚未確認 · 前往核對",clearTimeout(ud),ud=setTimeout(()=>t.remove(),4500),!1}return!0}function eo(n){sr.push({q:Yt,s:Se()}),me[ii()]=n,xi()}function xi(){yu(),_u=!1,X("restDone").textContent="",X("pendingHint")?.remove(),document.querySelector(".right").classList.remove("spoken"),Pc(),uM(),Tt=null,Ui.clear(),Cn.clear(),ss.clear(),Ie.value="",ye=null,Mn.replaceChildren(),ki(!1),Dn()}function es(n){let t=structuredClone(Se());n(t),Fe.close(),eo(t)}function pn(n){Fe.innerHTML=n+'<button id="close">關閉</button>',X("close").onclick=()=>Fe.close(),Fe.showModal()}function wc(n){let t=n.tooth;const e=Hc(n);if(pn("<h2>"+t+" 號牙 · "+Di[Wr(t)-1]+(n.is_implant?" · 植體":"")+"</h2>"+(n.is_missing?"已標記缺牙":'<div id="grades"></div><button class="solid" id="save">儲存分級</button>')+'<div class="row"><button id="missing">'+(n.is_missing?"恢復牙位":e?"標記缺牙，清掉這顆的資料":"標記缺牙")+"</button>"+(n.is_missing?"":'<button id="implant">'+(n.is_implant?"改回自然牙":"標成植體")+"</button>")+"</div>"+[0,1].filter(s=>Oc(n,s)).map(s=>'<button data-unskip="'+s+'">'+an[s]+"已留白，改回要報</button>").join("")),!n.is_missing){let s=document.createElement("table");s.style.minWidth="0",s.innerHTML="<tr><th>位點</th><th>PD</th><th>"+(n.is_implant&&n.report==="pair"?"第二個數字":"AL")+"</th><th>BOP</th></tr>"+[0,1].map(a=>Qt(n,a).map((o,c)=>"<tr><td>"+an[a]+qe[a?2-c:c]+"</td><td>"+(o.pd??"–")+(o.margin_mm===null&&!o.cej?"":" "+xu(o))+"</td><td>"+((n.is_implant?o.al:Ni(n,o))??"–")+"</td><td>"+(o.bop==null?"–":o.bop?"出血":"未出血")+(o.pus?"、溢膿":"")+"</td></tr>").join("")).join(""),Fe.querySelector("h2").after(s);const r=Bn.profiles?.(t);if(r){let a=document.createElement("section");a.className="profile",a.innerHTML="<b>"+t+" · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>",a.lastChild.before(r),s.before(a)}}if(X("missing").onclick=()=>es(s=>ta(s,t,!n.is_missing)),Fe.querySelectorAll("[data-unskip]").forEach(s=>s.onclick=()=>es(r=>Pr(ze(r,t),+s.dataset.unskip,!1))),n.is_missing)return;X("implant").onclick=()=>es(s=>{const r=ze(s,t);r.is_implant=!n.is_implant,r.is_implant&&qs(r,"furcation",null)});const i=YM(X("grades"),n);X("save").onclick=()=>{const s=i();es(r=>{for(const[a,o]of Object.entries(s))qs(ze(r,t),a,o)})}}function zy(n,t,e,i){let s=ze(Se(),n),r=Qt(s,t)[e];if(i)return es(h=>Qt(ze(h,n),t)[e].bop=r.bop?null:!0);const a=s.report==="pd",o=(h,f)=>f+' <input type="number" required min="0" max="19" id="'+h+'" value="'+(r[h]??"")+'">',c=(h,f)=>'<option value="'+h+'"'+(String(r.cej??r.margin_mm??"")===String(h)?" selected":"")+">"+f+"</option>",l=Array.from({length:15},(h,f)=>f+1);pn("<h2>"+n+" "+an[t]+qe[t?2-e:e]+'（mm）</h2><form><div class="row">'+o("pd","PD")+(a?'牙齦邊緣 <select id="edge">'+c("","沒量")+c(0,"和 CEJ 齊平")+l.map(h=>c(h,"退縮 "+h)).join("")+l.map(h=>c(-h,"蓋過 "+h)).join("")+c("hidden","看不到 CEJ")+"</select>":o("al",s.is_implant?"第二個數字":"AL"))+'</div><label><input type="checkbox" id="pus"'+(r.pus?" checked":"")+'/> 溢膿</label><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>');let u="";X("pd").focus(),Fe.querySelector("form").onsubmit=h=>{h.preventDefault();const f={pd:+X("pd").value,al:a?null:+X("al").value},d=a?X("edge").value:"",g=d===""||d==="hidden"?null:+d,x=d==="hidden"?"hidden":null,m=[f.pd,f.al,d].join();if(g!==null&&f.pd+g<0){X("second").textContent="算出來 AL 會小於 0，有一個量錯了，請重量。";return}const p={...s,measurements:structuredClone(s.measurements)};Object.assign(Qt(p,t)[e],f,{margin_mm:g,cej:x});const M=zi(Fi(p,t),e);if(M&&u!==m){u=m,X("second").textContent=M+"，數值少見。確定的話再按一次就會記錄。";return}const v=X("pus").checked||(r.pus===null?null:!1);es(y=>{const R=ze(y,n);md(y,R,t,e,f),Object.assign(Qt(R,t)[e],{margin_mm:g,cej:x,pus:v})})}}let Tt=null,rr=null,Ws=!1,Be="pano",Ko="pd";const sd=()=>Object.fromEntries(Array.from(X("layers").querySelectorAll("input"),n=>[n.id,n.checked]));X("layers").onchange=()=>Dn();for(const n of X("views").children)n.onclick=()=>{Be===n.dataset.view&&Bn.reset(),Be=n.dataset.view;const t=Be==="pano"||!!Bn.unavailable;if(X("stage").classList.toggle("expanded",t),X("pan").hidden=!t,location.protocol!=="file:")try{history.replaceState(null,"","#"+Be)}catch{}for(const e of X("views").children)e.setAttribute("aria-pressed",e===n);X("stage").classList.toggle("xray",Be==="wire"||Be==="radio"||Be==="dots"),X("scale").hidden=Be==="solid",X("layers").hidden=Be!=="layers",X("sketch").hidden=Be!=="layers"&&Be!=="radio"&&Be!=="dots",document.querySelector(".legend").hidden=Be!=="solid",Dn()};X("metric").onchange=n=>{Ko=n.target.value,Dn()};function Mu(){X("present").hidden=!!Kt||!!Ie.value.trim()||!me.some(n=>yn(n).some(t=>kn(t).some(e=>Ni(t,e)!==null)))}X("present").onclick=()=>{en()&&mf(me,Bn)};function Dn(){Ve.sync(),Mu();const n=me.slice();Tt&&(n[ii()]=Tt.s);const t=vd(n),e=t[Yt-1],i=hs(n[0])==="pd";let s=n[ii()],r=ie(s),a=r?.t.tooth,o=n.reduce((_,A)=>_+yn(A).length*6,0),c=n.reduce((_,A)=>_+A.h.length,0);X("progress").innerHTML=(Tt?"含草稿 <b>":"全口進度 <b>")+c+" / "+o+' 位點</b><div class="track"><div style="width:'+(o?c/o*100:0)+'%"></div></div>',X("quadrants").innerHTML=Di.map((_,A)=>'<button class="'+(Yt===A+1?"chosen":"")+'">'+_+" Q"+(A+1)+"</button>").join(""),Array.from(X("quadrants").children).forEach((_,A)=>_.onclick=()=>{en()&&(Yt=rr=A+1,xi(),Dn())}),X("arch").textContent=Yt<3?"上顎":"下顎",X("clinical").hidden=Be!=="pano";const[l,u]=Be==="pano"&&Ko==="pd"?jf:[4,6];if(X("range1").textContent="0–"+(l-1),X("range2").textContent=l===u-1?l:l+"–"+(u-1),X("range3").textContent="≥"+u,Be==="pano"||Bn.unavailable){const _=Tt?.spans.at(-1),A=_&&(!r||r.j===_.j)?_:!r&&_i==="sample"&&!e.teeth[5].is_missing?{n:Yt*10+6,j:0}:null;Be==="pano"&&By(e,A?.n??a??e.h.at(-1)?.n??Yt*10+1,A?.j??r?.j??e.h.at(-1)?.j??0,r,!!Tt),ky(t,Yt,r,A,Ko,Be,sd(),Bn.unavailable,l,u)}else Bn.update(Yt,t,a,Be,Ko,sd());const h=r?.gaps??[];if(X("target").innerHTML=r?"<strong>"+a+"</strong><div><b>"+(Tt&&!r.wait?"下一點 · ":"")+Di[Wr(a)-1]+" · "+an[r.j]+" · "+(h.length?"還有 "+h.length+" 面沒報":r.wait?"等待繞回":qe[r.j?2-r.p:r.p])+"</b><br><small>"+(h.length?[...new Set(h.map(_=>_.t.tooth+" "+an[_.j]))].join("、")+"。說「跳到 "+h[0].t.tooth+"」回去報":r.wait?"說「繞回」切換至"+rn(s)[r.leg+1].name:Is(s)===0?"可先宣告缺牙，或直接報數":r.order.map(_=>qe[r.j?2-_:_]).join(" → ")+(i?"　只報 PD":"　PD / AL")+" · 綠框"+(dp(Wr(a),r.j,r.order)?"往左 ←":"往右 →")+" · 每面說完接「下一顆」")+"</small></div>"+rd()+'<div class="sp"></div><button id="info">'+(Is(s)?"牙位詳情":"設定缺牙")+"</button>":"<b>"+(mi()?"全口":"本象限")+"已完成 · 可補註"+(mi()?"":"或切換象限")+"</b>"+rd(),X("way").textContent="報法："+VM(n),X("way").disabled=!!Kt,Tt&&Be==="pano"&&Tt.spans.length){const _=document.querySelector("#magnify .readings b");_&&_.prepend("草稿 · ")}r&&(X("info").onclick=()=>{if(!en())return;if(Is(s))return wc(ze(Se(),a));pn("<h2>設定缺牙 · "+Di[Yt-1]+'</h2>選取缺牙牙位<div class="opts">'+Al(e).map(A=>'<button data-tooth="'+A.tooth+'" class="'+(A.is_missing?"solid":"")+'">'+A.tooth+"</button>").join("")+'</div><button id="save">套用</button>');let _=[...Fe.querySelectorAll(".opts button")];_.forEach(A=>A.onclick=()=>A.classList.toggle("solid")),X("save").onclick=()=>es(A=>_.forEach(C=>{const b=+C.dataset.tooth,E=C.classList.contains("solid");E!==ze(A,b).is_missing&&ta(A,b,E)}))}),X("undo").disabled=!sr.length||!!Kt||!!Ie.value.trim(),X("back").disabled=!s.h.length,Jo(),X("wrap").disabled=!Vr(s),X("qname").textContent=Di[Yt-1]+" Q"+Yt;const f=_=>Al(e).map(_).join("");let d='<tr><th colspan="2">牙位 FDI</th>'+f(_=>'<th colspan="3" class="'+(_.tooth===a?"current":"")+'" data-i="'+_.tooth%10+'">'+_.tooth+(_.is_missing?" 缺牙":_.is_implant?" 植體":"")+"</th>")+"</tr>";const g=["pd",...i?["margin_mm"]:[],"al","bop"];e.teeth.some(_=>kn(_).some(A=>A.pus!==null))&&g.push("pus");const x={margin_mm:"邊緣",pus:"溢膿"},m=(_,A,C,b)=>{const E=Qt(_,A)[C];if(b==="margin_mm")return E.pd===null?"–":xu(E);if(b==="bop"||b==="pus")return E[b]?"●":E[b]===!1?"−":"○";if(b==="al"&&_.is_implant&&!i){const I=Qt(ze(s,_.tooth),A)[C].al;return I===null?"–":"("+I+")"}return E[b]??"–"};for(let _ of[0,1]){d+='<tr><th rowspan="'+(g.length+1)+'">'+an[_]+"</th><th>位點</th>"+f(()=>pi(Yt,_).map(A=>"<th>"+qe[_?2-A:A]+"</th>").join(""))+"</tr>";for(let A of g)d+="<tr><th>"+(x[A]??A.toUpperCase())+"</th>"+f(C=>C.is_missing?'<td colspan="3">×</td>':pi(Yt,_).map(b=>{const E=Qt(C,_)[b],I=A==="pd"||A==="al"?zi(Qt(C,_),b):"";return'<td class="'+(r&&!r.wait&&C.tooth===a&&_===r.j&&b===r.p?"cursor":"")+'"><button class="'+((A==="bop"||A==="pus")&&E[A]?"red":E[A]!=null?"filled":"")+(I?' odd" title="請再確認：'+I:A==="al"&&C.is_implant&&!i?'" title="植體的第二個數字，不是 AL':"")+'" data-edit="'+[C.tooth,_,b,+(A==="bop")].join()+'">'+m(C,_,b,A)+"</button></td>"}).join(""))+"</tr>"}for(let _ of Ze)d+='<tr><th colspan="2">'+$M(e,_)+"</th>"+f(A=>'<td colspan="3"><button data-i="'+A.tooth%10+'"'+qM(A,_)+"</button></td>")+"</tr>";const p=X("grid"),M=p.scrollLeft;p.innerHTML="<table>"+d+"</table>";const v=p.querySelector("td.cursor");if(v&&(Tt||!M||p.dataset.q!==String(Yt))){const _=v.getBoundingClientRect().left-p.getBoundingClientRect().left+p.scrollLeft;p.scrollLeft=_-p.clientWidth/2}else p.scrollLeft=M;p.dataset.q=String(Yt),X("grid").querySelectorAll("[data-i]").forEach(_=>_.onclick=()=>en()&&wc(ze(Se(),Yt*10+ +_.dataset.i))),X("grid").querySelectorAll("[data-edit]").forEach(_=>_.onclick=()=>en()&&zy(..._.dataset.edit.split(",").map(Number))),X("qname").textContent+=Tt?" · 未寫入":s.unchecked?" · 未核對":"",bu();const y=i?"三二三":"三四 三四 五六";let R={0:[Yt+"4、"+Yt+"8缺牙",y,"下一顆"],1:[y,"下一顆",i?"退縮一二一":"遠心出血","重來"],3:[Yt+"7動搖度二",Yt+"6根叉一"]};R=R[Is(s)===2?1:Is(s)],X("quick").innerHTML=R.map(_=>"<button>"+_+"</button>").join("");for(let _ of X("quick").children)_.onclick=()=>{Kt||fn(Ie.value+" "+_.textContent)}}function rd(){const n=Tt?.spans.at(-1);if(!n)return"";const{n:t,j:e,p:i}=n,s=ze(Tt.s,t),r=Fi(s,e),a=Qt(s,e)[i],o=Tt.maybeTooth.find(c=>c.n===t&&c.j===e&&c.p===i);return'<div class="got'+(zi(r,i)||o?" odd":"")+'"><small>剛收到 '+t+" "+an[e]+qe[e?2-i:i]+"</small><b>"+Ta(s,a)+(a.bop?'<i class="red">●</i>':"")+"</b>"+(o?"<small>也可能是 "+o.tooth+" 號牙</small>":"")+"</div>"}function fn(n){Kt&&Ie.value===n.trim()||(Ie.value=n.trim(),gi())}function gi(){if(X("mic").setAttribute("aria-label",Kt?"停止報數":"開始語音"),X("pendingHint")?.remove(),Mn.replaceChildren(),ye=null,Tt=null,Ws=!1,yu(),!Ie.value.trim()){Kt||ki(!1),Dn();return}const n=(s,r="")=>{r&&r!=="aside"&&!/缺牙，請確認本組屬於|^本面尚差/.test(s)&&(Ws=!0),Mn.append(Object.assign(document.createElement("div"),{textContent:s,className:r}))};try{Tt=ye=jc(Se(),Ie.value),od(),n(ye.log.join("　"));const s=Kn(Se())===1?" 個數字":" 組";if(ye.s.h.length>Se().h.length){const r=ie(ye.s);n("本批新增 "+(ye.s.h.length-Se().h.length)+" 點 · "+(r?r.wait?r.gaps.length?"還有 "+r.gaps.length+" 面沒報":an[r.j]+"完成":"下一點 "+r.t.tooth+" "+an[r.j]+qe[r.j?2-r.p:r.p]:(mi()?"全口":"本象限")+"完成")),r&&!r.wait&&r.left<3&&n("本面尚差 "+r.left+s+"，請確認有無漏報。","warn")}ye.warn.forEach(r=>n(r,"warn")),ye.early.length&&n(ye.early.join("、")+"還沒有深度就先記了，前面可能漏報，請核對。","warn");for(const{n:r,j:a,p:o}of ye.spans){const c=ze(ye.s,r),l=Fi(c,a),u=Qt(c,a)[o],h=zi(l,o);h&&n("請再確認 "+r+" "+an[a]+qe[a?2-o:o]+" "+Ta(c,u)+"："+h+"。沒錯就直接寫入。","warn")}Kn(Se())===2&&ye.spans.some(({offset:r})=>/^1[0-9]/.test(ye.marked.slice(r,r+2)))&&n("請核對分組，兩位數請用 10/11 或「十、十一」。","warn")}catch(s){Tt=s.prefix||null,od(),Ws=!0,!Kt&&Tt?.asks.length?Mn.append(cy(Tt,r=>{ss.clear(),fn(r)})):n(Kt&&(Tt?.tail?.length===1||Tt?.asks.length&&!ip())?"等待下一碼…":s.message,"warn")}if(_u&&n("這段草稿是上次留下的，還沒確認，請核對後再寫入。","warn"),Tt&&!Tt.asks.length)for(const{n:s,j:r,p:a,tooth:o,text:c}of Tt.maybeTooth){if(n(s+" "+an[r]+qe[r?2-a:a]+" 先記成深度，也可能是 "+o+" 號牙。沒錯就直接寫入。","warn"),Kt)continue;const l=document.createElement("button");l.className="swap",l.textContent="改成 "+o+" 號牙",l.onclick=()=>{ss.clear(),fn(c),Aa()},Mn.append(l)}Tt?.aside.length&&n("放旁邊沒有記錄："+Tt.aside.map(s=>"「"+s+"」").join("、"),"aside");const t=Tt?.log.filter(s=>/^跳到 \d/.test(s))??[];if(t.length&&to[Ke.value].fewWords&&n("離線語音聽到「"+t.join("、")+"」，請核對牙號。","warn"),mi()&&Tt){const s=Tt.spans.at(-1)?.n??ie(Tt.s)?.t.tooth;s&&(Yt=Wr(s))}Dn(),!Kt&&ye&&Ui.size&&n("語音曾修訂已完成的牙面，請先核對橘框。","warn"),!Kt&&Tt?.broken.length&&n("橘框旁有聽不懂的話，可能少了一組，請先核對。","warn"),!Kt&&Tt&&Cn.size&&n("橘框內有一碼拖得較長，可能是重複的數字少聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。","warn");let e=document.createElement("div");if(e.className="row",Mn.append(e),ye?.log.length){let s=document.createElement("button");if(s.className="solid",s.textContent="確認寫入",s.disabled=!!Kt,s.onclick=()=>Su(),e.append(s),Vr(ye.s)&&!Kt){const r=document.createElement("button");r.textContent="接續繞回",r.onclick=()=>fn(Ie.value+" 繞回 "),e.append(r)}}let i=document.createElement("button");i.textContent="取消",i.disabled=!!Kt,i.onclick=xi,e.append(i),Mn.scrollTop=Mn.scrollHeight}Ie.oninput=()=>{Ve.from("typed"),gi()};Ie.onkeydown=n=>{n.key==="Enter"&&!n.isComposing&&gi()};X("send").onclick=gi;X("undo").onclick=()=>{if(en()){let n=sr.pop();if(!n)return;Ve.from("undo"),Yt=n.q,n.all?me=n.all:me[ii()]=n.s,xi(),Dn()}};X("wrap").onclick=()=>{en()&&fn("繞回")};X("back").onclick=()=>{en()&&fn("上一顆")};X("sample").onclick=()=>{if(!en())return;if(!yn(Se()).length){pn("<h2>本象限全數缺牙</h2>請切換象限。");return}const n=Se(),t=Kn(n)===1,e=t?"三二三":"三四 三四 五六",i=t?"四三四":"四五 三四 三三",s=ie(n);if(Ve.from("example"),!Is(n)&&!n.teeth.some(r=>r.is_missing))fn(Yt+"4、"+Yt+"8缺牙 "+(mi()?e:e+"出血"));else if(!s)fn((yn(n).at(-1)?.tooth??Yt+"7")+"動搖度二");else if(Vr(n))fn("繞回 "+i);else if(s.wait)fn("跳到"+s.gaps[0].t.tooth+"號"+an[s.gaps[0].j]);else{const r=rn(n)[s.leg].faces,a=r.slice(r.findIndex(c=>c.t===s.t)).filter(c=>Qt(c.t,c.j).every(l=>l.pd===null)).length,o=s.j?i:e;fn([s.left<3?t?[...o].slice(-s.left).join(""):o.split(" ").slice(-s.left).join(" "):"",...Array(a).fill(o)].filter(Boolean).join(t?" ":" 下一顆 "))}};let ha;function yu(){clearInterval(ha),ha=null}function Su(n=!1){if(Kt||!ye||ha)return;if(!ye.log.length)return xi(),Qe("剛才沒有要記錄的內容");if(/其[餘余]未出血/.test(ye.source)&&js()){const e=()=>{if(js())return Qe("出血會晚幾秒出現，"+js()+" 秒後自動寫入");yu(),Su(n)};return ha=setInterval(e,250),e()}const t=ie(Se())&&!ie(ye.s);n&&(ye.s.unchecked=!0,Ve.byKey()),rr=null,eo(ye.s),ke("saved"),t&&Xf(Wf()+"已寫入。")}function Xf(n){const t=ya(me,Yt);Qe(n+(t?"再按一下，從"+Di[t-1]+"開始":me.some(e=>Sa(e).length)?"全口都量完了，請在表格點有出血的位置，再按「其餘未出血」":"全口都量完了"))}const Hy=1e4;let jr={},Xr;function od(){const n=Tt?.s.h.length??0;n>Se().h.length&&jr[ii()]?.count!==n&&(jr[ii()]={count:n,at:performance.now()})}const js=()=>jr[ii()]?Math.max(0,Math.ceil((jr[ii()].at+Hy-performance.now())/1e3)):0;function Zo(){clearInterval(Xr),Xr=null}function Jo(){const n=Sa(Se()).length,t=!!Kt||!!Ie.value.trim();(t||!n)&&Zo(),X("rest").disabled=t||!n,X("rest").textContent=Xr?"等 "+js()+" 秒再補，點一下取消":n?"其餘 "+n+" 點未出血":"其餘未出血"}function ad(){const n=structuredClone(Se()),t=UM(n),e=Wf();if(!t)return;eo(n),ke("saved"),rr=null;const i=e+"其餘 "+t+" 點記為未出血，可按復原。";if(X("restDone").textContent=i,!ie(n)&&ya(me,Yt))return Xf(i);ie(n)||(Yt=IM(me,Yt)??Yt),Dn(),Qe(i)}X("rest").onclick=()=>{if(Xr)return Zo(),Jo();if(!en())return;if(ir(),!js())return ad();const n=Yt;Xr=setInterval(()=>{if(Yt!==n)Zo();else if(!js())return Zo(),ad();Jo()},250),Jo()};const Ke=X("asr"),$f=document.querySelector(".privacy"),Vy=$f.textContent;location.protocol==="file:"&&(Ke.options[1].disabled=!0);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});function qf(n){X("voice").classList.toggle("live",n),X("mic").setAttribute("aria-label",n?"停止報數":"開始語音");const t=matchMedia("(max-width:930px)").matches;!t&&!n||requestAnimationFrame(()=>{if(X("voice").classList.contains("live")!==n)return;const e=[X("target"),X("mic")].every(i=>{const{top:s,bottom:r}=i.getBoundingClientRect();return s>=0&&r<=innerHeight});!t&&e||document.querySelector(t&&n?".panels":".right").scrollIntoView({block:"start"})})}function wa(){const n=Ke.value==="local";$f.textContent=n?"只唸 0–9 單碼，口令與兩位數請手填 · 限模擬資料":Vy,X("speak").textContent=n&&!to.local.ready()?"點麥克風載入離線包（約 50 MB）":"點擊麥克風開始報數"}try{location.protocol!=="file:"&&localStorage.getItem("perio.engine")==="local"&&(Ke.value="local",wa())}catch{}document.documentElement.hasAttribute("data-local-only")&&(Ke.options[0].disabled=!0,Ke.value="local",wa());Ke.onchange=()=>{try{localStorage.setItem("perio.engine",Ke.value)}catch{}wa()};let da=!0,Ac=!1;try{da=localStorage.getItem("perio.practice")!=="off"}catch{}for(const n of["三四五五二二","五五三四一一"])X("readingText").append(Object.assign(document.createElement("span"),{textContent:n}));function ki(n){const t=X("mic").getBoundingClientRect().top;Ac=n,X("reading").hidden=!da||!Ac,X("readingOn").hidden=da,scrollBy(0,X("mic").getBoundingClientRect().top-t)}function Yf(n){da=n;try{localStorage.setItem("perio.practice",n?"on":"off")}catch{}ki(n||Ac)}X("readingOff").onclick=()=>Yf(!1);X("readingOn").onclick=()=>Yf(!0);ki(!1);function Gy(n,t,e){if(!Tt)return;const i=[...Cn].join(),s=[...Tt.source.matchAll(/[0-9]/g)].map(a=>a.index),r=s.length-$c(n);Cn=new Set(e);for(const a of t){const o=Tt.spans.find(({offset:l})=>s[r+a]>=l&&s[r+a]<l+Kn(Tt.s)),c=o&&o.n+"-"+o.j;Tt.loose.includes(c)&&Cn.add(c)}[...Cn].join()!==i&&bu()}const Qe=n=>X("speak").textContent=n;let ks=new Set,Rc=[],Kf=0,Cc;function Zf(){Uc.clear(),ks=new Set(Rf(Tt)),qf(!0),Cc=navigator.wakeLock?.request("screen").catch(()=>{})}function Jf(){Rc.forEach(clearTimeout),hu(),Kt=null,X("nextFace").hidden=!0,Kf=performance.now(),Ke.disabled=Ie.disabled=X("mic").disabled=!1,qf(!1),X("status").textContent="● 待命中",Cc?.then(n=>n?.release()),Cc=null}const Wy=300;function Qf(){Rc.forEach(clearTimeout),Rc=[Wy,qo.unsaid,qo.odd,qo.short].map(n=>setTimeout(()=>{if(!Kt)return;const t=[...new Set(Rf(Tt))].filter(i=>!ks.has(i));t.forEach(i=>ks.add(i)),t.length&&ke("face",t.length);const e=PM(Tt,n);e&&(ks.has(e.id)||(ks.add(e.id),ke(e.tone),gi()),X("suspect").textContent=e.text)},n))}function Aa(){Mn.childElementCount&&(document.querySelector(".right").classList.add("spoken"),requestAnimationFrame(()=>Mn.scrollIntoView({block:Tt?.asks.length?"start":"nearest"})))}function Pc(n){const t=X("broken");if(t.hidden=!n,t.replaceChildren(),!n)return;const e=Tt?.spans.at(-1),i=Tt&&ie(Tt.s);for(const[s,r]of[["b","語音中斷："+n],["span",(e?"最後收到 "+e.n+" "+an[e.j]+"第 "+(e.step+1)+(Kn(Se())===1?" 個數字。":" 組。"):"這次還沒有收到數字。")+(i&&!i.wait?"請從 "+i.t.tooth+" "+an[i.j]+qe[i.j?2-i.p:i.p]+"繼續。":"")]])t.append(Object.assign(document.createElement(s),{textContent:r}))}async function jy(n){const t=X("mic");t.disabled=Ke.disabled=!0,Qe("正在載入中文模型…");try{await n.load(),Qe("離線模型就緒，再點一次開始報數"),ke("saved")}catch{ki(!1),Qe("模型載入失敗，請確認網路與裝置空間"),ke("count")}finally{Ke.disabled=t.disabled=!1}}async function tp(){const n=to[Ke.value],t=X("mic");if(t.disabled)return;if(ir(),Pc(),!n.available()){Qe("瀏覽器不支援語音，請使用文字或範例"),ke("count");return}if(ki(!0),!n.ready())return jy(n);const e=Ie.value;if(!e.trim()){const u=LM(me,Yt,{picked:rr,fewWords:n.fewWords});u!==Yt&&(Yt=u,xi(),ki(!0))}const i=NM(Se(),e,ye),s=i?e+" 繞回":e,r=new Set(Cn);let a="",o=!1,c=!1;Ke.disabled=Ie.disabled=t.disabled=!0,Kt={stop:()=>o=!0},Mu(),fn(s),gi(),Qe("正在啟動麥克風…");function l(u,h){c||(c=!0,Jf(),a||(Ie.value=e),gi(),h?(Pc(u),ke("alarm")):ke(Df({said:a,draft:ye,doubt:Ws})),h||Aa(),Qe(u||(a?n.fewWords?"請逐點核對離線辨識結果":"請核對後寫入":"沒有收到語音，請重試或改用文字。")))}try{const u=await n.start({text(h,f){const d=a!==h.trim();a=h.trim(),a&&Ve.from(Ke.value),i&&(h=h.replace(Cp,"")),fn(s+" "+h),Gy(h,f,r),d&&Qf()},ended:h=>l(h),broken:h=>l(h,!0),paused(h){h||ke("lost"),!a&&/Android/i.test(navigator.userAgent)&&hu(),X("status").textContent="● 接回中",Qe("語音停了一下，請等提示音再繼續");const f=Tt&&ie(Tt.s);if(f&&!f.wait&&(f.left<3||Tt.tail))for(const d of[r,Cn])d.add(f.t.tooth+"-"+f.j);bu()},resumed(){ke("ready"),X("status").textContent="● 聆聽中",Qe("已接回，請繼續報數")},capture:lM});if(c)return;if(Kt={stop(){t.disabled=!0,Qe("正在處理剩餘語音…"),X("nextFace").hidden=!0,u.stop()},mark:u.mark},o)return Kt.stop();t.disabled=!1,Zf(),X("nextFace").hidden=!Kt.mark,X("status").textContent="● 聆聽中",Qe(n.fewWords?"離線報數中，再點一次停止":"再次點擊停止，核對後寫入"),ke(DM(i))}catch{l("無法啟動語音，請確認麥克風權限",!0)}}X("mic").onclick=()=>Kt?Kt.stop():tp();const ep=(n,t)=>{try{const e=JSON.parse(localStorage.getItem(n));if(e?.key)return e}catch{}return t};let Xs=ep("perio.key",kM),Rr=ep("perio.next",zM),ld=-1e3,cd=-1e3,Dc=!0;function np(){const n=performance.now();!Kt?.mark||n-cd<400||(cd=n,Kt.mark())}X("nextFace").onclick=np;const Lc=()=>X("handsfree").textContent="按鍵與提示音（"+Yo(Xs)+"，聲音"+(zf()?"關":"開")+"）";Lc();function Xy(){const n=performance.now();if(n-ld<400)return;ld=n;const t=BM({recording:!!Kt,typed:Ie.value,state:Se(),draft:ye,live:Tt,doubt:Ws,fewWords:to[Ke.value].fewWords,more:ya(me,Yt)});if(t==="stop")return Kt.stop();if(t==="start")return tp();if(t==="confirm")return n-Kf<700||Su(!0);if(ke("count"),t==="full")return Qe("全口都量完了");Qe("還有提醒要看，請核對後點確認寫入"),Mn.scrollIntoView({block:"center"})}addEventListener("pointerdown",()=>Dc=!0,!0);addEventListener("keydown",n=>{if(Ve.guardKey(n))return;n.key==="Tab"&&(Dc=!1);const t=!!Kt?.mark&&Gr(Rr,n);if(!(t||Gr(Xs,n))||X("patient").open)return;const e=document.activeElement;if(!(e?.matches("input:not([type=checkbox])")&&/^(.|Enter)$/.test(n.key))&&!(!Dc&&e?.matches("button,a,select,input"))&&!(Fe.open&&!X("redo"))&&(n.preventDefault(),n.stopPropagation(),Ic=!0,!n.repeat)){if(t)return np();if(Fe.open)return X("redo").disabled||X("redo").click();Xy()}},!0);let Ic=!1;addEventListener("keyup",n=>{Ic&&(Gr(Xs,n)||Gr(Rr,n))&&n.preventDefault(),Ic=!1},!0);X("handsfree").onclick=()=>{if(Kt)return;pn('<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p>離線語音沒聽到「下一顆」時，可以在報數中按第二個鍵，或點畫面上的「下一顆」，效果和用說的一樣。</p><div class="row"><b id="nextNow"></b><button id="learnNext">換第二個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>');const n=()=>{X("keyNow").textContent="目前是 "+Yo(Xs),X("nextNow").textContent="「下一顆」是 "+Yo(Rr)};n();let t;const e=i=>{t?.(),X("learnNote").textContent="請踩踏板，或按一下要用的鍵";const s=a=>{if(!Fe.open||!X("learn")||a.key==="Escape")return r();if(!If(a))return;if(a.preventDefault(),a.stopPropagation(),addEventListener("keyup",c=>c.preventDefault(),{capture:!0,once:!0}),Gr(i?Xs:Rr,a)){X("learnNote").textContent="兩個鍵不能一樣，請換一個";return}const o={key:a.key||a.code,code:a.code||""};i?Rr=o:Xs=o;try{localStorage.setItem(i?"perio.next":"perio.key",JSON.stringify(o))}catch{}r(),n(),Lc(),X("learnNote").textContent="已改成 "+Yo(o)},r=t=()=>{removeEventListener("keydown",s,!0),X("learnNote")&&(X("learnNote").textContent="")};addEventListener("keydown",s,!0)};X("learn").onclick=()=>e(!1),X("learnNext").onclick=()=>e(!0),X("soundOn").checked=!zf(),X("soundOn").onchange=()=>{py(!X("soundOn").checked),Lc()};for(const[i,{name:s}]of Object.entries(gu)){const r=document.createElement("button");r.textContent="▷ "+s,r.onclick=()=>ke(i,1,!0),X("tones").append(r)}};X("scales").onclick=()=>{en()&&ZM(pn,me,n=>{sr.push({q:Yt,all:me}),me=n,Fe.close(),xi()})};X("way").onclick=()=>{en()&&GM(pn,me,n=>{sr.push({q:Yt,all:me}),me=n,mi()&&(Yt=Wr(ie(me[0])?.t.tooth??Yt*10)),Fe.close(),xi()})};X("restNormal").onclick=()=>{en()&&JM(pn,Se(),n=>{Fe.close(),eo(n)})};X("export").onclick=()=>{if(en()){pn("<h2>匯出全口 JSON</h2>"+yd(me)+'<div id="unchecked"></div><p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。'+vp(me).join("")+"要保留請用完整版。</p>"+Ve.examHtml()+'<p class="auditNote">檢查日期、術前術後和修改紀錄只會放進完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>'),Eu(),Ve.wireExam();for(let n of["std","full"])X(n).onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n==="std"?xp(me):Ve.file(),null,2)],{type:"application/json"}));const e=n==="std"?"PerioVoice-std.json":Ve.fileName();t.download=_i==="sample"?e.replace("-","-sample-"):e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),Fe.close()}}};X("help").onclick=()=>pn("<h2>操作指南 · SOP v3.0</h2><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。橘色虛框是少見的數值，請再確認一次，不會擋下寫入。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。草稿和紀錄會自動存在這台裝置，關掉再開可以接著做，太久沒用會自動清除，時間在「紀錄管理」可以改。超過 30 分鐘沒用，會先問是不是同一位。「修改紀錄」列出每次改了什麼，「前後比較」對照兩次檢查。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線語音首次需連線載入約 50 MB，只聽得懂 0–9 和六個口令：「下一顆」「出血」「重來」「返回」（就是繞回）「前往一六」（就是跳到 16）「跳過」。每面說完請接「下一顆」，數量不對會響低音，說「重來」再把那一面報一次就好。沒有出血不要用說的，可能聽成出血，最後按「其餘未出血」。10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」，量到一半才發現也可以說「一二缺牙」。每點先 PD 後 AL，每面三組。每面說完接「下一顆」，數量不對時會停在那一顆，不會往後錯。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。「一一外側遠心改四四」只改一點。「跳到一六」先報別顆，「跳過」留白，「從一三重報」清掉 13 之後的同一側再報。表格任何一格都可以直接點來填。空著的牙面會在換邊時列出來。</p><p>「三六植體」標成植體，第二個數字照存但不當成 AL。「一六外側根叉二」記下入口。「一六內側遠心溢膿」和出血分開記。</p><p>「報法」按鈕可以改成全顎路線，或每點只報 PD。只報 PD 時一面三個數字，有退縮再說「退縮一二一」或「正中退縮二」，牙齦蓋過牙冠說「蓋過三三三」，AL 由程式算。沒報邊緣時 AL 留空。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。「三四出血」是剛報的那一點，若也可能是量過的牙號會標橘框。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>");const ip=()=>!!Tt?.asks.length&&(!Kt||ks.has(Pf(Tt).id));function bu(){const n=Tt?.spans||[],t=[...new Set(n.map(c=>c.n+"-"+c.j))];X("stream").hidden=!Tt,X("faces").replaceChildren();const e=Kt&&Tt?.aside.at(-1);if(X("setAside").hidden=!e,X("setAside").textContent=e?"沒有記錄：「"+e+"」":"",!Tt)return;const i=ie(Tt.s),s=n.at(-1),r=s&&!s.done,a=Kn(Tt.s)===1;X("streamLabel").textContent="即時草稿 · "+t.length+" 面 · "+(Kt?"辨識中":"點牙位核對")+(Tt.loose.length>1&&!zc(Tt.s)?" · "+Tt.loose.length+" 面還沒對齊":""),X("suspect").textContent=Tt.tail?"核對 "+(s?.n??i?.t.tooth??"")+" 附近":r?"尚差 "+(2-s.step)+(a?" 個數字":" 組"):Tt.warn.length?"請看下方提醒":a?"PD":"PD / AL",ip()&&(X("suspect").textContent=Cf(Tt.asks[0])+(Kt?"停止後":"")+"待確認"),Kt&&s&&cM(t.filter(c=>!Uc.has(c)||c===t.at(-1))),Kt&&t.forEach(c=>Uc.add(c));let o=!1;for(const c of t){const[l,u]=c.split("-").map(Number),h=document.createElement("button"),f=ze(Tt.s,l),d=Bc(Tt.s,l,u),g=Fi(f,u),x=g.map(M=>M.pd+"/"+M.al).join(" ");Kt&&g.every(M=>M.pd!=null)&&(ss.has(c)&&ss.get(c)!==x&&Ui.add(c),ss.set(c,x));const m=Cn.has(c)||Tt.broken.includes(c);(Ui.has(c)||m)&&(h.className="revised",X("suspect").textContent=m?"可能漏碼，請核對橘框":"辨識有變動，請核對橘框");const p=Tt.maybeTooth.find(M=>M.n===l&&M.j===u);p&&h.classList.add("revised"),g.some((M,v)=>zi(g,v))&&(h.classList.add("revised"),o=!0),h.innerHTML="<b>"+l+" "+an[u]+"</b><small>"+[d[0],d[2]].map(M=>qe[u?2-M:M][0]).join(" → ")+"</small><span>"+d.map(M=>Ta(f,Qt(f,u)[M])+(g[M].bop?"●":"")).join("　")+"</span>"+(p?"<small>也可能是 "+p.tooth+" 號牙</small>":""),h.dataset.tooth=l,h.disabled=!!Kt,h.onclick=()=>sp(l,u),X("faces").append(h)}o&&!Tt.tail&&!Tt.asks.length&&!Ui.size&&!Cn.size&&(X("suspect").textContent="數值少見，請再確認橘框"),X("faces").scrollLeft=X("faces").scrollWidth}let Uc=new Set,Ui=new Set,Cn=new Set,ss=new Map;function sp(n,t){const e=Tt.spans.filter(g=>g.n===n&&g.j===t);if(!e.length||e[0].step!==0)return pn("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");const i=e[0].offset,s=Kn(Tt.s),r=s===1?"三個數字，例如 323":"三組，例如 34 34 56",a=e.length*s+(s===2&&e.at(-1).offset+2===Tt.source.length-1&&/^[0-9]$/.test(Tt.tail)?1:0),o=ze(Tt.s,n),c=Bc(Tt.s,n,t).map(g=>Ta(o,Qt(o,t)[g])).join("　");pn("<h2>"+n+" "+an[t]+" · 單面核對</h2><p>目前 "+c+'</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">'+[1,2,3,4,5,6,7,8].map(g=>"<option "+(g===a?"selected":"")+">"+g+"</option>").join("")+'</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報'+r+'" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>');const l=hM(n+"-"+t);l&&(X("clip").textContent="約略片段 · 依辨識時間定位",X("clip").append(l)),X("consume").onchange=()=>{X("range").textContent="從 "+Tt.source.slice(i,i+ +X("consume").value)+" 開始取代"},X("consume").onchange(),X("fix").oninput=()=>Ve.from("typed"),X("replace").onclick=()=>{try{const g=nm(Tt,n,t,X("fix").value,+X("consume").value);Ui.delete(n+"-"+t),Cn.delete(n+"-"+t),ss.delete(n+"-"+t),Fe.close(),fn(g)}catch(g){X("issue").textContent=g.message}};let u,h,f=!1;function d(g){u=null,!f&&(X("redo").disabled=!1,X("redo").textContent="重錄這一面",X("replace").disabled=!1,X("fix").disabled=!1,g&&(X("issue").textContent=g))}Fe.onclose=()=>{f=!0,u?.stop(),l?.pause(),Fe.onclose=null},X("redo").onclick=async()=>{if(u){u.stop();return}l?.pause(),X("issue").textContent="",h=!1,X("redo").textContent="停止",X("replace").disabled=!0,X("fix").disabled=!0;const g=(m,p=[])=>{f||(Ve.from(Ke.value),X("fix").value=m,X("issue").textContent=p.length?"有一碼拖得較長，可能是重複的數字少聽到一次，請核對。":"")};ir();const x=to[Ke.value];try{if(X("redo").disabled=!0,!x.available())throw Error();if(x.ready()||await x.load(),f)return;const m=await x.start({text:g,ended:d,broken(p){f||ke("alarm"),h=!0,d("語音中斷："+p)},paused(p){p||ke("lost"),f||(X("issue").textContent="語音停了一下，請等提示音")},resumed(){ke("ready"),f||(X("issue").textContent="已接回，請繼續")}});if(h)return;if(u=m,f)return u.stop();X("redo").disabled=!1,ke("ready")}catch{f||(X("redo").disabled=!1),d("無法啟動重錄，請手動修正")}}}X("simulate").onclick=()=>{if(!en())return;const n=ie(Se()),t=Kn(Se())===1;if(!n||n.wait){pn("<h2>請先繞回或切換象限</h2>");return}let e=["三四","三四","五六出血","二三","三三","四五","六七","二三","三四"].slice(0,rn(Se())[n.leg].faces.flatMap(a=>Qt(a.t,a.j)).filter(a=>a.pd===null).length);t&&(e=e.map((a,o)=>a[0]+(o%3===2?a.slice(2):"")));let i=0;const s=()=>{clearInterval(r),Jf(),wa(),gi(),ke(Df({said:!0,draft:ye,doubt:Ws})),Aa()};ir(),ki(!1),Kt={stop:s},Mu(),Zf(),Ke.disabled=Ie.disabled=!0,X("status").textContent="示範中",Qe("模擬報數 · 點麥克風停止"),Ve.from("example");const r=setInterval(()=>{i++,fn(e.slice(0,i).map((a,o)=>a+(t?o%3===2?" ":"":" ")).join("")),Qf(),i===e.length&&s()},650)};const _i=location.pathname.split("/").pop().split(".")[0];_i==="sample"&&(me=dm(),document.querySelector("h1").textContent="模擬測資",X("testLink").textContent="新紀錄",X("testLink").href="./",pm());location.protocol==="file:"&&(X("testLink").hidden=!0);let ud;const Ve=oy({save:_i!=="sample"&&_i!=="patient"&&location.protocol!=="file:",read:()=>({all:me,q:Yt,text:Ie.value,flagged:Ui,missed:Cn,busy:!!Kt}),load:qy,dialog:pn,idle:en,jump:Eu,importFile:Yy,exportFile:()=>X("export").click(),refuse(){ir(),ke("count")}});function $y(){X("unchecked").replaceChildren(...FM(me).map(n=>{const t=document.createElement("div"),e=document.createElement("button"),i=document.createElement("button");return t.className="row warn",e.textContent="去看",e.dataset.jump=n.q||1,i.textContent="已核對",i.onclick=()=>{const s=Yt;mi()||(Yt=n.q),eo({...structuredClone(Se()),unchecked:!1}),Yt=s,Dn(),Eu()},t.append((n.q?Di[n.q-1]:"全口")+"還沒核對",e,i),t}))}function Eu(){X("unchecked")&&$y(),Fe.querySelectorAll("[data-jump]").forEach(n=>n.onclick=()=>{Yt=rr=+n.dataset.jump,Fe.close(),Dn(),document.querySelector(".left").scrollIntoView({block:"start"})})}function qy({all:n,q:t,draft:e}){Kt?.stop(),me=n,Yt=t,sr=[],jr={},rr=null,X("patient").open&&X("patient").close(),Fe.close(),xi(),e&&(Ui=new Set(e.flagged),Cn=new Set(e.missed),Ie.value=e.text,_u=!0,gi(),Aa())}function Yy(){pn('<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>');const n=X("recordFile");n.onchange=async()=>{const t=n.files[0];if(X("candidate").replaceChildren(),X("loadError").textContent="",!!t)try{const e=await kf(t);if(!n.isConnected||n.files[0]!==t)return;const i=fa(e.all,me[0].route),s=yr(i);X("candidate").innerHTML="<p>已測 "+s.done+" / "+s.total+" 點，缺牙 "+s.missing+" 顆，BOP 已記 "+s.checked+" 點。檢查日期"+(e.exam.date?" "+e.exam.date:"未記")+"，"+fu(e.exam.stage)+"。</p>"+KM(i)+(e.history?"":'<p class="warn">檔案裡的修改紀錄讀不出來，不會匯入。</p>')+'<p>匯入會取代這份紀錄、修改紀錄與復原歷史。要留著這份，請先到紀錄管理按「下一位，另開一份」。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';for(const r of i)r.unchecked=!Ns(r);X("acceptFile").onclick=()=>Ve.take({...e,all:i})}catch(e){n.isConnected&&n.files[0]===t&&(X("loadError").textContent=e.message)}}}_i!=="sample"&&_i!=="patient"&&(X("recordBar").hidden=!1,X("manage").onclick=Ve.manage,X("wipe").onclick=Ve.clearDialog,X("toVoice").onclick=()=>document.querySelector(".right").scrollIntoView({block:"start"}));Ve.start();window.addEventListener("beforeunload",n=>{Ve.atRisk({busy:!!Kt,text:Ie.value})&&(n.preventDefault(),n.returnValue=!0)});const Ky=location.hash.slice(1)||_i,Nc=[...X("views").children];(Nc.find(n=>n.dataset.view===Ky)||Nc.find(n=>n.dataset.view==="pano")).click();window.addEventListener("hashchange",()=>Nc.find(n=>n.dataset.view===location.hash.slice(1))?.click());_i==="patient"&&mf(iM(),Bn,!0);
