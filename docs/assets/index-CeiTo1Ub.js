(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Zo={mobility:{nhi:{name:"健保紀錄表",note:"健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",grades:[[0,"檢查過，不會搖"],[1,"已會搖"],[2,"頰舌側水平搖動小於 1 mm"],[3,"頰舌側水平搖動 1 mm 以上"],["D","垂直方向可下壓"]]},miller:{name:"Miller",note:"和健保表的數字不同，這裡的 3 代表垂直也會動。",grades:[[0,"檢查過，只有正常的微小晃動"],[1,"水平搖動增加，最多 1 mm"],[2,"水平搖動超過 1 mm"],[3,"水平和垂直都會搖"]]}},furcation:{hamp:{name:"Hamp",note:"依水平探入的深度分級。健保表記的是幾 mm，目前還不能記。",grades:[[0,"檢查過，探不進根叉"],[1,"水平探入 3 mm 以內"],[2,"水平探入超過 3 mm，沒有貫穿"],[3,"貫穿到另一側"]]},glickman:{name:"Glickman",note:"依骨頭破壞的程度分級。",grades:[[0,"檢查過，沒有根叉病變"],[1,"只影響軟組織，骨頭流失輕微"],[2,"骨頭部分破壞，沒有貫穿"],[3,"貫穿，開口被牙齦蓋住"],[4,"貫穿，看得到開口"]]}}},nn={mobility:"動搖度",furcation:"根叉"},An=Object.keys(nn),sl={mobility:"nhi",furcation:"hamp"},Tf={name:"標準未註明",note:"舊檔沒有寫用哪一套標準。",grades:[0,1,2,3].map(n=>[n,n?"意思未註明":"檢查過，正常"])},Ci=(n,t)=>Zo[n][t]??Tf,Fo=(n,t,e)=>Ci(n,t).grades.some(([i])=>i===e),mr=n=>[n.mobility?"M"+n.mobility:"",n.furcation?"FI"+n.furcation:""].filter(Boolean),sn=["近心","正中","遠心"],he=n=>n?"內側":"外側",In=(n,t)=>sn[n?2-t:t],ar=(n=[])=>n.map(t=>"先看 "+t.n+" "+he(t.j)+In(t.j,t.p)+"，那一點可能是 "+t.tooth+" 號牙。").join(""),Nu=n=>n===1||n===4,rl=n=>Nu(n.q)?[...n.teeth].reverse():n.teeth,ci=(n,t)=>Nu(n)!==!!t?[2,1,0]:[0,1,2],Af=(n,t,e=[0,1,2])=>ci(n,t)[0]!==e[0],nh=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],ih=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],fc={sop:{name:"SOP v3.0 分象限",note:"一次一個象限，外側從門牙往後，繞回後內側回到門牙。"},arch:{name:"全顎，下顎先外側",note:"上顎外側 18 到 28，內側回來。下顎外側 48 到 38，內側回來。"},archInner:{name:"全顎，下顎先內側",note:"上顎外側 18 到 28，內側回來。下顎內側 48 到 38，外側回來。"}},Fu=n=>Object.hasOwn(fc,n);function cs(n,t,e){return{j:t,jaw:e,name:(e??"")+he(t),list:n.map((i,s)=>{const r=n[s-1],a=n[s+1],o=a&&Math.floor(a/10)===Math.floor(i/10)?a>i:i>r;return{n:i,order:o!==!!t?[0,1,2]:[2,1,0]}})}}const da=n=>[...n].reverse(),fa=new Map;function Ou(n,t){const e=n+t;if(!fa.has(e)){const i=Array.from({length:8},(s,r)=>t*10+r+1);fa.set(e,n==="sop"?[cs(i,0),cs(da(i),1)]:[cs(nh,0,"上顎"),cs(da(nh),1,"上顎"),cs(ih,+(n==="archInner"),"下顎"),cs(da(ih),+(n!=="archInner"),"下顎")])}return fa.get(e)}const Qi=["buccal","lingual"],Oo=["mesial","mid","distal"],Bu=n=>({quadrant:Math.floor(n/10),tooth:n,is_missing:!1,is_implant:!1,mobility:null,mobility_scale:sl.mobility,furcation:null,furcation_scale:sl.furcation,report:"pair",measurements:Object.fromEntries(Qi.map((t,e)=>[t,(e?[...Oo].reverse():Oo).map(i=>({site:i,pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null}))]))});function Dr(n){return{q:n,route:"sop",leg:0,at:null,h:[],teeth:Array.from({length:8},(t,e)=>Bu(10*n+e+1))}}const xn=n=>n.teeth.filter(t=>!t.is_missing),Fe=(n,t)=>n.teeth.find(e=>e.tooth===+t),Jt=(n,t)=>n.measurements[Qi[t]],hi=n=>[...Jt(n,0),...Jt(n,1)],ts=n=>n.tooth%10>=6||[14,24].includes(n.tooth),ss=n=>n.teeth[0].report,jn=n=>ss(n)==="pd"?1:2,Xs=(n,t)=>n.is_implant||t.pd===null?null:n.report==="pd"?t.margin_mm===null?null:t.pd+t.margin_mm:t.al,Pi=(n,t)=>Jt(n,t).map(e=>({...e,al:Xs(n,e)})),pc=(n,t)=>!!n.skipped?.includes(Qi[t]);function Qe(n){return Ou(n.route,n.q).map(({list:t,...e})=>({...e,faces:t.map(({n:i,order:s})=>({t:Fe(n,i),j:e.j,order:s})).filter(({t:i})=>!i.is_missing)}))}const mc=(n,t,e)=>Ou(n.route,n.q).find(i=>i.j===e&&i.list.some(s=>s.n===+t)).list.find(i=>i.n===+t).order,gc=({t:n,j:t})=>Jt(n,t).filter(e=>e.pd===null).length,yo=n=>gc(n)>0&&!pc(n.t,n.j);function te(n){const t=Qe(n),{faces:e}=t[n.leg],i=n.at?e.findIndex(l=>l.t.tooth===n.at):0,s=e.slice(Math.max(0,i)).find(yo);if(s){const l=s.order.find(c=>Jt(s.t,s.j)[c].pd===null);return{t:s.t,j:s.j,p:l,left:gc(s),order:s.order,leg:n.leg,wait:!1,gaps:[]}}const r=t.slice(0,n.leg+1).flatMap(l=>l.faces.filter(yo)),a=t.slice(n.leg+1).some(l=>l.faces.some(yo));if(!r.length&&!a)return null;const o=e.at(-1)??r[0];return{t:o.t,j:o.j,p:o.order[0],left:0,order:o.order,leg:n.leg,wait:!0,gaps:r}}const _c=n=>{const t=te(n);return!t||t.wait&&!t.gaps.length},Es=n=>xn(n).length&&!te(n)?3:n.leg?2:n.h.length?1:0;function Vr(n,t,e){n.leg=t,n.at=null;const i=te(n);return e&&(i?.wait||i?.t.tooth!==e)&&(n.at=e),n}const wf={pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null};function pa(n,t,e){for(const i of Jt(t,e))Object.assign(i,wf);gr(t,e,!1),n.h=n.h.filter(i=>i.n!==t.tooth||i.j!==e),Zi(n,Ki(n).filter(i=>i!==ol(t.tooth,e)))}const ol=(n,t)=>n+"-"+t,Ki=n=>n.loose??[];function Zi(n,t){t.length?n.loose=[...new Set(t)]:delete n.loose}function gr(n,t,e){const i=Qi.filter((s,r)=>r===t?e:pc(n,r));i.length?n.skipped=i:delete n.skipped}function ku(n,t,e,i,{pd:s,al:r=null}){const a=Jt(t,e)[i];a.pd===null&&n.h.push({n:t.tooth,j:e,p:i}),Object.assign(a,{pd:s,al:t.report==="pd"?null:r}),gr(t,e,!1)}const xc=n=>n.mobility!==null||n.furcation!==null||hi(n).some(t=>t.pd!==null||t.bop!==null||t.pus!==null);function ks(n,t,e){n[t]=e,t==="furcation"&&delete n.furcation_sites;const i=n.unsure?.filter(s=>s!==t);i?.length?n.unsure=i:delete n.unsure}const zu=n=>ts(n)?n.tooth%10<6?["mesial","distal"]:n.tooth<30?["buccal","mesial","distal"]:["buccal","lingual"]:[];function Rf(n,t,e){const i={...n.furcation_sites};e===null?delete i[t]:i[t]=e;const s=Object.values(i);ks(n,"furcation",s.length?Math.max(...s):null),s.length&&(n.furcation_sites=i)}const Lr=(n,t)=>xn(n).filter(e=>e[t]===null&&(t==="mobility"||ts(e)&&!e.is_implant));function vc(n,t){for(const e of Lr(n,t))ks(e,t,0);return n}function Bo(n,t,e){const i=n.teeth.findIndex(o=>o.tooth===+t),{mobility_scale:s,furcation_scale:r,report:a}=n.teeth[i];n.teeth[i]=Object.assign(Bu(+t),{mobility_scale:s,furcation_scale:r,report:a,is_missing:e}),n.h=n.h.filter(o=>o.n!==+t),Zi(n,Ki(n).filter(o=>!o.startsWith(t+"-"))),n.at===+t&&(n.at=null)}function Hu(n,t){for(const e of n.flatMap(i=>i.teeth))e.report=t;return n}function Vu(n,t){n.h=[],n.at=null,n.leg=0;const e=Qe(n),i=r=>r.faces.some(a=>gc(a)<3);for(const r of e)for(const{t:a,j:o,order:l}of r.faces)for(const c of l)Jt(a,o)[c].pd!==null&&n.h.push({n:a.tooth,j:o,p:c});if(t&&e[t.leg])return n.leg=t.leg,Fe(n,t.at)&&(n.at=t.at),n;const s=e.findIndex(r=>r.faces.some(yo));return n.leg=s<0?e.length-1:s&&!i(e[s])?s-1:s,xn(n).length||(n.leg=0),n}function Jo(n,t,e=[]){const i=n.flatMap(a=>a.teeth),s=t!=="sop",r=a=>n.some(o=>o.unchecked&&o.teeth.some(l=>a.includes(l)));return(s?[i]:[1,2,3,4].map(a=>i.slice(8*a-8,8*a))).map((a,o)=>{const l={q:s?0:o+1,route:t,leg:0,at:null,h:[],teeth:a};return r(a)&&(l.unchecked=!0),Zi(l,n.flatMap(Ki).filter(c=>a.some(h=>c.startsWith(h.tooth+"-")))),Vu(l,e[o])})}const Gu=n=>{const t=n.flatMap(e=>e.teeth);return[1,2,3,4].map(e=>({q:e,h:n.flatMap(i=>i.h).filter(i=>Math.floor(i.n/10)===e),teeth:t.slice(8*e-8,8*e).map(i=>({...i,measurements:Object.fromEntries(Qi.map((s,r)=>[s,Pi(i,r)]))}))}))},Qn={pdMin:1,pdDeep:10,probe:15,recession:5,overlap:4,margin:7,step:5};function Ni(n,t){const{pd:e,al:i=null,margin_mm:s=null}=n[t];if(e==null)return"";const r=i!==null&&s===null,a=r?i-e:0,o=Math.max(...[n[t-1],n[t+1]].map(l=>l?.pd==null?0:Math.abs(l.pd-e)));return[e<Qn.pdMin&&"PD 是 "+e,e>=Qn.pdDeep&&"PD 有 "+e,i>Qn.probe&&"AL 超過 "+Qn.probe,a>=Qn.recession&&"AL 比 PD 多 "+a,-a>=Qn.overlap&&"PD 比 AL 多 "+-a,s>=Qn.margin&&"退縮有 "+s,-s>=Qn.margin&&"牙齦蓋過 "+-s,o>=Qn.step&&"和旁邊的點差 "+o].filter(Boolean).join("、")}const _r=n=>n.flatMap(t=>t.teeth);function Mc(n){const t=n.flatMap(xn),e=t.flatMap(hi),i=e.filter(a=>a.bop!=null),s=e.filter(a=>a.pd!=null),r=i.filter(a=>a.bop).length;return{total:e.length,done:s.length,checked:i.length,positive:r,odd:t.flatMap(a=>[Pi(a,0),Pi(a,1)]).reduce((a,o)=>a+o.filter((l,c)=>Ni(o,c)).length,0),deep:s.filter(a=>a.pd>=6).length,missing:32-t.length}}function mn(n,t){if(!n)throw Error(t)}function sh(n,t){return Number.isInteger(n)&&n>=0&&n<=t}function Cf(n,t,e){const i=t+"_scale",s=n[0]?.[i];return mn(n.every(r=>r?.[i]===s),nn[t]+"混用了不同的分級標準。"),s===void 0?n.some(r=>r?.[t])?null:e:(mn(s===null||Object.hasOwn(Zo[t],s),nn[t]+"的分級標準無法辨識。"),s)}const Pf=n=>_r(n).map(t=>({quadrant:t.quadrant,tooth:t.tooth,is_missing:t.is_missing,mobility:rh(t.mobility),furcation:rh(t.furcation),measurements:Object.fromEntries(Object.entries(t.measurements).map(([e,i])=>[e,i.map(s=>({site:s.site,pd:s.pd,al:t.report==="pd"?Xs(t,s):s.al}))]))})),rh=n=>n==="D"?3:Math.min(n??0,3);function Df(n){const t=_r(n),e=t.filter(a=>a.is_implant),i=t.filter(a=>a.report==="pd").flatMap(a=>hi(a).filter(o=>o.pd!==null&&Xs(a,o)===null)),s=[e.length&&e.map(a=>a.tooth).join("、")+" 是植體，標準版沒有這個欄位，看起來會像自然牙。",i.length&&"有 "+i.length+" 點沒有 AL，因為沒報牙齦邊緣，標準版會留空。"].filter(Boolean);return[...An.flatMap(a=>{const o=n.flatMap(c=>Lr(c,a)).length,l=t.filter(c=>c[a]==="D"||c[a]>3);return[o&&nn[a]+"還有 "+o+" 顆未記，標準版會照舊寫成 0。",l.length&&l.map(c=>c.tooth).join("、")+" 的"+nn[a]+"是 "+l[0][a]+"，標準版只有 0 到 3，會寫成 3。"].filter(Boolean)}),...s]}function Lf(n){const t=n[0]?.report;return mn(n.every(e=>e?.report===t),"檔案混用了不同的報法。"),mn(t===void 0||t==="pair"||t==="pd","檔案的報法無法辨識。"),t??(n.some(e=>Object.values(e?.measurements??{}).flat().some(i=>i?.pd!=null&&i.al===null))?"pd":"pair")}const ma=(n,...t)=>n==null||t.includes(n);function If(n,t,e){if(!n)return null;let{pd:i,al:s,margin_mm:r=null,cej:a=null,bop:o=null,pus:l=null}=n;const c=i!==null;if(c&&!sh(i,19)||!ma(o,!0,!1)||!ma(l,!0,!1))return null;if(t==="pair"){if((c?!sh(s,19):s!==null)||r!==null||a!==null)return null}else if(!e&&c&&s!==null&&([r,s]=[s-i,null]),s!==null||!ma(a,"hidden")||r!==null&&(!c||!Number.isInteger(r)||i+r<0))return null;return{pd:i,al:s,margin_mm:r,cej:a,bop:o,pus:l}}function Wu(n,t=[],e={}){mn(Array.isArray(n)&&n.length===32,"請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。");const i=Object.fromEntries(An.map(o=>[o,Cf(n,o,e[o])])),s=Lf(n),r=n[0].report!==void 0,a=new Map(n.map(o=>[o?.tooth,o]));return[1,2,3,4].map(o=>{const l=Dr(o);for(const h of l.teeth){const u=a.get(h.tooth),f=h.tooth+" 號牙";mn(u&&u.quadrant===o&&typeof u.is_missing=="boolean",f+" 的編號或缺牙狀態有誤。"),h.is_missing=u.is_missing,h.is_implant=u.is_implant??!1,h.report=s,mn(typeof h.is_implant=="boolean"&&!(h.is_implant&&h.is_missing),f+" 的植體狀態有誤。");for(const d of An){const g=d+"_scale",x=!(g in u),m=!h.is_missing&&(d==="mobility"||ts(h)&&!h.is_implant);let p=u[d],y=!x&&!!u.unsure?.includes?.(d);mn(p===null?!x:Fo(d,i[d],p),f+" 的分級不適用。"),x&&p===0&&(p=null,y=!0),mn(m||p===null,f+(h.is_missing?" 同時有缺牙與檢查資料。":" 的分級不適用。")),h[d]=p,i[d]!==void 0&&(h[g]=i[d]),y&&m&&p===null&&(h.unsure??=[]).push(d)}if(u.furcation_sites){const d=Object.entries(u.furcation_sites);mn(d.length&&d.every(([g,x])=>zu(h).includes(g)&&Fo("furcation",i.furcation,x))&&Math.max(...d.map(([,g])=>g))===h.furcation,f+" 的根叉位置有誤。"),h.furcation_sites={...u.furcation_sites}}u.skipped&&(mn(!h.is_missing&&Array.isArray(u.skipped)&&u.skipped.length&&u.skipped.every(d=>Qi.includes(d)),f+" 的留白記號有誤。"),h.skipped=Qi.filter(d=>u.skipped.includes(d)));for(const[d,g]of Object.entries(h.measurements)){const x=u.measurements?.[d];mn(Array.isArray(x)&&x.length===3,f+" 的位點數量有誤。");for(const m of g){const p=If(x.find(y=>y?.site===m.site),s,r);mn(p,f+" 的位點或數值有誤。"),mn(!h.is_missing||Object.values(p).every(y=>y===null),f+" 同時有缺牙與檢查資料。"),Object.assign(m,p)}}}const c=t[o-1];return Vu(l,c===!0?{leg:1}:c&&typeof c=="object"?c:null)})}function Uf(n){return[1,2,3,4].map(t=>{const e=n.length===4?n[t-1]:n[0],i=xn(e).filter(c=>c.quadrant===t),s=i.flatMap(hi),r=s.filter(c=>c.pd!==null).length,a=te(e),o=Qe(e).slice(0,e.leg+1).flatMap(c=>c.faces).filter(c=>a?.gaps.some(h=>h.t===c.t&&h.j===c.j)),l=s.length?r===s.length?"完成":a?a.wait?o.length?"漏 "+o[0].t.tooth+" "+he(o[0].j):"待繞回":a.t.quadrant===t?a.t.tooth+" "+he(a.j)+In(a.j,a.p):"還沒報完":"其餘留白":"全缺牙";return{q:t,total:s.length,done:r,next:l}})}function ju(n){const t=Mc(n),e=t.total-t.done;return`<div class="summaryBox"><b>${t.done} / ${t.total} 位點</b> · 缺牙 ${t.missing} 顆<br>PD ≥ 6 mm 共 ${t.deep} 點<br>BOP 陽性 ${t.positive} / 已檢 ${t.checked} 點 · 未記 ${t.total-t.checked} 點${t.odd?`<br><span class="warn">數值少見，請再確認 ${t.odd} 點</span>`:""}</div>
 <div class="checkRows">${Uf(n).map(({q:i,total:s,done:r,next:a})=>`<button data-jump="${i}"><b>Q${i}</b><span>${r} / ${s}</span><span>${a}</span></button>`).join("")}</div><p class="auditNote">${e?"還有 "+e+" 個位點未量測，匯出時以 null 保留。":"已無待測位點。"} 未記 BOP 不算陰性。${An.map(i=>{const s=n.flatMap(r=>Lr(r,i)).length;return s?nn[i]+"還有 "+s+" 顆未記，不算正常。":""}).join("")}</p>`}function Nf(n,t,e){let i=0,s="",r=!1,a=4,o=6;n.innerHTML=`<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;const l=y=>n.querySelector(y),c=l(".cScroll"),h=l(".cRow"),u=l("#cFold"),f=[...n.querySelectorAll(".cSides button")],[d,g]=n.querySelectorAll("select");let x;function m(){for(const[y,v,S,w]of[[d,1,o-1,a],[g,a+1,19,o]])y.innerHTML=Array.from({length:S-v+1},(_,A)=>"<option>"+(v+A)+"</option>").join(""),y.value=w}m(),d.onchange=g.onchange=()=>{a=+d.value,o=+g.value,m(),e(a,o)},f.forEach((y,v)=>y.onclick=()=>{i=v,r=!1,p(!0)}),u.onclick=()=>{r=!r,p(!0)},h.onclick=y=>{const v=y.target.closest("[data-tooth]");v&&t(+v.dataset.tooth)};function p(y){const{s:v,n:S,current:w,draft:_}=x,A=rl(v),C=ci(v.q,i);if(l("#cName").textContent="Q"+v.q+" 判讀"+(_?" · 草稿":""),f.forEach((N,H)=>{N.textContent=he(H),N.setAttribute("aria-pressed",H===i)}),u.textContent=r?"展開":"收合",u.setAttribute("aria-expanded",!r),l("#cBody").hidden=r,r)return;const b=A.map(N=>{const H=i?N.measurements.lingual:N.measurements.buccal;return C.map(z=>H[z])}),E=b.flat().some(N=>N.al>10)?20:10;l(".cLabels small").innerHTML="0<br>"+E;const L=c.scrollLeft;let U="",O="",W=!1;h.innerHTML=A.map((N,H)=>{const z=b[H],nt=st=>'<span class="cValues">'+z.map((ft,pt)=>{const mt=ft[st],St=st==="bop",J=w&&!w.wait&&w.t.tooth===N.tooth&&w.j===i&&w.p===C[pt],Y=St?mt?"positive":"":st==="al"?"cBlue":mt>=o?"critical":mt>=a?"elevated":"",ht=St?mt?"出血":mt===!1?"未出血":"未記錄":mt==null?"未測":mt+" mm",Tt=St?"":Ni(i?N.measurements.lingual:N.measurements.buccal,C[pt]);return`<i title="${N.tooth} ${he(i)}${In(i,C[pt])} ${st.toUpperCase()} ${ht}${Tt&&"，請再確認："+Tt}" class="${Y} ${J?"cNext":""} ${mt==null?"cBlank":""} ${Tt&&"odd"}">${St?mt?"●":mt===!1?"−":"○":mt??"–"}</i>`}).join("")+"</span>";z.forEach((st,ft)=>{if(N.is_missing||st.al==null){W=!1;return}const pt=(3*H+ft)*24+12,mt=4+32*st.al/E;U+=(W?"L":"M")+pt+" "+mt,W=!0,O+='<circle cx="'+pt+'" cy="'+mt+'" r="2.6"/>'});const ot=mr(N).join(" ");return`<button class="cTooth ${N.tooth===S?"cActive":""} ${N.is_missing?"cAbsent":""}" data-tooth="${N.tooth}"><strong>${N.tooth} <small>${ot}</small></strong>${N.is_missing?"<span>缺牙</span>":nt("bop")+nt("pd")+nt("al")}</button>`}).join("")+`<svg role="img" aria-label="AL 折線，向下增加，0 至 ${E} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${U}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${O}</g></svg>`;const k=h.querySelector(".cActive");c.scrollLeft=y&&k?k.offsetLeft+(k.offsetWidth-c.clientWidth)/2:L}return(y,v,S,w,_)=>{const A=v+"/"+S+"/"+(_?y.h.length:""),C=A!==s||!c.clientWidth;C&&(i=S),s=A,x={s:y,n:v,current:w,draft:_},p(C)}}const rs=(n,t)=>{const e=t.charCodeAt(0)-n.charCodeAt(0),i=String.fromCharCode(n.charCodeAt(0)+9),s=RegExp("["+n+"-"+i+"]","g");return r=>r.replace(s,a=>String.fromCharCode(a.charCodeAt(0)+e))},xr=rs("0","０"),Tn=rs("0","₀"),Ff=rs("0","٠"),Qo=rs("０","0"),Of=rs("₀","0"),Bf=rs("٠","0"),ta=rs("⑴","①"),So=n=>Bf(Of(Qo(n))),kf=n=>String.fromCharCode(9312+n-10),Xu=n=>String.fromCharCode(9332+n-10),Xe=n=>{const t=ta(Qo(n));return t>="①"&&t<="⑩"?t.charCodeAt(0)-9312+10:Number(t)},zf=[[/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g,"$1外側"],[/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g,"$1內側"],[/(?:buccal|labial|facial)(?:\s*side)?/g,"外側"],[/(?:palatal|lingual)(?:\s*side)?/g,"內側"],[/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g,"外側"],[/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g,"內側"],[/mesi(?:al|o)|近中/g,"近心"],[/dist(?:al|o)|远心|遠中|远中/g,"遠心"],[/mid(?:dle)?|中央|中間|中间|中點/g,"正中"],[/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g,"$2$1"],[/(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,"未出血"],[/(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,"出血"],[/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g,"都"],[/missing|缺失/g,"缺牙"],[/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g,"動搖度"],[/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g,"根叉"],[/(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,(n,t,e)=>t+{one:1,two:2,three:3}[e]],[/(動搖度|根叉)\s*(?:class|grade|degree)/g,"$1"],[/(?:其他|其它|其余|剩下)的?/g,"其餘"],[/下[一1]?(?:[顆颗棵課课刻科克]|[個个]牙?)|\bnext(?:\s*tooth)?/g,"下顆"],[/(?:[這这那][一1]?[顆颗]\s*)?(?:跳過|跳过|略過|略过|\bskip\b)/g,"跳過"],[/跳至|先量|先報|先报|回到/g,"跳到"],[/从/g,"從"],[/(?:開始|开始)?(?:重新報|重新报|重报|重唸|重念)/g,"重報"],[/(從\s*[^\s，,。]{2,4}?)\s*(?:開始|开始)?(?:重報|重來|重来)/g,"$1重報"],[/\bimplant\b|植牙|植体/g,"植體"],[/(?:not?|without|無|无|沒有|没有|沒|没|未)\s*(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿|膿|脓)/g,"未溢膿"],[/(?:有\s*)?(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿)/g,"溢膿"],[/(?:更)?改(?:成|為|为)?/g,"改"],[/(?:沒有|没有|沒|没|無|无)\s*(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)|看不到\s*cej/g,"無退縮"],[/(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)/g,"退縮"],[/(?:牙齦|牙龈)?(?:蓋過|盖过)(?:\s*cej)?/g,"蓋過"],[/[換换]到?([上下])[顎腭颚]/g,"換$1顎"],[/[換换]到?外側/g,"換外側"],[/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g,"不對"],[/[換换]到?內側/g,"換內側"],[/绕回|繞迴|[換换][側邊面]/g,"繞回"],[/重来/g,"重來"],[/上[一1][颗顆]/g,"上一顆"],[/号/g,"號"],[new RegExp("(?<=[0-9一二三四五六七八號])\\s*(?:和|跟|與|及|還有)\\s*(?=[0-9一二三四十])","g"),"、"]],Hf=/^\s*(?:繞回|绕回|繞迴|[換换]到?(?:(?:內|内|外|頰|颊|唇|顎|腭|舌)[側侧]|[上下][顎腭颚])|換側|換邊|換面)/,Vf=n=>zf.reduce((t,[e,i])=>t.replace(e,i),n.toLowerCase()),al=n=>n.replaceAll("動搖度","M").replaceAll("根叉","F").replace(/上一顆|重來/g,"R").replace(/[零〇一二兩三四五六七八九幺]/g,t=>"0012234567891"["零〇一二兩三四五六七八九幺".indexOf(t)]).replace(/十([0-9]?)/g,(t,e)=>kf(10+Number(e))).replace(/([MF])其餘正常/g,(t,e)=>"其餘"+e+"0").replace(/([MF])正常/g,(t,e)=>e+"0").replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g,"$1x").replace(/([MF][0-9d①-⑩])[度級级]/g,"$1"),Gf=/[0-9①-⑩０-９⑴-⑽]/,ko=/那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g,Wf=/^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞])+$/,jf=/1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g,es="[零〇一二兩三四五六七八九幺十0-9０-９⑴-⑽]",oh=RegExp("(?:"+es+")+","y"),ah=RegExp("一(?:點|下|會|起|直|樣|定|邊|些|半)|"+es+"+(?:秒|分鐘|個|次|天|週|歲|年|遍)","y"),Xf=RegExp("(?:動搖度|根叉)(?:其餘正常|正常|未檢查|沒檢查|沒有檢查|未記|d|"+es+"[度級级]?)?|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞]|上一顆|重來|"+ko.source+"|"+es,"y"),ll="\\s、,，。；;！!？?",$f=RegExp("["+ll+"]+|[^"+ll+"]+","g"),qf=RegExp("^["+ll+"]"),lr="",bo="",yc="[ "+lr+"]*",Yf="[ 、"+lr+"]*",Ei="[1-4][1-8]",$u="外側|內側|缺牙|植體|M|F",Kf=RegExp("([2-4]?)([②-⑨])(?=(?: *、 *(?:"+Ei+"|[2-4]?[②-⑨])(?:號牙?)?)*(?:號|"+yc+"(?:"+$u+")))","g"),Zf=RegExp("(?<![0-9])((?:"+Ei+" *、 *)+)(?=[₁-₄][₁-₈])","g"),Jf=RegExp("((?:跳到|從) *)(?:("+Ei+")|([2-4]?)([②-⑨]))","g"),Qf=RegExp("((?:"+Ei+Yf+")+)(?=[₁-₄][₁-₈]"+yc+"缺牙)","g"),Eo=n=>n%10-Math.floor(n/10)>=4,cl=n=>{const t=[];for(let e=0;e<n.length;e+=2)t.push(n.slice(e,e+2).join("/"));return t.join(" ")},cr=(n,t)=>{if(t===2)return cl(n);const e=[];for(let i=0;i<n.length;i+=3)e.push(n.slice(i,i+3).join("/"));return e.join(" ")};function tp(n,t){const e=[];let i=0;const s=r=>(r.lastIndex=i,r.exec(n)?.[0]??"");for(;i<n.length;){let r="",a="",o;for(;!s(ah)&&(o=s(Xf));)[r,i]=[r+o,i+o.length];if(i<n.length){const d=r.match(RegExp("(?:"+ko.source+")+$"))?.[0]??"";[r,a]=[r.slice(0,r.length-d.length),d]}for(r&&e.push({piece:r,code:al(r.replace(ko,""))});i<n.length&&((o=s(ah))||!s(oh));)[a,i]=[a+(o||n[i]),i+(o.length||1)];if(!a)continue;const l=s(oh),c=al(l).length%(t===1?3:2),h=l.slice(0,c),u=!c&&l.length<=6&&i+l.length===n.length,f=RegExp(es+"$").exec(r)?.[0]??"";e.push({piece:a,lead:f,tight:!!f&&!!l&&a.length===2,code:bo,stretch:a,label:a+(c?h:u?l:""),drop:c||(u?l.length:0),whole:!!l&&!c,talk:a.length>1&&!c,open:!l||/^[上下這那]$/.test(a)&&l.length<2&&i+1===n.length})}return e}const qu=n=>n.length>42?n.slice(0,40)+"…":n,ep={"⊖":"負","⊕":"正","⊟":"減","⊞":"加"},np={負:"⊖",负:"⊖","-":"⊖","−":"⊖","－":"⊖",minus:"⊖",正:"⊕","+":"⊕","＋":"⊕",plus:"⊕",減:"⊟",减:"⊟",加:"⊞"},ip=n=>n.replace(RegExp("(minus|plus|[負负正減减加]|[-−－+＋])(?=[\\s、,，]*"+es+")","g"),(t,e,i,s)=>/[-−－+＋]/.test(e)&&/[0-9０-９]$/.test(s.slice(0,i))&&!RegExp("(?:退縮|蓋過)(?:"+es+"|[-+\\s⊖⊕⊟⊞])*$").test(s.slice(0,i))?e:np[e]),Yu=n=>n>=10?Xu(+n):xr(String(+n)),sp="(1[0-9]|[0-9])\\s*/\\s*(1[0-9]|[0-9])";function rp(n,t,e=2){const i=_=>zn(_,e),s=Vf(Qo(n).replaceAll("／","/")),r=(e===1?ip(s):s).replace(e===1?/(?:1[0-9]|[0-9])(?:\s*\/\s*(?:1[0-9]|[0-9]))+/g:RegExp(sp,"g"),_=>" "+_.split("/").map(A=>Yu(A.trim())).join("")+" "),a=[],o=[],l=[];for(const _ of r.match($f)??[]){if(qf.test(_)){o.push({piece:_,code:/、/.test(_)?"、":" "});continue}const A=al(_.replace(ko,"")).replace(/^((?:[0-9①-⑩]|號牙?)+)沒有$/,"$1缺牙");!A||Wf.test(A)?o.push({piece:_,code:A}):Gf.test(A.replace(jf,""))?o.push(...tp(_,e)):(a.push(i(_)),o.push({piece:_,code:lr}))}let c=o.map(_=>_.code).join("").replace(/([MF]) +(?=[0-9dx①-⑩])/g,"$1").replace(Jf,(_,A,C,b,E)=>A+Tn(C??(b||"1")+(Xe(E)-10))).replace(Kf,(_,A,C)=>(A||"1")+(Xe(C)-10)).replace(RegExp("("+Ei+")(?:號牙?|(?="+yc+"(?:"+$u+")))","g"),(_,A)=>Tn(A)).replace(/號牙?/g,"").replace(Qf,(_,A,C,b)=>{const E=_.match(RegExp(Ei,"g"));return!t.h.length&&!/[0-9①-⑩０-９⑴-⑽] *$/.test(b.slice(0,C))&&new Set(E).size===E.length&&E.every(L=>Sc(t,L))?_.replace(RegExp(Ei,"g"),Tn):_}).replace(Zf,_=>_.replace(RegExp(Ei,"g"),A=>(e===1||Eo(+A)?Tn:Ff)(A)));const h=_=>i(_.map(A=>A.piece).join(""));o.forEach((_,A)=>{if(!_.stretch)return;const C=h(o.slice(0,A)),b=h(o.slice(A+1)),E=i(_.label),L=[];_.whole&&L.push({label:"不收「"+i(_.stretch)+"」，後面的數字照收",text:C+" "+b}),(!_.whole||_.drop)&&L.push({label:"略過這段",text:C+" "+b.slice(_.drop)}),l.push({label:E,note:"聽不懂「"+E+"」，裡面有數字，漏掉的話後面會錯位。",choices:L,said:i(_.stretch),items:[],offset:0,end:0,talk:_.talk?i(_.stretch):null,stretch:_.stretch,lead:_.lead,tight:_.tight,open:_.open&&!/\S/.test(h(o.slice(A+2)))})});const u=[],f=o.findIndex(_=>_.stretch),d=c.indexOf(bo),g=(e===1?op:Ku)(d<0?c:c.slice(0,d),t);if(g.ask){const _=d<0?"":" "+h(o.slice(f));for(const A of g.ask.choices)A.text+=_;u.push({items:[],offset:0,end:0,...g.ask})}c=g.code+(d<0?"":c.slice(d)),e===2&&(c=ta(c));let x="",m=!1,p=!1;const y=new Set,v=new Set,S=new Set,w=new Map;for(const _ of c){if(_==="、"&&(p=!0),_===lr&&v.add(x.length),_===bo&&w.set(x.length,[...w.get(x.length)??[],l.shift()]),[" ","、",lr,bo].includes(_)){m=!0;continue}p&&S.add(x.length),p=!1,m&&y.add(x.length),m=!1,x+=_}return{marked:x,starts:y,commas:S,talk:v,unread:w,asks:u,aside:a}}const Sc=(n,t)=>n.teeth.some(e=>!e.is_missing&&String(e.tooth)===t);function op(n){return{code:n.replace(new RegExp("(?<![0-9①-⑩０-９⑴-⑽₀-₉])(?:1[0-5]|[0-9])(?: +(?:1[0-5]|[0-9])(?![0-9①-⑩０-９⑴-⑽₀-₉]))+(?![0-9①-⑩０-９⑴-⑽₀-₉])","g"),t=>t.trim().split(/ +/).map(Yu).join(""))}}function Qs(n,t=15){let e=[[]];for(const i of n){const s=Xe(i),r=s>10&&i>="①"&&i<="⑩";e=e.flatMap(a=>r?[[...a,s],[...a,10,s-10]]:[[...a,s]]),e.length>64&&(e.length=64)}return e.filter(i=>i.every(s=>s<=t))}function Ku(n,t){const e=n.replace(/([MF])[0-9①-⑩]/g,"$1$1");for(const{0:i,index:s}of e.matchAll(/[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g)){const r=e.slice(s+i.length),a=/^ *(?:近心|正中|遠心|都)*未?(?:出血|溢膿)/.test(r)&&i.slice(-2),o=a&&Sc(t,a)?i.slice(0,-2).trimEnd():i,l=ap(o),c=l??lp(i,r,t);if(!c)continue;const h=s+(c.skip??0),u=s+(l?o:i).length,f=g=>zn(n.slice(0,h)+" ")+g+zn(" "+n.slice(u)),d=n.slice(0,h)+c.code+n.slice(u);return c.choices?{code:d,ask:{label:qu(zn(n.slice(h,u)).trim()),note:c.note,choices:c.choices.map(({label:g,insert:x})=>({label:g,text:f(x)}))}}:(n=d,Ku(n,t))}return{code:n}}const zo=n=>" "+n.map(t=>t>=10?Xu(t):xr(String(t))).join("")+" ",Zu=n=>n.map(t=>({label:qu(cl(t)),insert:cl(t)}));function ap(n){const t=n.match(/[0-9①-⑩]+/g)?.find(r=>/[②-⑩]/.test(r)&&r[1]);if(!t)return null;let e=n.indexOf(t);n.slice(0,e).replace(/[ 、]/g,"").length%2&&(e=n.slice(0,e).search(/[^ 、][ 、]*$/));let i=[{values:[],deep:!1}];for(const r of n.slice(e).match(/[^ 、]+/g))for(const a of r){const o=Xe(ta(Qo(a))),l=o>10&&r[1]&&/[②-⑩]/.test(a),c=({values:h,deep:u},...f)=>({values:[...h,...f],deep:u||a>="①"&&a<="⑩"&&f[0]>15});i=i.flatMap(h=>l?[c(h,o),c(h,10,o-10)]:[c(h,o)]),i.length>64&&(i.length=64)}if(i=i.filter(r=>r.values.length%2===0),!i.length)return null;const s=i.filter(r=>!r.deep);return s.length&&(i=s),i=i.map(r=>r.values),s.length===1?{skip:e,code:zo(i[0])}:{skip:e,code:zo(i[0]),note:"「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",choices:Zu(i.slice(0,6))}}function lp(n,t,e){const i=n.match(/[^ 、]+/g);if(i.length<2||!i.every(a=>/^(?:[0-9]|1[0-5])$/.test(a))||!i.some(a=>a[1])||/^[ 、]*(?:[₁-₄]|未?(?:出血|溢膿))/.test(t)&&i.every(a=>Sc(e,a)))return null;const s=i.map(Number),r=[...i.join("")].map(Number);return s.length%2?null:r.length%2?{code:zo(s)}:{code:zo(r),note:"兩位數有兩種讀法。也可以改打 10/11 這種寫法。",choices:Zu([s,r])}}function zn(n,t=2){return t===1&&(n=n.replace(/[０-９⑴-⑽]+/g,e=>" "+cr([...e].map(Xe),1)+" ")),So(ta(n).replace(/([₁-₄][₁-₈])/g," $1號").replace(/([١-٤][١-٨])/g," $1、").replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g,e=>/^[０-９①-⑩]{2}$/.test(e)&&/[０-９]/.test(e)?" "+[...e].map(i=>i>="①"&&i<="⑩"?Xe(i):i).join("/")+" ":e)).replace(/[①-⑩]/g,e=>" 十"+" 一二三四五六七八九"[Xe(e)-10].trim()+" ").replace(/([MF])x/g,"$1未檢查").replaceAll("R"," 重來 ").replaceAll("下顆"," 下一顆 ").replaceAll("M","動搖度").replaceAll("F","根叉").replace(/[⊖⊕⊟⊞]/g,e=>ep[e]).replace(/[\u0001\u0002]/g," ")}function le(n,t){if(!n)throw Error(t)}const We="[1-4][1-8]",oi="(?:近心|正中|遠心)",Ti="[0-9①-⑩⑴-⑽]",Gr=n=>n.match(/../g),Pe=n=>RegExp("^"+n),Ae={signTeeth:Pe("((?:"+We+")+)(未)?(出血|溢膿)"),sites:Pe("((?:"+We+")+)(外側|內側)("+oi+"+|都)(未)?(出血|溢膿)"),sideless:Pe("("+We+")("+oi+"+|都)(未)?(出血|溢膿)"),sign:Pe("(外側|內側)?("+oi+"+|都)?(未)?(出血|溢膿)"),missing:Pe("((?:"+We+")+)缺牙"),implant:Pe("((?:"+We+")+)植體"),grade:Pe("((?:"+We+")+)([MF])([0-9dx①-⑩])"),entrance:Pe("("+We+")?(外側|內側近心|內側遠心|內側|近心|遠心)F([0-9x①-⑩])"),rest:Pe("其餘([MF])0"),restDry:Pe("其餘未(出血|溢膿)"),next:Pe("下顆"),wrap:Pe("(繞回|換內側|換外側|換[上下]顎)"),notMissing:Pe("不對(?=((?:"+We+")+)缺牙)"),back:Pe("(?:R|重報|不對(?=[0-9①-⑩⑴-⑽]))"),again:Pe("(從)?("+We+")(外側|內側)?重報"),jump:Pe("跳到("+We+")(外側|內側)?"),skip:Pe("("+We+")?(外側|內側)?跳過"),clear:Pe("("+We+")清空"),change:Pe("("+We+")?(外側|內側)?("+oi+")?改("+Ti+"+)"),margin:Pe("("+We+")?(外側|內側)?("+oi+")?(退縮|蓋過)("+Ti+"+)"),signed:Pe("(?:(?:"+We+")?(?:外側|內側)?(?:"+oi+")?(?:退縮|蓋過)"+Ti+"*)?[⊖⊕⊟⊞](?:"+Ti+"|[⊖⊕⊟⊞])*"),noMargin:Pe("("+We+")?(外側|內側)?("+oi+")?無退縮")},cp=RegExp("^(?:"+We+")+缺牙"),hp=RegExp("從("+We+")(外側|內側)?重報"),up=RegExp("^(?:"+Ti+"\\s*(?=下顆))?(?:下顆)?((?:"+Ti+"|\\s)*)(?:下顆)?\\s*R"),lh=/[0-9①-⑩]/,Nn=/[0-9①-⑩⑴-⑽]/,tr=n=>+(n==="內側"),dp=n=>Oo[sn.indexOf(n)];function bc(n,t){let e=structuredClone(n),i=[],s=[],r=[],a=[],o="",l="",c=new Set,h=new Set,u=new Set,f=new Map,d="",g=[],x=[],m=[],p=[];const y=jn(e),v=y===1,S=T=>{const G=Fe(e,T);return le(G,"請確認目前象限與牙位 "+T),G},w=T=>{let G=S(T);return le(!G.is_missing,T+" 已標記缺牙"),G},_=(T,G)=>T+" "+he(G),A=e.h.at(-1);let C=A?Jt(S(A.n),A.j)[A.p]:null,b=A?{n:A.n,j:A.j}:null,E=null,L=!1,U=!1;const O=T=>{T?e.straddled=!0:delete e.straddled},W=T=>/^[₀-₉]{2}/.test(l.slice(T)),k=T=>/^[٠-٩]{2}/.test(l.slice(T)),N=T=>/^[０-９]{2}/.test(l.slice(T)),H=T=>W(T)||!N(T)&&xn(e).some(G=>String(G.tooth)===o.slice(T,T+2)),z=()=>{const T=te(e);return T&&!T.wait?{n:T.t.tooth,j:T.j,p:T.p,step:3-T.left}:null},nt=(T,G=l.length)=>zn(Array.from(l.slice(T,G),(M,j)=>(j&&c.has(T+j)?" ":"")+M).join(""),y),ot=T=>[...f.entries()].filter(([G])=>G>=T).reduce((G,[M,j],Q,lt)=>G+j.map(et=>" "+et.said).join("")+" "+nt(M,lt[Q+1]?.[0]),nt(T,[...f.keys()].find(G=>G>=T))),st=T=>{const G=nt(0,T);return cp.test(o.slice(T))?G:G.replace(/不對\s*$/," 重來 ")},ft=(T,G,M,j,Q)=>{g.push({label:M,note:j,items:[],offset:T,end:T+G,choices:Q.map(([lt,et])=>({label:lt,text:st(T)+" "+zn(et,y)+" "+ot(T+G)}))}),i.push(M+" 待確認")},pt=(T,G)=>Qe(e)[e.leg].faces.findIndex(j=>j.t.tooth===T&&j.j===G),mt=(T,G,M)=>{const j=a.find(et=>et.n===T&&et.j===G),Q=Jt(S(T),G),lt=j?j.stored:Q.some(et=>et.pd!==null);return st(j?j.offset:M)+(lt?" "+T+"號"+he(G)+"重報 ":" ")},St=()=>{const T=Ki(e);return Qe(e).flatMap(G=>G.faces).map(G=>({n:G.t.tooth,j:G.j})).filter(G=>T.includes(ol(G.n,G.j)))},J=T=>St().every(G=>G.n===T.t.tooth&&G.j===T.j),Y=T=>{const G=St(),[M]=G,j=B=>G.some($=>$.n===B.n&&$.j===B.j),Q=a.filter(j),lt=G.filter(B=>Q.find($=>$.n===B.n&&$.j===B.j)?.stored??!Q.some($=>$.n===B.n&&$.j===B.j)),{faces:et}=Qe(e).find(B=>B.faces.some($=>$.t.tooth===M.n&&$.j===M.j)),tt=et.slice(et.findIndex(B=>B.t.tooth===M.n)).map(B=>({n:B.t.tooth,j:B.j,t:B.t})).filter(B=>Jt(B.t,B.j).some($=>$.pd!==null)),D=B=>B.n+"號"+he(B.j)+"重報 ";return{label:"從 "+_(M.n,M.j)+" 重報",text:st(Q[0]?.offset??T)+" "+(lt.length?tt.every(j)&&G.every(B=>B.j===M.j)?"從"+D(M):[...lt].reverse().map(D).join("")+(lt[0].n===M.n&&lt[0].j===M.j?"":"跳到"+M.n+"號"+he(M.j)+" "):"")}},ht=(T,{label:G,note:M,options:j=[],range:Q=!1,open:lt=!1,partial:et=!1,fill:tt})=>{const D=z(),B=o.slice(T),$=B.match(hp);if($){const[,Rt,jt]=$,de=pt(+Rt,jt?tr(jt):D?.j??te(e)?.j),Re=D?pt(D.n,D.j):1/0;if(de>=0&&de<=Re){i.push("放棄後面沒對齊的內容");for(const on of[...f.keys()])on<=T+$.index&&f.delete(on);const Rn=St().filter(on=>{const an=pt(on.n,on.j);return an>=0&&an<de});return Q&&Rn.length&&s.push(Rn.map(on=>_(on.n,on.j)).join("、")+" 沒有對齊過，你從 "+Rt+" 重報，請核對。"),T+$.index}}const ut=B.match(up),yt=St(),Pt=e.h.at(-1);if(ut&&yt.length===1&&yt[0].n===Pt.n&&yt[0].j===Pt.j&&ut[1].replace(/\s/g,"").length<6){const Rt=T+ut[0].length-1;i.push("放棄後面沒對齊的內容");for(const jt of[...f.keys()])jt<=Rt&&f.delete(jt);return Rt}const re=[];Q&&yt.some(Rt=>Rt.n!==D?.n||Rt.j!==D.j)?re.push(Y(T)):D?re.push({label:"從這一面重報",text:mt(D.n,D.j,T)}):re.push({label:"從這裡重報",text:st(T)});for(const Rt of D?p:[])Rt.n===D.n&&Rt.j===D.j&&re.push({label:"前面那句是 "+Rt.tooth+" 號牙，不是深度",text:Rt.text});g.push({label:G,note:M,items:[],offset:T,end:T,halt:!0,since:B.slice(1).match(/下顆|R/g)?.length??0,open:lt,partial:et,at:D&&{n:D.n,j:D.j,p:D.p},choices:[...re,...j]});for(const Rt of tt??[]){const jt=te(e);if(!jt||jt.wait)break;at(jt,[Rt],T,1)}throw Error(M)},Tt=()=>{const T=te(e),G=Qe(e)[T.leg].faces,M=pt(T.t.tooth,T.j);return G.slice(M+1).find(j=>Jt(j.t,j.j).every(Q=>Q.pd===null))?.t.tooth},bt=()=>{const T=St(),G=z()??T.at(-1),[M=G]=T;return M.n!==G.n||M.j!==G.j?_(M.n,M.j)+"到 "+_(G.n,G.j):_(G.n,G.j)},Bt=T=>v?T.left+" 個數字":T.left+" 組",Ht=(T,G,M)=>{const j=te(e);if(!j||j.wait||j.left===3)return null;const Q=Tt(),lt=ot(T+G),et=J(j);return ht(T,{label:M,range:!0,note:_(j.t.tooth,j.j)+"還差 "+Bt(j)+"就說「"+M+"」。"+(et?"":bt()+" 沒有對齊，")+"後面的還沒存。",options:Q&&et&&Nn.test(So(lt))&&M==="下一顆"?[{label:j.t.tooth+" 先留白，後面從 "+Q+" 照收",text:mt(j.t.tooth,j.j,T)+" 跳到"+Q+"號 "+lt}]:[]})},F=()=>{Zi(e,[]),L=!0,O(!1)},se=(T,G)=>{const M=Gr(G[1]).map((Q,lt)=>({n:+Q,at:T+lt*2})),j=M.findIndex(Q=>W(Q.at));return{teeth:M,doubtful:z()?j<0?M.length-1:j:0}},kt=T=>{const G=T.slice(1).map((M,j)=>Math.sign(M-T[j]));return G.every(M=>M&&M===G[0])},It=(T,G)=>{const{teeth:M,doubtful:j}=se(T,G),Q=z()?.step;return M.every(lt=>H(lt.at))&&(!j||kt(M.map(lt=>lt.n)))&&!(Q&&j&&(Q+j)%3===0&&M.slice(0,j).every(lt=>!k(lt.at)&&!Eo(lt.n)))},Ct=(T,G,M)=>{const{teeth:j,doubtful:Q}=se(T,G);if(!Q)return j.map(tt=>tt.n);const lt=G[0].slice(G[1].length),et=tt=>tt.map(D=>D.n).join("、");return ft(T,G[0].length,et(j)+M,et(j.slice(0,Q))+" 是牙號，還是深度？",Array.from({length:Q+1},(tt,D)=>[(D?"深度 "+j.slice(0,D).map(B=>[...String(B.n)].join("/")).join(" ")+"，":"")+et(j.slice(D))+" 號"+M,j.map((B,$)=>($<D?xr:Tn)(String(B.n))).join("")+lt])),[]},Qt=T=>T==="都"?sn:T.match(RegExp(oi,"g")),Mt=(T,G,M)=>Jt(T,G).find(j=>j.site===dp(M)),Kt=T=>{const G=z();return!!G&&Qt(T).every(M=>In(G.j,G.p)===M||Mt(S(G.n),G.j,M).pd!==null)},fe={出血:"bop",溢膿:"pus"},_e=(T,G,M,j,Q,lt=!0)=>{const et=w(T),tt=Qt(M).filter(D=>Mt(et,G,D).pd===null);for(const D of Qt(M))Mt(et,G,D)[fe[Q]]=!j;tt.length&&!j&&r.push(_(T,G)+tt.join("、")),i.push(_(T,G)+(M==="都"?"三點":M)+" "+j+Q),b={n:T,j:G,said:lt}},I=T=>xn(e).some(G=>G.tooth===T&&hi(G).some(M=>M.pd!==null)),R=T=>(!a.length||z()?.step===0)&&I(T),Z=T=>{const G=Math.floor(T/10);return G>=2&&T%10-G<=3},ct=T=>{const G=d.match(Ae.signTeeth);if(!G)return null;const M=Gr(G[1]),j=T+2*M.length-2,Q=M.every((tt,D)=>!D||u.has(T+2*D)),lt=!v&&!W(j)&&z();if(!Q&&(!kt(M)||Nn.test(o[T-1]??"")||lt?.step)||lt&&Z(+M.at(-1))&&!(M.length>1&&Q&&M.every(tt=>I(+tt))))return null;const et=Gr(G[1]).map((tt,D)=>({n:+tt,offset:T+D*2,depth:null}));return et.every(tt=>H(tt.offset))?{items:et,no:!!G[2],what:G[3],label:et.map(tt=>tt.n).join("、")+(G[2]??"")+G[3],offset:T,end:T+G[0].length}:null},dt=T=>{let G=T,M=T;for(;G>0&&!c.has(G)&&Nn.test(o[G-1]);)G--;for(;M<o.length&&Nn.test(o[M])&&!(++M!==T&&c.has(M)););return{from:G,to:M}},at=(T,G,M,j)=>{const{t:Q,j:lt,p:et,left:tt}=T,D=Q.tooth;if(tt===3){const $=Ot(T.leg),ut=$.indexOf(D),yt=e.h.at(-1),Pt=U?ut-1:yt&&yt.j===lt&&$.includes(yt.n)?$.indexOf(yt.n):T.leg&&!e.at?ut-1:e.at?$.indexOf(e.at)-1:-1,re=$.slice(Pt+1,ut),Rt=re.filter(de=>S(de).is_missing),jt=re.filter(de=>!S(de).is_missing);Rt.length&&s.push(Rt.join("、")+" 缺牙，請確認本組屬於 "+D),jt.length&&s.push(jt.join("、")+" 之前已經報過，這組記到 "+D+"，請核對")}U=!1;const B=tt<3&&!a.some($=>$.n===D&&$.j===lt);C=Jt(Q,lt)[et],ku(e,Q,lt,et,{pd:G[0],al:G[1]}),Zi(e,[...Ki(e),ol(D,lt)]),b={n:D,j:lt},a.push({n:D,j:lt,p:et,step:3-tt,done:tt===1,offset:M,size:j,stored:B}),L=!1,i.push(D+" "+he(lt)[0]+In(lt,et).replace(/心|正/,"")+" "+G.join("/"))},Ot=T=>{const G=e.teeth.filter(j=>j.is_missing);for(const j of G)j.is_missing=!1;const M=Qe(e)[T].faces.map(j=>j.t.tooth);for(const j of G)j.is_missing=!0;return M},xt=(T,G)=>{const M=Ht(T,G[0].length,"繞回");if(M!==null)return M;const j=te(e),Q=Qe(e);le(j,"這裡已經量完"),le(e.h.length,"請先完成外側三個位點");const lt=j.wait?j.gaps:Q.slice(0,e.leg+1).flatMap(B=>B.faces).filter(B=>Jt(B.t,B.j).some($=>$.pd===null)&&!B.t.skipped?.includes(B.j?"lingual":"buccal"));if(lt.length){const B=[...new Set(lt.map(Pt=>Pt.j))].map(Pt=>he(Pt)+" "+lt.filter(re=>re.j===Pt).map(re=>re.t.tooth).join("、")).join("，"),$=lt[0],ut=St().length?bt():"",yt="跳到"+$.t.tooth+"號"+he($.j);throw g.push({label:"繞回",note:B+" 還沒報完，還不能換邊。"+(ut&&ut+" 沒有對齊，前面可能漏報了一面。"),items:[],offset:T,end:T,halt:!0,at:{n:$.t.tooth,j:$.j},choices:[...ut?[Y(T)]:[],{label:"回去報 "+_($.t.tooth,$.j),text:st(T)+" "+yt+" "},{label:"這幾面留白，換邊",text:st(T)+" "+lt.map(Pt=>Pt.t.tooth+"號"+he(Pt.j)+"跳過").join(" ")+" "+nt(T)}]}),Error(g.at(-1).note)}const et=Q[e.leg+1],[,tt]=G;le(et,"這裡已經量完"),le(tt==="繞回"||tt==="換內側"&&et.j===1||tt==="換外側"&&et.j===0||et.jaw===tt.slice(1)&&et.jaw!==Q[e.leg].jaw,"接下來是"+et.name+"，請確認要去的地方"),Vr(e,e.leg+1),F(),U=!0;const D=te(e);return i.push("繞回 "+(D?_(D.t.tooth,D.j):et.name)),C=b=null,null},Lt=(T,G)=>{const M=w(T),j=Qe(e),Q=G?tr(G):te(e)?.j??j[e.leg].j,lt=j.findIndex(et=>et.j===Q&&et.faces.some(tt=>tt.t===M));return{t:M,j:Q,leg:lt}},Nt=(T,G,M,j)=>{const Q=gt(T,G);if(!Q)return null;const{n:lt,j:et}=Q,tt=S(lt),D=M.map($=>Mt(tt,et,$)),B=G[0].replace(RegExp(Ti+"+$"),"")+(j??"");return D.some($=>$.pd===null)?ht(T,{label:B,note:_(lt,et)+"還沒有深度，先報深度才能記牙齦邊緣。"}):j&&D.some(($,ut)=>$.pd+j[ut]<0)?ht(T,{label:B,note:_(lt,et)+"算出來 AL 會小於 0，有一個量錯了，請重量。",options:[{label:"先不收牙齦邊緣",text:st(T)+" "+ot(T+G[0].length)}]}):(D.forEach(($,ut)=>Object.assign($,j?{margin_mm:j[ut],cej:null}:{margin_mm:null,cej:"hidden"})),i.push(_(lt,et)+M.map(($,ut)=>j?$+(j[ut]<0?" 蓋 "+-j[ut]:" 退 "+j[ut])+(tt.is_implant?"":"，AL "+Xs(tt,D[ut])):$+" 看不到 CEJ").join("、")),b={n:lt,j:et},null)},gt=(T,G)=>{const M=+(G[1]??b?.n),j=G[2]?tr(G[2]):M===b?.n?b.j:void 0;if(le(M,"請先報數，或說出牙號和位置"),w(M),j!==void 0)return{n:M,j};const Q=G[0].slice(G[1].length);return ft(T,G[0].length,nt(T,T+G[0].length).trim(),M+" 是哪一側？",[...[0,1].map(lt=>[M+" 號"+he(lt),Tn(String(M))+he(lt)+l.slice(T+G[1].length,T+G[1].length+Q.length)])]),null},At=(T,G)=>mc(e,T,G).map(M=>In(G,M));try{if(!v)for(const[,T,G]of t.replaceAll("／","/").replace(/[０-９]/g,So).matchAll(/(\d+)\s*\/\s*(\d+)/g))le([T,G].every(M=>/^(?:1[0-9]|[0-9])$/.test(M)),"PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。");for({marked:l,starts:c,commas:u,talk:h,unread:f,asks:g,aside:x}=rp(t,e,y),d=o=So(l);;){let T,G=null;const M=o.length-d.length,j=!v&&Nn.test(d[0]??"")&&!W(M);for(const D of j?[M,M+1]:[M]){const B=z(),$=D>M;h.delete(D)&&B&&(B.step||$)&&m.push(B.n+"-"+B.j);const ut=f.get(D);if(!ut||G!==null)continue;const[yt,...Pt]=ut;if(yt.talk&&!$){x.push(yt.talk),B&&(B.step||yt.tight)&&m.push(B.n+"-"+B.j),Pt.length?f.set(D,Pt):f.delete(D),G=M;continue}G=ht(M,{...yt,label:$?yt.lead+yt.stretch:yt.label,options:yt.choices})}if(G!==null){d=o.slice(G);continue}if(!d)break;const Q=D=>D===null?!1:(d=o.slice(D),!0);if(M>=(g.at(-1)?.end??0)&&(!v||W(M))){const D=ct(M);if(D){for(const B of D.items)w(B.n);g.push(D)}}const lt=g.at(-1),et=lt?.items.find(D=>D.offset===M);if(et&&!W(M)){const D=z();et.depth=D&&{n:D.n,j:D.j,p:D.p}}const tt=v&&Nn.test(d[0])&&!W(M);if(et&&!et.depth)T=[d.slice(0,lt.end-M)],i.push(lt.label+" 待確認");else if(tt){const{to:D}=dt(M),B=te(e),$=l.slice(M,D),ut=o.slice(D).match(/^(未)?(出血|溢膿)/);if(le(B,ar(p)+"本象限已完成，請切換象限或補註"),B.wait)T=Vt(B,M);else{const yt=Re=>B.left===3?Re%3===0:Re===B.left,Pt=Qs($),re=Pt.filter(Re=>yt(Re.length)),Rt=o.slice(D-2,D),jt=ut&&D-M>=2&&!re.length&&H(D-2)&&Qs($.slice(0,-2)).filter(Re=>!Re.length||yt(Re.length));let de=re;if(jt?.length&&(de=jt,!jt[0].length)){const Re=Rt+(ut[1]??"")+ut[2];w(Rt),T=[Rt+ut[0]],g.push({items:[{n:+Rt,offset:M,depth:null}],no:!!ut[1],what:ut[2],label:Re,offset:M,end:M+T[0].length}),i.push(Re+" 待確認")}if(!T){!de.length&&D===o.length&&!f.has(D)&&Pt.some(an=>an.length<B.left)&&(de=Pt.filter(an=>an.length<B.left));const Rn=[...$].map(Xe).join(" ");if(de.length!==1){const an=ht(M,{label:zn($,1).trim(),note:de.length>1?"「"+Rn+"」有不同的拆法，請選一種。":B.left<3?_(B.t.tooth,B.j)+"還差 "+Bt(B)+"，這段的數量不對。":"「"+Rn+"」不是三個一組，"+_(B.t.tooth,B.j)+" 沒有對齊。",open:D===o.length,partial:D===o.length&&Pt.length===1,fill:D===o.length&&Pt.length===1?Pt[0]:null,options:de.length>1?de.slice(0,4).map(Zs=>({label:cr(Zs,1),text:st(M)+" "+cr(Zs,1)+" "+ot(D)})):[]});if(Q(an))continue}let on=M;for(const an of de[0])at(te(e),[an],on,1),on=Math.min(on+1,D-1);T=[o.slice(M,jt?.length?D-2:D)]}}}else if((T=d.match(Ae.notMissing))&&It(M+2,[T[1]+"缺牙",T[1]])){const D=e.h.at(-1)?.n;if(Gr(T[1]).includes(String(D))){const{j:B}=e.h.at(-1);pa(e,S(D),B),i.push("清掉 "+_(D,B));for(let $=a.length-1;$>=0;$--)a[$].n===D&&a[$].j===B&&a.splice($,1);C=b=null}}else if((T=d.match(Ae.missing))&&It(M,T)){const D=Ct(M,T,"缺牙"),B=D.filter($=>xc(S($)));if(B.length)ft(M,T[0].length,D.join("、")+"缺牙",B.join("、")+" 已有檢查資料，標成缺牙會清掉。",[["清掉 "+B.join("、")+" 的資料，標成缺牙",B.map($=>Tn(String($))+"清空").join("")+D.map($=>Tn(String($))).join("")+"缺牙"],["略過「"+D.join("、")+"缺牙」",""]]);else for(const $ of D)Bo(e,$,!0),i.push($+" 缺牙")}else if((T=d.match(Ae.implant))&&It(M,T))for(const D of Ct(M,T,"植體")){const B=w(D);B.furcation!==null?ft(M,T[0].length,D+"植體",D+" 已經記了根叉，植體沒有根叉。",[["清掉根叉，標成植體",Tn(String(D))+"Fx"+Tn(String(D))+"植體"],["略過「"+D+"植體」",""]]):(B.is_implant=!0,delete B.unsure,i.push(D+" 植體"))}else if((T=d.match(Ae.clear))&&W(M)){const D=S(T[1]).tooth;Bo(e,D,!1),i.push(D+" 清空"),C=b=null}else if((T=d.match(Ae.entrance))&&(!T[1]||H(M))){const D=T[1]??E;le(D,"請說出牙號，例如「16 外側根叉二」");const B=w(D),$=T[3]==="x"?null:Xe(T[3]),ut={外側:"buccal",內側:"lingual",近心:"mesial",遠心:"distal"}[T[2].slice(-2)],yt=Ci("furcation",B.furcation_scale);T[1]&&z()&&!W(M)&&Ct(M,T,""),le(ts(B),D+" 未開放根叉紀錄"),le(!B.is_implant,D+" 是植體，沒有根叉"),le(zu(B).includes(ut),D+" 的根叉沒有"+T[2]+"這個入口"),le($===null||Fo("furcation",B.furcation_scale,$),"根叉目前用「"+yt.name+"」，沒有 "+$+" 級"),Rf(B,ut,$),E=D,i.push(D+" "+T[2]+"根叉 "+($??"未記"))}else if((T=d.match(Ae.grade))&&It(M,T)){const D=T[2]==="F"?"furcation":"mobility",B=T[3]==="d"?"D":T[3]==="x"?null:Xe(T[3]),$=nn[D]+" "+(B??"未記");for(const ut of Ct(M,T,$)){const yt=w(ut),Pt=Ci(D,yt[D+"_scale"]);if(le(D==="mobility"||ts(yt),ut+" 未開放根叉紀錄"),D==="furcation"&&yt.is_implant){ft(M,T[0].length,ut+$,ut+" 是植體，沒有根叉。",[["不收「"+ut+$+"」",""]]);continue}le(B===null||Fo(D,yt[D+"_scale"],B),nn[D]+"目前用「"+Pt.name+"」，只能記 "+Pt.grades[0][0]+" 到 "+Pt.grades.at(-1)[0]),ks(yt,D,B),E=ut,i.push(ut+" "+$)}}else if(T=d.match(Ae.rest)){const D=T[1]==="F"?"furcation":"mobility",B=Lr(e,D).length;vc(e,D),i.push(nn[D]+"其餘正常 "+B+" 顆")}else if((T=d.match(Ae.sites))&&It(M,T)){const D=tr(T[2]),B=T[4]??"";for(const $ of Ct(M,T,T[2]+T[3]+B+T[5]))_e($,D,T[3],B,T[5])}else if(T=d.match(Ae.restDry)){const D=fe[T[1]],B=xn(e).flatMap(hi).filter($=>$.pd!=null&&$[D]==null);le(B.length,"沒有已量測而未記"+T[1]+"的位點");for(const $ of B)$[D]=!1;i.push("其餘 "+B.length+" 點未"+T[1])}else if((T=d.match(Ae.sideless))&&H(M)&&(W(M)||Eo(+T[1])||!Kt(T[2])||R(+T[1]))){const D=w(T[1]),B=te(e),$=[0,1].filter(Rt=>Qt(T[2]).every(jt=>Mt(D,Rt,jt).pd!==null)),ut=!W(M)&&!Eo(D.tooth)&&M>0&&Nn.test(o[M-1]);if((!B||B.wait)&&$.length===1&&!ut){_e(D.tooth,$[0],T[2],T[3]??"",T[4]),d=d.slice(T[0].length);continue}const yt=w(T[1]).tooth,Pt=T[2]+(T[3]??"")+T[4],re=!W(M)&&Kt(T[2]);ft(M,T[0].length,yt+Pt,B?.wait&&ut?"這一側已經報滿，"+yt+" 是牙號，還是前面多報了一組？":yt+" 是哪一側？",[...[0,1].map(Rt=>[yt+" 號 "+he(Rt)+Pt,Tn(String(yt))+he(Rt)+Pt]),...re?[["深度 "+[...String(yt)].join("/")+"，再記"+Pt,xr(String(yt))+Pt]]:[]]),B?.wait&&ut&&St().length&&g.at(-1).choices.unshift({...Y(M),label:"前面多報了一組，"+Y(M).label})}else if(T=d.match(Ae.sign)){const D=T[3]??"",B=T[4];if(T[1]||T[2]){const $=T[2];le(b&&$,"請說出牙號和位點，例如「16 外側近心出血」");const ut=T[1]?tr(T[1]):b.j,yt=w(b.n),Pt=Qt($).filter(re=>Mt(yt,ut,re).pd===null);if(Pt.length&&!b.said){const re=_(b.n,ut)+Pt.join("、"),Rt=ht(M,{label:T[0],range:!0,note:re+"還沒有數字，可能漏報了一組。",options:[{label:"先不收「"+T[0]+"」",text:st(M)+" "+ot(M+T[0].length)}]});if(Q(Rt))continue}_e(b.n,ut,$,D,B,b.said)}else{le(C,"請指定"+B+"位點或接在數值對後方");const $=a.length?e.h.at(-1):A;C[fe[B]]=!D,i.push((a.length?"":"前一批最後一點 ")+_($.n,$.j)+In($.j,$.p)+" "+D+B)}}else if(T=d.match(Ae.next)){if(Q(Ht(M,T[0].length,"下一顆")))continue;const D=te(e);if(D&&!D.wait&&(L||!a.length&&!e.h.length)){const B=_(D.t.tooth,D.j),$=ht(M,{label:"下一顆",note:B+"還沒有數字就說「下一顆」，可能漏聽了一整面。",options:[{label:B+" 留白，往下一顆",text:st(M)+" 跳過 "+ot(M+T[0].length)},{label:"不收這句「下一顆」",text:st(M)+" "+ot(M+T[0].length)}]});if(Q($))continue}F()}else if(T=d.match(Ae.wrap)){if(Q(xt(M,T)))continue}else if((T=d.match(Ae.skip))&&(!T[1]||W(M))){const D=te(e),{t:B,j:$}=T[1]||T[2]?Lt(T[1]??D?.t.tooth,T[2]):{t:D?.t,j:D?.j};if(le(B&&(T[1]||!D.wait),"這一側沒有要跳過的牙"),Jt(B,$).some(ut=>ut.pd!==null)){const ut=_(B.tooth,$),yt=ht(M,{label:nt(M,M+T[0].length).trim(),range:!0,note:ut+"已經有數字，跳過會清掉。",options:[{label:"清掉 "+ut+"，留白",text:mt(B.tooth,$,M)+" "+B.tooth+"號"+he($)+"跳過 "+ot(M+T[0].length)}]});if(Q(yt))continue}gr(B,$,!0),i.push(_(B.tooth,$)+" 留白"),D&&B===D.t&&$===D.j&&Zi(e,[]),L=!1,U=!0,C=b=null}else if(T=d.match(Ae.jump)){if(Q(Ht(M,T[0].length,nt(M,M+T[0].length).trim())))continue;const{t:D,j:B,leg:$}=Lt(T[1],T[2]),ut=D.tooth;Jt(D,B).every(yt=>yt.pd!==null)?ft(M,T[0].length,"跳到 "+ut,_(ut,B)+"已經有數字了。",[["重報 "+_(ut,B),Tn(String(ut))+he(B)+"重報"],["略過「跳到 "+ut+"」",""]]):(gr(D,B,!1),Vr(e,$,ut),i.push("跳到 "+_(ut,B)),F(),U=!0,L=!1,C=b=null)}else if((T=d.match(Ae.again))&&W(M+!!T[1])){const{t:D,j:B,leg:$}=Lt(T[2],T[3]),ut=Qe(e)[$].faces,yt=ut.findIndex(Rt=>Rt.t===D),Pt=T[1]?ut.slice(yt):[ut[yt]],re=Pt.filter(Rt=>Jt(Rt.t,Rt.j).some(jt=>jt.pd!==null));for(const Rt of Pt)pa(e,Rt.t,Rt.j);a=a.filter(Rt=>!Pt.some(jt=>jt.t.tooth===Rt.n&&jt.j===Rt.j)),Vr(e,$,D.tooth),i.push((T[1]?"從 ":"")+_(D.tooth,B)+" 重報"+(re.length>1?"，清掉 "+re.length+" 面":"")),O(!1),U=!0,L=!1,C=b=null}else if(T=d.match(Ae.back)){le(e.h.length,"沒有可回退的紀錄");const{n:D,j:B}=e.h.at(-1);pa(e,S(D),B),a=a.filter($=>$.n!==D||$.j!==B),Vr(e,Qe(e).findIndex($=>$.j===B&&$.faces.some(ut=>ut.t.tooth===D)),D),L=!1,O(!1),U=!0,i.push("重填 "+_(D,B)),C=b=null}else if((T=d.match(Ae.change))&&(!T[1]||H(M))){const D=M+T[0].length-T[4].length,B=v?dt(D).to:D+2;T[0]=o.slice(M,B);const $=v?Qs(l.slice(D,B)).filter(Re=>Re.length===1):[[...T[4].slice(0,2)].map(Xe)];le($.length===1&&$[0].length===y,v?"請說要改成幾 mm":"請說 PD 和 AL 兩個數字");const ut=gt(M,T);if(!ut){d=o.slice(B);continue}const{n:yt,j:Pt}=ut,re=S(yt),Rt=T[3]??(T[1]||T[2]||!C?null:sn[Oo.indexOf(C.site)]),jt=Rt&&Mt(re,Pt,Rt);if(le(jt,"請說出是近心、正中還是遠心"),jt.pd===null){const Re=ht(M,{label:nt(M,M+T[0].length).trim(),note:_(yt,Pt)+Rt+"還沒有數字，不能改。"});if(Q(Re))continue}const de=v?jt.pd:jt.pd+"/"+jt.al;le(!v||jt.margin_mm===null||$[0][0]+jt.margin_mm>=0,_(yt,Pt)+Rt+"算出來 AL 會小於 0，請重量"),Object.assign(jt,{pd:$[0][0],al:v?null:$[0][1]}),i.push(_(yt,Pt)+Rt+" "+de+" 改成 "+$[0].join("/")),C=jt,b={n:yt,j:Pt}}else if(T=d.match(Ae.signed)){const D=T[0].search(/[⊖⊕⊟⊞][^⊖⊕⊟⊞]*$/)+M+1;let{to:B}=dt(D);for(;B-D<3&&!RegExp(oi).test(T[0])&&dt(D).to===D+1&&dt(B).to===B+1;)B++;T[0]=o.slice(M,B),ft(M,T[0].length,nt(M,M+T[0].length).trim(),"聽到正負號，各家的意思不同，所以沒有記。牙齦退到 CEJ 以下請說「退縮」，蓋過 CEJ 請說「蓋過」，後面只報數字。",[["先不收這段，等一下重說",""]])}else if((T=d.match(Ae.margin)??d.match(Ae.noMargin))&&(!T[1]||H(M)))if(!v)ft(M,T[0].length,nt(M,M+T[0].length).trim(),"現在是 PD、AL 成對報，AL 已經報了，不收牙齦邊緣。",[["不收這段",""]]);else if(T[4]){const D=M+T[0].length-T[5].length,{to:B}=dt(D);T[0]=o.slice(M,B);const $=gt(M,T);if(!$){d=o.slice(B);continue}const{n:ut,j:yt}=$,Pt=T[3]?[T[3]]:At(ut,yt),re=Qs(l.slice(D,B)).filter(Rt=>Rt.length===Pt.length);if(re.length!==1){const Rt=l.slice(D,B),jt=Qs(Rt).filter(de=>de.length===1);ft(M,T[0].length,nt(M,B).trim(),jt.length===1?T[4]+"是哪一點？":T[4]+"要三個數字，或說出是哪一點。",[...jt.length===1&&!T[3]?Pt.map(de=>[de+T[4]+" "+jt[0][0],(T[1]?Tn(T[1]):"")+(T[2]??"")+de+T[4]+Rt]):[],["不收這段",""]])}else{const Rt=Nt(M,T,Pt,re[0].map(jt=>T[4]==="蓋過"&&jt?-jt:jt));if(Q(Rt))continue}}else{const D=Nt(M,T,T[3]?[T[3]]:sn,null);if(Q(D))continue}else if(W(M)){const D=+d.slice(0,2),B=d.slice(2);w(D),le(lh.test(B[0]??"")||Nn.test(B[0]??"")||/^(?:下顆|$)/.test(B),D+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");const $=te(e);if(!B&&$?.t.tooth!==D)throw Error(D+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");if(le($,ar(p)+"本象限已完成，請切換象限或補註"),T=[d.slice(0,2)],$.wait)T=Vt($,M);else if($.t.tooth!==D){const ut=Qe(e)[e.leg].faces,yt=ut.find(Rt=>Rt.t.tooth===D),Pt=yt&&Jt(yt.t,yt.j).every(Rt=>Rt.pd!==null),re=Ht(M,2,D+"號")??ht(M,{range:!0,label:D+"號",note:"接下來應該是 "+_($.t.tooth,$.j)+"，你說 "+D+"。前面可能多報或少報了一面。",options:yt?[{label:Pt?"重報 "+_(D,yt.j):"就從 "+D+" 開始，中間先留白",text:st(M)+" "+(Pt?D+"號"+he(yt.j)+"重報 ":"跳到"+D+"號 ")+ot(M+2)}]:[]});if(Q(re))continue}else if($.left<3){if(Q(Ht(M,2,D+"號")))continue}else F();L=!1}else if(!v&&Nn.test(d[0])&&/^.[^0-9①-⑩]/.test(d)){const D=te(e),B=D&&!D.wait&&Tt(),$=d.slice(1).match(Ae.next),ut=ht(M,{range:!0,label:Xe(d[0])+($?" 下一顆":""),note:(D&&!D.wait?_(D.t.tooth,D.j)+"的":"")+"「"+Xe(d[0])+"」沒有成對，漏了一個數字。後面的還沒存。",options:$&&B&&J(D)&&Nn.test(o.slice(M+1))?[{label:D.t.tooth+" 先留白，後面從 "+B+" 照收",text:mt(D.t.tooth,D.j,M)+" 跳到"+B+"號 "+ot(M+1+$[0].length)}]:[]});if(Q(ut))continue}else if(!v&&Nn.test(d[0])){le(d.length>1,"最後的「"+Xe(d)+"」還沒有成對，請補另一個數字");const D=te(e);if(le(D,ar(p)+"本象限已完成，請切換象限或補註"),D.wait)T=Vt(D,M);else{const B=c.has(M+1),{to:$}=dt(M+B),ut=$-M-B,yt=B||c.has(M)||!M,Pt=yt&&ut>0&&ut%6===0&&lh.test(l[M+B])&&(B||D.left<3),re=Pt&&(B||e.straddled);if(yt&&O(Pt),re){const de=Tt(),Re=ot(M+B),Rn=ht(M,{label:fp(nt(M+B,$).trim()),range:!0,note:_(D.t.tooth,D.j)+"還差 "+Bt(D)+"，"+(B?"":"連續兩段")+"後面卻是完整的一面，前面可能少報或多報了。",open:$===o.length,options:[...de&&J(D)?[{label:D.t.tooth+" 先留白，後面從 "+de+" 照收",text:mt(D.t.tooth,D.j,M)+" 跳到"+de+"號 "+Re}]:[],...B?[]:[{label:"沒有少，照順序收",text:st(M)+" "+cr([...o.slice(M,$)].map(Xe),2)+" "+ot($)}]]});if(Q(Rn))continue}const Rt=+d.slice(0,2),jt=d.slice(2).match(/^未?(?:出血|溢膿)/);jt&&!N(M)&&Z(Rt)&&R(Rt)&&p.push({n:D.t.tooth,j:D.j,p:D.p,offset:M,tooth:Rt,text:st(M)+" "+Rt+"號"+jt[0]+" "+ot(M+2+jt[0].length)}),at(D,[Xe(d[0]),Xe(d[1])],M,2),T=[d.slice(0,2)]}}else if(f.size){const D=[...f.values()][0][0],B=ht(M,{...D,options:D.choices});if(Q(B))continue}else throw Error(d.startsWith("不對")?"「不對」後面請接這一面新的數字":"無法解析「"+zn(d.slice(0,10),y).trim()+"」，請確認"+(v?"數字":" PD／AL 成對")+"及口令");d=d.slice(T[0].length),!/(?:出血|溢膿)$/.test(T[0])&&!a.length&&(C=b=null)}if(!i.length&&L){const T=te(e);i.push("已對齊"+(T&&!T.wait?"，接著報 "+_(T.t.tooth,T.j):""))}le(i.length||x.length||g.length,"請輸入口令"),le(!g.length,g[0]?.note??"「"+g[0]?.label+"」可能是牙號，也可能是"+(v?"深度":" PD／AL")+"，請先確認。")}catch(T){throw T.prefix=Ft(d),T}return Ft("");function Vt(T,G){if(!T.gaps.length)throw Error(he(T.j)+"已完成，請先說「繞回」");const{t:M,j}=T.gaps[0],Q=_(M.tooth,j);throw g.push({label:zn(d.slice(0,2),y).trim(),note:"這一側走到底了，"+Q+"還空著。",items:[],offset:G,end:G,halt:!0,at:{n:M.tooth,j},choices:[{label:"這些數字從 "+Q+" 開始",text:st(G)+" 跳到"+M.tooth+"號"+he(j)+" "+ot(G)},{label:"先不收這些數字",text:st(G)}]}),Error(g.at(-1).note)}function Ft(T){return{s:e,log:i,warn:s,early:r,asks:g,aside:x,broken:m,maybeTooth:p.filter(G=>a.some(M=>M.n===G.n&&M.j===G.j&&M.offset===G.offset)),source:o,marked:l,starts:c,spans:a,loose:Ki(e),tail:T}}}const fp=n=>n.length>42?n.slice(0,40)+"…":n,Ju=({marked:n,starts:t})=>Array.from(n,(e,i)=>(t?.has(i)?" ":"")+e);function ga(n,t,e=[]){const i=Ju(n),s=jn(n.s);for(const{items:r,no:a,what:o="出血",offset:l,end:c}of[...t].reverse()){if(!r.length)continue;const h=(a?"未":"")+o;i.splice(l,c-l," ",...r.map(({n:u},f)=>e[f]?.map(d=>" "+u+d+h+" ").join("")??xr(String(u))),e[r.length-1]?"":h)}return zn(i.join(""),s)}function pp(n,t,e,i,s){const r=n.spans.filter(f=>f.n===t&&f.j===e),a=jn(n.s),o=a===1?"請只報三個 PD":"請只報三組 PD／AL";le(r.length&&r[0].step===0,"此面從先前批次開始，請改用表格更正"),le(!/出血|溢膿/.test(i),o);const l=bc(Hu([Dr(1)],ss(n.s))[0],i);le(l.spans.length===3&&l.log.length===3,o);const c=r[0].offset,h=Ju(n),u=l.spans.map(({n:f,j:d,p:g})=>{const x=Jt(Fe(l.s,f),d)[g];return cr(a===1?[x.pd]:[x.pd,x.al],a)});if(s!==r.length*a)le(RegExp("^"+Ti+"+$").test(n.source.slice(c,c+s))&&c+s<=n.source.length,"範圍跨越指令，請直接修正口令"),h.splice(c,s," "+u.join(a===1?"/":" ")+" ");else if(a===1)h.splice(c,s," "+u.join("/")+" ");else for(let f=r.length-1;f>=0;f--)h.splice(r[f].offset,2," "+u.slice(f,f===r.length-1?3:f+1).join(" ")+" ");return zn(h.join(""),a)}const hr=Array.from("零一二三四五六七八九");function mp(){const n=hr.flatMap((t,e)=>[t,...hr.slice(e+1).flatMap(i=>[t,i])]);return hr.map(t=>{const e=n.indexOf(t);return[...n.slice(e),...n.slice(0,e),t].join(" ")})}const ea="下一顆",Qu={"下 一颗":ea,出血:"出血",返回:"繞回",前往:"跳到",跳过:"跳過",重来:"重來"},td=JSON.stringify([...mp(),...Object.keys(Qu).flatMap(n=>hr.map(t=>[t,n,t].join(" ")))]),Ec=n=>hr.includes(n);function ed(n,t=!1){let e="";return n.forEach((i,s)=>{if(Ec(i))return e+=i;if(i==="一颗"&&n[s-1]==="下"||i==="下"&&t&&s===n.length-1)return;const r=/^(?:下|一颗)$/.test(i)?ea:Qu[i];r&&(e+=" "+r+" ")}),e.replace(/  +/g," ").trim()}function gp(n,t,e,i=""){const s=[...n],r=a=>a==="下"||a==="一颗";for(const a of t.filter(o=>o<=e)){const o=s.findIndex(h=>(h.start+h.end)/2>a),l=o<0?s.length:o;!(l?r(s[l-1].word):i.endsWith(ea))&&!r(s[l]?.word)&&s.splice(l,0,{word:"一颗",start:a,end:a})}return{words:s,ahead:t.filter(a=>a>e)}}const Tc=n=>Array.from(n.replaceAll(ea,"")).filter(Ec).length,_p="一二五",xp=1.4,ch=8;function nd(n){const t=n.filter(i=>Ec(i.word)),e=t.map(i=>i.end-i.start);return t.flatMap(({word:i},s)=>{if(!_p.includes(i))return[];const r=[...e.slice(Math.max(0,s-ch),s),...e.slice(s+1,s+1+ch)].sort((l,c)=>l-c);if(r.length<3)return[];const a=r.length>>1,o=r.length%2?r[a]:(r[a-1]+r[a])/2;return e[s]>o*xp?[s]:[]})}const id=(n,t)=>[n,t].filter(Boolean).join(" ");let vr;const vp=()=>!!vr;async function sd(){if(vr)return;window.Vosk||await new Promise((t,e)=>{const i=document.createElement("script");i.src="./local/vosk.js",i.onload=t,i.onerror=e,document.head.append(i)});let n;vr=await Promise.race([window.Vosk.createModel(new URL("./local/cn022.tar.gz",location.href).href,-1),new Promise((t,e)=>n=setTimeout(e,12e4))]).finally(()=>clearTimeout(n))}async function Mp(n,t,e,{silence:i=8e3,grace:s=1500}={}){const r=new AudioContext;let a,o,l,c,h,u,f=!1,d=!1,g="",x=[],m=0,p=[],y=0,v=0,S=[],w=0;function _(U){m++,y+=U/r.sampleRate,v=performance.now(),S.push(y)}function A(){l&&(l.onaudioprocess=null,l.disconnect()),o?.disconnect(),a?.getTracks().forEach(U=>U.stop()),r.close().catch(()=>{})}function C(){clearTimeout(u),f||(u=setTimeout(()=>E("離線語音沒有回應，已停止聆聽"),i))}function b(U,O){setTimeout(()=>{!f&&!d&&U()&&E(O)},s)}function E(U){d||(d=!0,clearTimeout(h),clearTimeout(u),r.state!=="closed"&&A(),c?.remove(),t(U))}try{let U=function(O,W){if(d)return;m--,w=S.shift()??1/0,C();let k=O.split(/\s+/).filter(Boolean);if(W){const H=gp(W,p,w,g);k=H.words.map(z=>z.word),p=H.ahead}const N=id(g,ed(k,!W));if(W){const H=Tc(g);x=x.concat(nd(W).map(z=>H+z)),g=N}n(N,x),f&&m===0&&E()};var L=U;await r.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:!0,echoCancellation:!0}});for(const O of a.getTracks())O.onended=()=>{f||E("麥克風斷線了")},O.onmute=()=>b(()=>O.muted,"麥克風被其他程式占用了");if(r.onstatechange=()=>b(()=>r.state!=="running","裝置暫停了收音"),e?.(a),c=new vr.KaldiRecognizer(r.sampleRate,td),c.setWords(!0),c.on("partialresult",O=>U(O.result.partial)),c.on("result",O=>U(O.result.text,O.result.result||[])),c.on("error",()=>E("辨識錯誤，請核對草稿")),o=r.createMediaStreamSource(a),r.audioWorklet){const O=URL.createObjectURL(new Blob([`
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
      `],{type:"text/javascript"}));try{await r.audioWorklet.addModule(O),l=new AudioWorkletNode(r,"perio-capture"),l.port.onmessage=({data:W})=>{if(!d){if(W===null){A(),c.retrieveFinalResult();return}_(W.length),c.acceptWaveformFloat(W,r.sampleRate)}}}catch{l=null}finally{URL.revokeObjectURL(O)}}return l||(l=r.createScriptProcessor(4096,1,1),l.onaudioprocess=O=>{f||(_(O.inputBuffer.length),c.acceptWaveform(O.inputBuffer))}),o.connect(l),l.connect(r.destination),C(),{mark(){f||p.push(y+(v?(performance.now()-v)/1e3:0))},stop(){f||(f=!0,clearTimeout(u),m++,l.port?l.port.postMessage("flush"):(A(),c.retrieveFinalResult()),h=setTimeout(()=>E("處理逾時，請核對草稿"),2e4))}}}catch(U){throw A(),c?.remove(),U}}async function yp(n){await sd();const t=await fetch(n);if(!t.ok)throw Error("音檔無法讀取");const i=(await new OfflineAudioContext(1,1,16e3).decodeAudioData(await t.arrayBuffer())).getChannelData(0),s=new vr.KaldiRecognizer(16e3,td);s.setWords(!0);try{return await new Promise((r,a)=>{let o="",l=[],c=0;const h=setTimeout(()=>a(Error("辨識逾時")),9e4);function u(){if(c>i.length){clearTimeout(h),r({text:o,suspects:l});return}if(c===i.length){c++,s.retrieveFinalResult();return}const f=c;c=Math.min(c+4e3,i.length),s.acceptWaveformFloat(i.slice(f,c),16e3)}s.on("partialresult",u),s.on("result",f=>{const d=f.result.result||[],g=Tc(o);l.push(...nd(d).map(x=>g+x)),o=id(o,ed(d.map(x=>x.word))),u()}),s.on("error",()=>{clearTimeout(h),a(Error("辨識失敗"))}),u()})}finally{s.remove()}}const Sp=[{file:"repeat.wav",seconds:5.2709375,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"fast.wav",seconds:4.2725,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"quadrant.wav",seconds:20.990875,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六",edits:4}],bp=[{file:"repeat.wav",seconds:7.1245,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"八四八四八四八四八四三四八四八四八四八四八四八",edits:12},{file:"fast.wav",seconds:4.5658125,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"四三九三九三九三九三九三九三九三九三九三九三",edits:12},{file:"quadrant.wav",seconds:22.385375,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"四三六六二三三六八三三六六七三三六二三三八三六六八六六八三六六二三六八六六七三三三六三六六八六六",edits:66}];function Ep(){return[1,2,3,4].map(n=>{const t=[14,28,38,48][n-1],e=Array.from({length:8},(r,a)=>n*10+a+1).filter(r=>r!==t),i=(r,a)=>[0,1,2].map(o=>{const l=r*7+a*5+o*2,c=r===16&&!a&&o===1?6:r%10>=6?3+l%5:2+l%3,h=c+(c>=6?3:l%2);return c+"/"+h+(c>=5||l%11===0?"出血":"未出血")}).join(" "),s=bc(Dr(n),[t+"缺牙",...e.map(r=>i(r,0)),"繞回",...e.reverse().map(r=>i(r,1)),n===1?"16根叉一 17動搖度二":""].join(" ")).s;return An.reduce(vc,s)})}function Tp(n,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(const i of n){const s=[e[0]+1];for(let r=0;r<t.length;r++)s.push(Math.min(e[r+1]+1,s[r]+1,e[r]+ +(i!==t[r])));e=s}return e.at(-1)}function Ap(){const n=r=>document.getElementById(r),t=[Sp,bp].flatMap((r,a)=>r.map(({expected:o,file:l},c)=>({expected:o,url:"./clips/"+(a?"basic":"neural")+"-"+l,label:(a?"eSpeak NG":"Piper")+" · "+["重複","加速","長句"][c]+" "+o.length+" 碼"}))),e=document.querySelector(".right");e.hidden=!0,e.insertAdjacentHTML("afterend",`<article class="lab">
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
 </article>`);const i=n("clip"),s=n("testClip");i.onchange=()=>{const r=t[i.selectedIndex];n("player").src=r.url,n("truth").textContent="原文　"+r.expected,n("heardClip").textContent="",n("score").textContent="",n("maybe").textContent=""},i.onchange(),s.onclick=async()=>{const r=t[i.selectedIndex];s.disabled=i.disabled=!0,n("score").textContent="載入模型並辨識中…",n("heardClip").textContent="",n("maybe").textContent="";try{const{text:a,suspects:o}=await yp(r.url),l=a.replace(/[^零一二三四五六七八九]/g,"");n("heardClip").textContent="辨識　"+(l||"無輸出"),n("score").textContent="辨識 "+l.length+" 碼 · 編輯距離 "+Tp(r.expected,l),o.length&&(n("maybe").textContent="疑似漏碼，請核對："+o.map(c=>"第 "+(c+1)+" 碼「"+l[c]+"」").join("、"))}catch{n("score").textContent="無法完成辨識，請確認網路與可用記憶體後重試。"}finally{s.disabled=i.disabled=!1}}}function wp(n,t){const e=Math.min(19,210/Math.max(1,t),93/Math.max(1,n-t)),i=142;return{scale:e,cej:i,base:i+t*e,margin:i+(t-n)*e}}function Rp(n){const{pd:t,al:e,bop:i}=n,s=t!=null&&e!=null,{scale:r,cej:a,base:o,margin:l}=wp(t??0,e??0),c=l+7,h=o-l,u=(x,m,p,y)=>`<path d="M${x} ${m}V${p} M${x-5} ${m}h10 M${x-5} ${p}h10" stroke="${y}" stroke-width="2" fill="none"/>`,f=`M210 ${l} Q216 ${l+h*.3} 209 ${o} C220 ${o} 237 ${l+h*.6} 241 ${l}Z`,d=`M209 388 L209 ${o} C229 ${o} 232 ${c+Math.max(0,h*.5)} 238 ${c} Q241 ${l-6} 257 ${l+2} C278 ${l+12} 284 ${l+53} 331 ${l+63} Q364 ${l+69} 430 ${l+68} L430 388Z`,g=Array.from({length:Math.ceil(o/r)},(x,m)=>`<rect x="216" y="${o-(m+1)*r}" width="8" height="${(m+1)%5===0?5:1.8}" fill="#233a48"/>`).join("");return`<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${s?"PD "+t+"，AL "+e+" 毫米":"未測量"}，局部牙周剖面示意">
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
 <path d="M207 391 L207 ${o} Q240 ${o} 247 ${l+10} C260 ${l+50} 282 ${l+74} 320 ${l+81} Q284 ${l+88} 266 ${l+127} L236 398" fill="#ffb8a9" opacity=".37"/>
 ${Array.from({length:24},(x,m)=>`<path d="M215 ${o+6+m*8} Q${252+m%4*8} ${o+28+m*8} 345 ${o-35+m*12}" stroke="#ffd9c3" stroke-width="1.3" opacity=".19" fill="none"/>`).join("")}
 <path d="${d}" stroke="#ffcdc2" stroke-width="12" opacity=".5" fill="none"/>
 <path d="${d}" stroke="#ffe7d4" stroke-width="3" opacity=".65" fill="none"/>
 </g>
 <rect width="424" height="380" filter="url(#pore)" opacity=".11"/>
 ${s?`<path d="${f}" fill="url(#deep)"/>
 <g id="probeMove" data-distance="${h+27}"><rect x="216" y="-5" width="8" height="${o+5}" rx="4" fill="url(#steel)"/>${g}</g>
 <path d="M117 142H210" stroke="#6c4c2b" stroke-dasharray="4 3" stroke-width="1.5"/>
 <rect x="20" y="128" width="98" height="27" rx="6" fill="#493824" opacity=".88"/><text x="69" y="146" text-anchor="middle" fill="white" font-size="13">CEJ 釉牙骨質界</text>
 <path d="M187 142V${o} M182 ${o}H219" stroke="#7a4b19" stroke-width="1.5" fill="none"/>
 <path d="M242 ${l}H398M212 ${o}H398" stroke="white" opacity=".73" stroke-dasharray="4 3"/>
 ${u(187,142,o,"#805725")}${u(383,l,o,"#fffaf6")}
 <g font-size="15" font-weight="600" text-anchor="middle">
 <rect x="112" y="${Math.max(164,(o+a)/2-14)}" width="69" height="28" rx="7" fill="#644321"/><text x="146" y="${Math.max(183,(o+a)/2+5)}" fill="#fff2d8">AL ${e}</text>
 <rect x="303" y="${Math.min(336,(o+l)/2-14)}" width="69" height="28" rx="7" fill="#092e3b"/><text x="337" y="${Math.min(355,(o+l)/2+5)}" fill="#89ffec">PD ${t}</text></g>
 <text x="303" y="${l-9}" font-size="13" fill="white">牙齦緣</text>
 ${i?`<g transform="translate(239 ${l-5})"><path d="M-6 4Q-12 -2 -5 -12L1 -21Q3 -15 9 -8C16 6 0 11 -6 4" fill="url(#blood)"/><ellipse cx="-3" cy="-6" rx="2" ry="4" fill="white" opacity=".71"/></g>`:""}`:'<rect width="424" height="380" fill="#081b29" opacity=".57"/><text x="212" y="190" fill="white" text-anchor="middle" font-size="18">此位點尚未量測</text>'}
 </svg>`}const Ac="180",Ps={ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cp=0,hh=1,Pp=2,rd=1,Dp=2,ri=3,Di=0,vn=1,qe=2,wi=0,Ds=1,uh=2,dh=3,fh=4,Lp=5,ji=100,Ip=101,Up=102,Np=103,Fp=104,Op=200,Bp=201,kp=202,zp=203,hl=204,ul=205,Hp=206,Vp=207,Gp=208,Wp=209,jp=210,Xp=211,$p=212,qp=213,Yp=214,dl=0,fl=1,pl=2,zs=3,ml=4,gl=5,_l=6,xl=7,od=0,Kp=1,Zp=2,Ri=0,Jp=1,Qp=2,tm=3,em=4,nm=5,im=6,sm=7,ad=300,Hs=301,Vs=302,vl=303,Ml=304,na=306,yl=1e3,$i=1001,Sl=1002,Wn=1003,rm=1004,Wr=1005,$n=1006,_a=1007,qi=1008,Yn=1009,ld=1010,cd=1011,Mr=1012,wc=1013,ns=1014,ai=1015,Ir=1016,Rc=1017,Cc=1018,yr=1020,hd=35902,ud=35899,dd=1021,fd=1022,Vn=1023,Sr=1026,br=1027,pd=1028,Pc=1029,md=1030,Dc=1031,Lc=1033,To=33776,Ao=33777,wo=33778,Ro=33779,bl=35840,El=35841,Tl=35842,Al=35843,wl=36196,Rl=37492,Cl=37496,Pl=37808,Dl=37809,Ll=37810,Il=37811,Ul=37812,Nl=37813,Fl=37814,Ol=37815,Bl=37816,kl=37817,zl=37818,Hl=37819,Vl=37820,Gl=37821,Wl=36492,jl=36494,Xl=36495,$l=36283,ql=36284,Yl=36285,Kl=36286,om=3200,am=3201,gd=0,lm=1,yi="",Ln="srgb",Gs="srgb-linear",Ho="linear",me="srgb",hs=7680,ph=519,cm=512,hm=513,um=514,_d=515,dm=516,fm=517,pm=518,mm=519,mh=35044,jr=35048,gh="300 es",qn=2e3,Vo=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const ur=Math.PI/180,Er=180/Math.PI;function $s(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Ic(n,t){return(n%t+t)%t}function gm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _m(n,t,e){return n!==t?(e-n)/(t-n):0}function dr(n,t,e){return(1-e)*n+e*t}function xm(n,t,e,i){return dr(n,t,1-Math.exp(-e*i))}function vm(n,t=1){return t-Math.abs(Ic(n,t*2)-t)}function Mm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ym(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Sm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bm(n,t){return n+Math.random()*(t-n)}function Em(n){return n*(.5-Math.random())}function Tm(n){n!==void 0&&(_h=n);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Am(n){return n*ur}function wm(n){return n*Er}function Rm(n){return(n&n-1)===0&&n!==0}function Cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dm(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Go={DEG2RAD:ur,RAD2DEG:Er,generateUUID:$s,clamp:ne,euclideanModulo:Ic,mapLinear:gm,inverseLerp:_m,lerp:dr,damp:xm,pingpong:vm,smoothstep:Mm,smootherstep:ym,randInt:Sm,randFloat:bm,randFloatSpread:Em,seededRandom:Tm,degToRad:Am,radToDeg:wm,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:Dm,normalize:cn,denormalize:Ts};class Yt{constructor(t=0,e=0){Yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Li{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),_=Math.atan2(w,p*y);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w}const S=o*y;if(l=l*m+f*S,c=c*m+d*S,h=h*m+g*S,u=u*m+x*S,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,i=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new X,xh=new Li;class ee{constructor(t,e,i,s,r,a,o,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],S=s[7],w=s[2],_=s[5],A=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*m+o*v+l*_,r[6]=a*p+o*S+l*A,r[1]=c*x+h*y+u*w,r[4]=c*m+h*v+u*_,r[7]=c*p+h*S+u*A,r[2]=f*x+d*y+g*w,r[5]=f*m+d*v+g*_,r[8]=f*p+d*S+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const va=new ee;function xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lm(){const n=Wo("canvas");return n.style.display="block",n}const vh={};function Tr(n){n in vh||(vh[n]=!0,console.warn(n))}function Im(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Mh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const n={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gs]:{primaries:t,whitePoint:i,transfer:Ho,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const ue=Um();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let us;class Nm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=Wo("canvas")),us.width=t.width,us.height=t.height;const s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fm=0;class Uc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ma(s[a].image)):r.push(Ma(s[a]))}else r=Ma(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ma(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Om=0;const ya=new X;class Mn extends os{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,i=$i,s=$i,r=$n,a=qi,o=Vn,l=Yn,c=Mn.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=$s(),this.name="",this.source=new Uc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yl:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yl:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=ad;Mn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,i=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,S=(d+1)/2,w=(p+1)/2,_=(h+f)/4,A=(u+x)/4,C=(g+m)/4;return v>S&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=_/i,r=A/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bm extends os{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Mn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends Bm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class vd extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class km extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),$r.subVectors(this.max,er),ds.subVectors(t.a,er),fs.subVectors(t.b,er),ps.subVectors(t.c,er),pi.subVectors(fs,ds),mi.subVectors(ps,fs),Oi.subVectors(ds,ps);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Oi.z,Oi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Oi.z,0,-Oi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Oi.y,Oi.x,0];return!Sa(e,ds,fs,ps,$r)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,ds,fs,ps,$r))?!1:(qr.crossVectors(pi,mi),e=[qr.x,qr.y,qr.z],Sa(e,ds,fs,ps,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new X,new X,new X,new X,new X,new X,new X,new X],Fn=new X,Xr=new Ur,ds=new X,fs=new X,ps=new X,pi=new X,mi=new X,Oi=new X,er=new X,$r=new X,qr=new X,Bi=new X;function Sa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bi.fromArray(n,r);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zm=new Ur,nr=new X,ba=new X;class qs{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(ba)),this.expandByPoint(nr.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new X,Ea=new X,Yr=new X,gi=new X,Ta=new X,Kr=new X,Aa=new X;class Nr{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ea.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Ea);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=gi.dot(this.direction),l=-gi.dot(Yr),c=gi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ea).addScaledVector(Yr,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){Ta.subVectors(e,t),Kr.subVectors(i,t),Aa.crossVectors(Ta,Kr);let a=this.direction.dot(Aa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);const l=o*this.direction.dot(Kr.crossVectors(gi,Kr));if(l<0)return null;const c=o*this.direction.dot(Ta.cross(gi));if(c<0||l+c>a)return null;const h=-o*gi.dot(Aa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,g,x,m){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Vm)}lookAt(t,e,i){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),_i.crossVectors(i,bn),_i.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),_i.crossVectors(i,bn)),_i.normalize(),Zr.crossVectors(bn,_i),s[0]=_i.x,s[4]=Zr.x,s[8]=bn.x,s[1]=_i.y,s[5]=Zr.y,s[9]=bn.y,s[2]=_i.z,s[6]=Zr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],S=i[11],w=i[15],_=s[0],A=s[4],C=s[8],b=s[12],E=s[1],L=s[5],U=s[9],O=s[13],W=s[2],k=s[6],N=s[10],H=s[14],z=s[3],nt=s[7],ot=s[11],st=s[15];return r[0]=a*_+o*E+l*W+c*z,r[4]=a*A+o*L+l*k+c*nt,r[8]=a*C+o*U+l*N+c*ot,r[12]=a*b+o*O+l*H+c*st,r[1]=h*_+u*E+f*W+d*z,r[5]=h*A+u*L+f*k+d*nt,r[9]=h*C+u*U+f*N+d*ot,r[13]=h*b+u*O+f*H+d*st,r[2]=g*_+x*E+m*W+p*z,r[6]=g*A+x*L+m*k+p*nt,r[10]=g*C+x*U+m*N+p*ot,r[14]=g*b+x*O+m*H+p*st,r[3]=y*_+v*E+S*W+w*z,r[7]=y*A+v*L+S*k+w*nt,r[11]=y*C+v*U+S*N+w*ot,r[15]=y*b+v*O+S*H+w*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,v=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,S=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,w=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,_=e*y+i*v+s*S+r*w;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/_;return t[0]=y*A,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*A,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*A,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*A,t[4]=v*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*A,t[8]=S*A,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*A,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*A,t[12]=w*A,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*A,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,v=l*h,S=l*u,w=i.x,_=i.y,A=i.z;return s[0]=(1-(x+p))*w,s[1]=(d+S)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(f+p))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(g+v)*A,s[9]=(m-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ms.set(s[0],s[1],s[2]).length();const a=ms.set(s[4],s[5],s[6]).length(),o=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);const c=1/r,h=1/a,u=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=qn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vo)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===qn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vo)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ms=new X,On=new be,Hm=new X(0,0,0),Vm=new X(1,1,1),_i=new X,Zr=new X,bn=new X,Sh=new be,bh=new Li;class Kn{constructor(t=0,e=0,i=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gm=0;const Eh=new X,gs=new Li,ni=new be,Jr=new X,ir=new X,Wm=new X,jm=new Li,Th=new X(1,0,0),Ah=new X(0,1,0),wh=new X(0,0,1),Rh={type:"added"},Xm={type:"removed"},_s={type:"childadded",child:null},wa={type:"childremoved",child:null};class ze extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new X,e=new Kn,i=new Li,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ee}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jr.copy(t):Jr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ir,Jr,this.up):ni.lookAt(Jr,ir,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ni),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xm),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new X(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new X,ii=new X,Ra=new X,si=new X,xs=new X,vs=new X,Ch=new X,Ca=new X,Pa=new X,Da=new X,La=new De,Ia=new De,Ua=new De;class Hn{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ii.subVectors(i,e),Ra.subVectors(t,e);const a=Bn.dot(Bn),o=Bn.dot(ii),l=Bn.dot(Ra),c=ii.dot(ii),h=ii.dot(Ra),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return La.setScalar(0),Ia.setScalar(0),Ua.setScalar(0),La.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,i),Ua.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Ia,r.y),a.addScaledVector(Ua,r.z),a}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ii.subVectors(t,e),Bn.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;xs.subVectors(s,i),vs.subVectors(r,i),Ca.subVectors(t,i);const l=xs.dot(Ca),c=vs.dot(Ca);if(l<=0&&c<=0)return e.copy(i);Pa.subVectors(t,s);const h=xs.dot(Pa),u=vs.dot(Pa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(xs,a);Da.subVectors(t,r);const d=xs.dot(Da),g=vs.dot(Da);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(vs,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ch.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ch,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Na(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Ic(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Na(a,r,t+1/3),this.g=Na(a,r,t),this.b=Na(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){const i=Md[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ue.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ln){ue.workingToColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Qr);const i=dr(xi.h,Qr.h,e),s=dr(xi.s,Qr.s,e),r=dr(xi.l,Qr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Zt;Zt.NAMES=Md;let $m=0;class as extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Ds,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hl&&(i.blendSrc=this.blendSrc),this.blendDst!==ul&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ar extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new X,to=new Yt;let qm=0;class tn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mh&&(t.usage=this.usage),t}}class yd extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Sd extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class we extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ym=0;const Dn=new be,Fa=new ze,Ms=new X,En=new Ur,sr=new Ur,Ge=new X;class je extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Sd:yd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(En.min,sr.min),En.expandByPoint(Ge),Ge.addVectors(En.max,sr.max),En.expandByPoint(Ge)):(En.expandByPoint(sr.min),En.expandByPoint(sr.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Ge.add(Ms)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new X,l[C]=new X;const c=new X,h=new X,u=new X,f=new Yt,d=new Yt,g=new Yt,x=new X,m=new X;function p(C,b,E){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(x),o[b].add(x),o[E].add(x),l[C].add(m),l[b].add(m),l[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){const E=y[C],L=E.start,U=E.count;for(let O=L,W=L+U;O<W;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new X,S=new X,w=new X,_=new X;function A(C){w.fromBufferAttribute(s,C),_.copy(w);const b=o[C];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),S.crossVectors(_,b);const L=S.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,b=y.length;C<b;++C){const E=y[C],L=E.start,U=E.count;for(let O=L,W=L+U;O<W;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ph=new be,ki=new Nr,eo=new qs,Dh=new X,no=new X,io=new X,so=new X,Oa=new X,ro=new X,Lh=new X,oo=new X;class Ie extends ze{constructor(t=new je,e=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Oa.fromBufferAttribute(u,t),a?ro.addScaledVector(Oa,h):ro.addScaledVector(Oa.sub(e),h))}e.add(ro)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(eo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(eo,Dh)===null||ki.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Ph.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=v;S<w;S+=3){const _=o.getX(S),A=o.getX(S+1),C=o.getX(S+2);s=ao(this,p,t,i,c,h,u,_,A,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);s=ao(this,a,t,i,c,h,u,y,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=v;S<w;S+=3){const _=S,A=S+1,C=S+2;s=ao(this,p,t,i,c,h,u,_,A,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,v=m+1,S=m+2;s=ao(this,a,t,i,c,h,u,y,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Km(n,t,e,i,s,r,a,o){let l;if(t.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;oo.copy(o),oo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:n}}function ao(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,no),n.getVertexPosition(l,io),n.getVertexPosition(c,so);const h=Km(n,t,e,i,no,io,so,Lh);if(h){const u=new X;Hn.getBarycoord(Lh,no,io,so,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,l,c,u,new Yt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,l,c,u,new Yt)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,l,c,u,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new X,materialIndex:0};Hn.getNormal(no,io,so,f.normal),h.face=f,h.barycoord=u}return h}class Fr extends je{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2));function g(x,m,p,y,v,S,w,_,A,C,b){const E=S/A,L=w/C,U=S/2,O=w/2,W=_/2,k=A+1,N=C+1;let H=0,z=0;const nt=new X;for(let ot=0;ot<N;ot++){const st=ot*L-O;for(let ft=0;ft<k;ft++){const pt=ft*E-U;nt[x]=pt*y,nt[m]=st*v,nt[p]=W,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=_>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(ft/A),u.push(1-ot/C),H+=1}}for(let ot=0;ot<C;ot++)for(let st=0;st<A;st++){const ft=f+st+k*ot,pt=f+st+k*(ot+1),mt=f+(st+1)+k*(ot+1),St=f+(st+1)+k*ot;l.push(ft,pt,St),l.push(pt,mt,St),z+=6}o.addGroup(d,z,b),d+=z,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ws(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){const t={};for(let e=0;e<n.length;e++){const i=Ws(n[e]);for(const s in i)t[s]=i[s]}return t}function Zm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Jm={clone:Ws,merge:hn};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ed extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new X,Ih=new Yt,Uh=new Yt;class kn extends Ed{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Uh),e.subVectors(Uh,Ih)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ys=-90,Ss=1;class eg extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(ys,Ss,t,e);s.layers=this.layers,this.add(s);const r=new kn(ys,Ss,t,e);r.layers=this.layers,this.add(r);const a=new kn(ys,Ss,t,e);a.layers=this.layers,this.add(a);const o=new kn(ys,Ss,t,e);o.layers=this.layers,this.add(o);const l=new kn(ys,Ss,t,e);l.layers=this.layers,this.add(l);const c=new kn(ys,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Td extends Mn{constructor(t=[],e=Hs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ng extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Td(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:wi});r.uniforms.tEquirect.value=e;const a=new Ie(s,r),o=e.minFilter;return e.minFilter===qi&&(e.minFilter=$n),new eg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class ws extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ig={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ws;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Zl extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ka=new X,sg=new X,rg=new ee;class Mi{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ka.subVectors(i,e).cross(sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||rg.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new qs,og=new Yt(.5,.5),lo=new X;class Fc{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,p-g,w-y).normalize(),s[1].setComponents(c+a,d+h,p+g,w+y).normalize(),s[2].setComponents(c+o,d+u,p+x,w+v).normalize(),s[3].setComponents(c-o,d-u,p-x,w-v).normalize(),i)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,p-m,w-S).normalize();else if(s[4].setComponents(c-l,d-f,p-m,w-S).normalize(),e===qn)s[5].setComponents(c+l,d+f,p+m,w+S).normalize();else if(e===Vo)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);const e=og.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ad extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const jo=new X,Xo=new X,Nh=new be,rr=new Nr,co=new qs,za=new X,Fh=new X;class ag extends ze{constructor(t=new je,e=new Ad){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=jo.distanceTo(Xo);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;Nh.copy(s).invert(),rr.copy(t.ray).applyMatrix4(Nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=h.getX(x),y=h.getX(x+1),v=ho(this,t,rr,l,p,y,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=ho(this,t,rr,l,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=ho(this,t,rr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=ho(this,t,rr,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ho(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(jo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(jo,Xo,za,Fh)>i)return;za.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(za);if(!(c<t.near||c>t.far))return{distance:c,point:Fh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Oh=new X,Bh=new X;class lg extends ag{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Oh.fromBufferAttribute(e,s),Bh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Oh.distanceTo(Bh);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cg extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kh=new be,Jl=new Nr,uo=new qs,fo=new X;class zh extends ze{constructor(t=new je,e=new cg){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;kh.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(kh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){const m=c.getX(g);fo.fromBufferAttribute(u,m),Hh(fo,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)fo.fromBufferAttribute(u,g),Hh(fo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hh(n,t,e,i,s,r,a){const o=Jl.distanceSqToPoint(n);if(o<e){const l=new X;Jl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class wd extends Mn{constructor(t,e,i=ns,s,r,a,o=Wn,l=Wn,c,h=Sr,u=1){if(h!==Sr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rd extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oc extends je{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(d,2));function y(){const S=new X,w=new X;let _=0;const A=(e-t)/i;for(let C=0;C<=r;C++){const b=[],E=C/r,L=E*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,W=O*l+o,k=Math.sin(W),N=Math.cos(W);w.x=L*k,w.y=-E*i+m,w.z=L*N,u.push(w.x,w.y,w.z),S.set(k,A,N).normalize(),f.push(S.x,S.y,S.z),d.push(O,1-E),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const E=x[b][C],L=x[b+1][C],U=x[b+1][C+1],O=x[b][C+1];(t>0||b!==0)&&(h.push(E,L,O),_+=3),(e>0||b!==r-1)&&(h.push(L,U,O),_+=3)}c.addGroup(p,_,0),p+=_}function v(S){const w=g,_=new Yt,A=new X;let C=0;const b=S===!0?t:e,E=S===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const W=U/s*l+o,k=Math.cos(W),N=Math.sin(W);A.x=b*N,A.y=m*E,A.z=b*k,u.push(A.x,A.y,A.z),f.push(0,E,0),_.x=k*.5+.5,_.y=N*.5*E+.5,d.push(_.x,_.y),g++}for(let U=0;U<s;U++){const O=w+U,W=L+U;S===!0?h.push(W,W+1,O):h.push(W+1,W,O),C+=3}c.addGroup(p,C,S===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bc extends Oc{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Bc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hg{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Yt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new X,s=[],r=[],a=[],o=new X,l=new be;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function kc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const po=new X,Ha=new kc,Va=new kc,Ga=new kc;class ug extends hg{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(po.subVectors(s[0],s[1]).add(s[0]),c=po);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ha.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Va.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Ga.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Va.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ga.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ha.calc(l),Va.calc(l),Ga.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Or extends je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-a;for(let v=0;v<c;v++){const S=v*u-r;g.push(S,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const v=y+c*p,S=y+c*(p+1),w=y+1+c*(p+1),_=y+1+c*p;d.push(v,S,_),d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.width,t.height,t.widthSegments,t.heightSegments)}}class zc extends je{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new X,g=new Yt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const y=p+m,v=y,S=y+i+1,w=y+i+2,_=y+1;o.push(v,S,_),o.push(S,w,_)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ia extends je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new X,f=new X,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const y=[],v=p/i;let S=0;p===0&&a===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let w=0;w<=e;w++){const _=w/e;u.x=-t*Math.cos(s+_*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+_*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(_+S,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const v=h[p][y+1],S=h[p][y],w=h[p+1][y],_=h[p+1][y+1];(p!==0||a>0)&&d.push(v,S,_),(p!==i-1||l<Math.PI)&&d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Is extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wa extends Is{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class dg extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fg extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Cd extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ql extends Cd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ja=new be,Vh=new X,Gh=new X;class pg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fc,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wr extends Ed{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mg extends pg{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tc extends Cd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new mg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gg extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Wh=new be;class _g{constructor(t,e,i=0,s=1/0){this.ray=new Nr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(t,e=!0,i=[]){return ec(t,this,i,e),i.sort(jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ec(t[s],this,i,e);return i.sort(jh),i}}function jh(n,t){return n.distance-t.distance}function ec(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)ec(r[a],t,e,!0)}}class Xh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class xg extends os{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function $h(n,t,e,i){const s=vg(i);switch(e){case dd:return n*t;case pd:return n*t/s.components*s.byteLength;case Pc:return n*t/s.components*s.byteLength;case md:return n*t*2/s.components*s.byteLength;case Dc:return n*t*2/s.components*s.byteLength;case fd:return n*t*3/s.components*s.byteLength;case Vn:return n*t*4/s.components*s.byteLength;case Lc:return n*t*4/s.components*s.byteLength;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(n,16)*Math.max(t,8)/4;case bl:case Tl:return Math.max(n,8)*Math.max(t,8)/2;case wl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wl:case jl:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vg(n){switch(n){case Yn:case ld:return{byteLength:1,components:1};case Mr:case cd:case Ir:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case ns:case wc:case ai:return{byteLength:4,components:1};case hd:case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);function Pd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mg(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,v0=`struct PhysicalMaterial {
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
}`,M0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,w1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,B1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,j1=`#define STANDARD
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
}`,X1=`#define TOON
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
}`,$1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Z1=`uniform vec3 color;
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
}`,J1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:yg,alphahash_pars_fragment:Sg,alphamap_fragment:bg,alphamap_pars_fragment:Eg,alphatest_fragment:Tg,alphatest_pars_fragment:Ag,aomap_fragment:wg,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Dg,beginnormal_vertex:Lg,bsdfs:Ig,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:kg,color_fragment:zg,color_pars_fragment:Hg,color_pars_vertex:Vg,color_vertex:Gg,common:Wg,cube_uv_reflection_fragment:jg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:$g,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Kg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:Qg,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:_0,lights_physical_fragment:x0,lights_physical_pars_fragment:v0,lights_fragment_begin:M0,lights_fragment_maps:y0,lights_fragment_end:S0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:w0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:P0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:L0,morphinstance_vertex:I0,morphcolor_vertex:U0,morphnormal_vertex:N0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:z0,normal_pars_vertex:H0,normal_vertex:V0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:$0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:Q0,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:l1,skinnormal_vertex:c1,specularmap_fragment:h1,specularmap_pars_fragment:u1,tonemapping_fragment:d1,tonemapping_pars_fragment:f1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:_1,uv_vertex:x1,worldpos_vertex:v1,background_vert:M1,background_frag:y1,backgroundCube_vert:S1,backgroundCube_frag:b1,cube_vert:E1,cube_frag:T1,depth_vert:A1,depth_frag:w1,distanceRGBA_vert:R1,distanceRGBA_frag:C1,equirect_vert:P1,equirect_frag:D1,linedashed_vert:L1,linedashed_frag:I1,meshbasic_vert:U1,meshbasic_frag:N1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:B1,meshmatcap_frag:k1,meshnormal_vert:z1,meshnormal_frag:H1,meshphong_vert:V1,meshphong_frag:G1,meshphysical_vert:W1,meshphysical_frag:j1,meshtoon_vert:X1,meshtoon_frag:$1,points_vert:q1,points_frag:Y1,shadow_vert:K1,shadow_frag:Z1,sprite_vert:J1,sprite_frag:Q1},Et={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Xn={basic:{uniforms:hn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:hn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:hn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:hn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:hn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:hn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:hn([Et.points,Et.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:hn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:hn([Et.common,Et.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:hn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:hn([Et.sprite,Et.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:hn([Et.common,Et.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:hn([Et.lights,Et.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Xn.physical={uniforms:hn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const mo={r:0,b:0,g:0},Hi=new Kn,t_=new be;function e_(n,t,e,i,s,r,a){const o=new Zt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?e:t).get(S)),S}function x(v){let S=!1;const w=g(v);w===null?p(o,l):w&&w.isColor&&(p(w,1),S=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,S){const w=g(S);w&&(w.isCubeTexture||w.mapping===na)?(h===void 0&&(h=new Ie(new Fr(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ws(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hi.copy(S.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Hi)),h.material.toneMapped=ue.getTransfer(w.colorSpace)!==me,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ie(new Or(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ws(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ue.getTransfer(w.colorSpace)!==me,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,S){v.getRGB(mo,bd(n)),i.buffers.color.setClear(mo.r,mo.g,mo.b,S,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:y}}function n_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(E,L,U,O,W){let k=!1;const N=u(O,U,L);r!==N&&(r=N,c(r.object)),k=d(E,O,U,W),k&&g(E,O,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(E,L,U,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,L,U){const O=U.wireframe===!0;let W=i[E.id];W===void 0&&(W={},i[E.id]=W);let k=W[L.id];k===void 0&&(k={},W[L.id]=k);let N=k[O];return N===void 0&&(N=f(l()),k[O]=N),N}function f(E){const L=[],U=[],O=[];for(let W=0;W<e;W++)L[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:O,object:E,attributes:{},index:null}}function d(E,L,U,O){const W=r.attributes,k=L.attributes;let N=0;const H=U.getAttributes();for(const z in H)if(H[z].location>=0){const ot=W[z];let st=k[z];if(st===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),ot===void 0||ot.attribute!==st||st&&ot.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(E,L,U,O){const W={},k=L.attributes;let N=0;const H=U.getAttributes();for(const z in H)if(H[z].location>=0){let ot=k[z];ot===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(ot=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(ot=E.instanceColor));const st={};st.attribute=ot,ot&&ot.data&&(st.data=ot.data),W[z]=st,N++}r.attributes=W,r.attributesNum=N,r.index=O}function x(){const E=r.newAttributes;for(let L=0,U=E.length;L<U;L++)E[L]=0}function m(E){p(E,0)}function p(E,L){const U=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;U[E]=1,O[E]===0&&(n.enableVertexAttribArray(E),O[E]=1),W[E]!==L&&(n.vertexAttribDivisor(E,L),W[E]=L)}function y(){const E=r.newAttributes,L=r.enabledAttributes;for(let U=0,O=L.length;U<O;U++)L[U]!==E[U]&&(n.disableVertexAttribArray(U),L[U]=0)}function v(E,L,U,O,W,k,N){N===!0?n.vertexAttribIPointer(E,L,U,W,k):n.vertexAttribPointer(E,L,U,O,W,k)}function S(E,L,U,O){x();const W=O.attributes,k=U.getAttributes(),N=L.defaultAttributeValues;for(const H in k){const z=k[H];if(z.location>=0){let nt=W[H];if(nt===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor)),nt!==void 0){const ot=nt.normalized,st=nt.itemSize,ft=t.get(nt);if(ft===void 0)continue;const pt=ft.buffer,mt=ft.type,St=ft.bytesPerElement,J=mt===n.INT||mt===n.UNSIGNED_INT||nt.gpuType===wc;if(nt.isInterleavedBufferAttribute){const Y=nt.data,ht=Y.stride,Tt=nt.offset;if(Y.isInstancedInterleavedBuffer){for(let bt=0;bt<z.locationSize;bt++)p(z.location+bt,Y.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let bt=0;bt<z.locationSize;bt++)m(z.location+bt);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let bt=0;bt<z.locationSize;bt++)v(z.location+bt,st/z.locationSize,mt,ot,ht*St,(Tt+st/z.locationSize*bt)*St,J)}else{if(nt.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)p(z.location+Y,nt.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Y=0;Y<z.locationSize;Y++)m(z.location+Y);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let Y=0;Y<z.locationSize;Y++)v(z.location+Y,st/z.locationSize,mt,ot,st*St,st/z.locationSize*Y*St,J)}}else if(N!==void 0){const ot=N[H];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(z.location,ot);break;case 3:n.vertexAttrib3fv(z.location,ot);break;case 4:n.vertexAttrib4fv(z.location,ot);break;default:n.vertexAttrib1fv(z.location,ot)}}}}y()}function w(){C();for(const E in i){const L=i[E];for(const U in L){const O=L[U];for(const W in O)h(O[W].object),delete O[W];delete L[U]}delete i[E]}}function _(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const U in L){const O=L[U];for(const W in O)h(O[W].object),delete O[W];delete L[U]}delete i[E.id]}function A(E){for(const L in i){const U=i[L];if(U[E.id]===void 0)continue;const O=U[E.id];for(const W in O)h(O[W].object),delete O[W];delete U[E.id]}}function C(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function i_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function s_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:w,maxSamples:_}}function r_(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Mi,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,v=y*4;let S=p.clippingState||null;l.value=S,S=h(g,f,v,d);for(let w=0;w!==v;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=d;v!==x;++v,S+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function o_(n){let t=new WeakMap;function e(a,o){return o===vl?a.mapping=Hs:o===Ml&&(a.mapping=Vs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===vl||o===Ml)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ng(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Rs=4,qh=[.125,.215,.35,.446,.526,.582],Xi=20,Xa=new wr,Yh=new Zt;let $a=null,qa=0,Ya=0,Ka=!1;const Wi=(1+Math.sqrt(5))/2,bs=1/Wi,Kh=[new X(-Wi,bs,0),new X(Wi,bs,0),new X(-bs,0,Wi),new X(bs,0,Wi),new X(0,Wi,-bs),new X(0,Wi,bs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],a_=new X;class Zh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=a_}=r;$a=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,qa,Ya),this._renderer.xr.enabled=Ka,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Ir,format:Vn,colorSpace:Gs,depthBuffer:!1},s=Jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=c_(r,t,e)}return s}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,i,s,r){const l=new kn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yh),u.toneMapping=Ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Ar({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new Ie(new Fr,x);let p=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Yh),p=!0);for(let v=0;v<6;v++){const S=v%3;S===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):S===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const w=this._cubeSize;go(s,S*w,v>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;go(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Xa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kh[(s-r-1)%Kh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const p=[];let y=0;for(let A=0;A<Xi;++A){const C=A/x,b=Math.exp(-C*C/2);p.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const S=this._sizeLods[s],w=3*S*(s>v-Rs?s-v+Rs:0),_=4*(this._cubeSize-S);go(e,w,_,3*S,2*S),l.setRenderTarget(e),l.render(u,Xa)}}function l_(n){const t=[],e=[],i=[];let s=n;const r=n-Rs+1+qh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Rs?l=qh[a-n+Rs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let _=0;_<d;_++){const A=_%3*2/3-1,C=_>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(b,x*g*_),v.set(f,m*g*_);const E=[_,_,_,_,_,_];S.set(E,p*g*_)}const w=new je;w.setAttribute("position",new tn(y,x)),w.setAttribute("uv",new tn(v,m)),w.setAttribute("faceIndex",new tn(S,p)),t.push(w),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jh(n,t,e){const i=new is(n,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function go(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c_(n,t,e){const i=new Float32Array(Xi),s=new X(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Qh(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function tu(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function h_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===vl||l===Ml,h=l===Hs||l===Vs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Zh(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zh(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function u_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d_(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let v=0,S=y.length;v<S;v+=3){const w=y[v+0],_=y[v+1],A=y[v+2];f.push(w,_,_,A,A,w)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,S=y.length/3-1;v<S;v+=3){const w=v+0,_=v+1,A=v+2;f.push(w,_,_,A,A,w)}}else return;const m=new(xd(f)?Sd:yd)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function f_(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function p_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m_(n,t,e){const i=new WeakMap,s=new De;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let E=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let w=o.attributes.position.count*S,_=1;w>t.maxTextureSize&&(_=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*_*4*u),C=new vd(A,w,_,u);C.type=ai,C.needsUpdate=!0;const b=S*4;for(let L=0;L<u;L++){const U=p[L],O=y[L],W=v[L],k=w*_*4*L;for(let N=0;N<U.count;N++){const H=N*b;g===!0&&(s.fromBufferAttribute(U,N),A[k+H+0]=s.x,A[k+H+1]=s.y,A[k+H+2]=s.z,A[k+H+3]=0),x===!0&&(s.fromBufferAttribute(O,N),A[k+H+4]=s.x,A[k+H+5]=s.y,A[k+H+6]=s.z,A[k+H+7]=0),m===!0&&(s.fromBufferAttribute(W,N),A[k+H+8]=s.x,A[k+H+9]=s.y,A[k+H+10]=s.z,A[k+H+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Yt(w,_)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function g_(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Dd=new Mn,eu=new wd(1,1),Ld=new vd,Id=new km,Ud=new Td,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Ys(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sa(n,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function __(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function x_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function v_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function M_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function y_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),Ve(e,i)}}function S_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;ru.set(i),n.uniformMatrix3fv(this.addr,!1,ru),Ve(e,i)}}function b_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;su.set(i),n.uniformMatrix4fv(this.addr,!1,su),Ve(e,i)}}function E_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function T_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function A_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function w_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function R_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function C_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function P_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function D_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function L_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(eu.compareFunction=_d,r=eu):r=Dd,e.setTexture2D(t||r,s)}function I_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Id,s)}function U_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ud,s)}function N_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ld,s)}function F_(n){switch(n){case 5126:return __;case 35664:return x_;case 35665:return v_;case 35666:return M_;case 35674:return y_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return w_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}function O_(n,t){n.uniform1fv(this.addr,t)}function B_(n,t){const e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function k_(n,t){const e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function z_(n,t){const e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function H_(n,t){const e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function V_(n,t){const e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G_(n,t){const e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function W_(n,t){n.uniform1iv(this.addr,t)}function j_(n,t){n.uniform2iv(this.addr,t)}function X_(n,t){n.uniform3iv(this.addr,t)}function $_(n,t){n.uniform4iv(this.addr,t)}function q_(n,t){n.uniform1uiv(this.addr,t)}function Y_(n,t){n.uniform2uiv(this.addr,t)}function K_(n,t){n.uniform3uiv(this.addr,t)}function Z_(n,t){n.uniform4uiv(this.addr,t)}function J_(n,t,e){const i=this.cache,s=t.length,r=sa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dd,r[a])}function Q_(n,t,e){const i=this.cache,s=t.length,r=sa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function tx(n,t,e){const i=this.cache,s=t.length,r=sa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ud,r[a])}function ex(n,t,e){const i=this.cache,s=t.length,r=sa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ld,r[a])}function nx(n){switch(n){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return H_;case 35675:return V_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return j_;case 35668:case 35672:return X_;case 35669:case 35673:return $_;case 5125:return q_;case 36294:return Y_;case 36295:return K_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}class ix{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}}class sx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}}class rx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function au(n,t){n.seq.push(t),n.map[t.id]=t}function ox(n,t,e){const i=n.name,s=i.length;for(Za.lastIndex=0;;){const r=Za.exec(i),a=Za.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){au(e,c===void 0?new ix(o,n,t):new sx(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new rx(o),au(e,u)),e=u}}}class Co{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ox(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function lu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ax=37297;let lx=0;function cx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const cu=new ee;function hx(n){ue._getMatrix(cu,ue.workingColorSpace,n);const t=`mat3( ${cu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Ho:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cx(n.getShaderSource(t),o)}else return r}function ux(n,t){const e=hx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dx(n,t){let e;switch(t){case Jp:e="Linear";break;case Qp:e="Reinhard";break;case tm:e="Cineon";break;case em:e="ACESFilmic";break;case im:e="AgX";break;case sm:e="Neutral";break;case nm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _o=new X;function fx(){ue.getLuminanceCoefficients(_o);const n=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function mx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function or(n){return n!==""}function uu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(_x,vx)}const xx=new Map;function vx(n,t){let e=ie[t];if(e===void 0){const i=xx.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(n){return n.replace(Mx,yx)}function yx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Sx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Dp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function bx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ex(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function Tx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case od:t="ENVMAP_BLENDING_MULTIPLY";break;case Kp:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function wx(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Sx(e),c=bx(e),h=Ex(e),u=Tx(e),f=Ax(e),d=px(e),g=mx(r),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ri?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=nc(a),a=uu(a,e),a=du(a,e),o=nc(o),o=uu(o,e),o=du(o,e),a=fu(a),o=fu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+a,S=y+p+o,w=lu(s,s.VERTEX_SHADER,v),_=lu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,w),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(_)||"",k=U.trim(),N=O.trim(),H=W.trim();let z=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,_);else{const ot=hu(s,w,"vertex"),st=hu(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+ot+`
`+st)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||H==="")&&(nt=!1);nt&&(L.diagnostics={runnable:z,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(_),C=new Co(s,x),b=gx(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,ax)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=_,this}let Rx=0;class Cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Px(t),e.set(t,i)),i}}class Px{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}}function Dx(n,t,e,i,s,r,a){const o=new Nc,l=new Cx,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,E,L,U,O){const W=U.fog,k=O.geometry,N=b.isMeshStandardMaterial?U.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),z=H&&H.mapping===na?H.image.height:null,nt=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ot=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=ot!==void 0?ot.length:0;let ft=0;k.morphAttributes.position!==void 0&&(ft=1),k.morphAttributes.normal!==void 0&&(ft=2),k.morphAttributes.color!==void 0&&(ft=3);let pt,mt,St,J;if(nt){const ut=Xn[nt];pt=ut.vertexShader,mt=ut.fragmentShader}else pt=b.vertexShader,mt=b.fragmentShader,l.update(b),St=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);const Y=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,bt=O.isBatchedMesh===!0,Bt=!!b.map,Ht=!!b.matcap,F=!!H,se=!!b.aoMap,kt=!!b.lightMap,It=!!b.bumpMap,Ct=!!b.normalMap,Qt=!!b.displacementMap,Mt=!!b.emissiveMap,Kt=!!b.metalnessMap,fe=!!b.roughnessMap,_e=b.anisotropy>0,I=b.clearcoat>0,R=b.dispersion>0,Z=b.iridescence>0,ct=b.sheen>0,dt=b.transmission>0,at=_e&&!!b.anisotropyMap,Ot=I&&!!b.clearcoatMap,xt=I&&!!b.clearcoatNormalMap,Lt=I&&!!b.clearcoatRoughnessMap,Nt=Z&&!!b.iridescenceMap,gt=Z&&!!b.iridescenceThicknessMap,At=ct&&!!b.sheenColorMap,Vt=ct&&!!b.sheenRoughnessMap,Ft=!!b.specularMap,T=!!b.specularColorMap,G=!!b.specularIntensityMap,M=dt&&!!b.transmissionMap,j=dt&&!!b.thicknessMap,Q=!!b.gradientMap,lt=!!b.alphaMap,et=b.alphaTest>0,tt=!!b.alphaHash,D=!!b.extensions;let B=Ri;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(B=n.toneMapping);const $={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:pt,fragmentShader:mt,defines:b.defines,customVertexShaderID:St,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:bt,batchingColor:bt&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Gs,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:Ht,envMap:F,envMapMode:F&&H.mapping,envMapCubeUVHeight:z,aoMap:se,lightMap:kt,bumpMap:It,normalMap:Ct,displacementMap:f&&Qt,emissiveMap:Mt,normalMapObjectSpace:Ct&&b.normalMapType===lm,normalMapTangentSpace:Ct&&b.normalMapType===gd,metalnessMap:Kt,roughnessMap:fe,anisotropy:_e,anisotropyMap:at,clearcoat:I,clearcoatMap:Ot,clearcoatNormalMap:xt,clearcoatRoughnessMap:Lt,dispersion:R,iridescence:Z,iridescenceMap:Nt,iridescenceThicknessMap:gt,sheen:ct,sheenColorMap:At,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:T,specularIntensityMap:G,transmission:dt,transmissionMap:M,thicknessMap:j,gradientMap:Q,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:et,alphaHash:tt,combine:b.combine,mapUv:Bt&&x(b.map.channel),aoMapUv:se&&x(b.aoMap.channel),lightMapUv:kt&&x(b.lightMap.channel),bumpMapUv:It&&x(b.bumpMap.channel),normalMapUv:Ct&&x(b.normalMap.channel),displacementMapUv:Qt&&x(b.displacementMap.channel),emissiveMapUv:Mt&&x(b.emissiveMap.channel),metalnessMapUv:Kt&&x(b.metalnessMap.channel),roughnessMapUv:fe&&x(b.roughnessMap.channel),anisotropyMapUv:at&&x(b.anisotropyMap.channel),clearcoatMapUv:Ot&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ft&&x(b.specularMap.channel),specularColorMapUv:T&&x(b.specularColorMap.channel),specularIntensityMapUv:G&&x(b.specularIntensityMap.channel),transmissionMapUv:M&&x(b.transmissionMap.channel),thicknessMapUv:j&&x(b.thicknessMap.channel),alphaMapUv:lt&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ct||_e),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Bt||lt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ft,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:B,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:Mt&&b.emissiveMap.isVideoTexture===!0&&ue.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qe,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:D&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(D&&b.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)E.push(L),E.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(E,b),v(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function y(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const E=g[b.type];let L;if(E){const U=Xn[E];L=Jm.clone(U.uniforms)}else L=b.uniforms;return L}function w(b,E){let L;for(let U=0,O=h.length;U<O;U++){const W=h[U];if(W.cacheKey===E){L=W,++L.usedTimes;break}}return L===void 0&&(L=new wx(n,E,b,r),h.push(L)),L}function _(b){if(--b.usedTimes===0){const E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:w,releaseProgram:_,releaseShaderCache:A,programs:h,dispose:C}}function Lx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ix(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ix),i.length>1&&i.sort(f||mu),s.length>1&&s.sort(f||mu)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ux(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new gu,n.set(i,[a])):s>=r.length?(a=new gu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Zt};break;case"SpotLight":e={position:new X,direction:new X,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function Fx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ox=0;function Bx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function kx(n){const t=new Nx,e=Fx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const s=new X,r=new be,a=new be;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,S=0,w=0,_=0,A=0;c.sort(Bx);for(let b=0,E=c.length;b<E;b++){const L=c[b],U=L.color,O=L.intensity,W=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],O);A++}else if(L.isDirectionalLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,z=e.get(L);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=L.shadow.matrix,y++}i.directional[d]=N,d++}else if(L.isSpotLight){const N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(U).multiplyScalar(O),N.distance=W,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[x]=N;const H=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,H.updateMatrices(L),L.castShadow&&_++),i.spotLightMatrix[x]=H.matrix,L.castShadow){const z=e.get(L);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=k,S++}x++}else if(L.isRectAreaLight){const N=t.get(L);N.color.copy(U).multiplyScalar(O),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const H=L.shadow,z=e.get(L);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=N,g++}else if(L.isHemisphereLight){const N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(O),N.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==S||C.numSpotMaps!==w||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=S+w-_,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=S,C.numSpotMaps=w,C.numLightProbes=A,i.version=Ox++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const v=c[p];if(v.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(v.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function _u(n){const t=new kx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function zx(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new _u(n),t.set(s,[o])):r>=a.length?(o=new _u(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`;function Gx(n,t,e){let i=new Fc;const s=new Yt,r=new Yt,a=new De,o=new dg({depthPacking:am}),l=new fg,c={},h=e.maxTextureSize,u={[Di]:vn,[vn]:Di,[qe]:qe},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new je;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let p=this.type;this.render=function(_,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==ri&&this.type===ri,W=p===ri&&this.type!==ri;for(let k=0,N=_.length;k<N;k++){const H=_[k],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const nt=z.getFrameExtents();if(s.multiply(nt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,z.mapSize.y=r.y)),z.map===null||O===!0||W===!0){const st=this.type!==ri?{minFilter:Wn,magFilter:Wn}:{};z.map!==null&&z.map.dispose(),z.map=new is(s.x,s.y,st),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const ot=z.getViewportCount();for(let st=0;st<ot;st++){const ft=z.getViewport(st);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),U.viewport(a),z.updateMatrices(H,st),i=z.getFrustum(),S(A,C,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===ri&&y(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,E,L)};function y(_,A){const C=t.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new is(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(A,null,C,d,x,null)}function v(_,A,C,b){let E=null;const L=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=E.uuid,O=A.uuid;let W=c[U];W===void 0&&(W={},c[U]=W);let k=W[O];k===void 0&&(k=E.clone(),W[O]=k,A.addEventListener("dispose",w)),E=k}if(E.visible=A.visible,E.wireframe=A.wireframe,b===ri?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=n.properties.get(E);U.light=C}return E}function S(_,A,C,b,E){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===ri)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);const O=t.update(_),W=_.material;if(Array.isArray(W)){const k=O.groups;for(let N=0,H=k.length;N<H;N++){const z=k[N],nt=W[z.materialIndex];if(nt&&nt.visible){const ot=v(_,nt,b,E);_.onBeforeShadow(n,_,A,C,O,ot,z),n.renderBufferDirect(C,null,O,ot,_,z),_.onAfterShadow(n,_,A,C,O,ot,z)}}}else if(W.visible){const k=v(_,W,b,E);_.onBeforeShadow(n,_,A,C,O,k,null),n.renderBufferDirect(C,null,O,k,_,null),_.onAfterShadow(n,_,A,C,O,k,null)}}const U=_.children;for(let O=0,W=U.length;O<W;O++)S(U[O],A,C,b,E)}function w(_){_.target.removeEventListener("dispose",w);for(const C in c){const b=c[C],E=_.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Wx={[dl]:fl,[pl]:_l,[ml]:xl,[zs]:gl,[fl]:dl,[_l]:pl,[xl]:ml,[gl]:zs};function jx(n,t){function e(){let M=!1;const j=new De;let Q=null;const lt=new De(0,0,0,0);return{setMask:function(et){Q!==et&&!M&&(n.colorMask(et,et,et,et),Q=et)},setLocked:function(et){M=et},setClear:function(et,tt,D,B,$){$===!0&&(et*=B,tt*=B,D*=B),j.set(et,tt,D,B),lt.equals(j)===!1&&(n.clearColor(et,tt,D,B),lt.copy(j))},reset:function(){M=!1,Q=null,lt.set(-1,0,0,0)}}}function i(){let M=!1,j=!1,Q=null,lt=null,et=null;return{setReversed:function(tt){if(j!==tt){const D=t.get("EXT_clip_control");tt?D.clipControlEXT(D.LOWER_LEFT_EXT,D.ZERO_TO_ONE_EXT):D.clipControlEXT(D.LOWER_LEFT_EXT,D.NEGATIVE_ONE_TO_ONE_EXT),j=tt;const B=et;et=null,this.setClear(B)}},getReversed:function(){return j},setTest:function(tt){tt?Y(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(tt){Q!==tt&&!M&&(n.depthMask(tt),Q=tt)},setFunc:function(tt){if(j&&(tt=Wx[tt]),lt!==tt){switch(tt){case dl:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case _l:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=tt}},setLocked:function(tt){M=tt},setClear:function(tt){et!==tt&&(j&&(tt=1-tt),n.clearDepth(tt),et=tt)},reset:function(){M=!1,Q=null,lt=null,et=null,j=!1}}}function s(){let M=!1,j=null,Q=null,lt=null,et=null,tt=null,D=null,B=null,$=null;return{setTest:function(ut){M||(ut?Y(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(ut){j!==ut&&!M&&(n.stencilMask(ut),j=ut)},setFunc:function(ut,yt,Pt){(Q!==ut||lt!==yt||et!==Pt)&&(n.stencilFunc(ut,yt,Pt),Q=ut,lt=yt,et=Pt)},setOp:function(ut,yt,Pt){(tt!==ut||D!==yt||B!==Pt)&&(n.stencilOp(ut,yt,Pt),tt=ut,D=yt,B=Pt)},setLocked:function(ut){M=ut},setClear:function(ut){$!==ut&&(n.clearStencil(ut),$=ut)},reset:function(){M=!1,j=null,Q=null,lt=null,et=null,tt=null,D=null,B=null,$=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,S=null,w=null,_=null,A=new Zt(0,0,0),C=0,b=!1,E=null,L=null,U=null,O=null,W=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,H=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=H>=2);let nt=null,ot={};const st=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),pt=new De().fromArray(st),mt=new De().fromArray(ft);function St(M,j,Q,lt){const et=new Uint8Array(4),tt=n.createTexture();n.bindTexture(M,tt),n.texParameteri(M,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(M,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let D=0;D<Q;D++)M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(j+D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return tt}const J={};J[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),a.setFunc(zs),It(!1),Ct(hh),Y(n.CULL_FACE),se(wi);function Y(M){h[M]!==!0&&(n.enable(M),h[M]=!0)}function ht(M){h[M]!==!1&&(n.disable(M),h[M]=!1)}function Tt(M,j){return u[M]!==j?(n.bindFramebuffer(M,j),u[M]=j,M===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=j),M===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=j),!0):!1}function bt(M,j){let Q=d,lt=!1;if(M){Q=f.get(j),Q===void 0&&(Q=[],f.set(j,Q));const et=M.textures;if(Q.length!==et.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,D=et.length;tt<D;tt++)Q[tt]=n.COLOR_ATTACHMENT0+tt;Q.length=et.length,lt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,lt=!0);lt&&n.drawBuffers(Q)}function Bt(M){return g!==M?(n.useProgram(M),g=M,!0):!1}const Ht={[ji]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Up]:n.FUNC_REVERSE_SUBTRACT};Ht[Np]=n.MIN,Ht[Fp]=n.MAX;const F={[Op]:n.ZERO,[Bp]:n.ONE,[kp]:n.SRC_COLOR,[hl]:n.SRC_ALPHA,[jp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[Hp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[ul]:n.ONE_MINUS_SRC_ALPHA,[Wp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function se(M,j,Q,lt,et,tt,D,B,$,ut){if(M===wi){x===!0&&(ht(n.BLEND),x=!1);return}if(x===!1&&(Y(n.BLEND),x=!0),M!==Lp){if(M!==m||ut!==b){if((p!==ji||S!==ji)&&(n.blendEquation(n.FUNC_ADD),p=ji,S=ji),ut)switch(M){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.ONE,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}y=null,v=null,w=null,_=null,A.set(0,0,0),C=0,m=M,b=ut}return}et=et||j,tt=tt||Q,D=D||lt,(j!==p||et!==S)&&(n.blendEquationSeparate(Ht[j],Ht[et]),p=j,S=et),(Q!==y||lt!==v||tt!==w||D!==_)&&(n.blendFuncSeparate(F[Q],F[lt],F[tt],F[D]),y=Q,v=lt,w=tt,_=D),(B.equals(A)===!1||$!==C)&&(n.blendColor(B.r,B.g,B.b,$),A.copy(B),C=$),m=M,b=!1}function kt(M,j){M.side===qe?ht(n.CULL_FACE):Y(n.CULL_FACE);let Q=M.side===vn;j&&(Q=!Q),It(Q),M.blending===Ds&&M.transparent===!1?se(wi):se(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),a.setFunc(M.depthFunc),a.setTest(M.depthTest),a.setMask(M.depthWrite),r.setMask(M.colorWrite);const lt=M.stencilWrite;o.setTest(lt),lt&&(o.setMask(M.stencilWriteMask),o.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),o.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),Mt(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(M){E!==M&&(M?n.frontFace(n.CW):n.frontFace(n.CCW),E=M)}function Ct(M){M!==Cp?(Y(n.CULL_FACE),M!==L&&(M===hh?n.cullFace(n.BACK):M===Pp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),L=M}function Qt(M){M!==U&&(N&&n.lineWidth(M),U=M)}function Mt(M,j,Q){M?(Y(n.POLYGON_OFFSET_FILL),(O!==j||W!==Q)&&(n.polygonOffset(j,Q),O=j,W=Q)):ht(n.POLYGON_OFFSET_FILL)}function Kt(M){M?Y(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function fe(M){M===void 0&&(M=n.TEXTURE0+k-1),nt!==M&&(n.activeTexture(M),nt=M)}function _e(M,j,Q){Q===void 0&&(nt===null?Q=n.TEXTURE0+k-1:Q=nt);let lt=ot[Q];lt===void 0&&(lt={type:void 0,texture:void 0},ot[Q]=lt),(lt.type!==M||lt.texture!==j)&&(nt!==Q&&(n.activeTexture(Q),nt=Q),n.bindTexture(M,j||J[M]),lt.type=M,lt.texture=j)}function I(){const M=ot[nt];M!==void 0&&M.type!==void 0&&(n.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ct(){try{n.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function dt(){try{n.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function xt(){try{n.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Lt(){try{n.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Nt(){try{n.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function gt(){try{n.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function At(M){pt.equals(M)===!1&&(n.scissor(M.x,M.y,M.z,M.w),pt.copy(M))}function Vt(M){mt.equals(M)===!1&&(n.viewport(M.x,M.y,M.z,M.w),mt.copy(M))}function Ft(M,j){let Q=c.get(j);Q===void 0&&(Q=new WeakMap,c.set(j,Q));let lt=Q.get(M);lt===void 0&&(lt=n.getUniformBlockIndex(j,M.name),Q.set(M,lt))}function T(M,j){const lt=c.get(j).get(M);l.get(j)!==lt&&(n.uniformBlockBinding(j,lt,M.__bindingPointIndex),l.set(j,lt))}function G(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ot={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,S=null,w=null,_=null,A=new Zt(0,0,0),C=0,b=!1,E=null,L=null,U=null,O=null,W=null,pt.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:ht,bindFramebuffer:Tt,drawBuffers:bt,useProgram:Bt,setBlending:se,setMaterial:kt,setFlipSided:It,setCullFace:Ct,setLineWidth:Qt,setPolygonOffset:Mt,setScissorTest:Kt,activeTexture:fe,bindTexture:_e,unbindTexture:I,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:Nt,texImage3D:gt,updateUBOMapping:Ft,uniformBlockBinding:T,texStorage2D:xt,texStorage3D:Lt,texSubImage2D:ct,texSubImage3D:dt,compressedTexSubImage2D:at,compressedTexSubImage3D:Ot,scissor:At,viewport:Vt,reset:G}}function Xx(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return d?new OffscreenCanvas(I,R):Wo("canvas")}function x(I,R,Z){let ct=1;const dt=_e(I);if((dt.width>Z||dt.height>Z)&&(ct=Z/Math.max(dt.width,dt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const at=Math.floor(ct*dt.width),Ot=Math.floor(ct*dt.height);u===void 0&&(u=g(at,Ot));const xt=R?g(at,Ot):u;return xt.width=at,xt.height=Ot,xt.getContext("2d").drawImage(I,0,0,at,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+Ot+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,R,Z,ct,dt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let at=R;if(R===n.RED&&(Z===n.FLOAT&&(at=n.R32F),Z===n.HALF_FLOAT&&(at=n.R16F),Z===n.UNSIGNED_BYTE&&(at=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.R8UI),Z===n.UNSIGNED_SHORT&&(at=n.R16UI),Z===n.UNSIGNED_INT&&(at=n.R32UI),Z===n.BYTE&&(at=n.R8I),Z===n.SHORT&&(at=n.R16I),Z===n.INT&&(at=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(at=n.RG32F),Z===n.HALF_FLOAT&&(at=n.RG16F),Z===n.UNSIGNED_BYTE&&(at=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.RG8UI),Z===n.UNSIGNED_SHORT&&(at=n.RG16UI),Z===n.UNSIGNED_INT&&(at=n.RG32UI),Z===n.BYTE&&(at=n.RG8I),Z===n.SHORT&&(at=n.RG16I),Z===n.INT&&(at=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Z===n.UNSIGNED_INT&&(at=n.RGB32UI),Z===n.BYTE&&(at=n.RGB8I),Z===n.SHORT&&(at=n.RGB16I),Z===n.INT&&(at=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Z===n.UNSIGNED_INT&&(at=n.RGBA32UI),Z===n.BYTE&&(at=n.RGBA8I),Z===n.SHORT&&(at=n.RGBA16I),Z===n.INT&&(at=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),R===n.RGBA){const Ot=dt?Ho:ue.getTransfer(ct);Z===n.FLOAT&&(at=n.RGBA32F),Z===n.HALF_FLOAT&&(at=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(at=Ot===me?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function S(I,R){let Z;return I?R===null||R===ns||R===yr?Z=n.DEPTH24_STENCIL8:R===ai?Z=n.DEPTH32F_STENCIL8:R===Mr&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ns||R===yr?Z=n.DEPTH_COMPONENT24:R===ai?Z=n.DEPTH_COMPONENT32F:R===Mr&&(Z=n.DEPTH_COMPONENT16),Z}function w(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wn&&I.minFilter!==$n?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function _(I){const R=I.target;R.removeEventListener("dispose",_),C(R),R.isVideoTexture&&h.delete(R)}function A(I){const R=I.target;R.removeEventListener("dispose",A),E(R)}function C(I){const R=i.get(I);if(R.__webglInit===void 0)return;const Z=I.source,ct=f.get(Z);if(ct){const dt=ct[R.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(I),Object.keys(ct).length===0&&f.delete(Z)}i.remove(I)}function b(I){const R=i.get(I);n.deleteTexture(R.__webglTexture);const Z=I.source,ct=f.get(Z);delete ct[R.__cacheKey],a.memory.textures--}function E(I){const R=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let dt=0;dt<R.__webglFramebuffer[ct].length;dt++)n.deleteFramebuffer(R.__webglFramebuffer[ct][dt]);else n.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)n.deleteFramebuffer(R.__webglFramebuffer[ct]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Z=I.textures;for(let ct=0,dt=Z.length;ct<dt;ct++){const at=i.get(Z[ct]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(Z[ct])}i.remove(I)}let L=0;function U(){L=0}function O(){const I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function W(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function k(I,R){const Z=i.get(I);if(I.isVideoTexture&&Kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const ct=I.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Z,I,R);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function N(I,R){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){J(Z,I,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function H(I,R){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){J(Z,I,R);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function z(I,R){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){Y(Z,I,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}const nt={[yl]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},ot={[Wn]:n.NEAREST,[rm]:n.NEAREST_MIPMAP_NEAREST,[Wr]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},st={[cm]:n.NEVER,[mm]:n.ALWAYS,[hm]:n.LESS,[_d]:n.LEQUAL,[um]:n.EQUAL,[pm]:n.GEQUAL,[dm]:n.GREATER,[fm]:n.NOTEQUAL};function ft(I,R){if(R.type===ai&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===$n||R.magFilter===_a||R.magFilter===Wr||R.magFilter===qi||R.minFilter===$n||R.minFilter===_a||R.minFilter===Wr||R.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,nt[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,nt[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,nt[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ot[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ot[R.minFilter]),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,st[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Wn||R.minFilter!==Wr&&R.minFilter!==qi||R.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function pt(I,R){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",_));const ct=R.source;let dt=f.get(ct);dt===void 0&&(dt={},f.set(ct,dt));const at=W(R);if(at!==I.__cacheKey){dt[at]===void 0&&(dt[at]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),dt[at].usedTimes++;const Ot=dt[I.__cacheKey];Ot!==void 0&&(dt[I.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(R)),I.__cacheKey=at,I.__webglTexture=dt[at].texture}return Z}function mt(I,R,Z){return Math.floor(Math.floor(I/Z)/R)}function St(I,R,Z,ct){const at=I.updateRanges;if(at.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,ct,R.data);else{at.sort((gt,At)=>gt.start-At.start);let Ot=0;for(let gt=1;gt<at.length;gt++){const At=at[Ot],Vt=at[gt],Ft=At.start+At.count,T=mt(Vt.start,R.width,4),G=mt(At.start,R.width,4);Vt.start<=Ft+1&&T===G&&mt(Vt.start+Vt.count-1,R.width,4)===T?At.count=Math.max(At.count,Vt.start+Vt.count-At.start):(++Ot,at[Ot]=Vt)}at.length=Ot+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let gt=0,At=at.length;gt<At;gt++){const Vt=at[gt],Ft=Math.floor(Vt.start/4),T=Math.ceil(Vt.count/4),G=Ft%R.width,M=Math.floor(Ft/R.width),j=T,Q=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,G),n.pixelStorei(n.UNPACK_SKIP_ROWS,M),e.texSubImage2D(n.TEXTURE_2D,0,G,M,j,Q,Z,ct,R.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function J(I,R,Z){let ct=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ct=n.TEXTURE_3D);const dt=pt(I,R),at=R.source;e.bindTexture(ct,I.__webglTexture,n.TEXTURE0+Z);const Ot=i.get(at);if(at.version!==Ot.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);const xt=ue.getPrimaries(ue.workingColorSpace),Lt=R.colorSpace===yi?null:ue.getPrimaries(R.colorSpace),Nt=R.colorSpace===yi||xt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let gt=x(R.image,!1,s.maxTextureSize);gt=fe(R,gt);const At=r.convert(R.format,R.colorSpace),Vt=r.convert(R.type);let Ft=v(R.internalFormat,At,Vt,R.colorSpace,R.isVideoTexture);ft(ct,R);let T;const G=R.mipmaps,M=R.isVideoTexture!==!0,j=Ot.__version===void 0||dt===!0,Q=at.dataReady,lt=w(R,gt);if(R.isDepthTexture)Ft=S(R.format===br,R.type),j&&(M?e.texStorage2D(n.TEXTURE_2D,1,Ft,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,gt.width,gt.height,0,At,Vt,null));else if(R.isDataTexture)if(G.length>0){M&&j&&e.texStorage2D(n.TEXTURE_2D,lt,Ft,G[0].width,G[0].height);for(let et=0,tt=G.length;et<tt;et++)T=G[et],M?Q&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,T.width,T.height,At,Vt,T.data):e.texImage2D(n.TEXTURE_2D,et,Ft,T.width,T.height,0,At,Vt,T.data);R.generateMipmaps=!1}else M?(j&&e.texStorage2D(n.TEXTURE_2D,lt,Ft,gt.width,gt.height),Q&&St(R,gt,At,Vt)):e.texImage2D(n.TEXTURE_2D,0,Ft,gt.width,gt.height,0,At,Vt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){M&&j&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ft,G[0].width,G[0].height,gt.depth);for(let et=0,tt=G.length;et<tt;et++)if(T=G[et],R.format!==Vn)if(At!==null)if(M){if(Q)if(R.layerUpdates.size>0){const D=$h(T.width,T.height,R.format,R.type);for(const B of R.layerUpdates){const $=T.data.subarray(B*D/T.data.BYTES_PER_ELEMENT,(B+1)*D/T.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,B,T.width,T.height,1,At,$)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,T.width,T.height,gt.depth,At,T.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Ft,T.width,T.height,gt.depth,0,T.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?Q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,T.width,T.height,gt.depth,At,Vt,T.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Ft,T.width,T.height,gt.depth,0,At,Vt,T.data)}else{M&&j&&e.texStorage2D(n.TEXTURE_2D,lt,Ft,G[0].width,G[0].height);for(let et=0,tt=G.length;et<tt;et++)T=G[et],R.format!==Vn?At!==null?M?Q&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,T.width,T.height,At,T.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Ft,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?Q&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,T.width,T.height,At,Vt,T.data):e.texImage2D(n.TEXTURE_2D,et,Ft,T.width,T.height,0,At,Vt,T.data)}else if(R.isDataArrayTexture)if(M){if(j&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ft,gt.width,gt.height,gt.depth),Q)if(R.layerUpdates.size>0){const et=$h(gt.width,gt.height,R.format,R.type);for(const tt of R.layerUpdates){const D=gt.data.subarray(tt*et/gt.data.BYTES_PER_ELEMENT,(tt+1)*et/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,gt.width,gt.height,1,At,Vt,D)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,At,Vt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,gt.width,gt.height,gt.depth,0,At,Vt,gt.data);else if(R.isData3DTexture)M?(j&&e.texStorage3D(n.TEXTURE_3D,lt,Ft,gt.width,gt.height,gt.depth),Q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,At,Vt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,gt.width,gt.height,gt.depth,0,At,Vt,gt.data);else if(R.isFramebufferTexture){if(j)if(M)e.texStorage2D(n.TEXTURE_2D,lt,Ft,gt.width,gt.height);else{let et=gt.width,tt=gt.height;for(let D=0;D<lt;D++)e.texImage2D(n.TEXTURE_2D,D,Ft,et,tt,0,At,Vt,null),et>>=1,tt>>=1}}else if(G.length>0){if(M&&j){const et=_e(G[0]);e.texStorage2D(n.TEXTURE_2D,lt,Ft,et.width,et.height)}for(let et=0,tt=G.length;et<tt;et++)T=G[et],M?Q&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,At,Vt,T):e.texImage2D(n.TEXTURE_2D,et,Ft,At,Vt,T);R.generateMipmaps=!1}else if(M){if(j){const et=_e(gt);e.texStorage2D(n.TEXTURE_2D,lt,Ft,et.width,et.height)}Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Vt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,At,Vt,gt);m(R)&&p(ct),Ot.__version=at.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Y(I,R,Z){if(R.image.length!==6)return;const ct=pt(I,R),dt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);const at=i.get(dt);if(dt.version!==at.__version||ct===!0){e.activeTexture(n.TEXTURE0+Z);const Ot=ue.getPrimaries(ue.workingColorSpace),xt=R.colorSpace===yi?null:ue.getPrimaries(R.colorSpace),Lt=R.colorSpace===yi||Ot===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Nt=R.isCompressedTexture||R.image[0].isCompressedTexture,gt=R.image[0]&&R.image[0].isDataTexture,At=[];for(let tt=0;tt<6;tt++)!Nt&&!gt?At[tt]=x(R.image[tt],!0,s.maxCubemapSize):At[tt]=gt?R.image[tt].image:R.image[tt],At[tt]=fe(R,At[tt]);const Vt=At[0],Ft=r.convert(R.format,R.colorSpace),T=r.convert(R.type),G=v(R.internalFormat,Ft,T,R.colorSpace),M=R.isVideoTexture!==!0,j=at.__version===void 0||ct===!0,Q=dt.dataReady;let lt=w(R,Vt);ft(n.TEXTURE_CUBE_MAP,R);let et;if(Nt){M&&j&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,G,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){et=At[tt].mipmaps;for(let D=0;D<et.length;D++){const B=et[D];R.format!==Vn?Ft!==null?M?Q&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,0,0,B.width,B.height,Ft,B.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,G,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,0,0,B.width,B.height,Ft,T,B.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,G,B.width,B.height,0,Ft,T,B.data)}}}else{if(et=R.mipmaps,M&&j){et.length>0&&lt++;const tt=_e(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,G,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(gt){M?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,At[tt].width,At[tt].height,Ft,T,At[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,G,At[tt].width,At[tt].height,0,Ft,T,At[tt].data);for(let D=0;D<et.length;D++){const $=et[D].image[tt].image;M?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,0,0,$.width,$.height,Ft,T,$.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,G,$.width,$.height,0,Ft,T,$.data)}}else{M?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,T,At[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,G,Ft,T,At[tt]);for(let D=0;D<et.length;D++){const B=et[D];M?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,0,0,Ft,T,B.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,G,Ft,T,B.image[tt])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),at.__version=dt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ht(I,R,Z,ct,dt,at){const Ot=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),Lt=v(Z.internalFormat,Ot,xt,Z.colorSpace),Nt=i.get(R),gt=i.get(Z);if(gt.__renderTarget=R,!Nt.__hasExternalTextures){const At=Math.max(1,R.width>>at),Vt=Math.max(1,R.height>>at);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,Lt,At,Vt,R.depth,0,Ot,xt,null):e.texImage2D(dt,at,Lt,At,Vt,0,Ot,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,dt,gt.__webglTexture,0,Qt(R)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,dt,gt.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(I,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer){const ct=R.depthTexture,dt=ct&&ct.isDepthTexture?ct.type:null,at=S(R.stencilBuffer,dt),Ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=Qt(R);Mt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,at,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,at,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,at,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,I)}else{const ct=R.textures;for(let dt=0;dt<ct.length;dt++){const at=ct[dt],Ot=r.convert(at.format,at.colorSpace),xt=r.convert(at.type),Lt=v(at.internalFormat,Ot,xt,at.colorSpace),Nt=Qt(R);Z&&Mt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Lt,R.width,R.height):Mt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Lt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=i.get(R.depthTexture);ct.__renderTarget=R,(!ct.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);const dt=ct.__webglTexture,at=Qt(R);if(R.depthTexture.format===Sr)Mt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(R.depthTexture.format===br)Mt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Bt(I){const R=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const ct=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ct){const dt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",dt)};ct.addEventListener("dispose",dt),R.__depthDisposeCallback=dt}R.__boundDepthTexture=ct}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const ct=I.texture.mipmaps;ct&&ct.length>0?bt(R.__webglFramebuffer[0],I):bt(R.__webglFramebuffer,I)}else if(Z){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=n.createRenderbuffer(),Tt(R.__webglDepthbuffer[ct],I,!1);else{const dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=R.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,at)}}else{const ct=I.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Tt(R.__webglDepthbuffer,I,!1);else{const dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,at)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(I,R,Z){const ct=i.get(I);R!==void 0&&ht(ct.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Bt(I)}function F(I){const R=I.texture,Z=i.get(I),ct=i.get(R);I.addEventListener("dispose",A);const dt=I.textures,at=I.isWebGLCubeRenderTarget===!0,Ot=dt.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=R.version,a.memory.textures++),at){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let Lt=0;Lt<R.mipmaps.length;Lt++)Z.__webglFramebuffer[xt][Lt]=n.createFramebuffer()}else Z.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let xt=0,Lt=dt.length;xt<Lt;xt++){const Nt=i.get(dt[xt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Mt(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){const Lt=dt[xt];Z.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt]);const Nt=r.convert(Lt.format,Lt.colorSpace),gt=r.convert(Lt.type),At=v(Lt.internalFormat,Nt,gt,Lt.colorSpace,I.isXRRenderTarget===!0),Vt=Qt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,At,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),ft(n.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Lt=0;Lt<R.mipmaps.length;Lt++)ht(Z.__webglFramebuffer[xt][Lt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt);else ht(Z.__webglFramebuffer[xt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let xt=0,Lt=dt.length;xt<Lt;xt++){const Nt=dt[xt],gt=i.get(Nt);let At=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(At=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),ft(At,Nt),ht(Z.__webglFramebuffer,I,Nt,n.COLOR_ATTACHMENT0+xt,At,0),m(Nt)&&p(At)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ct.__webglTexture),ft(xt,R),R.mipmaps&&R.mipmaps.length>0)for(let Lt=0;Lt<R.mipmaps.length;Lt++)ht(Z.__webglFramebuffer[Lt],I,R,n.COLOR_ATTACHMENT0,xt,Lt);else ht(Z.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,xt,0);m(R)&&p(xt),e.unbindTexture()}I.depthBuffer&&Bt(I)}function se(I){const R=I.textures;for(let Z=0,ct=R.length;Z<ct;Z++){const dt=R[Z];if(m(dt)){const at=y(I),Ot=i.get(dt).__webglTexture;e.bindTexture(at,Ot),p(at),e.unbindTexture()}}}const kt=[],It=[];function Ct(I){if(I.samples>0){if(Mt(I)===!1){const R=I.textures,Z=I.width,ct=I.height;let dt=n.COLOR_BUFFER_BIT;const at=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(I),xt=R.length>1;if(xt)for(let Nt=0;Nt<R.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Lt=I.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<R.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const gt=i.get(R[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Z,ct,0,0,Z,ct,dt,n.NEAREST),l===!0&&(kt.length=0,It.length=0,kt.push(n.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(kt.push(at),It.push(at),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,It)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Nt=0;Nt<R.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const gt=i.get(R[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const R=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Qt(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){const R=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Kt(I){const R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function fe(I,R){const Z=I.colorSpace,ct=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Gs&&Z!==yi&&(ue.getTransfer(Z)===me?(ct!==Vn||dt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Ht,this.setupRenderTarget=F,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Mt}function $x(n,t){function e(i,s=yi){let r;const a=ue.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return n.BYTE;if(i===cd)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===dd)return n.ALPHA;if(i===fd)return n.RGB;if(i===Vn)return n.RGBA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===pd)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===md)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===To||i===Ao||i===wo||i===Ro)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===El||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===Rl||i===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===Rl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pl||i===Dl||i===Ll||i===Il||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===jl||i===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===ql||i===Yl||i===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`;class Kx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Rd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Zn({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zx extends os{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Kx,p={},y=e.getContextAttributes();let v=null,S=null;const w=[],_=[],A=new Yt;let C=null;const b=new kn;b.viewport=new De;const E=new kn;E.viewport=new De;const L=[b,E],U=new gg;let O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Y=w[J];return Y===void 0&&(Y=new Ba,w[J]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(J){let Y=w[J];return Y===void 0&&(Y=new Ba,w[J]=Y),Y.getGripSpace()},this.getHand=function(J){let Y=w[J];return Y===void 0&&(Y=new Ba,w[J]=Y),Y.getHandSpace()};function k(J){const Y=_.indexOf(J.inputSource);if(Y===-1)return;const ht=w[Y];ht!==void 0&&(ht.update(J.inputSource,J.frame,c||a),ht.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let J=0;J<w.length;J++){const Y=_[J];Y!==null&&(_[J]=null,w[J].disconnect(Y))}O=null,W=null,m.reset();for(const J in p)delete p[J];t.setRenderTarget(v),d=null,f=null,u=null,s=null,S=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Tt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?br:Sr,Tt=y.stencil?yr:ns);const Bt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new is(f.textureWidth,f.textureHeight,{format:Vn,type:Yn,depthTexture:new wd(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new is(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(J){for(let Y=0;Y<J.removed.length;Y++){const ht=J.removed[Y],Tt=_.indexOf(ht);Tt>=0&&(_[Tt]=null,w[Tt].disconnect(ht))}for(let Y=0;Y<J.added.length;Y++){const ht=J.added[Y];let Tt=_.indexOf(ht);if(Tt===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=_.length){_.push(ht),Tt=Bt;break}else if(_[Bt]===null){_[Bt]=ht,Tt=Bt;break}if(Tt===-1)break}const bt=w[Tt];bt&&bt.connect(ht)}}const z=new X,nt=new X;function ot(J,Y,ht){z.setFromMatrixPosition(Y.matrixWorld),nt.setFromMatrixPosition(ht.matrixWorld);const Tt=z.distanceTo(nt),bt=Y.projectionMatrix.elements,Bt=ht.projectionMatrix.elements,Ht=bt[14]/(bt[10]-1),F=bt[14]/(bt[10]+1),se=(bt[9]+1)/bt[5],kt=(bt[9]-1)/bt[5],It=(bt[8]-1)/bt[0],Ct=(Bt[8]+1)/Bt[0],Qt=Ht*It,Mt=Ht*Ct,Kt=Tt/(-It+Ct),fe=Kt*-It;if(Y.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(fe),J.translateZ(Kt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),bt[10]===-1)J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const _e=Ht+Kt,I=F+Kt,R=Qt-fe,Z=Mt+(Tt-fe),ct=se*F/I*_e,dt=kt*F/I*_e;J.projectionMatrix.makePerspective(R,Z,ct,dt,_e,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function st(J,Y){Y===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Y.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Y=J.near,ht=J.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),U.near=E.near=b.near=Y,U.far=E.far=b.far=ht,(O!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,W=U.far),U.layers.mask=J.layers.mask|6,b.layers.mask=U.layers.mask&3,E.layers.mask=U.layers.mask&5;const Tt=J.parent,bt=U.cameras;st(U,Tt);for(let Bt=0;Bt<bt.length;Bt++)st(bt[Bt],Tt);bt.length===2?ot(U,b,E):U.projectionMatrix.copy(b.projectionMatrix),ft(J,U,Tt)};function ft(J,Y,ht){ht===null?J.matrix.copy(Y.matrixWorld):(J.matrix.copy(ht.matrixWorld),J.matrix.invert(),J.matrix.multiply(Y.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Er*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return p[J]};let pt=null;function mt(J,Y){if(h=Y.getViewerPose(c||a),g=Y,h!==null){const ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Tt=!1;ht.length!==U.cameras.length&&(U.cameras.length=0,Tt=!0);for(let F=0;F<ht.length;F++){const se=ht[F];let kt=null;if(d!==null)kt=d.getViewport(se);else{const Ct=u.getViewSubImage(f,se);kt=Ct.viewport,F===0&&(t.setRenderTargetTextures(S,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(S))}let It=L[F];It===void 0&&(It=new kn,It.layers.enable(F),It.viewport=new De,L[F]=It),It.matrix.fromArray(se.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(se.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),F===0&&(U.matrix.copy(It.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Tt===!0&&U.cameras.push(It)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const F=u.getDepthInformation(ht[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<ht.length;F++){const se=ht[F].camera;if(se){let kt=p[se];kt||(kt=new Rd,p[se]=kt);const It=u.getCameraImage(se);kt.sourceTexture=It}}}}for(let ht=0;ht<w.length;ht++){const Tt=_[ht],bt=w[ht];Tt!==null&&bt!==void 0&&bt.update(Tt,Y,c||a)}pt&&pt(J,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}const St=new Pd;St.setAnimationLoop(mt),this.setAnimationLoop=function(J){pt=J},this.dispose=function(){}}}const Vi=new Kn,Jx=new be;function Qx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),v=y.envMap,S=y.envMapRotation;v&&(m.envMap.value=v,Vi.copy(S),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(Vi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const S=v.program;i.uniformBlockBinding(y,S)}function c(y,v){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));const w=v.program;i.updateUBOMapping(y,w);const _=t.render.frame;r[y.id]!==_&&(f(y),r[y.id]=_)}function h(y){const v=u();y.__bindingPointIndex=v;const S=n.createBuffer(),w=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=s[y.id],S=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,A=S.length;_<A;_++){const C=Array.isArray(S[_])?S[_]:[S[_]];for(let b=0,E=C.length;b<E;b++){const L=C[b];if(d(L,_,b,w)===!0){const U=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let k=0;k<O.length;k++){const N=O[k],H=x(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+W,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,S,w){const _=y.value,A=v+"_"+S;if(w[A]===void 0)return typeof _=="number"||typeof _=="boolean"?w[A]=_:w[A]=_.clone(),!0;{const C=w[A];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[A]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function g(y){const v=y.uniforms;let S=0;const w=16;for(let A=0,C=v.length;A<C;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,L=b.length;E<L;E++){const U=b[E],O=Array.isArray(U.value)?U.value:[U.value];for(let W=0,k=O.length;W<k;W++){const N=O[W],H=x(N),z=S%w,nt=z%H.boundary,ot=z+nt;S+=nt,ot!==0&&w-ot<H.storage&&(S+=w-ot),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=H.storage}}}const _=S%w;return _>0&&(S+=w-_),y.__size=S,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Nd{constructor(t={}){const{canvas:e=Lm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let w=!1;this._outputColorSpace=Ln;let _=0,A=0,C=null,b=-1,E=null;const L=new De,U=new De;let O=null;const W=new Zt(0);let k=0,N=e.width,H=e.height,z=1,nt=null,ot=null;const st=new De(0,0,N,H),ft=new De(0,0,N,H);let pt=!1;const mt=new Fc;let St=!1,J=!1;const Y=new be,ht=new X,Tt=new De,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function Ht(){return C===null?z:1}let F=i;function se(P,q){return e.getContext(P,q)}try{const P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ac}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",et,!1),F===null){const q="webgl2";if(F=se(q,P),F===null)throw se(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let kt,It,Ct,Qt,Mt,Kt,fe,_e,I,R,Z,ct,dt,at,Ot,xt,Lt,Nt,gt,At,Vt,Ft,T,G;function M(){kt=new u_(F),kt.init(),Ft=new $x(F,kt),It=new s_(F,kt,t,Ft),Ct=new jx(F,kt),It.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),Qt=new p_(F),Mt=new Lx,Kt=new Xx(F,kt,Ct,Mt,It,Ft,Qt),fe=new o_(S),_e=new h_(S),I=new Mg(F),T=new n_(F,I),R=new d_(F,I,Qt,T),Z=new g_(F,R,I,Qt),gt=new m_(F,It,Kt),xt=new r_(Mt),ct=new Dx(S,fe,_e,kt,It,T,xt),dt=new Qx(S,Mt),at=new Ux,Ot=new zx(kt),Nt=new e_(S,fe,_e,Ct,Z,d,l),Lt=new Gx(S,Z,It),G=new tv(F,Qt,It,Ct),At=new i_(F,kt,Qt),Vt=new f_(F,kt,Qt),Qt.programs=ct.programs,S.capabilities=It,S.extensions=kt,S.properties=Mt,S.renderLists=at,S.shadowMap=Lt,S.state=Ct,S.info=Qt}M();const j=new Zx(S,F);this.xr=j,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(N,H,!1))},this.getSize=function(P){return P.set(N,H)},this.setSize=function(P,q,it=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,H=q,e.width=Math.floor(P*z),e.height=Math.floor(q*z),it===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(N*z,H*z).floor()},this.setDrawingBufferSize=function(P,q,it){N=P,H=q,z=it,e.width=Math.floor(P*it),e.height=Math.floor(q*it),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(st)},this.setViewport=function(P,q,it,rt){P.isVector4?st.set(P.x,P.y,P.z,P.w):st.set(P,q,it,rt),Ct.viewport(L.copy(st).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,q,it,rt){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,q,it,rt),Ct.scissor(U.copy(ft).multiplyScalar(z).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(P){Ct.setScissorTest(pt=P)},this.setOpaqueSort=function(P){nt=P},this.setTransparentSort=function(P){ot=P},this.getClearColor=function(P){return P.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,it=!0){let rt=0;if(P){let K=!1;if(C!==null){const _t=C.texture.format;K=_t===Lc||_t===Dc||_t===Pc}if(K){const _t=C.texture.type,wt=_t===Yn||_t===ns||_t===Mr||_t===yr||_t===Rc||_t===Cc,Ut=Nt.getClearColor(),Dt=Nt.getClearAlpha(),Xt=Ut.r,$t=Ut.g,zt=Ut.b;wt?(g[0]=Xt,g[1]=$t,g[2]=zt,g[3]=Dt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Xt,x[1]=$t,x[2]=zt,x[3]=Dt,F.clearBufferiv(F.COLOR,0,x))}else rt|=F.COLOR_BUFFER_BIT}q&&(rt|=F.DEPTH_BUFFER_BIT),it&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Nt.dispose(),at.dispose(),Ot.dispose(),Mt.dispose(),fe.dispose(),_e.dispose(),Z.dispose(),T.dispose(),G.dispose(),ct.dispose(),j.dispose(),j.removeEventListener("sessionstart",Pt),j.removeEventListener("sessionend",re),Rt.stop()};function Q(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const P=Qt.autoReset,q=Lt.enabled,it=Lt.autoUpdate,rt=Lt.needsUpdate,K=Lt.type;M(),Qt.autoReset=P,Lt.enabled=q,Lt.autoUpdate=it,Lt.needsUpdate=rt,Lt.type=K}function et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function tt(P){const q=P.target;q.removeEventListener("dispose",tt),D(q)}function D(P){B(P),Mt.remove(P)}function B(P){const q=Mt.get(P).programs;q!==void 0&&(q.forEach(function(it){ct.releaseProgram(it)}),P.isShaderMaterial&&ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,it,rt,K,_t){q===null&&(q=bt);const wt=K.isMesh&&K.matrixWorld.determinant()<0,Ut=vf(P,q,it,rt,K);Ct.setMaterial(rt,wt);let Dt=it.index,Xt=1;if(rt.wireframe===!0){if(Dt=R.getWireframeAttribute(it),Dt===void 0)return;Xt=2}const $t=it.drawRange,zt=it.attributes.position;let oe=$t.start*Xt,pe=($t.start+$t.count)*Xt;_t!==null&&(oe=Math.max(oe,_t.start*Xt),pe=Math.min(pe,(_t.start+_t.count)*Xt)),Dt!==null?(oe=Math.max(oe,0),pe=Math.min(pe,Dt.count)):zt!=null&&(oe=Math.max(oe,0),pe=Math.min(pe,zt.count));const Ce=pe-oe;if(Ce<0||Ce===1/0)return;T.setup(K,rt,Ut,it,Dt);let Se,xe=At;if(Dt!==null&&(Se=I.get(Dt),xe=Vt,xe.setIndex(Se)),K.isMesh)rt.wireframe===!0?(Ct.setLineWidth(rt.wireframeLinewidth*Ht()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(K.isLine){let Gt=rt.linewidth;Gt===void 0&&(Gt=1),Ct.setLineWidth(Gt*Ht()),K.isLineSegments?xe.setMode(F.LINES):K.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else K.isPoints?xe.setMode(F.POINTS):K.isSprite&&xe.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Gt=K._multiDrawStarts,Ee=K._multiDrawCounts,ce=K._multiDrawCount,yn=Dt?I.get(Dt).bytesPerElement:1,ls=Mt.get(rt).currentProgram.getUniforms();for(let Sn=0;Sn<ce;Sn++)ls.setValue(F,"_gl_DrawID",Sn),xe.render(Gt[Sn]/yn,Ee[Sn])}else if(K.isInstancedMesh)xe.renderInstances(oe,Ce,K.count);else if(it.isInstancedBufferGeometry){const Gt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ee=Math.min(it.instanceCount,Gt);xe.renderInstances(oe,Ce,Ee)}else xe.render(oe,Ce)};function $(P,q,it){P.transparent===!0&&P.side===qe&&P.forceSinglePass===!1?(P.side=vn,P.needsUpdate=!0,an(P,q,it),P.side=Di,P.needsUpdate=!0,an(P,q,it),P.side=qe):an(P,q,it)}this.compile=function(P,q,it=null){it===null&&(it=P),p=Ot.get(it),p.init(q),v.push(p),it.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),P!==it&&P.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const rt=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const _t=K.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){const Ut=_t[wt];$(Ut,it,K),rt.add(Ut)}else $(_t,it,K),rt.add(_t)}),p=v.pop(),rt},this.compileAsync=function(P,q,it=null){const rt=this.compile(P,q,it);return new Promise(K=>{function _t(){if(rt.forEach(function(wt){Mt.get(wt).currentProgram.isReady()&&rt.delete(wt)}),rt.size===0){K(P);return}setTimeout(_t,10)}kt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ut=null;function yt(P){ut&&ut(P)}function Pt(){Rt.stop()}function re(){Rt.start()}const Rt=new Pd;Rt.setAnimationLoop(yt),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(P){ut=P,j.setAnimationLoop(P),P===null?Rt.stop():Rt.start()},j.addEventListener("sessionstart",Pt),j.addEventListener("sessionend",re),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(q),q=j.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,q,C),p=Ot.get(P,v.length),p.init(q),v.push(p),Y.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),mt.setFromProjectionMatrix(Y,qn,q.reversedDepth),J=this.localClippingEnabled,St=xt.init(this.clippingPlanes,J),m=at.get(P,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){const _t=S.xr.getDepthSensingMesh();_t!==null&&jt(_t,q,-1/0,S.sortObjects)}jt(P,q,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(nt,ot),Bt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Bt&&Nt.addToRenderList(m,P),this.info.render.frame++,St===!0&&xt.beginShadows();const it=p.state.shadowsArray;Lt.render(it,P,q),St===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=m.opaque,K=m.transmissive;if(p.setupLights(),q.isArrayCamera){const _t=q.cameras;if(K.length>0)for(let wt=0,Ut=_t.length;wt<Ut;wt++){const Dt=_t[wt];Re(rt,K,P,Dt)}Bt&&Nt.render(P);for(let wt=0,Ut=_t.length;wt<Ut;wt++){const Dt=_t[wt];de(m,P,Dt,Dt.viewport)}}else K.length>0&&Re(rt,K,P,q),Bt&&Nt.render(P),de(m,P,q);C!==null&&A===0&&(Kt.updateMultisampleRenderTarget(C),Kt.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(S,P,q),T.resetDefaultState(),b=-1,E=null,v.pop(),v.length>0?(p=v[v.length-1],St===!0&&xt.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jt(P,q,it,rt){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)it=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||mt.intersectsSprite(P)){rt&&Tt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);const wt=Z.update(P),Ut=P.material;Ut.visible&&m.push(P,wt,Ut,it,Tt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||mt.intersectsObject(P))){const wt=Z.update(P),Ut=P.material;if(rt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Tt.copy(P.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Tt.copy(wt.boundingSphere.center)),Tt.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray(Ut)){const Dt=wt.groups;for(let Xt=0,$t=Dt.length;Xt<$t;Xt++){const zt=Dt[Xt],oe=Ut[zt.materialIndex];oe&&oe.visible&&m.push(P,wt,oe,it,Tt.z,zt)}}else Ut.visible&&m.push(P,wt,Ut,it,Tt.z,null)}}const _t=P.children;for(let wt=0,Ut=_t.length;wt<Ut;wt++)jt(_t[wt],q,it,rt)}function de(P,q,it,rt){const K=P.opaque,_t=P.transmissive,wt=P.transparent;p.setupLightsView(it),St===!0&&xt.setGlobalState(S.clippingPlanes,it),rt&&Ct.viewport(L.copy(rt)),K.length>0&&Rn(K,q,it),_t.length>0&&Rn(_t,q,it),wt.length>0&&Rn(wt,q,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Re(P,q,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new is(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Ir:Yn,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const _t=p.state.transmissionRenderTarget[rt.id],wt=rt.viewport||L;_t.setSize(wt.z*S.transmissionResolutionScale,wt.w*S.transmissionResolutionScale);const Ut=S.getRenderTarget(),Dt=S.getActiveCubeFace(),Xt=S.getActiveMipmapLevel();S.setRenderTarget(_t),S.getClearColor(W),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),Bt&&Nt.render(it);const $t=S.toneMapping;S.toneMapping=Ri;const zt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),St===!0&&xt.setGlobalState(S.clippingPlanes,rt),Rn(P,it,rt),Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t),kt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let pe=0,Ce=q.length;pe<Ce;pe++){const Se=q[pe],xe=Se.object,Gt=Se.geometry,Ee=Se.material,ce=Se.group;if(Ee.side===qe&&xe.layers.test(rt.layers)){const yn=Ee.side;Ee.side=vn,Ee.needsUpdate=!0,on(xe,it,rt,Gt,Ee,ce),Ee.side=yn,Ee.needsUpdate=!0,oe=!0}}oe===!0&&(Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t))}S.setRenderTarget(Ut,Dt,Xt),S.setClearColor(W,k),zt!==void 0&&(rt.viewport=zt),S.toneMapping=$t}function Rn(P,q,it){const rt=q.isScene===!0?q.overrideMaterial:null;for(let K=0,_t=P.length;K<_t;K++){const wt=P[K],Ut=wt.object,Dt=wt.geometry,Xt=wt.group;let $t=wt.material;$t.allowOverride===!0&&rt!==null&&($t=rt),Ut.layers.test(it.layers)&&on(Ut,q,it,Dt,$t,Xt)}}function on(P,q,it,rt,K,_t){P.onBeforeRender(S,q,it,rt,K,_t),P.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(S,q,it,rt,P,_t),K.transparent===!0&&K.side===qe&&K.forceSinglePass===!1?(K.side=vn,K.needsUpdate=!0,S.renderBufferDirect(it,q,rt,K,P,_t),K.side=Di,K.needsUpdate=!0,S.renderBufferDirect(it,q,rt,K,P,_t),K.side=qe):S.renderBufferDirect(it,q,rt,K,P,_t),P.onAfterRender(S,q,it,rt,K,_t)}function an(P,q,it){q.isScene!==!0&&(q=bt);const rt=Mt.get(P),K=p.state.lights,_t=p.state.shadowsArray,wt=K.state.version,Ut=ct.getParameters(P,K.state,_t,q,it),Dt=ct.getProgramCacheKey(Ut);let Xt=rt.programs;rt.environment=P.isMeshStandardMaterial?q.environment:null,rt.fog=q.fog,rt.envMap=(P.isMeshStandardMaterial?_e:fe).get(P.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",tt),Xt=new Map,rt.programs=Xt);let $t=Xt.get(Dt);if($t!==void 0){if(rt.currentProgram===$t&&rt.lightsStateVersion===wt)return eh(P,Ut),$t}else Ut.uniforms=ct.getUniforms(P),P.onBeforeCompile(Ut,S),$t=ct.acquireProgram(Ut,Dt),Xt.set(Dt,$t),rt.uniforms=Ut.uniforms;const zt=rt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(zt.clippingPlanes=xt.uniform),eh(P,Ut),rt.needsLights=yf(P),rt.lightsStateVersion=wt,rt.needsLights&&(zt.ambientLightColor.value=K.state.ambient,zt.lightProbe.value=K.state.probe,zt.directionalLights.value=K.state.directional,zt.directionalLightShadows.value=K.state.directionalShadow,zt.spotLights.value=K.state.spot,zt.spotLightShadows.value=K.state.spotShadow,zt.rectAreaLights.value=K.state.rectArea,zt.ltc_1.value=K.state.rectAreaLTC1,zt.ltc_2.value=K.state.rectAreaLTC2,zt.pointLights.value=K.state.point,zt.pointLightShadows.value=K.state.pointShadow,zt.hemisphereLights.value=K.state.hemi,zt.directionalShadowMap.value=K.state.directionalShadowMap,zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,zt.spotShadowMap.value=K.state.spotShadowMap,zt.spotLightMatrix.value=K.state.spotLightMatrix,zt.spotLightMap.value=K.state.spotLightMap,zt.pointShadowMap.value=K.state.pointShadowMap,zt.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=$t,rt.uniformsList=null,$t}function Zs(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=Co.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function eh(P,q){const it=Mt.get(P);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function vf(P,q,it,rt,K){q.isScene!==!0&&(q=bt),Kt.resetTextureUnits();const _t=q.fog,wt=rt.isMeshStandardMaterial?q.environment:null,Ut=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gs,Dt=(rt.isMeshStandardMaterial?_e:fe).get(rt.envMap||wt),Xt=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,$t=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),zt=!!it.morphAttributes.position,oe=!!it.morphAttributes.normal,pe=!!it.morphAttributes.color;let Ce=Ri;rt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=S.toneMapping);const Se=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,xe=Se!==void 0?Se.length:0,Gt=Mt.get(rt),Ee=p.state.lights;if(St===!0&&(J===!0||P!==E)){const ln=P===E&&rt.id===b;xt.setState(rt,P,ln)}let ce=!1;rt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ee.state.version||Gt.outputColorSpace!==Ut||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==Dt||rt.fog===!0&&Gt.fog!==_t||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==xt.numPlanes||Gt.numIntersection!==xt.numIntersection)||Gt.vertexAlphas!==Xt||Gt.vertexTangents!==$t||Gt.morphTargets!==zt||Gt.morphNormals!==oe||Gt.morphColors!==pe||Gt.toneMapping!==Ce||Gt.morphTargetsCount!==xe)&&(ce=!0):(ce=!0,Gt.__version=rt.version);let yn=Gt.currentProgram;ce===!0&&(yn=an(rt,q,K));let ls=!1,Sn=!1,Js=!1;const Te=yn.getUniforms(),Cn=Gt.uniforms;if(Ct.useProgram(yn.program)&&(ls=!0,Sn=!0,Js=!0),rt.id!==b&&(b=rt.id,Sn=!0),ls||E!==P){Ct.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Te.setValue(F,"projectionMatrix",P.projectionMatrix),Te.setValue(F,"viewMatrix",P.matrixWorldInverse);const dn=Te.map.cameraPosition;dn!==void 0&&dn.setValue(F,ht.setFromMatrixPosition(P.matrixWorld)),It.logarithmicDepthBuffer&&Te.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Te.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Sn=!0,Js=!0)}if(K.isSkinnedMesh){Te.setOptional(F,K,"bindMatrix"),Te.setOptional(F,K,"bindMatrixInverse");const ln=K.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Te.setValue(F,"boneTexture",ln.boneTexture,Kt))}K.isBatchedMesh&&(Te.setOptional(F,K,"batchingTexture"),Te.setValue(F,"batchingTexture",K._matricesTexture,Kt),Te.setOptional(F,K,"batchingIdTexture"),Te.setValue(F,"batchingIdTexture",K._indirectTexture,Kt),Te.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Te.setValue(F,"batchingColorTexture",K._colorsTexture,Kt));const Pn=it.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&gt.update(K,it,yn),(Sn||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,Te.setValue(F,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Cn.envMap.value=Dt,Cn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&q.environment!==null&&(Cn.envMapIntensity.value=q.environmentIntensity),Sn&&(Te.setValue(F,"toneMappingExposure",S.toneMappingExposure),Gt.needsLights&&Mf(Cn,Js),_t&&rt.fog===!0&&dt.refreshFogUniforms(Cn,_t),dt.refreshMaterialUniforms(Cn,rt,z,H,p.state.transmissionRenderTarget[P.id]),Co.upload(F,Zs(Gt),Cn,Kt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Co.upload(F,Zs(Gt),Cn,Kt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Te.setValue(F,"center",K.center),Te.setValue(F,"modelViewMatrix",K.modelViewMatrix),Te.setValue(F,"normalMatrix",K.normalMatrix),Te.setValue(F,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const ln=rt.uniformsGroups;for(let dn=0,ua=ln.length;dn<ua;dn++){const Fi=ln[dn];G.update(Fi,yn),G.bind(Fi,yn)}}return yn}function Mf(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function yf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,q,it){const rt=Mt.get(P);rt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Mt.get(P.texture).__webglTexture=q,Mt.get(P.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:it,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){const it=Mt.get(P);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0};const Sf=F.createFramebuffer();this.setRenderTarget=function(P,q=0,it=0){C=P,_=q,A=it;let rt=!0,K=null,_t=!1,wt=!1;if(P){const Dt=Mt.get(P);if(Dt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(Dt.__webglFramebuffer===void 0)Kt.setupRenderTarget(P);else if(Dt.__hasExternalTextures)Kt.rebindTextures(P,Mt.get(P.texture).__webglTexture,Mt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const zt=P.depthTexture;if(Dt.__boundDepthTexture!==zt){if(zt!==null&&Mt.has(zt)&&(P.width!==zt.image.width||P.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(P)}}const Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(wt=!0);const $t=Mt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($t[q])?K=$t[q][it]:K=$t[q],_t=!0):P.samples>0&&Kt.useMultisampledRTT(P)===!1?K=Mt.get(P).__webglMultisampledFramebuffer:Array.isArray($t)?K=$t[it]:K=$t,L.copy(P.viewport),U.copy(P.scissor),O=P.scissorTest}else L.copy(st).multiplyScalar(z).floor(),U.copy(ft).multiplyScalar(z).floor(),O=pt;if(it!==0&&(K=Sf),Ct.bindFramebuffer(F.FRAMEBUFFER,K)&&rt&&Ct.drawBuffers(P,K),Ct.viewport(L),Ct.scissor(U),Ct.setScissorTest(O),_t){const Dt=Mt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,it)}else if(wt){const Dt=q;for(let Xt=0;Xt<P.textures.length;Xt++){const $t=Mt.get(P.textures[Xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Xt,$t.__webglTexture,it,Dt)}}else if(P!==null&&it!==0){const Dt=Mt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,it)}b=-1},this.readRenderTargetPixels=function(P,q,it,rt,K,_t,wt,Ut=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Ct.bindFramebuffer(F.FRAMEBUFFER,Dt);try{const Xt=P.textures[Ut],$t=Xt.format,zt=Xt.type;if(!It.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-rt&&it>=0&&it<=P.height-K&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ut),F.readPixels(q,it,rt,K,Ft.convert($t),Ft.convert(zt),_t))}finally{const Xt=C!==null?Mt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,q,it,rt,K,_t,wt,Ut=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt)if(q>=0&&q<=P.width-rt&&it>=0&&it<=P.height-K){Ct.bindFramebuffer(F.FRAMEBUFFER,Dt);const Xt=P.textures[Ut],$t=Xt.format,zt=Xt.type;if(!It.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,oe),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ut),F.readPixels(q,it,rt,K,Ft.convert($t),Ft.convert(zt),0);const pe=C!==null?Mt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,pe);const Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Im(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,oe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.deleteBuffer(oe),F.deleteSync(Ce),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,it=0){const rt=Math.pow(2,-it),K=Math.floor(P.image.width*rt),_t=Math.floor(P.image.height*rt),wt=q!==null?q.x:0,Ut=q!==null?q.y:0;Kt.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,wt,Ut,K,_t),Ct.unbindTexture()};const bf=F.createFramebuffer(),Ef=F.createFramebuffer();this.copyTextureToTexture=function(P,q,it=null,rt=null,K=0,_t=null){_t===null&&(K!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=K,K=0):_t=0);let wt,Ut,Dt,Xt,$t,zt,oe,pe,Ce;const Se=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(it!==null)wt=it.max.x-it.min.x,Ut=it.max.y-it.min.y,Dt=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,$t=it.min.y,zt=it.isBox3?it.min.z:0;else{const Pn=Math.pow(2,-K);wt=Math.floor(Se.width*Pn),Ut=Math.floor(Se.height*Pn),P.isDataArrayTexture?Dt=Se.depth:P.isData3DTexture?Dt=Math.floor(Se.depth*Pn):Dt=1,Xt=0,$t=0,zt=0}rt!==null?(oe=rt.x,pe=rt.y,Ce=rt.z):(oe=0,pe=0,Ce=0);const xe=Ft.convert(q.format),Gt=Ft.convert(q.type);let Ee;q.isData3DTexture?(Kt.setTexture3D(q,0),Ee=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Kt.setTexture2DArray(q,0),Ee=F.TEXTURE_2D_ARRAY):(Kt.setTexture2D(q,0),Ee=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);const ce=F.getParameter(F.UNPACK_ROW_LENGTH),yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ls=F.getParameter(F.UNPACK_SKIP_PIXELS),Sn=F.getParameter(F.UNPACK_SKIP_ROWS),Js=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Xt),F.pixelStorei(F.UNPACK_SKIP_ROWS,$t),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);const Te=P.isDataArrayTexture||P.isData3DTexture,Cn=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){const Pn=Mt.get(P),ln=Mt.get(q),dn=Mt.get(Pn.__renderTarget),ua=Mt.get(ln.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let Fi=0;Fi<Dt;Fi++)Te&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,K,zt+Fi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mt.get(q).__webglTexture,_t,Ce+Fi)),F.blitFramebuffer(Xt,$t,wt,Ut,oe,pe,wt,Ut,F.DEPTH_BUFFER_BIT,F.NEAREST);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||Mt.has(P)){const Pn=Mt.get(P),ln=Mt.get(q);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,bf),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ef);for(let dn=0;dn<Dt;dn++)Te?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pn.__webglTexture,K,zt+dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pn.__webglTexture,K),Cn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ln.__webglTexture,_t,Ce+dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ln.__webglTexture,_t),K!==0?F.blitFramebuffer(Xt,$t,wt,Ut,oe,pe,wt,Ut,F.COLOR_BUFFER_BIT,F.NEAREST):Cn?F.copyTexSubImage3D(Ee,_t,oe,pe,Ce+dn,Xt,$t,wt,Ut):F.copyTexSubImage2D(Ee,_t,oe,pe,Xt,$t,wt,Ut);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Cn?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Ee,_t,oe,pe,Ce,wt,Ut,Dt,xe,Gt,Se.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,_t,oe,pe,Ce,wt,Ut,Dt,xe,Se.data):F.texSubImage3D(Ee,_t,oe,pe,Ce,wt,Ut,Dt,xe,Gt,Se):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,oe,pe,wt,Ut,xe,Gt,Se.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,oe,pe,Se.width,Se.height,xe,Se.data):F.texSubImage2D(F.TEXTURE_2D,_t,oe,pe,wt,Ut,xe,Gt,Se);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ls),F.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Js),_t===0&&q.generateMipmaps&&F.generateMipmap(Ee),Ct.unbindTexture()},this.initRenderTarget=function(P){Mt.get(P).__webglFramebuffer===void 0&&Kt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Kt.setTextureCube(P,0):P.isData3DTexture?Kt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Kt.setTexture2DArray(P,0):Kt.setTexture2D(P,0),Ct.unbindTexture()},this.resetState=function(){_=0,A=0,C=null,Ct.reset(),T.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const xu={type:"change"},Vc={type:"start"},Fd={type:"end"},xo=new Nr,vu=new Mi,ev=Math.cos(70*Go.DEG2RAD),Be=new X,fn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ja=1e-6;class Od extends xg{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ps.ROTATE,MIDDLE:Ps.DOLLY,RIGHT:Ps.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Li,this._lastTargetPosition=new X,this._quat=new Li().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xh,this._sphericalDelta=new Xh,this._scale=1,this._panOffset=new X,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new X,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iv.bind(this),this._onPointerDown=nv.bind(this),this._onPointerUp=sv.bind(this),this._onContextMenu=uv.bind(this),this._onMouseWheel=av.bind(this),this._onKeyDown=lv.bind(this),this._onTouchStart=cv.bind(this),this._onTouchMove=hv.bind(this),this._onMouseDown=rv.bind(this),this._onMouseMove=ov.bind(this),this._interceptControlDown=dv.bind(this),this._interceptControlUp=fv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xu),this.update(),this.state=ge.NONE}update(t=null){const e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=fn:i>Math.PI&&(i-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Be.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(xo.origin.copy(this.object.position),xo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xo.direction))<ev?this.object.lookAt(this.target):(vu.setFromNormalAndCoplanarPoint(this.object.up,this.target),xo.intersectPlane(vu,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ja||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ja||this._lastTargetPosition.distanceToSquared(this.target)>Ja?(this.dispatchEvent(xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fn/60*this.autoRotateSpeed*t:fn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function nv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function iv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function sv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fd),this.state=ge.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case Ps.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case Ps.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Vc)}function ov(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function av(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(Vc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Fd))}function lv(n){this.enabled!==!1&&this._handleKeyDown(n)}function cv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case As.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case As.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case As.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Vc)}function hv(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function uv(n){this.enabled!==!1&&n.preventDefault()}function dv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pv(n,t){const e=new Nd({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),n.append(e.domElement);const i=new Zl,s=new wr(-2,2,1.5,-1.5,.01,50),r=new Od(s,e.domElement);s.position.set(.5,1.65,8),r.enablePan=!1,r.minPolarAngle=.72,r.maxPolarAngle=1.81,r.minAzimuthAngle=-.84,r.maxAzimuthAngle=.84,r.minZoom=.84,r.maxZoom=2.2,r.update(),r.saveState();const a=()=>e.render(i,s);r.addEventListener("change",a);const o=new ResizeObserver(()=>{const v=n.clientWidth,S=n.clientHeight;if(!v||!S)return;const w=Math.max(3.03/v,2.75/S)/2;Object.assign(s,{left:-w*v,right:w*v,top:w*S,bottom:-w*S}),s.updateProjectionMatrix(),e.setSize(v,S),a()});o.observe(n),i.add(new Ql(16775669,12820380,1.36));for(const[v,S,w,_]of[[-3,5,4,2.3],[4,2,3,.8],[1,4,-3,1.75]]){const A=new tc(16775406,_);A.position.set(v,S,w),i.add(A)}const l=new Wa({color:16775398,roughness:.33,clearcoat:.44,clearcoatRoughness:.18,side:qe}),c=new Is({color:15254160,roughness:.54,side:qe}),h=new ws;i.add(h);const u=new Wa({color:16777215,vertexColors:!0,clearcoat:.26,clearcoatRoughness:.32,roughness:.57,side:qe}),f=new Wa({color:11534360,clearcoat:.78,roughness:.21}),d=new ia(.053,20,14),g=new Is({color:5302233,metalness:.18,roughness:.4}),x=new Bc(.062,.122,24),m=new Or(1,1,192,56);m.setAttribute("color",new tn(new Float32Array(m.attributes.position.count*3),3));const p=new Ie(m,u);i.add(p);function y(v,S,w,_){h.clear();const A=v.tooth,C=t.toothShape(A),b=2.03*C.w,E=[10767189,13923708,15570577,15769758,13002092].map(N=>new Zt(N)),L=S?[...Jt(v,1)].reverse():Jt(v,0),U=L.map(N=>N.pd==null?0:Go.clamp((N.al-N.pd)*.09,-.35,1.08)),O=S?1:-1;for(let N=-1;N<=1;N++){const H=new Ie(C.crown,l);H.rotation.x=-Math.PI/2,H.scale.y=O,H.position.set(N*b,-.024*Math.abs(N),-.075*Math.abs(N));const z=new Ie(C.root,c);H.add(z),h.add(H)}const W=N=>N*N*(3-2*N);function k(N,H){const z=Math.round(N/b),nt=(N/b-z)*2,ot=Math.abs(nt),st=W(Math.min(1,ot/.65)),ft=z===0?Go.lerp(U[1],U[nt<0?0:2],st)*(1-W(Math.max(0,(ot-.65)/.35))):0,pt=-.065+.25*Math.pow(ot,2.4)-ft,mt=C.h*(.83-.39*ot**4)-.045*Math.abs(z)-.072*ft,St=Math.sin(Math.min(1,H/.22)*Math.PI),J=W(Math.max(0,(H-.12)/.88)),Y=pt+.06*St-(1.86+pt)*J,ht=mt+(.22+.2*ot**4)*(1-Math.exp(-H*15))+.064*St+.105*Math.sin(J*3.4)-.36*J*J;return[N,Y,ht]}for(let N=0;N<=56;N++)for(let H=0;H<=192;H++){const z=(H/192-.5)*3.7*b,nt=N/56,ot=N*193+H,st=k(z,nt),ft=Math.min(3.999,nt<.12?nt/.12*3:3+(nt-.12)/.88),pt=E[Math.floor(ft)].clone().lerp(E[Math.floor(ft)+1],ft%1);pt.multiplyScalar(1+.022*Math.sin(73*H+21*N)),m.attributes.position.setXYZ(ot,...st),m.attributes.color.setXYZ(ot,pt.r,pt.g,pt.b)}m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),u.transparent=_,u.opacity=_?.36:1,u.depthWrite=!_,u.needsUpdate=!0,L.forEach((N,H)=>{const z=(H-1)*.65*C.w,[,nt,ot]=k(z,.07);if(N.bop){const st=new Ie(d,f);st.position.set(z,nt+.01,ot+.03),st.scale.set(.9,1.25,.8),h.add(st)}if(H===(S?2-w:w)){const st=new Ie(x,g);st.rotation.z=Math.PI,st.position.set(z,nt+.205,Math.max(ot+.07,C.h+.06)),h.add(st)}}),a()}return{set:y,reset:()=>r.reset(),dispose(){o.disconnect(),r.dispose();for(const v of[m,d,x,u,g,f,l,c])v.dispose();e.dispose(),e.domElement.remove()}}}const ve=n=>document.getElementById(n);function mv(){const n=[1,2,3,4].map(Dr);for(const[t,e]of[[16,[[4,5],[6,9,!0],[5,7],[3,4],[4,5],[3,4]]],[15,[[3,3],[2,2],[3,4],[3,3],[2,3],[3,3]]],[46,[[5,6],[4,5],[6,7,!0],[3,3],[3,4],[3,4]]]]){const i=n[Math.floor(t/10)-1].teeth[t%10-1];e.forEach(([s,r,a=!1],o)=>Object.assign(Jt(i,+(o>=3))[o%3],{pd:s,al:r,bop:a}))}return n}function Bd(n,t,e=!1){const s=Gu(n).flatMap(m=>m.teeth).filter(m=>!m.is_missing).filter(m=>Object.values(m.measurements).flat().some(p=>p.pd!=null&&p.al!=null));if(!s.length)return;const r=ve("patient");let a,o,l,c=!1,h,u;const f=s.reduce((m,p)=>m+Object.values(p.measurements).flat().filter(y=>y.pd!=null).length,0);r.innerHTML=`<div class="phead"><div><small>${e?"模擬案例 · 不寫入紀錄":"已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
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
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`,r.showModal(),ve("returnChart").onclick=()=>r.close(),r.onclose=()=>{u?.cancel(),h?.dispose(),r.replaceChildren()};try{t.toothShape&&(h=pv(ve("pScene"),t))}catch{}let d=!h;ve("natural").disabled=!h;function g(){u?.cancel(),ve("natural").setAttribute("aria-pressed",!d),ve("cut").setAttribute("aria-pressed",d),ve("pScene").hidden=ve("transparent").hidden=ve("straight").hidden=d,ve("pSlice").hidden=ve("playProbe").hidden=!d,ve("gesture").textContent=d?"探針由牙齦緣到探診底":"拖曳旋轉 · 雙指縮放",d?ve("pSlice").innerHTML=Rp(Jt(a,o)[l]):h.set(a,o,l,c)}ve("playProbe").onclick=()=>{u?.cancel();const m=ve("probeMove");m&&(u=m.animate([{transform:"translateY(-"+m.dataset.distance+"px)"},{transform:"translateY(0)"}],{duration:2e3,easing:"ease-in-out",fill:"forwards"}))},ve("natural").onclick=()=>{d=!1,g()},ve("cut").onclick=()=>{d=!0,g()},ve("transparent").onclick=()=>{c=!c,ve("transparent").textContent=c?"顯示牙齦":"透視牙根",g()},ve("straight").onclick=()=>h.reset();function x(){const m=Jt(a,o)[l],p=m.al-m.pd,{quadrant:y}=a;ve("pSites").innerHTML="<div><small>PD / AL</small>"+ci(y,0).map(v=>"<small>"+In(0,v)+"</small>").join("")+"</div>"+[0,1].map(v=>"<div><b>"+he(v)+"</b>"+ci(y,v).map(S=>{const w=Jt(a,v)[S];return'<button data-pick="'+v+S+'" aria-pressed="'+(v===o&&l===S)+'" '+(w.pd==null||w.al==null?"disabled":"")+">"+(w.pd==null?"–":w.pd+" / "+(w.al??"–"))+"</button>"}).join("")+"</div>").join(""),ve("pSites").querySelectorAll("button").forEach(v=>v.onclick=()=>{[o,l]=[...v.dataset.pick].map(Number),x()}),ve("pReading").innerHTML=`<h3>${a.tooth} 號牙 · ${he(o)}${In(o,l)}</h3>
 <div><span>探診深度 PD</span><strong>${m.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${m.al} mm</strong></div>
 <div><span>探診出血</span><strong>${m.bop==null?"未記錄":m.bop?"有":"無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${m.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${p===0?"估計齦緣與交界齊平。":"估計齦緣朝牙"+(p>0?"根":"冠")+"方向 "+Math.abs(p)+" mm。"}</p>`,g()}ve("pTooth").onchange=()=>{a=s.find(y=>y.tooth===+ve("pTooth").value);const m=[...Jt(a,0),...Jt(a,1)],p=m.reduce((y,v,S)=>v.pd!=null&&v.al!=null&&(y<0||v.pd>m[y].pd)?S:y,-1);o=+(p>=3),l=p%3,x()},e&&(ve("pTooth").value="16"),ve("pTooth").onchange()}const gv=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],_v=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],kd=(n,t,e)=>n==null?"#a9c4d4":n>=e?"#ff855f":n>=t?"#ffce65":"#48e8cb";function Mu(n,t,e,i,s,r,a,o){const l=n.tooth,c=l%10,h=l<30,u=l<20||l>40,f=c>=6,d=c===4&&h,g=[0,h?18:14,15,17,17,17,21,20,19][c],x=[0,55,56,67,54,55,56,52,46][c],m=f?h?[[0,-2,1,11],[-7,-15,.93,8],[7,15,.85,7]]:[[-7,-14,.98,9],[7,14,.92,8]]:d?[[-3,-8,1,9],[3,8,.89,8]]:[[0,3,1,12]],y="M-14 0 C-16 7 -22 14 -20 24 "+(f?"Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24":c===3?"Q-6 34 0 37 Q5 36 20 24":c<3?"Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24":"Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24")+" C22 14 16 7 14 0 Q0 -5 -14 0Z",v=n.is_missing?"×":o?mr(n).join("/"):"";let S="";if(i==="layers"&&s.bone&&(S+='<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>'),i!=="layers"||s.roots)for(const[A,C,b,E]of m){const L=-x*b,U=C<0?4:1,O=`M${A-E} 1 C${A-E} -20 ${C-E*.42} ${L+13} ${C+U-1.6} ${L+1.3} Q${C+U} ${L-2} ${C+U+1.6} ${L+1.3} C${C+E*.68} ${L+17} ${A+E} -20 ${A+E} 1Z`;S+='<path class="radix" d="'+O+'"/><path class="canal" d="M'+A+" 5 Q"+C+" -29 "+(C+U)+" "+(L+7)+'"/>'}(i!=="layers"||s.crowns)&&(S+='<path class="enamel" d="'+y+'"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>'),i==="layers"&&s.gums&&(S+='<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>');const w=[...n.measurements.buccal,...n.measurements.lingual];let _="";return!n.is_missing&&(i!=="layers"||s.findings)&&w.forEach((A,C)=>{if(A[e]==null&&!A.bop)return;const b=(C<3?C-1:4-C)*12;_+='<circle cx="'+b+'" cy="'+(C<3?17:4)+'" r="4.4" fill="'+kd(A[e],r,a)+'" stroke="'+(A.bop?"#ff435d":"#0c2233")+'" stroke-width="'+(A.bop?3:1)+'"/>'}),`<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${t?"hot":""} ${n.is_missing?"absent":""}" style="transform:scaleY(${h?1:-1})"><g transform="scale(${(u?-1:1)*g/20} 1)">${S}${_}</g>${v?'<text y="-14" transform="scale(1 '+(h?1:-1)+')" text-anchor="middle" font-size="'+(n.is_missing?35:13)+'" fill="#ffc6a5">'+v+"</text>":""}</svg>`}const xv=n=>n.is_missing||!mr(n).length?"":'<em class="toothSigns">'+mr(n).join("<br>")+"</em>";function vv(n,t){return n.addEventListener("click",e=>{const i=e.target.closest("[data-fdi]");i&&t(+i.dataset.fdi)}),function(i,s,r,a,o,l,c,h,u=4,f=6){const d=w=>i[Math.floor(w/10)-1].teeth[w%10-1],g=a?.n??r?.t.tooth??i[s-1].h.at(-1)?.n??s*10+1,x=a?.j??r?.j??i[s-1].h.at(-1)?.j??0,m=d(g),p=l==="dots"?"dots":l;n.dataset.kind=p;function y(w){return'<div class="panRow">'+w.map(_=>`<button class="panTooth ${g===_?"picked":""}" data-fdi="${_}" aria-label="${_} 號牙${d(_).is_missing?"，缺牙":""}">${Mu(d(_),g===_,o,l,c,u,f)}<span>${_}</span>${xv(d(_))}</button>`).join("")+"</div>"}const v=Math.floor(g/10),S=[m.measurements.buccal,m.measurements.lingual].map((w,_)=>'<div class="siteRow '+(x===_?"onSide":"")+'"><b>'+he(_)[0]+"</b>"+ci(v,_).map(A=>[w[A],A]).map(([A,C])=>`<span class="${A.bop?"bleeding":""} ${r&&!r.wait&&r.t.tooth===g&&r.j===_&&r.p===C?"nextSite":""}" style="color:${kd(A[o],u,f)}">${A.pd==null?"–":A.pd+" / "+(A.al??"–")}</span>`).join("")+"</div>").join("");n.innerHTML=`<div class="panHeader"><b>全口展開</b><span>${h?"2D 備用視圖 · ":""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${y(gv)}${y(_v)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${g}" aria-label="放大牙位 ${g}">${Mu(m,!0,o,l,c,u,f,!0)}</button><div class="readings"><div><b>${g} 號牙　${he(x)}</b><small>${m.is_missing?"缺牙":"PD / AL · mm"}</small></div><div class="siteRow"><i></i>${ci(v,0).map(w=>"<small>"+In(0,w)+"</small>").join("")}</div>${S}</div></div>`}}const zd=document.getElementById("replays");let gn,Si=[];function Mv(n,t=!1){if(!window.MediaRecorder){t&&n.getTracks().forEach(e=>e.stop());return}try{const e=new MediaRecorder(n),i=[],s={stream:n,owned:t,recorder:e,marks:new Map,start:performance.now(),end:0};e.ondataavailable=r=>{r.data.size&&i.push(r.data)},e.onstop=()=>{if(!Si.includes(s)||!i.length)return;const r=s.url=URL.createObjectURL(new Blob(i,{type:e.mimeType})),a=s.audio=document.createElement("audio");a.src=r,a.controls=!0,a.preload="metadata";const o=document.createElement("div"),l=document.createElement("small");l.textContent="錄音 "+(Si.indexOf(s)+1)+" · 點上方牙位可定位約略片段";const c=document.createElement("button");c.textContent="刪除",c.onclick=()=>{Hd(s),Si=Si.filter(h=>h!==s),o.remove()},o.append(l,c,a),zd.append(o)},e.start(),Si.push(s),gn=s}catch{t&&n.getTracks().forEach(e=>e.stop())}}function yv(n){if(!gn)return;let t=(performance.now()-gn.start)/1e3;for(const e of n)gn.marks.has(e)||gn.marks.set(e,{start:gn.end,end:t}),gn.marks.get(e).end=t;gn.end=t}function Gc(){gn&&(gn.recorder.state!=="inactive"&&gn.recorder.stop(),gn.owned&&gn.stream.getTracks().forEach(n=>n.stop()),gn=null)}function Hd(n){n.audio?.pause(),n.url&&URL.revokeObjectURL(n.url)}function Sv(){Gc(),Si.forEach(Hd),Si=[],zd.replaceChildren()}function bv(n){const t=Si.findLast(r=>r.audio&&r.marks.has(n));if(!t)return;const{start:e,end:i}=t.marks.get(n),s=document.createElement("audio");return s.src=t.url,s.controls=!0,s.preload="metadata",s.onloadedmetadata=()=>{s.currentTime=Math.max(0,e-1.5)},s.ontimeupdate=()=>{s.currentTime>i+.6&&!s.paused&&s.pause()},s}const pn=(n,t,e,i="")=>{const s=Object.assign(document.createElement(t),{textContent:e,className:i});return n.append(s),s},Ev=n=>Math.floor(n/10),Tv=({n,j:t,p:e})=>n+" "+he(t)+In(t,e),yu=n=>n.map(t=>Tv(t.depth)+" "+[...String(t.n)].join("/")).join("、");function Av(n,t){const{asks:e}=n,[i]=e,{items:s}=i,r=(i.no?"未":"")+(i.what??"出血"),a=e.flatMap(h=>h.items),o=[],l=document.createElement("section");if(l.className="ask",i.choices){pn(l,"b",i.note),i.at?pn(l,"small","停在 "+i.at.n+" "+he(i.at.j)):i.label&&pn(l,"small","聽到的是「"+i.label+"」");for(const{label:h,text:u}of i.choices)pn(l,"button",h).onclick=()=>t(u);return l}const c=h=>{const{n:u,depth:f}=s[h],d=h===s.length-1,g=s.slice(0,h).map(y=>y.n);l.replaceChildren(),pn(l,"b",d&&!f?u+" 號牙哪裡"+r+"？":d?"「"+i.label+"」的 "+u+" 是深度，還是 "+u+" 號牙？":"前面的 "+u+" 是深度，還是 "+u+" 號牙？"),d&&e.length>1&&pn(l,"small","共 "+e.length+" 處要確認，先看第一處。"),g.length&&pn(l,"small",(f?u+" 選牙號的話，":"")+"會接著問前面的 "+g.join("、")+"。"),f&&(pn(l,"button",(h?"都是深度，記成 ":"深度，記成 ")+yu(s.slice(0,h+1))).onclick=()=>t(ga(n,[i],o)),d&&e.length>1&&e.every(y=>y.items.length)&&a.every(y=>y.depth)&&(pn(l,"button","全部 "+e.length+" 處都是深度").onclick=()=>t(ga(n,e)),pn(l,"small",yu(a)))),pn(l,"span",u+" 號牙，請點選"+r+"的位點，可複選");const x=new Set,m=pn(l,"div","","askSites");for(const y of[0,1])for(const v of ci(Ev(u),y)){const S=he(y)+In(y,v),w=pn(m,"button",S);w.setAttribute("aria-pressed",!1),w.onclick=()=>{x.delete(S)||x.add(S),w.setAttribute("aria-pressed",x.has(S)),p.disabled=!x.size}}const p=pn(l,"button","記為 "+u+" 號牙"+r);p.disabled=!0,p.onclick=()=>{o[h]=[...x],h?c(h-1):t(ga(n,[i],o))}};return c(s.length-1),l}const wv={fewWords:!0,available:()=>!0,ready:vp,load:sd,async start(n){let t=!1;const e=await Mp(n.text,i=>t?n.ended(i):n.broken(i),n.capture);return{stop(){t=!0,e.stop()},mark:e.mark}}},Su={"not-allowed":"麥克風沒有開放使用，請到瀏覽器設定允許","service-not-allowed":"這個瀏覽器不允許使用語音辨識","audio-capture":"找不到麥克風","language-not-supported":"這個瀏覽器不支援中文語音",network:"網路斷線，瀏覽器語音無法使用"},bu=()=>globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,Rv={fewWords:!1,available:()=>!!bu(),ready:()=>!0,load:async()=>{},async start(n,{quiet:t=15e3,retry:e=150,limit:i=3,closing:s=4e3}={}){const r=/Android/i.test(globalThis.navigator?.userAgent||"");let a="",o="",l=!1,c=!1,h=!1,u=!1,f=0,d,g;const x=()=>[a,o].filter(Boolean).join(" ");function m(w){h||(h=!0,clearTimeout(g),w())}function p(w){clearTimeout(g),g=setTimeout(()=>{try{w.abort?.()}catch{}v(w,"")},t)}function y(){u&&(u=!1,n.resumed?.())}function v(w,_){if(h||w!==d)return;d=null,clearTimeout(g);const A=!!o.trim();a=x(),o="";const C=l;if(l=!1,c)return m(()=>n.ended(C?"保留未定稿語音，請逐點核對":void 0));if(Su[_])return m(()=>n.broken(Su[_]));if(f=A?0:f+1,f>=i)return m(()=>n.broken("一段時間沒有聽到聲音，已停止聆聽"));u=!0,n.paused?.(r&&A),g=setTimeout(()=>{try{S()}catch{m(()=>n.broken("瀏覽器語音無法重新啟動"))}},e)}function S(){const w=d=new(bu());let _="";w.lang="zh-TW",w.continuous=!r,w.interimResults=!0,w.onstart=()=>w===d&&y(),w.onresult=A=>{if(h||w!==d)return;y(),c||p(w);const C=Array.from(A.results).filter(E=>E[0].transcript.trim()),b=r?C.slice(-1):C;o=b.map(E=>E[0].transcript).join(" "),l=b.some(E=>!E.isFinal),n.text(x(),[])},w.onerror=A=>_=A.error,w.onend=()=>v(w,_),p(w),w.start()}try{S()}catch(w){throw h=!0,clearTimeout(g),w}return n.capture&&globalThis.navigator?.mediaDevices?.getUserMedia({audio:!0}).then(w=>{h?w.getTracks().forEach(_=>_.stop()):n.capture(w,!0)}).catch(()=>{}),{stop(){if(c||h)return;c=!0;const w=d;if(!w)return m(()=>n.ended());clearTimeout(g),g=setTimeout(()=>v(w,""),s),w.stop()}}}},Br={web:Rv,local:wv},Wc={ready:{name:"開始聽了",notes:[[660,0,.08],[990,.1,.12]]},inner:{name:"開始聽了，從內側開始",notes:[[880,0,.06],[880,.1,.06],[1320,.2,.14]]},face:{name:"收到一面（三組）",notes:[[1320,0,.07]]},count:{name:"數量不對，或有地方要核對",notes:[[520,0,.16],[520,.22,.24]]},wait:{name:"一面還沒報完，正在等",volume:.12,notes:[[1100,0,.06],[880,.12,.1]]},partway:{name:"停止，這一側還有牙沒報",notes:[[740,0,.32]]},end:{name:"停止，這一側報完了",notes:[[990,0,.08],[660,.1,.12]]},saved:{name:"已寫入",notes:[[660,0,.08],[830,.1,.08],[1100,.2,.16]]},lost:{name:"語音自己停了一下，正在接回",notes:[[440,0,.14]],always:!0},alarm:{name:"語音中斷，後面的數字沒有收到",notes:[0,.3,.6,1.1,1.4,1.7].map((n,t)=>[t%2?620:930,n,.24]),always:!0}},Cv=.3,Pv=n=>Math.max(...Wc[n].notes.map(([,t,e])=>t+e));let bi,Eu=0,ra=!1;try{ra=localStorage.getItem("perio.sound")==="off"}catch{}const Vd=()=>ra;function Dv(n){ra=n;try{localStorage.setItem("perio.sound",n?"off":"on")}catch{}}function kr(){try{bi??=new AudioContext,bi.state!=="running"&&bi.resume().catch(()=>{})}catch{}}function ke(n,t=1,e=!1){const{notes:i,always:s,volume:r=Cv}=Wc[n];if(ra&&!s&&!e||(kr(),!bi))return!1;try{for(let a=0;a<t;a++){const o=Math.max(bi.currentTime+.01,Eu);for(const[l,c,h]of i){const u=bi.createOscillator(),f=bi.createGain();u.frequency.value=l,f.gain.setValueAtTime(0,o+c),f.gain.linearRampToValueAtTime(r,o+c+.008),f.gain.setValueAtTime(r,o+c+h-.02),f.gain.linearRampToValueAtTime(0,o+c+h),u.connect(f).connect(bi.destination),u.start(o+c),u.stop(o+c+h)}Eu=o+Pv(n)+.07}return!0}catch{return!1}}const Lv=n=>n.n+"-"+n.j,Gd=n=>n?n.spans.filter(t=>t.done).map(Lv):[],Wd=({at:n,label:t})=>(n?"停在 "+n.n+" "+he(n.j)+"，":"")+"「"+t+"」";function jd(n){if(!n)return null;if(n.asks?.length){const a=Wd(n.asks[0]),o=ar(n.maybeTooth);return{kind:n.asks[0].partial?"short":n.asks[0].open?"unsaid":"ask",id:"ask-"+a+"-"+(n.asks[0].since??0),text:a+"待確認"+(o&&"。"+o)}}const t=te(n.s),e=n.tail||"",i=ss(n.s)==="pd",s=i?" 個數字":" 組";if((!t||t.wait)&&(i?/^[0-9①-⑩⑴-⑽]/:/^[0-9①-⑩]{2}/).test(e)&&!/^[₀-₉]/.test(n.marked.slice(-e.length)))return{kind:xn(n.s).some(a=>String(a.tooth)===e)?"unsaid":"extra",id:"extra-"+n.s.h.length,text:(t?he(t.j):"本象限")+"已經滿了，又多收到數字。"+ar(n.maybeTooth)};if(n.early?.length)return{kind:"ask",id:"early-"+n.early[0],text:n.early[0]+"還沒有數字，前面可能漏報"};const r=/^[0-9①-⑩]$/.test(e);return!r&&(!t||t.wait||t.left===3)?null:{kind:r?"odd":"short",id:r?"odd-"+n.s.h.length:"short-"+t.t.tooth+"-"+t.j,text:!t||t.wait?"多一個數字":t.t.tooth+(t.j?" 內側":" 外側")+"還差 "+t.left+s+(r?"，還有一個數字沒有成對":"")}}const Po={ask:0,extra:0,unsaid:1500,odd:4e3,short:6e3};function Iv(n,t){const e=jd(n);return e&&t>=Po[e.kind]?{...e,tone:e.kind==="short"?"wait":"count"}:null}const Uv=n=>n?"inner":"ready",Xd=({said:n,draft:t,doubt:e})=>!n||!t||e?"count":_c(t.s)?"end":"partway",$d=(n,t)=>n.length===1?[]:[1,2,3].map(e=>(t-1+e)%4+1),oa=(n,t)=>$d(n,t).find(e=>te(n[e-1]))??null,Nv=(n,t,{picked:e,fewWords:i}={})=>te(n[t-1]??n[0])||e===t&&!i?t:oa(n,t)??t,aa=n=>xn(n).flatMap(hi).filter(t=>t.pd!=null&&t.bop==null),Fv=(n,t)=>$d(n,t).find(e=>aa(n[e-1]).length)??null;function Ov(n){const t=aa(n);for(const e of t)e.bop=!1;return t.length}const Rr=n=>!!te(n)&&_c(n),Bv=(n,t,e)=>t.trim()?!!e&&Rr(e.s):Rr(n),kv=n=>n.filter(t=>t.unchecked),zv=n=>n.teeth.every(t=>!t.is_missing&&!t.is_implant&&!xc(t)),Hv=n=>n.spans.some(({n:t,j:e,p:i})=>Ni(Pi(Fe(n.s,t),e),i));function Vv({recording:n,typed:t,state:e,draft:i,live:s,doubt:r,fewWords:a,more:o}){return n?"stop":t.trim()?i?te(i.s)?"start":r||i.aside.length||i.maybeTooth.length||Hv(i)?"look":"confirm":s&&!s.asks?.length&&/^[0-9]$/.test(s.tail)?"start":"look":a&&!te(e)&&!o?"full":"start"}const Gv={code:"Space",key:" "},Wv={code:"",key:"Enter"},qd=n=>!n.ctrlKey&&!n.altKey&&!n.metaKey&&!["Tab","Escape","Shift","Control","Alt","Meta","Unidentified","Process","Dead"].includes(n.key)&&!!(n.key||n.code),Cr=(n,t)=>qd(t)&&(n.code&&t.code?n.code===t.code:n.key.toLowerCase()===(t.key||"").toLowerCase()),Do=({key:n,code:t})=>n===" "?"空白鍵":{Enter:"Enter",PageDown:"Page Down",PageUp:"Page Up",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[n]||(n?.length===1?n.toUpperCase():n||t);const Yd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Kd=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Kd(s);i.appendChild(r)}),i},jv=(n,t={})=>{const i={...Yd,...t};return Kd(["svg",i,n])};const Xv=(...n)=>{const t=new Set;for(const e of n)if(typeof e=="string")for(const i of e.split(/\s+/))i&&t.add(i);return[...t].join(" ")};const $v=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1};const qv=n=>{let t="",e=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){e=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=e?i.toUpperCase():i,e=!1}return t};const Yv=n=>{const t=qv(n);return t.charAt(0).toUpperCase()+t.slice(1)};const Kv=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Tu=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],Au=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=Yv(s),a=e[r];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const o=Kv(n),l=$v(o)?{}:{"aria-hidden":"true"},c={...Yd,"data-lucide":s,...l,...i,...o},h=Tu(o),u=Tu(i),f=Xv("lucide",`lucide-${s}`,...h,...u);f&&Object.assign(c,{class:f});const d=jv(a,c);return n.parentNode?.replaceChild(d,n)};const Zv=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const Jv=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];const Qv=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const tM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const eM=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];const nM=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const iM=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];const sM=[["path",{d:"M5 12h14"}]];const rM=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const oM=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const aM=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const lM=[["path",{d:"M3 9h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const cM=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Zd=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document,inTemplates:s}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach(a=>Au(a,{nameAttr:t,icons:n,attrs:e})),s&&Array.from(i.querySelectorAll("template")).forEach(o=>Zd({icons:n,nameAttr:t,attrs:e,root:o.content,inTemplates:s})),t==="data-lucide"){const a=i.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>Au(o,{nameAttr:"icon-name",icons:n,attrs:e})))}},Qa=new WeakMap;function tl(n){if(Qa.has(n))return Qa.get(n);const t=n.attributes.position,e=n.attributes.normal,i=n.index,s=[],r=[],a=new Map,o=i?i.count:t.count,l=[new X,new X,new X],c=l.map(()=>new X),h=new X,u=new X;function f(g,x,m,p,y,v){const S=Math.round(m*1e3)*1e6+Math.round(g*30)*500+Math.round(x*30);a.has(S)||(a.set(S,!0),s.push(g,x,m),r.push(p,y,v))}for(let g=0;g<o;g+=3){for(let y=0;y<3;y++){const v=i?i.getX(g+y):g+y;l[y].fromBufferAttribute(t,v),c[y].fromBufferAttribute(e,v)}const x=Math.min(l[0].z,l[1].z,l[2].z),m=Math.max(l[0].z,l[1].z,l[2].z),p=.092;for(let y=Math.ceil(x/p)*p;y<m;y+=p)for(let v=0;v<3;v++){const S=l[v],w=(v+1)%3,_=l[w];if(S.z<=y==_.z<=y)continue;const A=(y-S.z)/(_.z-S.z);h.lerpVectors(S,_,A),u.lerpVectors(c[v],c[w],A),f(h.x,h.y,h.z,u.x,u.y,u.z)}}const d=new je;return d.setAttribute("position",new we(s,3)),d.setAttribute("normal",new we(r,3)),Qa.set(n,d),d}function el(n){return new Zn({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{tint:{value:new Zt(n)},size:{value:2}},vertexShader:`uniform float size;varying float intensity;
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
  }`})}class hM extends Ie{constructor(t,e,i=!1,s=!1,r=1e4){const a=new je;super(a,e),this.isMarchingCubes=!0;const o=this,l=new Float32Array(36),c=new Float32Array(36),h=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(y){this.resolution=y,this.isolation=80,this.size=y,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const v=r*3;this.positionArray=new Float32Array(v*3);const S=new tn(this.positionArray,3);S.setUsage(jr),a.setAttribute("position",S),this.normalArray=new Float32Array(v*3);const w=new tn(this.normalArray,3);if(w.setUsage(jr),a.setAttribute("normal",w),this.enableUvs){this.uvArray=new Float32Array(v*2);const _=new tn(this.uvArray,2);_.setUsage(jr),a.setAttribute("uv",_)}if(this.enableColors){this.colorArray=new Float32Array(v*3);const _=new tn(this.colorArray,3);_.setUsage(jr),a.setAttribute("color",_)}a.boundingSphere=new qs(new X,1)};function u(y,v,S){return y+(v-y)*S}function f(y,v,S,w,_,A,C,b,E,L){const U=(S-C)/(b-C),O=o.normal_cache;l[v+0]=w+U*o.delta,l[v+1]=_,l[v+2]=A,c[v+0]=u(O[y+0],O[y+3],U),c[v+1]=u(O[y+1],O[y+4],U),c[v+2]=u(O[y+2],O[y+5],U),h[v+0]=u(o.palette[E*3+0],o.palette[L*3+0],U),h[v+1]=u(o.palette[E*3+1],o.palette[L*3+1],U),h[v+2]=u(o.palette[E*3+2],o.palette[L*3+2],U)}function d(y,v,S,w,_,A,C,b,E,L){const U=(S-C)/(b-C),O=o.normal_cache;l[v+0]=w,l[v+1]=_+U*o.delta,l[v+2]=A;const W=y+o.yd*3;c[v+0]=u(O[y+0],O[W+0],U),c[v+1]=u(O[y+1],O[W+1],U),c[v+2]=u(O[y+2],O[W+2],U),h[v+0]=u(o.palette[E*3+0],o.palette[L*3+0],U),h[v+1]=u(o.palette[E*3+1],o.palette[L*3+1],U),h[v+2]=u(o.palette[E*3+2],o.palette[L*3+2],U)}function g(y,v,S,w,_,A,C,b,E,L){const U=(S-C)/(b-C),O=o.normal_cache;l[v+0]=w,l[v+1]=_,l[v+2]=A+U*o.delta;const W=y+o.zd*3;c[v+0]=u(O[y+0],O[W+0],U),c[v+1]=u(O[y+1],O[W+1],U),c[v+2]=u(O[y+2],O[W+2],U),h[v+0]=u(o.palette[E*3+0],o.palette[L*3+0],U),h[v+1]=u(o.palette[E*3+1],o.palette[L*3+1],U),h[v+2]=u(o.palette[E*3+2],o.palette[L*3+2],U)}function x(y){const v=y*3;o.normal_cache[v]===0&&(o.normal_cache[v+0]=o.field[y-1]-o.field[y+1],o.normal_cache[v+1]=o.field[y-o.yd]-o.field[y+o.yd],o.normal_cache[v+2]=o.field[y-o.zd]-o.field[y+o.zd])}function m(y,v,S,w,_){const A=w+1,C=w+o.yd,b=w+o.zd,E=A+o.yd,L=A+o.zd,U=w+o.yd+o.zd,O=A+o.yd+o.zd;let W=0;const k=o.field[w],N=o.field[A],H=o.field[C],z=o.field[E],nt=o.field[b],ot=o.field[L],st=o.field[U],ft=o.field[O];k<_&&(W|=1),N<_&&(W|=2),H<_&&(W|=8),z<_&&(W|=4),nt<_&&(W|=16),ot<_&&(W|=32),st<_&&(W|=128),ft<_&&(W|=64);const pt=uM[W];if(pt===0)return 0;const mt=o.delta,St=y+mt,J=v+mt,Y=S+mt;pt&1&&(x(w),x(A),f(w*3,0,_,y,v,S,k,N,w,A)),pt&2&&(x(A),x(E),d(A*3,3,_,St,v,S,N,z,A,E)),pt&4&&(x(C),x(E),f(C*3,6,_,y,J,S,H,z,C,E)),pt&8&&(x(w),x(C),d(w*3,9,_,y,v,S,k,H,w,C)),pt&16&&(x(b),x(L),f(b*3,12,_,y,v,Y,nt,ot,b,L)),pt&32&&(x(L),x(O),d(L*3,15,_,St,v,Y,ot,ft,L,O)),pt&64&&(x(U),x(O),f(U*3,18,_,y,J,Y,st,ft,U,O)),pt&128&&(x(b),x(U),d(b*3,21,_,y,v,Y,nt,st,b,U)),pt&256&&(x(w),x(b),g(w*3,24,_,y,v,S,k,nt,w,b)),pt&512&&(x(A),x(L),g(A*3,27,_,St,v,S,N,ot,A,L)),pt&1024&&(x(E),x(O),g(E*3,30,_,St,J,S,z,ft,E,O)),pt&2048&&(x(C),x(U),g(C*3,33,_,y,J,S,H,st,C,U)),W<<=4;let ht,Tt,bt,Bt=0,Ht=0;for(;vo[W+Ht]!=-1;)ht=W+Ht,Tt=ht+1,bt=ht+2,p(l,c,h,3*vo[ht],3*vo[Tt],3*vo[bt]),Ht+=3,Bt++;return Bt}function p(y,v,S,w,_,A){const C=o.count*3;if(o.positionArray[C+0]=y[w],o.positionArray[C+1]=y[w+1],o.positionArray[C+2]=y[w+2],o.positionArray[C+3]=y[_],o.positionArray[C+4]=y[_+1],o.positionArray[C+5]=y[_+2],o.positionArray[C+6]=y[A],o.positionArray[C+7]=y[A+1],o.positionArray[C+8]=y[A+2],o.material.flatShading===!0){const b=(v[w+0]+v[_+0]+v[A+0])/3,E=(v[w+1]+v[_+1]+v[A+1])/3,L=(v[w+2]+v[_+2]+v[A+2])/3;o.normalArray[C+0]=b,o.normalArray[C+1]=E,o.normalArray[C+2]=L,o.normalArray[C+3]=b,o.normalArray[C+4]=E,o.normalArray[C+5]=L,o.normalArray[C+6]=b,o.normalArray[C+7]=E,o.normalArray[C+8]=L}else o.normalArray[C+0]=v[w+0],o.normalArray[C+1]=v[w+1],o.normalArray[C+2]=v[w+2],o.normalArray[C+3]=v[_+0],o.normalArray[C+4]=v[_+1],o.normalArray[C+5]=v[_+2],o.normalArray[C+6]=v[A+0],o.normalArray[C+7]=v[A+1],o.normalArray[C+8]=v[A+2];if(o.enableUvs){const b=o.count*2;o.uvArray[b+0]=y[w+0],o.uvArray[b+1]=y[w+2],o.uvArray[b+2]=y[_+0],o.uvArray[b+3]=y[_+2],o.uvArray[b+4]=y[A+0],o.uvArray[b+5]=y[A+2]}o.enableColors&&(o.colorArray[C+0]=S[w+0],o.colorArray[C+1]=S[w+1],o.colorArray[C+2]=S[w+2],o.colorArray[C+3]=S[_+0],o.colorArray[C+4]=S[_+1],o.colorArray[C+5]=S[_+2],o.colorArray[C+6]=S[A+0],o.colorArray[C+7]=S[A+1],o.colorArray[C+8]=S[A+2]),o.count+=3}this.addBall=function(y,v,S,w,_,A){const C=Math.sign(w);w=Math.abs(w);const b=A!=null;let E=new Zt(y,v,S);if(b)try{E=A instanceof Zt?A:Array.isArray(A)?new Zt(Math.min(Math.abs(A[0]),1),Math.min(Math.abs(A[1]),1),Math.min(Math.abs(A[2]),1)):new Zt(A)}catch{E=new Zt(y,v,S)}const L=this.size*Math.sqrt(w/_),U=S*this.size,O=v*this.size,W=y*this.size;let k=Math.floor(U-L);k<1&&(k=1);let N=Math.floor(U+L);N>this.size-1&&(N=this.size-1);let H=Math.floor(O-L);H<1&&(H=1);let z=Math.floor(O+L);z>this.size-1&&(z=this.size-1);let nt=Math.floor(W-L);nt<1&&(nt=1);let ot=Math.floor(W+L);ot>this.size-1&&(ot=this.size-1);let st,ft,pt,mt,St,J,Y,ht,Tt,bt,Bt;for(pt=k;pt<N;pt++)for(St=this.size2*pt,ht=pt/this.size-S,Tt=ht*ht,ft=H;ft<z;ft++)for(mt=St+this.size*ft,Y=ft/this.size-v,bt=Y*Y,st=nt;st<ot;st++)if(J=st/this.size-y,Bt=w/(1e-6+J*J+bt+Tt)-_,Bt>0){this.field[mt+st]+=Bt*C;const Ht=Math.sqrt((st-W)*(st-W)+(ft-O)*(ft-O)+(pt-U)*(pt-U))/L,F=1-Ht*Ht*Ht*(Ht*(Ht*6-15)+10);this.palette[(mt+st)*3+0]+=E.r*F,this.palette[(mt+st)*3+1]+=E.g*F,this.palette[(mt+st)*3+2]+=E.b*F}},this.addPlaneX=function(y,v){const S=this.size,w=this.yd,_=this.zd,A=this.field;let C,b,E,L,U,O,W,k=S*Math.sqrt(y/v);for(k>S&&(k=S),C=0;C<k;C++)if(O=C/S,L=O*O,U=y/(1e-4+L)-v,U>0)for(b=0;b<S;b++)for(W=C+b*w,E=0;E<S;E++)A[_*E+W]+=U},this.addPlaneY=function(y,v){const S=this.size,w=this.yd,_=this.zd,A=this.field;let C,b,E,L,U,O,W,k,N=S*Math.sqrt(y/v);for(N>S&&(N=S),b=0;b<N;b++)if(O=b/S,L=O*O,U=y/(1e-4+L)-v,U>0)for(W=b*w,C=0;C<S;C++)for(k=W+C,E=0;E<S;E++)A[_*E+k]+=U},this.addPlaneZ=function(y,v){const S=this.size,w=this.yd,_=this.zd,A=this.field;let C,b,E,L,U,O,W,k,N=S*Math.sqrt(y/v);for(N>S&&(N=S),E=0;E<N;E++)if(O=E/S,L=O*O,U=y/(1e-4+L)-v,U>0)for(W=_*E,b=0;b<S;b++)for(k=W+b*w,C=0;C<S;C++)A[k+C]+=U},this.setCell=function(y,v,S,w){const _=this.size2*S+this.size*v+y;this.field[_]=w},this.getCell=function(y,v,S){const w=this.size2*S+this.size*v+y;return this.field[w]},this.blur=function(y=1){const v=this.field,S=v.slice(),w=this.size,_=this.size2;for(let A=0;A<w;A++)for(let C=0;C<w;C++)for(let b=0;b<w;b++){const E=_*b+w*C+A;let L=S[E],U=1;for(let O=-1;O<=1;O+=2){const W=O+A;if(!(W<0||W>=w))for(let k=-1;k<=1;k+=2){const N=k+C;if(!(N<0||N>=w))for(let H=-1;H<=1;H+=2){const z=H+b;if(z<0||z>=w)continue;const nt=_*z+w*N+W,ot=S[nt];U++,L+=y*(ot-L)/U}}}v[E]=L}},this.reset=function(){for(let y=0;y<this.size3;y++)this.normal_cache[y*3]=0,this.field[y]=0,this.palette[y*3]=this.palette[y*3+1]=this.palette[y*3+2]=0},this.update=function(){this.count=0;const y=this.size-2;for(let v=1;v<y;v++){const S=this.size2*v,w=(v-this.halfsize)/this.halfsize;for(let _=1;_<y;_++){const A=S+this.size*_,C=(_-this.halfsize)/this.halfsize;for(let b=1;b<y;b++){const E=(b-this.halfsize)/this.halfsize,L=A+b;m(E,C,w,L,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}}const uM=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),vo=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),$o=n=>Math.max(0,Math.min(1,n));function Mo(n){return n=$o(n),n*n*(3-2*n)}function dM(n,t,e=.045){const i=$o(.5+.5*(t-n)/e);return n*i+t*(1-i)-e*i*(1-i)}const nl=new Map;let Gi;function il(n,t,e,i){const s=n+":"+t;if(nl.has(s))return nl.get(s);const r=48;Gi??=new hM(r,new Ar,!1,!1,26e3),Gi.reset(),Gi.isolation=0;const a=n>=5,o=n===3&&t,l=[1,.79,.51][n-5],c=(t?[1.37,1.39,1.77,1.34,1.38,1.43,1.34,1.12]:[1.23,1.33,1.56,1.42,1.43,1.39,1.32,1.09])[n],h=e*(a?.81:t?.74:.63),u=i*(a?.8:.86),f=a?t?[[c*.98,-.347*l,.285*l,.156,.206,.1,-.035],[c*.88,.312*l,.215*l,.15,.164,-.028,.014],[c,.014,-.45*l,.229,.184,.045,.145]]:[[c,-.337*l,0,.181,.364,.119,.03],[c*.93,.31*l,0,.184,.303,.038,-.025]]:o?[[c,0,.242,.188,.18,.063,-.034],[c*.92,0,-.22,.173,.165,.053,.018]]:[[c,.048,n===2?.095:-.028,h,u,n===1?.123:.068,n===1?-.052:.018]],d=o?.57:n===5?.245:n===6?.32:.45,g=.8,x=1.26,m=-.87;for(let y=0;y<r;y++){const v=-(y*2/r-1)*x-m,S=Math.max(0,v/c),w=.93-.16*Mo(S/d),_=Mo((S-d+.26)/.43),A=f.map(([C,b,E,L,U,O,W])=>{const k=$o(v/C),N=Mo((k-.62)/.38),H=f.length>1?Mo((k-d+.32)/.95)**.55:k,z=(1-.31*k-.36*k*k)*Math.sqrt($o((1-k)/.11));return[b*H+O*N,E*H+W*N,L,U,z,C]});for(let C=0;C<r;C++)for(let b=0;b<r;b++){const E=(b*2/r-1)*g,L=(C*2/r-1)*g;let U=10;for(const[O,W,k,N,H,z]of A){const nt=(E-O)/k,ot=(L-W)/N,st=a||n===3?.13*Math.exp(-ot*ot*9):0,ft=Math.sqrt(nt*nt*(1+st)+ot*ot);U=dM(U,Math.max((ft-H)*Math.min(k,N),v-z))}f.length>1&&_<1&&(U=(Math.hypot(E/h,L/u)-w)*h*(1-_)+U*_),Gi.field[b+r*(C+r*y)]=-Math.max(U,-v+.085)}}Gi.update();const p=new je;for(const y of["position","normal"])p.setAttribute(y,new tn(Gi.geometry.attributes[y].array.slice(0,Gi.count*3),3));return p.scale(g,g,x),p.translate(0,0,m),nl.set(s,p),p}function fM(n,t){let e;try{e=new Nd({antialias:!0,alpha:!0})}catch{return{unavailable:!0,reset(){},zoom(){},update(){}}}e.setPixelRatio(Math.min(2,devicePixelRatio)),n.append(e.domElement);const i=new Zl,s=new wr(-5,5,5,-5,.1,100),r=new Od(s,e.domElement);r.enablePan=!1,r.minZoom=.7,r.maxZoom=2.4,s.position.set(0,-3,20),r.update(),r.saveState();const a=new ws;i.add(a,new Ql(16775935,13404313,1.7));for(let[k,N,H,z]of[[-4,6,8,2.1],[5,-4,4,.65]]){let nt=new tc(16777215,z);nt.position.set(k,N,H),i.add(nt)}const o=[[.47,2.54],[1.33,2.33],[2,1.87],[2.43,1.14],[2.68,.33],[2.84,-.62],[2.92,-1.72],[2.94,-2.78]],l=(k,N,H=0)=>new X(k,N,H),c=new ug([...o.map(([k,N])=>l(-k,N)).reverse(),...o.map(([k,N])=>l(k,N))]);function h(k,N,H,z){let nt=[],ot=[],st=[];for(let mt=0;mt<=k;mt++)for(let St=0;St<N;St++){let[J,Y,ht,Tt]=H(mt/k,St*2*Math.PI/N);nt.push(J,Y,ht),st.push(Tt,Tt,Tt);let bt=mt*N+St,Bt=mt*N+(St+1)%N;mt&&ot.push(bt-N,Bt-N,bt,Bt-N,Bt,bt)}let ft=new je;ft.setAttribute("position",new we(nt,3)),ft.setAttribute("color",new we(st,3)),ft.setIndex(ot),ft.computeVertexNormals();let pt=new Ie(ft,new Is({color:z,vertexColors:!0,side:qe,roughness:.38}));return a.add(pt),pt}const u=h(340,80,(k,N)=>{let H=Math.max(0,Math.min(1,(k-.04)/.92)),z=c.getPoint(H),nt=c.getTangent(H),ot=(k-.04-.92*H)*23;z.addScaledVector(nt,ot);let st=(.62+.23*Math.abs(H*2-1)+.035*Math.cos(H*30*Math.PI))*Math.sqrt(Math.max(0,1-(ot/.92)**2)),ft=st*Math.cos(N);return[z.x-nt.y*ft,z.y+nt.x*ft,st*Math.sin(N)*.78-.53,.88-.38*Math.max(0,Math.sin(N))**8]},15700123);function f(k,N,H,z,nt,ot,st){const ft=k.geometry.attributes.position,pt=[];function mt(Y,ht){let Tt=Y*H+ht%H;pt.push(ft.getX(Tt),ft.getY(Tt),ft.getZ(Tt))}for(let Y of z)for(let ht=0;ht<H;ht++)mt(Y,ht),mt(Y,ht+1);for(let Y=0;Y<H;Y+=nt)for(let ht=0;ht<N;ht++)mt(ht,Y),mt(ht+1,Y);const St=new je;St.setAttribute("position",new we(pt,3));const J=new lg(St,new Ad({color:ot,transparent:!0,opacity:st,depthWrite:!1,depthTest:!1}));return k.add(J),J}const d=f(u,340,80,Array.from({length:35},(k,N)=>N*10),8,6597053,.26),g=new ia(.073,12,8),x=new zc(.085,.118,24);function m(k,N,H,z,nt,ot){const st=new Ie(N,new Ar({color:H,transparent:!0,depthWrite:!1,depthTest:!1,side:qe}));return st.position.set(z,nt,ot),st.renderOrder=5,k.add(st),st}const p=new Ie(u.geometry,new Is({color:15193773,transparent:!0,opacity:.52,depthWrite:!1,side:qe}));p.position.z=-.94,p.scale.set(.99,.99,1.25),a.add(p);const v=new Zn({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}",side:qe}),S=el(12381951),w=el(8505085),_=el(5767130),A=new Ar({visible:!1}),C=[S,w,_];let b=1;const E=new Is({color:16770488,roughness:.6,side:qe});let L="";const U=[];for(let k of[-1,1])o.forEach(([N,H],z)=>{let nt=z>=5,ot=z<3,st=[.47,.41,.45,.42,.43,.57,.54,.5][z],ft=[.33,.32,.4,.49,.5,.59,.57,.52][z];const pt=Ht=>Math.sign(Ht)*Math.abs(Ht)**(ot?.74:.62);let mt=h(68,96,(Ht,F)=>{let se=Ht>.55,kt=se?Math.cos((Ht-.55)/.45*Math.PI/2):.66+.34*Math.sin(Ht/.55*Math.PI/2),It=kt*pt(Math.cos(F)),Ct=kt*pt(Math.sin(F)),Qt=(fe,_e,I)=>Math.exp(-((It-fe)**2+(Ct-_e)**2)/I),Mt=0;if(ot)Mt=.22*Qt(0,.22,z===2?.34:.5)+.08*Qt(.55,.3,.22)+.08*Qt(-.55,.3,.22);else for(let fe of[-1,1])Mt+=nt?.18*Qt(.46,fe*.47,.16)+.21*Qt(-.46,fe*.47,.16):.23*Qt(0,fe*.48,.23);let Kt=se?.57+.16*Math.sqrt(1-kt*kt)+Mt-.07*Qt(0,0,.2):-.28+.85*Ht/.55;return[It*st,Ct*ft,Kt,se?.78+Mt*1.1-.17*Qt(0,0,.12):.36+.44*Ht/.55]},16775658);mt.position.set(k*N,H,0);let St=c.getTangent((7.5+k*(z+.5))/15);mt.rotation.z=Math.atan2(St.y,St.x);let J=document.createElement("button");J.className="number",n.append(J);let Y=f(mt,68,96,[0,22,38,48,55,61],8,10280685,.52),ht=Array.from({length:6},(Ht,F)=>{let se=F<3?0:1,kt=k*(se?1:-1)*(1-F%3)*st*.62,It=(se?-1:1)*ft*.83;return[m(mt,g,16777215,kt,It,.42),m(mt,x,16733289,kt,It,.42)]}),Tt=document.createElement("span");Tt.className="badge",n.append(Tt);const bt=new Ie(new je,E);mt.add(bt);const Bt={roots:bt,w:st,h:ft,solid:mt.material,lines:Y,marks:ht,badge:Tt,mesh:mt,label:J,side:k,i:z,pos:l(k*N-St.y*(ft+.57),H+St.x*(ft+.57),.4)};J.onclick=()=>t(Bt.n),U.push(Bt)});function O(){if(!(!n.clientWidth||!n.clientHeight)){for(const k of C)k.uniforms.size.value=e.getPixelRatio()*Math.min(3.6,Math.max(1.55,b*s.zoom*.042));s.updateMatrixWorld(),e.render(i,s);for(let{label:k,pos:N,mesh:H,badge:z,marks:nt}of U){if(!z.hidden){let st=H.position.clone().applyMatrix4(a.matrixWorld).project(s);z.style.left=(st.x+1)*50+"%",z.style.top=(1-st.y)*50+"%"}for(let[,st]of nt)st.visible&&st.quaternion.copy(H.getWorldQuaternion(new Li).invert().multiply(s.quaternion));let ot=N.clone().applyMatrix4(a.matrixWorld).project(s);k.style.left=(ot.x+1)*50+"%",k.style.top=(1-ot.y)*50+"%"}}}new ResizeObserver(()=>{if(!n.clientWidth||!n.clientHeight)return;let k=n.clientWidth,N=n.clientHeight,H=Math.max(10/k,8.65/N)/2;Object.assign(s,{left:-k*H,right:k*H,top:N*H,bottom:-N*H}),s.updateProjectionMatrix(),b=1/(2*H),e.setSize(k,N),O()}).observe(n),r.addEventListener("change",O);let W;return e.domElement.onpointerdown=k=>W=[k.clientX,k.clientY],e.domElement.onclick=k=>{if(!W||Math.hypot(k.clientX-W[0],k.clientY-W[1])>5)return;let N=new _g,H=n.getBoundingClientRect();N.setFromCamera({x:2*(k.clientX-H.left)/H.width-1,y:1-2*(k.clientY-H.top)/H.height},s);let z=N.intersectObjects(U.flatMap(nt=>[nt.mesh,...nt.roots.visible?[nt.roots]:[]]),!1)[0];z&&t(U.find(nt=>nt.mesh===z.object||nt.roots===z.object).n)},{toothShape(k){const N=U.find(H=>H.i===k%10-1);return{crown:N.mesh.geometry,root:il(N.i,k<30,N.w,N.h),w:N.w,h:N.h}},profiles(k){const N=U.find(J=>J.i===k%10-1&&J.side===([1,4].includes(Math.floor(k/10))?-1:1));if(!N)return;const H=k<30,z=new Zl,nt=n.clientWidth||480,ot=n.clientHeight||410,st=new wr(-2.15,2.15,1.48,-1.48,.1,25);st.position.set(0,0,10),z.add(new Ql(16775922,11836301,1.72));const ft=new tc(16777215,2.5);ft.position.set(-3,5,4),z.add(ft);const pt=N.solid.clone();pt.color.set(16775661),pt.visible=!0,pt.vertexColors=!1;for(const J of[-1,1]){const Y=new Ie(N.mesh.geometry,pt),ht=new Ie(il(N.i,H,N.w,N.h),E);Y.add(ht),ht.scale.x=N.side,Y.rotation.order="XYZ",Y.rotation.x=H?Math.PI/2:-Math.PI/2,Y.rotation.z=J===-1?H?.17:Math.PI+.17:Math.PI/2+.06,Y.position.set(J*1.02,H?-.37:.37,0),z.add(Y)}const mt=document.createElement("canvas");mt.width=640,mt.height=440;const St=mt.getContext("2d");return e.setSize(640/e.getPixelRatio(),440/e.getPixelRatio(),!1),e.render(z,st),St.drawImage(e.domElement,0,0),e.setSize(nt,ot),pt.dispose(),O(),mt},reset:()=>{r.reset(),O()},zoom:k=>{s.zoom=Go.clamp(s.zoom*k,.7,2.4),s.updateProjectionMatrix(),O()},update(k,N,H,z,nt,ot){const st=z==="wire",ft=z==="radio",pt=z==="layers",mt=z==="dots",St=ft||pt||mt,J=z!=="solid"&&(!pt||ot.findings);L!==z&&(s.position.set(mt?5:0,mt?-12:St?-15:-3,mt?17:St?13:20),s.zoom=1,s.updateProjectionMatrix(),r.update(),r.saveState(),L=z),u.material.visible=z==="solid"||pt&&ot.gums,u.material.transparent=pt,u.material.opacity=pt?.55:1,u.material.depthWrite=!pt,d.visible=st,p.visible=pt&&ot.bone,a.scale.y=k>2?-1:1;for(let Y of U){let{mesh:ht,label:Tt,side:bt,i:Bt}=Y,Ht=Y.n=(k>2?bt<0?4:3:bt<0?1:2)*10+Bt+1,F=N[Math.floor(Ht/10)-1].teeth[Bt];ht.visible=!0,ht.material=mt?A:ft&&!F.is_missing?v:Y.solid,Y.solid.visible=!st&&!F.is_missing&&(!pt||ot.crowns),Y.roots.visible=St&&!F.is_missing&&(!pt||ot.roots),St&&(Y.roots.material=mt?A:ft?v:E,Y.roots.geometry=il(Bt,k<=2,Y.w,Y.h),Y.roots.scale.x=bt),mt&&(Y.cloud||(Y.cloud=new zh(tl(ht.geometry),S),Y.fibers=new zh(tl(Y.roots.geometry),w),ht.add(Y.cloud),Y.roots.add(Y.fibers)),Y.cloud.material=Ht===H?_:S,Y.fibers.material=Ht===H?_:w,Y.fibers.geometry=tl(Y.roots.geometry)),Y.cloud&&(Y.cloud.visible=Y.fibers.visible=mt&&!F.is_missing),Y.lines.visible=st,Y.lines.material.color.set(F.is_missing?8820133:Ht===H?3211215:10610170),Y.lines.material.opacity=F.is_missing?.18:Ht===H?.95:.55,Y.badge.textContent=F.is_missing?"×":mr(F).join(" "),Y.badge.hidden=!J||!Y.badge.textContent;const se=[...F.measurements.buccal,...F.measurements.lingual];Y.marks.forEach(([kt,It],Ct)=>{let Qt=se[Ct],Mt=Qt[nt];kt.visible=J&&!F.is_missing&&Mt!=null,kt.material.color.set(Mt>=6?16744532:Mt>=4?16764763:3467207),It.visible=J&&!F.is_missing&&Qt.bop===!0}),Y.solid.color.set(Ht===H?2344117:F.measurements.buccal[0].pd!=null?12185314:16775658),Tt.textContent=Ht,Tt.className="number"+(H===Ht?" active":"")+(F.is_missing?" missing":"")}O()}}}const Jd="perio.way",jc={pair:{name:"每點報 PD、AL",note:"SOP v3.0 的報法，一面六個數字。AL 照報的存。"},pd:{name:"每點只報 PD",note:"一面三個數字。有退縮才加報，例如「三二三 退縮一二一」，AL 由程式算。沒報牙齦邊緣時 AL 留空。"}};function pM(){const n={route:"sop",report:"pair"};try{const t=JSON.parse(localStorage.getItem(Jd))??{};Fu(t.route)&&(n.route=t.route),Object.hasOwn(jc,t.report)&&(n.report=t.report)}catch{}return n}const mM=n=>fc[n[0].route].name+"，"+jc[ss(n[0])].name;function gM(n,t,e){const i={route:t[0].route,report:ss(t[0])},s=t.some(l=>l.h.length),r=(l,c)=>Object.entries(c).map(([h,{name:u,note:f}])=>'<label class="way"><input type="radio" name="'+l+'" value="'+h+'"'+(h===i[l]?" checked":"")+(l==="report"&&s?" disabled":"")+"/><span><b>"+u+"</b><small>"+f+"</small></span></label>").join("");n("<h2>報法</h2><p>預設照 SOP v3.0。其他選項由 AI 提出，還沒有牙醫確認。</p><h3>順序</h3>"+r("route",fc)+"<p>換順序不會動到已經記好的數字。</p><h3>每點報什麼</h3>"+r("report",jc)+(s?"<p>這份紀錄已經有數字，中途不能換。同一串數字在兩種報法裡意思不同。</p>":"")+'<button class="solid" id="useWay">套用</button>');const a=document.getElementById("modal"),o=l=>a.querySelector('[name="'+l+'"]:checked').value;document.getElementById("useWay").onclick=()=>{const l={route:o("route"),report:o("report")};try{localStorage.setItem(Jd,JSON.stringify(l))}catch{}if(l.route===i.route&&l.report===i.report)return a.close();const c=structuredClone(t);if(l.report!==i.report)for(const h of c.flatMap(u=>u.teeth))h.report=l.report;e(Jo(c,l.route))}}const Qd="perio.scales";function la(){const n={...sl};try{const t=JSON.parse(localStorage.getItem(Qd))??{};for(const e of An)Object.hasOwn(Zo[e],t[e])&&(n[e]=t[e])}catch{}return n}function _M(n,t){try{localStorage.setItem(Qd,JSON.stringify({...la(),[n]:t}))}catch{}}const tf=(n,t,e)=>{for(const i of n.flatMap(s=>s.teeth))i[t+"_scale"]=e;return n};function Xc(){const n=la(),t=[1,2,3,4].map(i=>Dr(i));for(const i of An)tf(t,i,n[i]);const e=pM();return Jo(Hu(t,e.report),e.route)}const xM=(n,t)=>{const e=Ci(t,n[t+"_scale"]);return n[t]+"，"+e.grades.find(([i])=>i===n[t])[1]+"（"+e.name+"）"},vM={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},ef=n=>n.furcation===null?"":n.furcation_sites?Object.entries(n.furcation_sites).map(([t,e])=>vM[t]+" "+e+" 級").join("、"):"入口未記";function MM(n,t){const e=n.teeth[0][t+"_scale"];return nn[t]+"<small"+(e===null?' class="warn"':"")+">"+Ci(t,e).name+"</small>"}function yM(n,t){return n.is_missing||t==="furcation"&&(!ts(n)||n.is_implant)?' title="不適用">—':n.unsure?.includes(t)?' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？':n[t]===null?' title="未記">未記':' class="filled" title="'+xM(n,t)+(t==="furcation"?"。"+ef(n):"")+'">'+n[t]}function SM(n,t){const e=new Map;for(const i of An){if(i==="furcation"&&(!ts(t)||t.is_implant))continue;const s=Ci(i,t[i+"_scale"]),r=document.createElement("label"),a=document.createElement("select");r.className="gradeField",r.append(nn[i]+"（"+s.name+"）",a),a.id=i,a.add(new Option("未記",""));for(const[o,l]of s.grades)a.add(new Option(o+"　"+l,o));if(a.value=t[i]??"",n.append(r),t.unsure?.includes(i)){const o=document.createElement("small");o.className="warn",o.textContent="舊檔寫 0，看不出有沒有檢查，請確認。",n.append(o)}i==="furcation"&&t.furcation!==null&&n.append(Object.assign(document.createElement("small"),{textContent:ef(t)+"。說「16 外側根叉二」可以記入口。"})),e.set(i,a)}return()=>{const i={};for(const[s,r]of e){const a=Ci(s,t[s+"_scale"]).grades.find(([o])=>String(o)===r.value)?.[0]??null;a!==t[s]&&(i[s]=a)}return i}}function bM(n){const t=n.flatMap(e=>e.teeth);return An.map(e=>{const i=t.filter(r=>r.unsure?.includes(e)).length,s=t[0][e+"_scale"]===null;return(i?'<p class="warn">'+nn[e]+"有 "+i+" 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>":"")+(s?'<p class="warn">'+nn[e]+"沒有註明分級標準，匯入後請按「分級標準」選擇。</p>":"")}).join("")}function EM(n,t,e){const i=o=>t.flatMap(l=>l.teeth).filter(l=>l[o]).length;n("<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>"+An.map(o=>{const l=t[0].teeth[0][o+"_scale"];return'<label class="gradeField">'+nn[o]+'<select data-kind="'+o+'">'+(l===null?'<option value="">標準未註明</option>':"")+Object.entries(Zo[o]).map(([c,h])=>'<option value="'+c+'"'+(c===l?" selected":"")+">"+h.name+"</option>").join("")+'</select></label><div data-about="'+o+'"></div>'}).join("")+'<button class="solid" id="useScales">套用</button>');const s=document.getElementById("modal"),r=[...s.querySelectorAll("[data-kind]")],a=o=>{const l=o.dataset.kind,c=Ci(l,o.value),h=s.querySelector('[data-about="'+l+'"]'),u=t[0].teeth[0][l+"_scale"],f=i(l),d=document.createElement("ul");h.replaceChildren(Object.assign(document.createElement("small"),{textContent:c.note}));for(const[g,x]of c.grades)d.append(Object.assign(document.createElement("li"),{textContent:g+"："+x}));h.append(d),f&&o.value!==(u??"")&&h.append(Object.assign(document.createElement("p"),{className:"warn",textContent:u===null?"已記的 "+f+" 顆數字不變，會當成用這套標準記的。":"數字不能直接換算，已記的 "+f+" 顆會改回未記，請重新分級。可按復原。"}))};for(const o of r)o.onchange=()=>a(o),a(o);document.getElementById("useScales").onclick=()=>{let o=structuredClone(t),l=!1;for(const{dataset:c,value:h}of r){const{kind:u}=c,f=t[0].teeth[0][u+"_scale"];if(h&&(_M(u,h),h!==f)){if(l=!0,f!==null)for(const d of o.flatMap(g=>g.teeth))d[u]&&ks(d,u,null);tf(o,u,h)}}l?e(o):s.close()}}function TM(n,t,e){const i=An.map(r=>[r,Lr(t,r)]).filter(([,r])=>r.length);if(!i.length)return n("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");const s=i.map(([r])=>[r]);i.length>1&&s.push(An),n("<h2>其餘正常 · "+(t.q?"Q"+t.q:"全口")+"</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>"+i.map(([r,a])=>"<p><b>"+nn[r]+"未記：</b>"+a.map(o=>o.tooth).join("、")+"</p>").join("")+'<div class="row restRow">'+s.map((r,a)=>'<button class="'+(a===s.length-1?"solid":"")+'">'+(r.length>1?"兩項都":nn[r[0]]+"其餘")+"正常</button>").join("")+"</div>"),document.getElementById("modal").querySelectorAll(".restRow button").forEach((r,a)=>r.onclick=()=>{const o=structuredClone(t);for(const l of s[a])vc(o,l);e(o)})}Zd({icons:{Box:Qv,CircleHelp:tM,Download:nM,RotateCcw:aM,Plus:oM,Minus:sM,AudioLines:Jv,Mic:iM,ArrowRight:Zv,Undo2:cM,CornerDownLeft:eM,Play:rM,Table2:lM}});const V=n=>document.getElementById(n),Oe=V("words"),Le=V("modal"),_n=V("preview");let ae=Xc(),Wt=1,Ks=[],Me,qt;const ui=()=>ae.length===1,Jn=()=>ui()?0:Wt-1,ye=()=>ae[Jn()],Ai=["右上","左上","左下","右下"],en=["外側","內側"],nf=(n=Jn())=>ui()?"全口":Ai[n],js=n=>Math.floor(n/10),ca=(n,t)=>t.pd==null?"·":ss(ye())==="pd"?t.pd+(t.margin_mm===null?"":$c(t)):t.pd+"/"+t.al,$c=n=>n.cej==="hidden"?"看不到":n.margin_mm===null?"–":n.margin_mm>0?"退"+n.margin_mm:n.margin_mm<0?"蓋"+-n.margin_mm:"平";function qc(n){if(vt&&!qt){const t=vt.spans.findLast(e=>e.n===n);if(t)return _f(n,t.j)}Ye()&&(Wt=Math.floor(n/10),wn(),ic(Fe(ye(),n)))}const Un=fM(V("scene"),qc);let sf=[4,6];const AM=Nf(V("clinical"),qc,(n,t)=>{sf=[n,t],wn()}),wM=vv(V("pan"),qc);Un.unavailable&&(V("views").querySelector('[data-view="radio"]').textContent="牙根圖");V("plus").onclick=()=>Un.zoom(1.2);V("minus").onclick=()=>Un.zoom(.83);V("reset").onclick=Un.reset;document.querySelectorAll(".wave").forEach(n=>n.innerHTML=[6,13,8,20,12,28,16,42,23,14,34,20,11,25,14,7].map((t,e)=>'<div style="height:'+t+"px;animation-delay:-"+e*.13+'s"></div>').join(""));function Ye(){if(qt||Oe.value.trim()){let n=V("pending");n||(n=document.createElement("div"),n.id="pending",n.className="warn",n.role="status",_n.prepend(n)),n.textContent=qt?"請先停止錄音。":"還有草稿，請先確認寫入或取消。",_n.scrollTop=0;let t=V("pendingHint");return t||(t=document.createElement("button"),t.id="pendingHint",document.body.append(t),t.onclick=()=>{(qt?V("mic"):_n).scrollIntoView({block:"center"}),t.remove()}),t.textContent=qt?"錄音中 · 回到麥克風":"草稿尚未確認 · 前往核對",clearTimeout(Iu),Iu=setTimeout(()=>t.remove(),4500),!1}return!0}function zr(n){Ks.push({q:Wt,s:ye()}),ae[Jn()]=n,fi()}function fi(){Kc(),V("restDone").textContent="",V("pendingHint")?.remove(),document.querySelector(".right").classList.remove("spoken"),ac(),Sv(),vt=null,Os.clear(),Gn.clear(),Ji.clear(),Oe.value="",Me=null,_n.replaceChildren(),Ui(!1),wn()}function Yi(n){let t=structuredClone(ye());n(t),Le.close(),zr(t)}function Ke(n){Le.innerHTML=n+'<button id="close">關閉</button>',V("close").onclick=()=>Le.close(),Le.showModal()}function ic(n){let t=n.tooth;const e=xc(n);if(Ke("<h2>"+t+" 號牙 · "+Ai[js(t)-1]+(n.is_implant?" · 植體":"")+"</h2>"+(n.is_missing?"已標記缺牙":'<div id="grades"></div><button class="solid" id="save">儲存分級</button>')+'<div class="row"><button id="missing">'+(n.is_missing?"恢復牙位":e?"標記缺牙，清掉這顆的資料":"標記缺牙")+"</button>"+(n.is_missing?"":'<button id="implant">'+(n.is_implant?"改回自然牙":"標成植體")+"</button>")+"</div>"+[0,1].filter(s=>pc(n,s)).map(s=>'<button data-unskip="'+s+'">'+en[s]+"已留白，改回要報</button>").join("")),!n.is_missing){let s=document.createElement("table");s.style.minWidth="0",s.innerHTML="<tr><th>位點</th><th>PD</th><th>"+(n.is_implant&&n.report==="pair"?"第二個數字":"AL")+"</th><th>BOP</th></tr>"+[0,1].map(a=>Jt(n,a).map((o,l)=>"<tr><td>"+en[a]+sn[a?2-l:l]+"</td><td>"+(o.pd??"–")+(o.margin_mm===null&&!o.cej?"":" "+$c(o))+"</td><td>"+((n.is_implant?o.al:Xs(n,o))??"–")+"</td><td>"+(o.bop==null?"–":o.bop?"出血":"未出血")+(o.pus?"、溢膿":"")+"</td></tr>").join("")).join(""),Le.querySelector("h2").after(s);const r=Un.profiles?.(t);if(r){let a=document.createElement("section");a.className="profile",a.innerHTML="<b>"+t+" · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>",a.lastChild.before(r),s.before(a)}}if(V("missing").onclick=()=>Yi(s=>Bo(s,t,!n.is_missing)),Le.querySelectorAll("[data-unskip]").forEach(s=>s.onclick=()=>Yi(r=>gr(Fe(r,t),+s.dataset.unskip,!1))),n.is_missing)return;V("implant").onclick=()=>Yi(s=>{const r=Fe(s,t);r.is_implant=!n.is_implant,r.is_implant&&ks(r,"furcation",null)});const i=SM(V("grades"),n);V("save").onclick=()=>{const s=i();Yi(r=>{for(const[a,o]of Object.entries(s))ks(Fe(r,t),a,o)})}}function RM(n,t,e,i){let s=Fe(ye(),n),r=Jt(s,t)[e];if(i)return Yi(u=>Jt(Fe(u,n),t)[e].bop=r.bop?null:!0);const a=s.report==="pd",o=(u,f)=>f+' <input type="number" required min="0" max="19" id="'+u+'" value="'+(r[u]??"")+'">',l=(u,f)=>'<option value="'+u+'"'+(String(r.cej??r.margin_mm??"")===String(u)?" selected":"")+">"+f+"</option>",c=Array.from({length:15},(u,f)=>f+1);Ke("<h2>"+n+" "+en[t]+sn[t?2-e:e]+'（mm）</h2><form><div class="row">'+o("pd","PD")+(a?'牙齦邊緣 <select id="edge">'+l("","沒量")+l(0,"和 CEJ 齊平")+c.map(u=>l(u,"退縮 "+u)).join("")+c.map(u=>l(-u,"蓋過 "+u)).join("")+l("hidden","看不到 CEJ")+"</select>":o("al",s.is_implant?"第二個數字":"AL"))+'</div><label><input type="checkbox" id="pus"'+(r.pus?" checked":"")+'/> 溢膿</label><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>');let h="";V("pd").focus(),Le.querySelector("form").onsubmit=u=>{u.preventDefault();const f={pd:+V("pd").value,al:a?null:+V("al").value},d=a?V("edge").value:"",g=d===""||d==="hidden"?null:+d,x=d==="hidden"?"hidden":null,m=[f.pd,f.al,d].join();if(g!==null&&f.pd+g<0){V("second").textContent="算出來 AL 會小於 0，有一個量錯了，請重量。";return}const p={...s,measurements:structuredClone(s.measurements)};Object.assign(Jt(p,t)[e],f,{margin_mm:g,cej:x});const y=Ni(Pi(p,t),e);if(y&&h!==m){h=m,V("second").textContent=y+"，數值少見。確定的話再按一次就會記錄。";return}const v=V("pus").checked||(r.pus===null?null:!1);Yi(S=>{const w=Fe(S,n);ku(S,w,t,e,f),Object.assign(Jt(w,t)[e],{margin_mm:g,cej:x,pus:v})})}}let vt=null,Hr=null,Us=!1,Ne="pano",Lo="pd";const wu=()=>Object.fromEntries(Array.from(V("layers").querySelectorAll("input"),n=>[n.id,n.checked]));V("layers").onchange=()=>wn();for(const n of V("views").children)n.onclick=()=>{Ne===n.dataset.view&&Un.reset(),Ne=n.dataset.view;const t=Ne==="pano"||!!Un.unavailable;if(V("stage").classList.toggle("expanded",t),V("pan").hidden=!t,location.protocol!=="file:")try{history.replaceState(null,"","#"+Ne)}catch{}for(const e of V("views").children)e.setAttribute("aria-pressed",e===n);V("stage").classList.toggle("xray",Ne==="wire"||Ne==="radio"||Ne==="dots"),V("scale").hidden=Ne==="solid",V("layers").hidden=Ne!=="layers",V("sketch").hidden=Ne!=="layers"&&Ne!=="radio"&&Ne!=="dots",document.querySelector(".legend").hidden=Ne!=="solid",wn()};V("metric").onchange=n=>{Lo=n.target.value,wn()};function Yc(){V("present").hidden=!!qt||!!Oe.value.trim()||!ae.some(n=>xn(n).some(t=>hi(t).some(e=>Xs(t,e)!==null)))}V("present").onclick=()=>{Ye()&&Bd(ae,Un)};function wn(){NM(),Yc();const n=ae.slice();vt&&(n[Jn()]=vt.s);const t=Gu(n),e=t[Wt-1],i=ss(n[0])==="pd";let s=n[Jn()],r=te(s),a=r?.t.tooth,o=n.reduce((_,A)=>_+xn(A).length*6,0),l=n.reduce((_,A)=>_+A.h.length,0);V("progress").innerHTML=(vt?"含草稿 <b>":"全口進度 <b>")+l+" / "+o+' 位點</b><div class="track"><div style="width:'+(o?l/o*100:0)+'%"></div></div>',V("quadrants").innerHTML=Ai.map((_,A)=>'<button class="'+(Wt===A+1?"chosen":"")+'">'+_+" Q"+(A+1)+"</button>").join(""),Array.from(V("quadrants").children).forEach((_,A)=>_.onclick=()=>{Ye()&&(Wt=Hr=A+1,fi(),wn())}),V("arch").textContent=Wt<3?"上顎":"下顎",V("clinical").hidden=Ne!=="pano";const[c,h]=Ne==="pano"&&Lo==="pd"?sf:[4,6];if(V("range1").textContent="0–"+(c-1),V("range2").textContent=c===h-1?c:c+"–"+(h-1),V("range3").textContent="≥"+h,Ne==="pano"||Un.unavailable){const _=vt?.spans.at(-1),A=_&&(!r||r.j===_.j)?_:!r&&di==="sample"&&!e.teeth[5].is_missing?{n:Wt*10+6,j:0}:null;Ne==="pano"&&AM(e,A?.n??a??e.h.at(-1)?.n??Wt*10+1,A?.j??r?.j??e.h.at(-1)?.j??0,r,!!vt),wM(t,Wt,r,A,Lo,Ne,wu(),Un.unavailable,c,h)}else Un.update(Wt,t,a,Ne,Lo,wu());const u=r?.gaps??[];if(V("target").innerHTML=r?"<strong>"+a+"</strong><div><b>"+(vt&&!r.wait?"下一點 · ":"")+Ai[js(a)-1]+" · "+en[r.j]+" · "+(u.length?"還有 "+u.length+" 面沒報":r.wait?"等待繞回":sn[r.j?2-r.p:r.p])+"</b><br><small>"+(u.length?[...new Set(u.map(_=>_.t.tooth+" "+en[_.j]))].join("、")+"。說「跳到 "+u[0].t.tooth+"」回去報":r.wait?"說「繞回」切換至"+Qe(s)[r.leg+1].name:Es(s)===0?"可先宣告缺牙，或直接報數":r.order.map(_=>sn[r.j?2-_:_]).join(" → ")+(i?"　只報 PD":"　PD / AL")+" · 綠框"+(Af(js(a),r.j,r.order)?"往左 ←":"往右 →")+" · 每面說完接「下一顆」")+"</small></div>"+Ru()+'<div class="sp"></div><button id="info">'+(Es(s)?"牙位詳情":"設定缺牙")+"</button>":"<b>"+(ui()?"全口":"本象限")+"已完成 · 可補註"+(ui()?"":"或切換象限")+"</b>"+Ru(),V("way").textContent="報法："+mM(n),V("way").disabled=!!qt,vt&&Ne==="pano"&&vt.spans.length){const _=document.querySelector("#magnify .readings b");_&&_.prepend("草稿 · ")}r&&(V("info").onclick=()=>{if(!Ye())return;if(Es(s))return ic(Fe(ye(),a));Ke("<h2>設定缺牙 · "+Ai[Wt-1]+'</h2>選取缺牙牙位<div class="opts">'+rl(e).map(A=>'<button data-tooth="'+A.tooth+'" class="'+(A.is_missing?"solid":"")+'">'+A.tooth+"</button>").join("")+'</div><button id="save">套用</button>');let _=[...Le.querySelectorAll(".opts button")];_.forEach(A=>A.onclick=()=>A.classList.toggle("solid")),V("save").onclick=()=>Yi(A=>_.forEach(C=>{const b=+C.dataset.tooth,E=C.classList.contains("solid");E!==Fe(A,b).is_missing&&Bo(A,b,E)}))}),V("undo").disabled=!Ks.length||!!qt||!!Oe.value.trim(),V("back").disabled=!s.h.length,Uo(),V("wrap").disabled=!Rr(s),V("qname").textContent=Ai[Wt-1]+" Q"+Wt;const f=_=>rl(e).map(_).join("");let d='<tr><th colspan="2">牙位 FDI</th>'+f(_=>'<th colspan="3" class="'+(_.tooth===a?"current":"")+'" data-i="'+_.tooth%10+'">'+_.tooth+(_.is_missing?" 缺牙":_.is_implant?" 植體":"")+"</th>")+"</tr>";const g=["pd",...i?["margin_mm"]:[],"al","bop"];e.teeth.some(_=>hi(_).some(A=>A.pus!==null))&&g.push("pus");const x={margin_mm:"邊緣",pus:"溢膿"},m=(_,A,C,b)=>{const E=Jt(_,A)[C];if(b==="margin_mm")return E.pd===null?"–":$c(E);if(b==="bop"||b==="pus")return E[b]?"●":E[b]===!1?"−":"○";if(b==="al"&&_.is_implant&&!i){const L=Jt(Fe(s,_.tooth),A)[C].al;return L===null?"–":"("+L+")"}return E[b]??"–"};for(let _ of[0,1]){d+='<tr><th rowspan="'+(g.length+1)+'">'+en[_]+"</th><th>位點</th>"+f(()=>ci(Wt,_).map(A=>"<th>"+sn[_?2-A:A]+"</th>").join(""))+"</tr>";for(let A of g)d+="<tr><th>"+(x[A]??A.toUpperCase())+"</th>"+f(C=>C.is_missing?'<td colspan="3">×</td>':ci(Wt,_).map(b=>{const E=Jt(C,_)[b],L=A==="pd"||A==="al"?Ni(Jt(C,_),b):"";return'<td class="'+(r&&!r.wait&&C.tooth===a&&_===r.j&&b===r.p?"cursor":"")+'"><button class="'+((A==="bop"||A==="pus")&&E[A]?"red":E[A]!=null?"filled":"")+(L?' odd" title="請再確認：'+L:A==="al"&&C.is_implant&&!i?'" title="植體的第二個數字，不是 AL':"")+'" data-edit="'+[C.tooth,_,b,+(A==="bop")].join()+'">'+m(C,_,b,A)+"</button></td>"}).join(""))+"</tr>"}for(let _ of An)d+='<tr><th colspan="2">'+MM(e,_)+"</th>"+f(A=>'<td colspan="3"><button data-i="'+A.tooth%10+'"'+yM(A,_)+"</button></td>")+"</tr>";const p=V("grid"),y=p.scrollLeft;p.innerHTML="<table>"+d+"</table>";const v=p.querySelector("td.cursor");if(v&&(vt||!y||p.dataset.q!==String(Wt))){const _=v.getBoundingClientRect().left-p.getBoundingClientRect().left+p.scrollLeft;p.scrollLeft=_-p.clientWidth/2}else p.scrollLeft=y;p.dataset.q=String(Wt),V("grid").querySelectorAll("[data-i]").forEach(_=>_.onclick=()=>Ye()&&ic(Fe(ye(),Wt*10+ +_.dataset.i))),V("grid").querySelectorAll("[data-edit]").forEach(_=>_.onclick=()=>Ye()&&RM(..._.dataset.edit.split(",").map(Number))),V("qname").textContent+=vt?" · 未寫入":s.unchecked?" · 未核對":"",Qc();const S=i?"三二三":"三四 三四 五六";let w={0:[Wt+"4、"+Wt+"8缺牙",S,"下一顆"],1:[S,"下一顆",i?"退縮一二一":"遠心出血","重來"],3:[Wt+"7動搖度二",Wt+"6根叉一"]};w=w[Es(s)===2?1:Es(s)],V("quick").innerHTML=w.map(_=>"<button>"+_+"</button>").join("");for(let _ of V("quick").children)_.onclick=()=>{qt||un(Oe.value+" "+_.textContent)}}function Ru(){const n=vt?.spans.at(-1);if(!n)return"";const{n:t,j:e,p:i}=n,s=Fe(vt.s,t),r=Pi(s,e),a=Jt(s,e)[i],o=vt.maybeTooth.find(l=>l.n===t&&l.j===e&&l.p===i);return'<div class="got'+(Ni(r,i)||o?" odd":"")+'"><small>剛收到 '+t+" "+en[e]+sn[e?2-i:i]+"</small><b>"+ca(s,a)+(a.bop?'<i class="red">●</i>':"")+"</b>"+(o?"<small>也可能是 "+o.tooth+" 號牙</small>":"")+"</div>"}function un(n){qt&&Oe.value===n.trim()||(Oe.value=n.trim(),Ii())}function Ii(){if(V("mic").setAttribute("aria-label",qt?"停止報數":"開始語音"),V("pendingHint")?.remove(),_n.replaceChildren(),Me=null,vt=null,Us=!1,Kc(),!Oe.value.trim()){qt||Ui(!1),wn();return}const n=(s,r="")=>{r&&r!=="aside"&&!/缺牙，請確認本組屬於|^本面尚差/.test(s)&&(Us=!0),_n.append(Object.assign(document.createElement("div"),{textContent:s,className:r}))};try{vt=Me=bc(ye(),Oe.value),Cu(),n(Me.log.join("　"));const s=jn(ye())===1?" 個數字":" 組";if(Me.s.h.length>ye().h.length){const r=te(Me.s);n("本批新增 "+(Me.s.h.length-ye().h.length)+" 點 · "+(r?r.wait?r.gaps.length?"還有 "+r.gaps.length+" 面沒報":en[r.j]+"完成":"下一點 "+r.t.tooth+" "+en[r.j]+sn[r.j?2-r.p:r.p]:(ui()?"全口":"本象限")+"完成")),r&&!r.wait&&r.left<3&&n("本面尚差 "+r.left+s+"，請確認有無漏報。","warn")}Me.warn.forEach(r=>n(r,"warn")),Me.early.length&&n(Me.early.join("、")+"還沒有深度就先記了，前面可能漏報，請核對。","warn");for(const{n:r,j:a,p:o}of Me.spans){const l=Fe(Me.s,r),c=Pi(l,a),h=Jt(l,a)[o],u=Ni(c,o);u&&n("請再確認 "+r+" "+en[a]+sn[a?2-o:o]+" "+ca(l,h)+"："+u+"。沒錯就直接寫入。","warn")}jn(ye())===2&&Me.spans.some(({offset:r})=>/^1[0-9]/.test(Me.marked.slice(r,r+2)))&&n("請核對分組，兩位數請用 10/11 或「十、十一」。","warn")}catch(s){vt=s.prefix||null,Cu(),Us=!0,!qt&&vt?.asks.length?_n.append(Av(vt,r=>{Ji.clear(),un(r)})):n(qt&&(vt?.tail?.length===1||vt?.asks.length&&!gf())?"等待下一碼…":s.message,"warn")}if(vt&&!vt.asks.length)for(const{n:s,j:r,p:a,tooth:o,text:l}of vt.maybeTooth){if(n(s+" "+en[r]+sn[r?2-a:a]+" 先記成深度，也可能是 "+o+" 號牙。沒錯就直接寫入。","warn"),qt)continue;const c=document.createElement("button");c.className="swap",c.textContent="改成 "+o+" 號牙",c.onclick=()=>{Ji.clear(),un(l),Jc()},_n.append(c)}vt?.aside.length&&n("放旁邊沒有記錄："+vt.aside.map(s=>"「"+s+"」").join("、"),"aside");const t=vt?.log.filter(s=>/^跳到 \d/.test(s))??[];if(t.length&&Br[rn.value].fewWords&&n("離線語音聽到「"+t.join("、")+"」，請核對牙號。","warn"),ui()&&vt){const s=vt.spans.at(-1)?.n??te(vt.s)?.t.tooth;s&&(Wt=js(s))}wn(),!qt&&Me&&Os.size&&n("語音曾修訂已完成的牙面，請先核對橘框。","warn"),!qt&&vt?.broken.length&&n("橘框旁有聽不懂的話，可能少了一組，請先核對。","warn"),!qt&&vt&&Gn.size&&n("橘框內有一碼拖得較長，可能是重複的數字少聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。","warn");let e=document.createElement("div");if(e.className="row",_n.append(e),Me?.log.length){let s=document.createElement("button");if(s.className="solid",s.textContent="確認寫入",s.disabled=!!qt,s.onclick=()=>Zc(),e.append(s),Rr(Me.s)&&!qt){const r=document.createElement("button");r.textContent="接續繞回",r.onclick=()=>un(Oe.value+" 繞回 "),e.append(r)}}let i=document.createElement("button");i.textContent="取消",i.disabled=!!qt,i.onclick=fi,e.append(i),_n.scrollTop=_n.scrollHeight}Oe.oninput=Ii;Oe.onkeydown=n=>{n.key==="Enter"&&!n.isComposing&&Ii()};V("send").onclick=Ii;V("undo").onclick=()=>{if(Ye()){let n=Ks.pop();if(!n)return;Wt=n.q,n.all?ae=n.all:ae[Jn()]=n.s,fi(),wn()}};V("wrap").onclick=()=>{Ye()&&un("繞回")};V("back").onclick=()=>{Ye()&&un("上一顆")};V("sample").onclick=()=>{if(!Ye())return;if(!xn(ye()).length){Ke("<h2>本象限全數缺牙</h2>請切換象限。");return}const n=ye(),t=jn(n)===1,e=t?"三二三":"三四 三四 五六",i=t?"四三四":"四五 三四 三三",s=te(n);if(!Es(n)&&!n.teeth.some(r=>r.is_missing))un(Wt+"4、"+Wt+"8缺牙 "+(ui()?e:e+"出血"));else if(!s)un((xn(n).at(-1)?.tooth??Wt+"7")+"動搖度二");else if(Rr(n))un("繞回 "+i);else if(s.wait)un("跳到"+s.gaps[0].t.tooth+"號"+en[s.gaps[0].j]);else{const r=Qe(n)[s.leg].faces,a=r.slice(r.findIndex(l=>l.t===s.t)).filter(l=>Jt(l.t,l.j).every(c=>c.pd===null)).length,o=s.j?i:e;un([s.left<3?t?[...o].slice(-s.left).join(""):o.split(" ").slice(-s.left).join(" "):"",...Array(a).fill(o)].filter(Boolean).join(t?" ":" 下一顆 "))}};let qo;function Kc(){clearInterval(qo),qo=null}function Zc(n=!1){if(qt||!Me||qo)return;if(!Me.log.length)return fi(),$e("剛才沒有要記錄的內容");if(/其[餘余]未出血/.test(Me.source)&&Ns()){const e=()=>{if(Ns())return $e("出血會晚幾秒出現，"+Ns()+" 秒後自動寫入");Kc(),Zc(n)};return qo=setInterval(e,250),e()}const t=te(ye())&&!te(Me.s);n&&(Me.s.unchecked=!0),Hr=null,zr(Me.s),ke("saved"),t&&rf(nf()+"已寫入。")}function rf(n){const t=oa(ae,Wt);$e(n+(t?"再按一下，從"+Ai[t-1]+"開始":ae.some(e=>aa(e).length)?"全口都量完了，請在表格點有出血的位置，再按「其餘未出血」":"全口都量完了"))}const CM=1e4;let Yo={},Pr;function Cu(){const n=vt?.s.h.length??0;n>ye().h.length&&Yo[Jn()]?.count!==n&&(Yo[Jn()]={count:n,at:performance.now()})}const Ns=()=>Yo[Jn()]?Math.max(0,Math.ceil((Yo[Jn()].at+CM-performance.now())/1e3)):0;function Io(){clearInterval(Pr),Pr=null}function Uo(){const n=aa(ye()).length,t=!!qt||!!Oe.value.trim();(t||!n)&&Io(),V("rest").disabled=t||!n,V("rest").textContent=Pr?"等 "+Ns()+" 秒再補，點一下取消":n?"其餘 "+n+" 點未出血":"其餘未出血"}function Pu(){const n=structuredClone(ye()),t=Ov(n),e=nf();if(!t)return;zr(n),ke("saved"),Hr=null;const i=e+"其餘 "+t+" 點記為未出血，可按復原。";if(V("restDone").textContent=i,!te(n)&&oa(ae,Wt))return rf(i);te(n)||(Wt=Fv(ae,Wt)??Wt),wn(),$e(i)}V("rest").onclick=()=>{if(Pr)return Io(),Uo();if(!Ye())return;if(kr(),!Ns())return Pu();const n=Wt;Pr=setInterval(()=>{if(Wt!==n)Io();else if(!Ns())return Io(),Pu();Uo()},250),Uo()};const rn=V("asr"),of=document.querySelector(".privacy"),PM=of.textContent;location.protocol==="file:"&&(rn.options[1].disabled=!0);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});function af(n){V("voice").classList.toggle("live",n),V("mic").setAttribute("aria-label",n?"停止報數":"開始語音");const t=matchMedia("(max-width:930px)").matches;!t&&!n||requestAnimationFrame(()=>{if(V("voice").classList.contains("live")!==n)return;const e=[V("target"),V("mic")].every(i=>{const{top:s,bottom:r}=i.getBoundingClientRect();return s>=0&&r<=innerHeight});!t&&e||document.querySelector(t&&n?".panels":".right").scrollIntoView({block:"start"})})}function ha(){const n=rn.value==="local";of.textContent=n?"只唸 0–9 單碼，口令與兩位數請手填 · 限模擬資料":PM,V("speak").textContent=n&&!Br.local.ready()?"點麥克風載入離線包（約 50 MB）":"點擊麥克風開始報數"}try{location.protocol!=="file:"&&localStorage.getItem("perio.engine")==="local"&&(rn.value="local",ha())}catch{}document.documentElement.hasAttribute("data-local-only")&&(rn.options[0].disabled=!0,rn.value="local",ha());rn.onchange=()=>{try{localStorage.setItem("perio.engine",rn.value)}catch{}ha()};let Ko=!0,sc=!1;try{Ko=localStorage.getItem("perio.practice")!=="off"}catch{}for(const n of["三四五五二二","五五三四一一"])V("readingText").append(Object.assign(document.createElement("span"),{textContent:n}));function Ui(n){const t=V("mic").getBoundingClientRect().top;sc=n,V("reading").hidden=!Ko||!sc,V("readingOn").hidden=Ko,scrollBy(0,V("mic").getBoundingClientRect().top-t)}function lf(n){Ko=n;try{localStorage.setItem("perio.practice",n?"on":"off")}catch{}Ui(n||sc)}V("readingOff").onclick=()=>lf(!1);V("readingOn").onclick=()=>lf(!0);Ui(!1);function DM(n,t,e){if(!vt)return;const i=[...Gn].join(),s=[...vt.source.matchAll(/[0-9]/g)].map(a=>a.index),r=s.length-Tc(n);Gn=new Set(e);for(const a of t){const o=vt.spans.find(({offset:c})=>s[r+a]>=c&&s[r+a]<c+jn(vt.s)),l=o&&o.n+"-"+o.j;vt.loose.includes(l)&&Gn.add(l)}[...Gn].join()!==i&&Qc()}const $e=n=>V("speak").textContent=n;let Cs=new Set,rc=[],cf=0,oc;function hf(){uc.clear(),Cs=new Set(Gd(vt)),af(!0),oc=navigator.wakeLock?.request("screen").catch(()=>{})}function uf(){rc.forEach(clearTimeout),Gc(),qt=null,V("nextFace").hidden=!0,cf=performance.now(),rn.disabled=Oe.disabled=V("mic").disabled=!1,af(!1),V("status").textContent="● 待命中",oc?.then(n=>n?.release()),oc=null}const LM=300;function df(){rc.forEach(clearTimeout),rc=[LM,Po.unsaid,Po.odd,Po.short].map(n=>setTimeout(()=>{if(!qt)return;const t=[...new Set(Gd(vt))].filter(i=>!Cs.has(i));t.forEach(i=>Cs.add(i)),t.length&&ke("face",t.length);const e=Iv(vt,n);e&&(Cs.has(e.id)||(Cs.add(e.id),ke(e.tone),Ii()),V("suspect").textContent=e.text)},n))}function Jc(){_n.childElementCount&&(document.querySelector(".right").classList.add("spoken"),requestAnimationFrame(()=>_n.scrollIntoView({block:vt?.asks.length?"start":"nearest"})))}function ac(n){const t=V("broken");if(t.hidden=!n,t.replaceChildren(),!n)return;const e=vt?.spans.at(-1),i=vt&&te(vt.s);for(const[s,r]of[["b","語音中斷："+n],["span",(e?"最後收到 "+e.n+" "+en[e.j]+"第 "+(e.step+1)+(jn(ye())===1?" 個數字。":" 組。"):"這次還沒有收到數字。")+(i&&!i.wait?"請從 "+i.t.tooth+" "+en[i.j]+sn[i.j?2-i.p:i.p]+"繼續。":"")]])t.append(Object.assign(document.createElement(s),{textContent:r}))}async function IM(n){const t=V("mic");t.disabled=rn.disabled=!0,$e("正在載入中文模型…");try{await n.load(),$e("離線模型就緒，再點一次開始報數"),ke("saved")}catch{Ui(!1),$e("模型載入失敗，請確認網路與裝置空間"),ke("count")}finally{rn.disabled=t.disabled=!1}}async function ff(){const n=Br[rn.value],t=V("mic");if(t.disabled)return;if(kr(),ac(),!n.available()){$e("瀏覽器不支援語音，請使用文字或範例"),ke("count");return}if(Ui(!0),!n.ready())return IM(n);const e=Oe.value;if(!e.trim()){const h=Nv(ae,Wt,{picked:Hr,fewWords:n.fewWords});h!==Wt&&(Wt=h,fi(),Ui(!0))}const i=Bv(ye(),e,Me),s=i?e+" 繞回":e,r=new Set(Gn);let a="",o=!1,l=!1;rn.disabled=Oe.disabled=t.disabled=!0,qt={stop:()=>o=!0},Yc(),un(s),Ii(),$e("正在啟動麥克風…");function c(h,u){l||(l=!0,uf(),a||(Oe.value=e),Ii(),u?(ac(h),ke("alarm")):ke(Xd({said:a,draft:Me,doubt:Us})),u||Jc(),$e(h||(a?n.fewWords?"請逐點核對離線辨識結果":"請核對後寫入":"沒有收到語音，請重試或改用文字。")))}try{const h=await n.start({text(u,f){const d=a!==u.trim();a=u.trim(),i&&(u=u.replace(Hf,"")),un(s+" "+u),DM(u,f,r),d&&df()},ended:u=>c(u),broken:u=>c(u,!0),paused(u){u||ke("lost"),!a&&/Android/i.test(navigator.userAgent)&&Gc(),V("status").textContent="● 接回中",$e("語音停了一下，請等提示音再繼續");const f=vt&&te(vt.s);if(f&&!f.wait&&(f.left<3||vt.tail))for(const d of[r,Gn])d.add(f.t.tooth+"-"+f.j);Qc()},resumed(){ke("ready"),V("status").textContent="● 聆聽中",$e("已接回，請繼續報數")},capture:Mv});if(l)return;if(qt={stop(){t.disabled=!0,$e("正在處理剩餘語音…"),V("nextFace").hidden=!0,h.stop()},mark:h.mark},o)return qt.stop();t.disabled=!1,hf(),V("nextFace").hidden=!qt.mark,V("status").textContent="● 聆聽中",$e(n.fewWords?"離線報數中，再點一次停止":"再次點擊停止，核對後寫入"),ke(Uv(i))}catch{c("無法啟動語音，請確認麥克風權限",!0)}}V("mic").onclick=()=>qt?qt.stop():ff();const pf=(n,t)=>{try{const e=JSON.parse(localStorage.getItem(n));if(e?.key)return e}catch{}return t};let Fs=pf("perio.key",Gv),fr=pf("perio.next",Wv),Du=-1e3,Lu=-1e3,lc=!0;function mf(){const n=performance.now();!qt?.mark||n-Lu<400||(Lu=n,qt.mark())}V("nextFace").onclick=mf;const cc=()=>V("handsfree").textContent="按鍵與提示音（"+Do(Fs)+"，聲音"+(Vd()?"關":"開")+"）";cc();function UM(){const n=performance.now();if(n-Du<400)return;Du=n;const t=Vv({recording:!!qt,typed:Oe.value,state:ye(),draft:Me,live:vt,doubt:Us,fewWords:Br[rn.value].fewWords,more:oa(ae,Wt)});if(t==="stop")return qt.stop();if(t==="start")return ff();if(t==="confirm")return n-cf<700||Zc(!0);if(ke("count"),t==="full")return $e("全口都量完了");$e("還有提醒要看，請核對後點確認寫入"),_n.scrollIntoView({block:"center"})}addEventListener("pointerdown",()=>lc=!0,!0);addEventListener("keydown",n=>{n.key==="Tab"&&(lc=!1);const t=!!qt?.mark&&Cr(fr,n);if(!(t||Cr(Fs,n))||V("patient").open)return;const e=document.activeElement;if(!(e?.matches("input:not([type=checkbox])")&&/^(.|Enter)$/.test(n.key))&&!(!lc&&e?.matches("button,a,select,input"))&&!(Le.open&&!V("redo"))&&(n.preventDefault(),n.stopPropagation(),hc=!0,!n.repeat)){if(t)return mf();if(Le.open)return V("redo").disabled||V("redo").click();UM()}},!0);let hc=!1;addEventListener("keyup",n=>{hc&&(Cr(Fs,n)||Cr(fr,n))&&n.preventDefault(),hc=!1},!0);V("handsfree").onclick=()=>{if(qt)return;Ke('<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p>離線語音沒聽到「下一顆」時，可以在報數中按第二個鍵，或點畫面上的「下一顆」，效果和用說的一樣。</p><div class="row"><b id="nextNow"></b><button id="learnNext">換第二個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>');const n=()=>{V("keyNow").textContent="目前是 "+Do(Fs),V("nextNow").textContent="「下一顆」是 "+Do(fr)};n();let t;const e=i=>{t?.(),V("learnNote").textContent="請踩踏板，或按一下要用的鍵";const s=a=>{if(!Le.open||!V("learn")||a.key==="Escape")return r();if(!qd(a))return;if(a.preventDefault(),a.stopPropagation(),addEventListener("keyup",l=>l.preventDefault(),{capture:!0,once:!0}),Cr(i?Fs:fr,a)){V("learnNote").textContent="兩個鍵不能一樣，請換一個";return}const o={key:a.key||a.code,code:a.code||""};i?fr=o:Fs=o;try{localStorage.setItem(i?"perio.next":"perio.key",JSON.stringify(o))}catch{}r(),n(),cc(),V("learnNote").textContent="已改成 "+Do(o)},r=t=()=>{removeEventListener("keydown",s,!0),V("learnNote")&&(V("learnNote").textContent="")};addEventListener("keydown",s,!0)};V("learn").onclick=()=>e(!1),V("learnNext").onclick=()=>e(!0),V("soundOn").checked=!Vd(),V("soundOn").onchange=()=>{Dv(!V("soundOn").checked),cc()};for(const[i,{name:s}]of Object.entries(Wc)){const r=document.createElement("button");r.textContent="▷ "+s,r.onclick=()=>ke(i,1,!0),V("tones").append(r)}};V("scales").onclick=()=>{Ye()&&EM(Ke,ae,n=>{Ks.push({q:Wt,all:ae}),ae=n,Le.close(),fi()})};V("way").onclick=()=>{Ye()&&gM(Ke,ae,n=>{Ks.push({q:Wt,all:ae}),ae=n,ui()&&(Wt=js(te(ae[0])?.t.tooth??Wt*10)),Le.close(),fi()})};V("restNormal").onclick=()=>{Ye()&&TM(Ke,ye(),n=>{Le.close(),zr(n)})};V("export").onclick=()=>{if(Ye()){Ke("<h2>匯出全口 JSON</h2>"+ju(ae)+'<div id="unchecked"></div><p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。'+Df(ae).join("")+'要保留請用完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>'),th();for(let n of["std","full"])V(n).onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n==="std"?Pf(ae):_r(ae),null,2)],{type:"application/json"})),t.download=(di==="sample"?"PerioVoice-sample-":"PerioVoice-")+n+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),Le.close()}}};V("help").onclick=()=>Ke("<h2>操作指南 · SOP v3.0</h2><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。橘色虛框是少見的數值，請再確認一次，不會擋下寫入。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線語音首次需連線載入約 50 MB，只聽得懂 0–9 和六個口令：「下一顆」「出血」「重來」「返回」（就是繞回）「前往一六」（就是跳到 16）「跳過」。每面說完請接「下一顆」，數量不對會響低音，說「重來」再把那一面報一次就好。沒有出血不要用說的，可能聽成出血，最後按「其餘未出血」。10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」，量到一半才發現也可以說「一二缺牙」。每點先 PD 後 AL，每面三組。每面說完接「下一顆」，數量不對時會停在那一顆，不會往後錯。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。「一一外側遠心改四四」只改一點。「跳到一六」先報別顆，「跳過」留白，「從一三重報」清掉 13 之後的同一側再報。表格任何一格都可以直接點來填。空著的牙面會在換邊時列出來。</p><p>「三六植體」標成植體，第二個數字照存但不當成 AL。「一六外側根叉二」記下入口。「一六內側遠心溢膿」和出血分開記。</p><p>「報法」按鈕可以改成全顎路線，或每點只報 PD。只報 PD 時一面三個數字，有退縮再說「退縮一二一」或「正中退縮二」，牙齦蓋過牙冠說「蓋過三三三」，AL 由程式算。沒報邊緣時 AL 留空。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。「三四出血」是剛報的那一點，若也可能是量過的牙號會標橘框。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>");const gf=()=>!!vt?.asks.length&&(!qt||Cs.has(jd(vt).id));function Qc(){const n=vt?.spans||[],t=[...new Set(n.map(l=>l.n+"-"+l.j))];V("stream").hidden=!vt,V("faces").replaceChildren();const e=qt&&vt?.aside.at(-1);if(V("setAside").hidden=!e,V("setAside").textContent=e?"沒有記錄：「"+e+"」":"",!vt)return;const i=te(vt.s),s=n.at(-1),r=s&&!s.done,a=jn(vt.s)===1;V("streamLabel").textContent="即時草稿 · "+t.length+" 面 · "+(qt?"辨識中":"點牙位核對")+(vt.loose.length>1&&!_c(vt.s)?" · "+vt.loose.length+" 面還沒對齊":""),V("suspect").textContent=vt.tail?"核對 "+(s?.n??i?.t.tooth??"")+" 附近":r?"尚差 "+(2-s.step)+(a?" 個數字":" 組"):vt.warn.length?"請看下方提醒":a?"PD":"PD / AL",gf()&&(V("suspect").textContent=Wd(vt.asks[0])+(qt?"停止後":"")+"待確認"),qt&&s&&yv(t.filter(l=>!uc.has(l)||l===t.at(-1))),qt&&t.forEach(l=>uc.add(l));let o=!1;for(const l of t){const[c,h]=l.split("-").map(Number),u=document.createElement("button"),f=Fe(vt.s,c),d=mc(vt.s,c,h),g=Pi(f,h),x=g.map(y=>y.pd+"/"+y.al).join(" ");qt&&g.every(y=>y.pd!=null)&&(Ji.has(l)&&Ji.get(l)!==x&&Os.add(l),Ji.set(l,x));const m=Gn.has(l)||vt.broken.includes(l);(Os.has(l)||m)&&(u.className="revised",V("suspect").textContent=m?"可能漏碼，請核對橘框":"辨識有變動，請核對橘框");const p=vt.maybeTooth.find(y=>y.n===c&&y.j===h);p&&u.classList.add("revised"),g.some((y,v)=>Ni(g,v))&&(u.classList.add("revised"),o=!0),u.innerHTML="<b>"+c+" "+en[h]+"</b><small>"+[d[0],d[2]].map(y=>sn[h?2-y:y][0]).join(" → ")+"</small><span>"+d.map(y=>ca(f,Jt(f,h)[y])+(g[y].bop?"●":"")).join("　")+"</span>"+(p?"<small>也可能是 "+p.tooth+" 號牙</small>":""),u.dataset.tooth=c,u.disabled=!!qt,u.onclick=()=>_f(c,h),V("faces").append(u)}o&&!vt.tail&&!vt.asks.length&&!Os.size&&!Gn.size&&(V("suspect").textContent="數值少見，請再確認橘框"),V("faces").scrollLeft=V("faces").scrollWidth}let uc=new Set,Os=new Set,Gn=new Set,Ji=new Map;function _f(n,t){const e=vt.spans.filter(g=>g.n===n&&g.j===t);if(!e.length||e[0].step!==0)return Ke("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");const i=e[0].offset,s=jn(vt.s),r=s===1?"三個數字，例如 323":"三組，例如 34 34 56",a=e.length*s+(s===2&&e.at(-1).offset+2===vt.source.length-1&&/^[0-9]$/.test(vt.tail)?1:0),o=Fe(vt.s,n),l=mc(vt.s,n,t).map(g=>ca(o,Jt(o,t)[g])).join("　");Ke("<h2>"+n+" "+en[t]+" · 單面核對</h2><p>目前 "+l+'</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">'+[1,2,3,4,5,6,7,8].map(g=>"<option "+(g===a?"selected":"")+">"+g+"</option>").join("")+'</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報'+r+'" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>');const c=bv(n+"-"+t);c&&(V("clip").textContent="約略片段 · 依辨識時間定位",V("clip").append(c)),V("consume").onchange=()=>{V("range").textContent="從 "+vt.source.slice(i,i+ +V("consume").value)+" 開始取代"},V("consume").onchange(),V("replace").onclick=()=>{try{const g=pp(vt,n,t,V("fix").value,+V("consume").value);Os.delete(n+"-"+t),Gn.delete(n+"-"+t),Ji.delete(n+"-"+t),Le.close(),un(g)}catch(g){V("issue").textContent=g.message}};let h,u,f=!1;function d(g){h=null,!f&&(V("redo").disabled=!1,V("redo").textContent="重錄這一面",V("replace").disabled=!1,V("fix").disabled=!1,g&&(V("issue").textContent=g))}Le.onclose=()=>{f=!0,h?.stop(),c?.pause(),Le.onclose=null},V("redo").onclick=async()=>{if(h){h.stop();return}c?.pause(),V("issue").textContent="",u=!1,V("redo").textContent="停止",V("replace").disabled=!0,V("fix").disabled=!0;const g=(m,p=[])=>{f||(V("fix").value=m,V("issue").textContent=p.length?"有一碼拖得較長，可能是重複的數字少聽到一次，請核對。":"")};kr();const x=Br[rn.value];try{if(V("redo").disabled=!0,!x.available())throw Error();if(x.ready()||await x.load(),f)return;const m=await x.start({text:g,ended:d,broken(p){f||ke("alarm"),u=!0,d("語音中斷："+p)},paused(p){p||ke("lost"),f||(V("issue").textContent="語音停了一下，請等提示音")},resumed(){ke("ready"),f||(V("issue").textContent="已接回，請繼續")}});if(u)return;if(h=m,f)return h.stop();V("redo").disabled=!1,ke("ready")}catch{f||(V("redo").disabled=!1),d("無法啟動重錄，請手動修正")}}}V("simulate").onclick=()=>{if(!Ye())return;const n=te(ye()),t=jn(ye())===1;if(!n||n.wait){Ke("<h2>請先繞回或切換象限</h2>");return}let e=["三四","三四","五六出血","二三","三三","四五","六七","二三","三四"].slice(0,Qe(ye())[n.leg].faces.flatMap(a=>Jt(a.t,a.j)).filter(a=>a.pd===null).length);t&&(e=e.map((a,o)=>a[0]+(o%3===2?a.slice(2):"")));let i=0;const s=()=>{clearInterval(r),uf(),ha(),Ii(),ke(Xd({said:!0,draft:Me,doubt:Us})),Jc()};kr(),Ui(!1),qt={stop:s},Yc(),hf(),rn.disabled=Oe.disabled=!0,V("status").textContent="示範中",$e("模擬報數 · 點麥克風停止");const r=setInterval(()=>{i++,un(e.slice(0,i).map((a,o)=>a+(t?o%3===2?" ":"":" ")).join("")),df(),i===e.length&&s()},650)};const di=location.pathname.split("/").pop().split(".")[0];di==="sample"&&(ae=Ep(),document.querySelector("h1").textContent="模擬測資",V("testLink").textContent="新紀錄",V("testLink").href="./",Ap());location.protocol==="file:"&&(V("testLink").hidden=!0);const pr="perio.tab.v1."+location.pathname;let No=di!=="sample"&&di!=="patient"&&location.protocol!=="file:",Bs="",Iu;function NM(){if(!No)return;const n=_r(ae),e=JSON.stringify(n)===JSON.stringify(_r(Xc()))?"":JSON.stringify({data:n,q:Wt,route:ae[0].route,places:ae.map(({leg:i,at:s})=>({leg:i,at:s})),unchecked:ae.map(i=>!!i.unchecked),loose:ae.map(Ki)});if(Bs!==e)try{e?sessionStorage.setItem(pr,e):sessionStorage.removeItem(pr),Bs=e,V("saved").textContent=e?"已確認資料暫存於本分頁":"本分頁暫存 · 限模擬資料"}catch{try{sessionStorage.removeItem(pr)}catch{}Bs="",V("saved").textContent="暫存失敗，請匯出備份"}}function FM(){V("unchecked").replaceChildren(...kv(ae).map(n=>{const t=document.createElement("div"),e=document.createElement("button"),i=document.createElement("button");return t.className="row warn",e.textContent="去看",e.dataset.jump=n.q||1,i.textContent="已核對",i.onclick=()=>{const s=Wt;ui()||(Wt=n.q),zr({...structuredClone(ye()),unchecked:!1}),Wt=s,wn(),th()},t.append((n.q?Ai[n.q-1]:"全口")+"還沒核對",e,i),t}))}function th(){V("unchecked")&&FM(),Le.querySelectorAll("[data-jump]").forEach(n=>n.onclick=()=>{Wt=Hr=+n.dataset.jump,Le.close(),wn(),document.querySelector(".left").scrollIntoView({block:"start"})})}function xf(n,t){ae=n,Wt=t,Ks=[],Le.close(),fi()}function OM(){Ke('<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>');const n=V("recordFile");n.onchange=async()=>{const t=n.files[0];if(V("candidate").replaceChildren(),V("loadError").textContent="",!!t)try{if(t.size>5e5)throw Error("檔案超過 500 KB。");const e=await t.text();if(!n.isConnected||n.files[0]!==t)return;const i=Jo(Wu(JSON.parse(e),[],la()),ae[0].route),s=Mc(i);V("candidate").innerHTML="<p>已測 "+s.done+" / "+s.total+" 點，缺牙 "+s.missing+" 顆，BOP 已記 "+s.checked+" 點。</p>"+bM(i)+'<p>匯入會取代這份紀錄與復原歷史。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';for(const r of i)r.unchecked=!zv(r);V("acceptFile").onclick=()=>xf(i,i.length===1?js(te(i[0])?.t.tooth??11):i.find(r=>te(r))?.q??1)}catch(e){n.isConnected&&n.files[0]===t&&(V("loadError").textContent=e instanceof SyntaxError?"無法解析 JSON，原紀錄未變更。":e.message)}}}function Uu(){Ye()&&(Ke("<h2>全口核對</h2>"+ju(ae)+'<div id="unchecked"></div><div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button class="danger" id="resetChart">清空紀錄</button></div><p class="auditNote">只暫存已確認的資料。關閉分頁前請匯出完整版。共用裝置使用後請清空。</p>'),th(),V("saveFile").onclick=()=>V("export").click(),V("importFile").onclick=OM,V("resetChart").onclick=()=>{Ke('<h2>清空本分頁的紀錄？</h2><p>所有象限、暫存與復原歷史將一併清除。需要保留請先匯出完整版。</p><button id="erase" class="danger">確認清空</button>'),V("erase").onclick=()=>xf(Xc(),1)})}function BM(){if(!(di==="sample"||di==="patient")&&(V("recordBar").hidden=!1,V("manage").onclick=Uu,V("toVoice").onclick=()=>document.querySelector(".right").scrollIntoView({block:"start"}),V("saved").textContent=No?"本分頁暫存 · 限模擬資料":"僅此頁，請匯出備份",!!No))try{if(Bs=sessionStorage.getItem(pr)||"",!Bs)return;const n=JSON.parse(Bs),t=Wu(n.data,[],la()),e=Jo(t,Fu(n.route)?n.route:"sop",n.places??n.wrapped?.map(s=>s?{leg:1}:null)),i=Mc(e);if(!Number.isInteger(n.q)||n.q<1||n.q>4)throw Error();e.forEach((s,r)=>{s.unchecked=!!n.unchecked?.[r],Zi(s,n.loose?.[r]??[])}),ae=e,Wt=n.q,V("saved").textContent="已復原本分頁的確認資料",Ke("<h2>本分頁有先前紀錄</h2><p>已復原 "+i.done+" / "+i.total+" 點，停在 Q"+Wt+'。未確認草稿與錄音不會復原。請核對後再繼續。</p><button id="resume" class="solid">繼續這份紀錄</button><button id="reviewOld">核對或清空</button>'),V("resume").onclick=()=>Le.close(),V("reviewOld").onclick=Uu}catch{No=!1;try{sessionStorage.removeItem(pr)}catch{}V("saved").textContent="暫存不可用，請匯出備份"}}BM();window.addEventListener("beforeunload",n=>{(qt||Oe.value.trim())&&(n.preventDefault(),n.returnValue=!0)});const kM=location.hash.slice(1)||di,dc=[...V("views").children];(dc.find(n=>n.dataset.view===kM)||dc.find(n=>n.dataset.view==="pano")).click();window.addEventListener("hashchange",()=>dc.find(n=>n.dataset.view===location.hash.slice(1))?.click());di==="patient"&&Bd(mv(),Un,!0);
