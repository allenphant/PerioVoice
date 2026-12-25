(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const rr={mobility:{nhi:{name:"健保紀錄表",note:"健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",grades:[[0,"檢查過，不會搖"],[1,"已會搖"],[2,"頰舌側水平搖動小於 1 mm"],[3,"頰舌側水平搖動 1 mm 以上"],["D","垂直方向可下壓"]]},miller:{name:"Miller",note:"和健保表的數字不同，這裡的 3 代表垂直也會動。",grades:[[0,"檢查過，只有正常的微小晃動"],[1,"水平搖動增加，最多 1 mm"],[2,"水平搖動超過 1 mm"],[3,"水平和垂直都會搖"]]}},furcation:{hamp:{name:"Hamp",note:"依水平探入的深度分級。健保表記的是幾 mm，目前還不能記。",grades:[[0,"檢查過，探不進根叉"],[1,"水平探入 3 mm 以內"],[2,"水平探入超過 3 mm，沒有貫穿"],[3,"貫穿到另一側"]]},glickman:{name:"Glickman",note:"依骨頭破壞的程度分級。",grades:[[0,"檢查過，沒有根叉病變"],[1,"只影響軟組織，骨頭流失輕微"],[2,"骨頭部分破壞，沒有貫穿"],[3,"貫穿，開口被牙齦蓋住"],[4,"貫穿，看得到開口"]]}}},ze={mobility:"動搖度",furcation:"根叉"},tn=Object.keys(ze),ec={mobility:"nhi",furcation:"hamp"},om={name:"標準未註明",note:"舊檔沒有寫用哪一套標準。",grades:[0,1,2,3].map(n=>[n,n?"意思未註明":"檢查過，正常"])},Kn=(n,t)=>rr[n][t]??om,fa=(n,t,e)=>Kn(n,t).grades.some(([i])=>i===e),Wr=n=>[n.mobility?"M"+n.mobility:"",n.furcation?"FI"+n.furcation:""].filter(Boolean),Je=["近心","正中","遠心"],he=n=>n?"內側":"外側",Dn=(n,t)=>Je[n?2-t:t],Nr=(n=[])=>n.map(t=>"先看 "+t.n+" "+he(t.j)+Dn(t.j,t.p)+"，那一點可能是 "+t.tooth+" 號牙。").join(""),Jd=n=>n===1||n===4,nc=n=>Jd(n.q)?[...n.teeth].reverse():n.teeth,Vi=(n,t)=>Jd(n)!==!!t?[2,1,0]:[0,1,2],rh=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],oh=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],du={sop:{name:"SOP v3.0 分象限",note:"一次一個象限，外側從門牙往後，繞回後內側回到門牙。"},arch:{name:"全顎，下顎先外側",note:"上顎外側 18 到 28，內側回來。下顎外側 48 到 38，內側回來。"},archInner:{name:"全顎，下顎先內側",note:"上顎外側 18 到 28，內側回來。下顎內側 48 到 38，外側回來。"}},Qd=n=>Object.hasOwn(du,n);function ws(n,t,e){return{j:t,jaw:e,name:(e??"")+he(t),list:n.map((i,s)=>{const r=n[s-1],a=n[s+1],o=a&&Math.floor(a/10)===Math.floor(i/10)?a>i:i>r;return{n:i,order:o!==!!t?[0,1,2]:[2,1,0]}})}}const tl=n=>[...n].reverse(),el=new Map;function tf(n,t){const e=n+t;if(!el.has(e)){const i=Array.from({length:8},(s,r)=>t*10+r+1);el.set(e,n==="sop"?[ws(i,0),ws(tl(i),1)]:[ws(rh,0,"上顎"),ws(tl(rh),1,"上顎"),ws(oh,+(n==="archInner"),"下顎"),ws(tl(oh),+(n!=="archInner"),"下顎")])}return el.get(e)}const Ln=["buccal","lingual"],ps=["mesial","mid","distal"],ef=n=>({quadrant:Math.floor(n/10),tooth:n,is_missing:!1,is_implant:!1,mobility:null,mobility_scale:ec.mobility,furcation:null,furcation_scale:ec.furcation,report:"pair",measurements:Object.fromEntries(Ln.map((t,e)=>[t,(e?[...ps].reverse():ps).map(i=>({site:i,pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null}))]))});function oo(n){return{q:n,route:"sop",leg:0,at:null,h:[],teeth:Array.from({length:8},(t,e)=>ef(10*n+e+1))}}const Sn=n=>n.teeth.filter(t=>!t.is_missing),Ie=(n,t)=>n.teeth.find(e=>e.tooth===+t),$t=(n,t)=>n.measurements[Ln[t]],Bn=n=>[...$t(n,0),...$t(n,1)],ms=n=>n.tooth%10>=6||[14,24].includes(n.tooth),Ms=n=>n.teeth[0].report,Zn=n=>Ms(n)==="pd"?1:2,Gi=(n,t)=>n.is_implant||t.pd===null?null:n.report==="pd"?t.margin_mm===null?null:t.pd+t.margin_mm:t.al,Ei=(n,t)=>$t(n,t).map(e=>({...e,al:Gi(n,e)})),La=(n,t)=>!!n.skipped?.includes(Ln[t]);function Ge(n){return tf(n.route,n.q).map(({list:t,...e})=>({...e,faces:t.map(({n:i,order:s})=>({t:Ie(n,i),j:e.j,order:s})).filter(({t:i})=>!i.is_missing)}))}const fu=(n,t,e)=>tf(n.route,n.q).find(i=>i.j===e&&i.list.some(s=>s.n===+t)).list.find(i=>i.n===+t).order,pu=({t:n,j:t})=>$t(n,t).filter(e=>e.pd===null).length,Ko=n=>pu(n)>0&&!La(n.t,n.j);function ie(n){const t=Ge(n),{faces:e}=t[n.leg],i=n.at?e.findIndex(c=>c.t.tooth===n.at):0,s=e.slice(Math.max(0,i)).find(Ko);if(s){const c=s.order.find(l=>$t(s.t,s.j)[l].pd===null);return{t:s.t,j:s.j,p:c,left:pu(s),order:s.order,leg:n.leg,wait:!1,gaps:[]}}const r=t.slice(0,n.leg+1).flatMap(c=>c.faces.filter(Ko)),a=t.slice(n.leg+1).some(c=>c.faces.some(Ko));if(!r.length&&!a)return null;const o=e.at(-1)??r[0];return{t:o.t,j:o.j,p:o.order[0],left:0,order:o.order,leg:n.leg,wait:!0,gaps:r}}const Ia=n=>{const t=ie(n);return!t||t.wait&&!t.gaps.length},Gs=n=>Sn(n).length&&!ie(n)?3:n.leg?2:n.h.length?1:0;function mo(n,t,e){n.leg=t,n.at=null;const i=ie(n);return e&&(i?.wait||i?.t.tooth!==e)&&(n.at=e),n}const am={pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null};function nl(n,t,e){for(const i of $t(t,e))Object.assign(i,am);jr(t,e,!1),n.h=n.h.filter(i=>i.n!==t.tooth||i.j!==e),ds(n,hs(n).filter(i=>i!==ic(t.tooth,e)))}const ic=(n,t)=>n+"-"+t,hs=n=>n.loose??[];function ds(n,t){t.length?n.loose=[...new Set(t)]:delete n.loose}function jr(n,t,e){const i=Ln.filter((s,r)=>r===t?e:La(n,r));i.length?n.skipped=i:delete n.skipped}function nf(n,t,e,i,{pd:s,al:r=null}){const a=$t(t,e)[i];a.pd===null&&n.h.push({n:t.tooth,j:e,p:i}),Object.assign(a,{pd:s,al:t.report==="pd"?null:r}),jr(t,e,!1)}const mu=n=>n.mobility!==null||n.furcation!==null||Bn(n).some(t=>t.pd!==null||t.bop!==null||t.pus!==null);function or(n,t,e){n[t]=e,t==="furcation"&&delete n.furcation_sites;const i=n.unsure?.filter(s=>s!==t);i?.length?n.unsure=i:delete n.unsure}const sf=n=>ms(n)?n.tooth%10<6?["mesial","distal"]:n.tooth<30?["buccal","mesial","distal"]:["buccal","lingual"]:[];function lm(n,t,e){const i={...n.furcation_sites};e===null?delete i[t]:i[t]=e;const s=Object.values(i);or(n,"furcation",s.length?Math.max(...s):null),s.length&&(n.furcation_sites=i)}const ao=(n,t)=>Sn(n).filter(e=>e[t]===null&&(t==="mobility"||ms(e)&&!e.is_implant));function gu(n,t){for(const e of ao(n,t))or(e,t,0);return n}function pa(n,t,e){const i=n.teeth.findIndex(o=>o.tooth===+t),{mobility_scale:s,furcation_scale:r,report:a}=n.teeth[i];n.teeth[i]=Object.assign(ef(+t),{mobility_scale:s,furcation_scale:r,report:a,is_missing:e}),n.h=n.h.filter(o=>o.n!==+t),ds(n,hs(n).filter(o=>!o.startsWith(t+"-"))),n.at===+t&&(n.at=null)}function rf(n,t){for(const e of n.flatMap(i=>i.teeth))e.report=t;return n}function of(n,t){n.h=[],n.at=null,n.leg=0;const e=Ge(n),i=r=>r.faces.some(a=>pu(a)<3);for(const r of e)for(const{t:a,j:o,order:c}of r.faces)for(const l of c)$t(a,o)[l].pd!==null&&n.h.push({n:a.tooth,j:o,p:l});if(t&&e[t.leg])return n.leg=t.leg,Ie(n,t.at)&&(n.at=t.at),n;const s=e.findIndex(r=>r.faces.some(Ko));return n.leg=s<0?e.length-1:s&&!i(e[s])?s-1:s,Sn(n).length||(n.leg=0),n}function Ua(n,t,e=[]){const i=n.flatMap(a=>a.teeth),s=t!=="sop",r=a=>n.some(o=>o.unchecked&&o.teeth.some(c=>a.includes(c)));return(s?[i]:[1,2,3,4].map(a=>i.slice(8*a-8,8*a))).map((a,o)=>{const c={q:s?0:o+1,route:t,leg:0,at:null,h:[],teeth:a};return r(a)&&(c.unchecked=!0),ds(c,n.flatMap(hs).filter(l=>a.some(u=>l.startsWith(u.tooth+"-")))),of(c,e[o])})}const af=n=>{const t=n.flatMap(e=>e.teeth);return[1,2,3,4].map(e=>({q:e,h:n.flatMap(i=>i.h).filter(i=>Math.floor(i.n/10)===e),teeth:t.slice(8*e-8,8*e).map(i=>({...i,measurements:Object.fromEntries(Ln.map((s,r)=>[s,Ei(i,r)]))}))}))},li={pdMin:1,pdDeep:10,probe:15,recession:5,overlap:4,margin:7,step:5};function wi(n,t){const{pd:e,al:i=null,margin_mm:s=null}=n[t];if(e==null)return"";const r=i!==null&&s===null,a=r?i-e:0,o=Math.max(...[n[t-1],n[t+1]].map(c=>c?.pd==null?0:Math.abs(c.pd-e)));return[e<li.pdMin&&"PD 是 "+e,e>=li.pdDeep&&"PD 有 "+e,i>li.probe&&"AL 超過 "+li.probe,a>=li.recession&&"AL 比 PD 多 "+a,-a>=li.overlap&&"PD 比 AL 多 "+-a,s>=li.margin&&"退縮有 "+s,-s>=li.margin&&"牙齦蓋過 "+-s,o>=li.step&&"和旁邊的點差 "+o].filter(Boolean).join("、")}const gs=n=>n.flatMap(t=>t.teeth);function Or(n){const t=n.flatMap(Sn),e=t.flatMap(Bn),i=e.filter(a=>a.bop!=null),s=e.filter(a=>a.pd!=null),r=i.filter(a=>a.bop).length;return{total:e.length,done:s.length,checked:i.length,positive:r,odd:t.flatMap(a=>[Ei(a,0),Ei(a,1)]).reduce((a,o)=>a+o.filter((c,l)=>wi(o,l)).length,0),deep:s.filter(a=>a.pd>=6).length,missing:32-t.length}}const Na=5;function cm(n){const t=gs(n).filter(r=>!r.is_missing),e=r=>!r.is_implant,i=r=>r.map(a=>a.tooth),s=t.filter(r=>Bn(r).some(a=>a.pd>=Na));return{teeth:i(s.filter(e)),implants:i(s.filter(r=>r.is_implant)),partial:i(t.filter(r=>e(r)&&!s.includes(r)&&Bn(r).some(a=>a.pd===null)))}}function um(n){const{teeth:t,implants:e,partial:i}=cm(n),s=r=>r.length?"（"+r.join("、")+"）":"";return"PD ≥ "+Na+" mm 共 "+t.length+" 顆牙"+s(t)+(e.length?"，另有植體 "+e.join("、"):"")+(i.length?"。還有 "+i.length+" 顆沒量完":"")}function Mn(n,t){if(!n)throw Error(t)}function ah(n,t){return Number.isInteger(n)&&n>=0&&n<=t}function hm(n,t,e){const i=t+"_scale",s=n[0]?.[i];return Mn(n.every(r=>r?.[i]===s),ze[t]+"混用了不同的分級標準。"),s===void 0?n.some(r=>r?.[t])?null:e:(Mn(s===null||Object.hasOwn(rr[t],s),ze[t]+"的分級標準無法辨識。"),s)}const dm=n=>gs(n).map(t=>({quadrant:t.quadrant,tooth:t.tooth,is_missing:t.is_missing,mobility:lh(t.mobility),furcation:lh(t.furcation),measurements:Object.fromEntries(Object.entries(t.measurements).map(([e,i])=>[e,i.map(s=>({site:s.site,pd:s.pd,al:t.report==="pd"?Gi(t,s):s.al}))]))})),lh=n=>n==="D"?3:Math.min(n??0,3);function fm(n){const t=gs(n),e=t.filter(a=>a.is_implant),i=t.filter(a=>a.report==="pd").flatMap(a=>Bn(a).filter(o=>o.pd!==null&&Gi(a,o)===null)),s=[e.length&&e.map(a=>a.tooth).join("、")+" 是植體，標準版沒有這個欄位，看起來會像自然牙。",i.length&&"有 "+i.length+" 點沒有 AL，因為沒報牙齦邊緣，標準版會留空。"].filter(Boolean);return[...tn.flatMap(a=>{const o=n.flatMap(l=>ao(l,a)).length,c=t.filter(l=>l[a]==="D"||l[a]>3);return[o&&ze[a]+"還有 "+o+" 顆未記，標準版會照舊寫成 0。",c.length&&c.map(l=>l.tooth).join("、")+" 的"+ze[a]+"是 "+c[0][a]+"，標準版只有 0 到 3，會寫成 3。"].filter(Boolean)}),...s]}function pm(n){const t=n[0]?.report;return Mn(n.every(e=>e?.report===t),"檔案混用了不同的報法。"),Mn(t===void 0||t==="pair"||t==="pd","檔案的報法無法辨識。"),t??(n.some(e=>Object.values(e?.measurements??{}).flat().some(i=>i?.pd!=null&&i.al===null))?"pd":"pair")}const il=(n,...t)=>n==null||t.includes(n);function mm(n,t,e){if(!n)return null;let{pd:i,al:s,margin_mm:r=null,cej:a=null,bop:o=null,pus:c=null}=n;const l=i!==null;if(l&&!ah(i,19)||!il(o,!0,!1)||!il(c,!0,!1))return null;if(t==="pair"){if((l?!ah(s,19):s!==null)||r!==null||a!==null)return null}else if(!e&&l&&s!==null&&([r,s]=[s-i,null]),s!==null||!il(a,"hidden")||r!==null&&(!l||!Number.isInteger(r)||i+r<0))return null;return{pd:i,al:s,margin_mm:r,cej:a,bop:o,pus:c}}function lf(n,t=[],e={}){Mn(Array.isArray(n)&&n.length===32,"請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。");const i=Object.fromEntries(tn.map(o=>[o,hm(n,o,e[o])])),s=pm(n),r=n[0].report!==void 0,a=new Map(n.map(o=>[o?.tooth,o]));return[1,2,3,4].map(o=>{const c=oo(o);for(const u of c.teeth){const h=a.get(u.tooth),f=u.tooth+" 號牙";Mn(h&&h.quadrant===o&&typeof h.is_missing=="boolean",f+" 的編號或缺牙狀態有誤。"),u.is_missing=h.is_missing,u.is_implant=h.is_implant??!1,u.report=s,Mn(typeof u.is_implant=="boolean"&&!(u.is_implant&&u.is_missing),f+" 的植體狀態有誤。");for(const d of tn){const g=d+"_scale",v=!(g in h),m=!u.is_missing&&(d==="mobility"||ms(u)&&!u.is_implant);let p=h[d],y=!v&&!!h.unsure?.includes?.(d);Mn(p===null?!v:fa(d,i[d],p),f+" 的分級不適用。"),v&&p===0&&(p=null,y=!0),Mn(m||p===null,f+(u.is_missing?" 同時有缺牙與檢查資料。":" 的分級不適用。")),u[d]=p,i[d]!==void 0&&(u[g]=i[d]),y&&m&&p===null&&(u.unsure??=[]).push(d)}if(h.furcation_sites){const d=Object.entries(h.furcation_sites);Mn(d.length&&d.every(([g,v])=>sf(u).includes(g)&&fa("furcation",i.furcation,v))&&Math.max(...d.map(([,g])=>g))===u.furcation,f+" 的根叉位置有誤。"),u.furcation_sites={...h.furcation_sites}}h.skipped&&(Mn(!u.is_missing&&Array.isArray(h.skipped)&&h.skipped.length&&h.skipped.every(d=>Ln.includes(d)),f+" 的留白記號有誤。"),u.skipped=Ln.filter(d=>h.skipped.includes(d)));for(const[d,g]of Object.entries(u.measurements)){const v=h.measurements?.[d];Mn(Array.isArray(v)&&v.length===3,f+" 的位點數量有誤。");for(const m of g){const p=mm(v.find(y=>y?.site===m.site),s,r);Mn(p,f+" 的位點或數值有誤。"),Mn(!u.is_missing||Object.values(p).every(y=>y===null),f+" 同時有缺牙與檢查資料。"),Object.assign(m,p)}}}const l=t[o-1];return of(c,l===!0?{leg:1}:l&&typeof l=="object"?l:null)})}function gm(n){return[1,2,3,4].map(t=>{const e=n.length===4?n[t-1]:n[0],i=Sn(e).filter(l=>l.quadrant===t),s=i.flatMap(Bn),r=s.filter(l=>l.pd!==null).length,a=ie(e),o=Ge(e).slice(0,e.leg+1).flatMap(l=>l.faces).filter(l=>a?.gaps.some(u=>u.t===l.t&&u.j===l.j)),c=s.length?r===s.length?"完成":a?a.wait?o.length?"漏 "+o[0].t.tooth+" "+he(o[0].j):"待繞回":a.t.quadrant===t?a.t.tooth+" "+he(a.j)+Dn(a.j,a.p):"還沒報完":"其餘留白":"全缺牙";return{q:t,total:s.length,done:r,next:c}})}function cf(n){const t=Or(n),e=t.total-t.done;return`<div class="summaryBox"><b>${t.done} / ${t.total} 位點</b> · 缺牙 ${t.missing} 顆<br>PD ≥ 6 mm 共 ${t.deep} 點<br>${um(n)}<br>BOP 陽性 ${t.positive} / 已檢 ${t.checked} 點 · 未記 ${t.total-t.checked} 點${t.odd?`<br><span class="warn">數值少見，請再確認 ${t.odd} 點</span>`:""}</div>
 <div class="checkRows">${gm(n).map(({q:i,total:s,done:r,next:a})=>`<button data-jump="${i}"><b>Q${i}</b><span>${r} / ${s}</span><span>${a}</span></button>`).join("")}</div><p class="auditNote">${e?"還有 "+e+" 個位點未量測，匯出時以 null 保留。":"已無待測位點。"} 未記 BOP 不算陰性。${tn.map(i=>{const s=n.flatMap(r=>ao(r,i)).length;return s?ze[i]+"還有 "+s+" 顆未記，不算正常。":""}).join("")}</p>`}function _m(n,t,e){let i=0,s="",r=!1,a=4,o=6;n.innerHTML=`<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;const c=y=>n.querySelector(y),l=c(".cScroll"),u=c(".cRow"),h=c("#cFold"),f=[...n.querySelectorAll(".cSides button")],[d,g]=n.querySelectorAll("select");let v;function m(){for(const[y,M,x,R]of[[d,1,o-1,a],[g,a+1,19,o]])y.innerHTML=Array.from({length:x-M+1},(E,C)=>"<option>"+(M+C)+"</option>").join(""),y.value=R}m(),d.onchange=g.onchange=()=>{a=+d.value,o=+g.value,m(),e(a,o)},f.forEach((y,M)=>y.onclick=()=>{i=M,r=!1,p(!0)}),h.onclick=()=>{r=!r,p(!0)},u.onclick=y=>{const M=y.target.closest("[data-tooth]");M&&t(+M.dataset.tooth)};function p(y){const{s:M,n:x,current:R,draft:E}=v,C=nc(M),S=Vi(M.q,i);if(c("#cName").textContent="Q"+M.q+" 判讀"+(E?" · 草稿":""),f.forEach((O,H)=>{O.textContent=he(H),O.setAttribute("aria-pressed",H===i)}),h.textContent=r?"展開":"收合",h.setAttribute("aria-expanded",!r),c("#cBody").hidden=r,r)return;const _=C.map(O=>{const H=i?O.measurements.lingual:O.measurements.buccal;return S.map(B=>H[B])}),T=_.flat().some(O=>O.al>10)?20:10;c(".cLabels small").innerHTML="0<br>"+T;const D=l.scrollLeft;let U="",k="",W=!1;u.innerHTML=C.map((O,H)=>{const B=_[H],Q=rt=>'<span class="cValues">'+B.map((gt,St)=>{const yt=gt[rt],At=rt==="bop",tt=R&&!R.wait&&R.t.tooth===O.tooth&&R.j===i&&R.p===S[St],K=At?yt?"positive":"":rt==="al"?"cBlue":yt>=o?"critical":yt>=a?"elevated":"",pt=At?yt?"出血":yt===!1?"未出血":"未記錄":yt==null?"未測":yt+" mm",dt=At?"":wi(i?O.measurements.lingual:O.measurements.buccal,S[St]);return`<i title="${O.tooth} ${he(i)}${Dn(i,S[St])} ${rt.toUpperCase()} ${pt}${dt&&"，請再確認："+dt}" class="${K} ${tt?"cNext":""} ${yt==null?"cBlank":""} ${dt&&"odd"}">${At?yt?"●":yt===!1?"−":"○":yt??"–"}</i>`}).join("")+"</span>";B.forEach((rt,gt)=>{if(O.is_missing||rt.al==null){W=!1;return}const St=(3*H+gt)*24+12,yt=4+32*rt.al/T;U+=(W?"L":"M")+St+" "+yt,W=!0,k+='<circle cx="'+St+'" cy="'+yt+'" r="2.6"/>'});const st=Wr(O).join(" ");return`<button class="cTooth ${O.tooth===x?"cActive":""} ${O.is_missing?"cAbsent":""}" data-tooth="${O.tooth}"><strong>${O.tooth} <small>${st}</small></strong>${O.is_missing?"<span>缺牙</span>":Q("bop")+Q("pd")+Q("al")}</button>`}).join("")+`<svg role="img" aria-label="AL 折線，向下增加，0 至 ${T} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${U}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${k}</g></svg>`;const F=u.querySelector(".cActive");l.scrollLeft=y&&F?F.offsetLeft+(F.offsetWidth-l.clientWidth)/2:D}return(y,M,x,R,E)=>{const C=M+"/"+x+"/"+(E?y.h.length:""),S=C!==s||!l.clientWidth;S&&(i=x),s=C,v={s:y,n:M,current:R,draft:E},p(S)}}const ys=(n,t)=>{const e=t.charCodeAt(0)-n.charCodeAt(0),i=String.fromCharCode(n.charCodeAt(0)+9),s=RegExp("["+n+"-"+i+"]","g");return r=>r.replace(s,a=>String.fromCharCode(a.charCodeAt(0)+e))},Xr=ys("0","０"),Pn=ys("0","₀"),xm=ys("0","٠"),Oa=ys("０","0"),vm=ys("₀","0"),Mm=ys("٠","0"),Fa=ys("⑴","①"),Zo=n=>Mm(vm(Oa(n))),ym=n=>String.fromCharCode(9312+n-10),uf=n=>String.fromCharCode(9332+n-10),en=n=>{const t=Fa(Oa(n));return t>="①"&&t<="⑩"?t.charCodeAt(0)-9312+10:Number(t)},Sm=[[/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g,"$1外側"],[/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g,"$1內側"],[/(?:buccal|labial|facial)(?:\s*side)?/g,"外側"],[/(?:palatal|lingual)(?:\s*side)?/g,"內側"],[/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g,"外側"],[/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g,"內側"],[/mesi(?:al|o)|近中/g,"近心"],[/dist(?:al|o)|远心|遠中|远中/g,"遠心"],[/mid(?:dle)?|中央|中間|中间|中點/g,"正中"],[/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g,"$2$1"],[/(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,"未出血"],[/(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,"出血"],[/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g,"都"],[/missing|缺失/g,"缺牙"],[/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g,"動搖度"],[/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g,"根叉"],[/(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,(n,t,e)=>t+{one:1,two:2,three:3}[e]],[/(動搖度|根叉)\s*(?:class|grade|degree)/g,"$1"],[/(?:其他|其它|其余|剩下)的?/g,"其餘"],[/下[一1]?(?:[顆颗棵課课刻科克]|[個个]牙?)|\bnext(?:\s*tooth)?/g,"下顆"],[/(?:[這这那][一1]?[顆颗]\s*)?(?:跳過|跳过|略過|略过|\bskip\b)/g,"跳過"],[/跳至|先量|先報|先报|回到/g,"跳到"],[/从/g,"從"],[/(?:開始|开始)?(?:重新報|重新报|重报|重唸|重念)/g,"重報"],[/(從\s*[^\s，,。]{2,4}?)\s*(?:開始|开始)?(?:重報|重來|重来)/g,"$1重報"],[/\bimplant\b|植牙|植体/g,"植體"],[/(?:not?|without|無|无|沒有|没有|沒|没|未)\s*(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿|膿|脓)/g,"未溢膿"],[/(?:有\s*)?(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿)/g,"溢膿"],[/(?:更)?改(?:成|為|为)?/g,"改"],[/(?:沒有|没有|沒|没|無|无)\s*(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)|看不到\s*cej/g,"無退縮"],[/(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)/g,"退縮"],[/(?:牙齦|牙龈)?(?:蓋過|盖过)(?:\s*cej)?/g,"蓋過"],[/[換换]到?([上下])[顎腭颚]/g,"換$1顎"],[/[換换]到?外側/g,"換外側"],[/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g,"不對"],[/[換换]到?內側/g,"換內側"],[/绕回|繞迴|[換换][側邊面]/g,"繞回"],[/重来/g,"重來"],[/上[一1][颗顆]/g,"上一顆"],[/号/g,"號"],[new RegExp("(?<=[0-9一二三四五六七八號])\\s*(?:和|跟|與|及|還有)\\s*(?=[0-9一二三四十])","g"),"、"]],bm=/^\s*(?:繞回|绕回|繞迴|[換换]到?(?:(?:內|内|外|頰|颊|唇|顎|腭|舌)[側侧]|[上下][顎腭颚])|換側|換邊|換面)/,Em=n=>Sm.reduce((t,[e,i])=>t.replace(e,i),n.toLowerCase()),sc=n=>n.replaceAll("動搖度","M").replaceAll("根叉","F").replace(/上一顆|重來/g,"R").replace(/[零〇一二兩三四五六七八九幺]/g,t=>"0012234567891"["零〇一二兩三四五六七八九幺".indexOf(t)]).replace(/十([0-9]?)/g,(t,e)=>ym(10+Number(e))).replace(/([MF])其餘正常/g,(t,e)=>"其餘"+e+"0").replace(/([MF])正常/g,(t,e)=>e+"0").replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g,"$1x").replace(/([MF][0-9d①-⑩])[度級级]/g,"$1"),Tm=/[0-9①-⑩０-９⑴-⑽]/,ma=/那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g,wm=/^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞])+$/,Am=/1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g,_s="[零〇一二兩三四五六七八九幺十0-9０-９⑴-⑽]",ch=RegExp("(?:"+_s+")+","y"),uh=RegExp("一(?:點|下|會|起|直|樣|定|邊|些|半)|"+_s+"+(?:秒|分鐘|個|次|天|週|歲|年|遍)","y"),Rm=RegExp("(?:動搖度|根叉)(?:其餘正常|正常|未檢查|沒檢查|沒有檢查|未記|d|"+_s+"[度級级]?)?|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞]|上一顆|重來|"+ma.source+"|"+_s,"y"),rc="\\s、,，。；;！!？?",Cm=RegExp("["+rc+"]+|[^"+rc+"]+","g"),Pm=RegExp("^["+rc+"]"),Fr="",Jo="",_u="[ "+Fr+"]*",Dm="[ 、"+Fr+"]*",Oi="[1-4][1-8]",hf="外側|內側|缺牙|植體|M|F",Lm=RegExp("([2-4]?)([②-⑨])(?=(?: *、 *(?:"+Oi+"|[2-4]?[②-⑨])(?:號牙?)?)*(?:號|"+_u+"(?:"+hf+")))","g"),Im=RegExp("(?<![0-9])((?:"+Oi+" *、 *)+)(?=[₁-₄][₁-₈])","g"),Um=RegExp("((?:跳到|從) *)(?:("+Oi+")|([2-4]?)([②-⑨]))","g"),Nm=RegExp("((?:"+Oi+Dm+")+)(?=[₁-₄][₁-₈]"+_u+"缺牙)","g"),Qo=n=>n%10-Math.floor(n/10)>=4,oc=n=>{const t=[];for(let e=0;e<n.length;e+=2)t.push(n.slice(e,e+2).join("/"));return t.join(" ")},kr=(n,t)=>{if(t===2)return oc(n);const e=[];for(let i=0;i<n.length;i+=3)e.push(n.slice(i,i+3).join("/"));return e.join(" ")};function Om(n,t){const e=[];let i=0;const s=r=>(r.lastIndex=i,r.exec(n)?.[0]??"");for(;i<n.length;){let r="",a="",o;for(;!s(uh)&&(o=s(Rm));)[r,i]=[r+o,i+o.length];if(i<n.length){const d=r.match(RegExp("(?:"+ma.source+")+$"))?.[0]??"";[r,a]=[r.slice(0,r.length-d.length),d]}for(r&&e.push({piece:r,code:sc(r.replace(ma,""))});i<n.length&&((o=s(uh))||!s(ch));)[a,i]=[a+(o||n[i]),i+(o.length||1)];if(!a)continue;const c=s(ch),l=sc(c).length%(t===1?3:2),u=c.slice(0,l),h=!l&&c.length<=6&&i+c.length===n.length,f=RegExp(_s+"$").exec(r)?.[0]??"";e.push({piece:a,lead:f,tight:!!f&&!!c&&a.length===2,code:Jo,stretch:a,label:a+(l?u:h?c:""),drop:l||(h?c.length:0),whole:!!c&&!l,talk:a.length>1&&!l,open:!c||/^[上下這那]$/.test(a)&&c.length<2&&i+1===n.length})}return e}const df=n=>n.length>42?n.slice(0,40)+"…":n,Fm={"⊖":"負","⊕":"正","⊟":"減","⊞":"加"},km={負:"⊖",负:"⊖","-":"⊖","−":"⊖","－":"⊖",minus:"⊖",正:"⊕","+":"⊕","＋":"⊕",plus:"⊕",減:"⊟",减:"⊟",加:"⊞"},Bm=n=>n.replace(RegExp("(minus|plus|[負负正減减加]|[-−－+＋])(?=[\\s、,，]*"+_s+")","g"),(t,e,i,s)=>/[-−－+＋]/.test(e)&&/[0-9０-９]$/.test(s.slice(0,i))&&!RegExp("(?:退縮|蓋過)(?:"+_s+"|[-+\\s⊖⊕⊟⊞])*$").test(s.slice(0,i))?e:km[e]),ff=n=>n>=10?uf(+n):Xr(String(+n)),zm="(1[0-9]|[0-9])\\s*/\\s*(1[0-9]|[0-9])";function Hm(n,t,e=2){const i=E=>jn(E,e),s=Em(Oa(n).replaceAll("／","/")),r=(e===1?Bm(s):s).replace(e===1?/(?:1[0-9]|[0-9])(?:\s*\/\s*(?:1[0-9]|[0-9]))+/g:RegExp(zm,"g"),E=>" "+E.split("/").map(C=>ff(C.trim())).join("")+" "),a=[],o=[],c=[];for(const E of r.match(Cm)??[]){if(Pm.test(E)){o.push({piece:E,code:/、/.test(E)?"、":" "});continue}const C=sc(E.replace(ma,"")).replace(/^((?:[0-9①-⑩]|號牙?)+)沒有$/,"$1缺牙");!C||wm.test(C)?o.push({piece:E,code:C}):Tm.test(C.replace(Am,""))?o.push(...Om(E,e)):(a.push(i(E)),o.push({piece:E,code:Fr}))}let l=o.map(E=>E.code).join("").replace(/([MF]) +(?=[0-9dx①-⑩])/g,"$1").replace(Um,(E,C,S,_,T)=>C+Pn(S??(_||"1")+(en(T)-10))).replace(Lm,(E,C,S)=>(C||"1")+(en(S)-10)).replace(RegExp("("+Oi+")(?:號牙?|(?="+_u+"(?:"+hf+")))","g"),(E,C)=>Pn(C)).replace(/號牙?/g,"").replace(Nm,(E,C,S,_)=>{const T=E.match(RegExp(Oi,"g"));return!t.h.length&&!/[0-9①-⑩０-９⑴-⑽] *$/.test(_.slice(0,S))&&new Set(T).size===T.length&&T.every(D=>xu(t,D))?E.replace(RegExp(Oi,"g"),Pn):E}).replace(Im,E=>E.replace(RegExp(Oi,"g"),C=>(e===1||Qo(+C)?Pn:xm)(C)));const u=E=>i(E.map(C=>C.piece).join(""));o.forEach((E,C)=>{if(!E.stretch)return;const S=u(o.slice(0,C)),_=u(o.slice(C+1)),T=i(E.label),D=[];E.whole&&D.push({label:"不收「"+i(E.stretch)+"」，後面的數字照收",text:S+" "+_}),(!E.whole||E.drop)&&D.push({label:"略過這段",text:S+" "+_.slice(E.drop)}),c.push({label:T,note:"聽不懂「"+T+"」，裡面有數字，漏掉的話後面會錯位。",choices:D,said:i(E.stretch),items:[],offset:0,end:0,talk:E.talk?i(E.stretch):null,stretch:E.stretch,lead:E.lead,tight:E.tight,open:E.open&&!/\S/.test(u(o.slice(C+2)))})});const h=[],f=o.findIndex(E=>E.stretch),d=l.indexOf(Jo),g=(e===1?Vm:pf)(d<0?l:l.slice(0,d),t);if(g.ask){const E=d<0?"":" "+u(o.slice(f));for(const C of g.ask.choices)C.text+=E;h.push({items:[],offset:0,end:0,...g.ask})}l=g.code+(d<0?"":l.slice(d)),e===2&&(l=Fa(l));let v="",m=!1,p=!1;const y=new Set,M=new Set,x=new Set,R=new Map;for(const E of l){if(E==="、"&&(p=!0),E===Fr&&M.add(v.length),E===Jo&&R.set(v.length,[...R.get(v.length)??[],c.shift()]),[" ","、",Fr,Jo].includes(E)){m=!0;continue}p&&x.add(v.length),p=!1,m&&y.add(v.length),m=!1,v+=E}return{marked:v,starts:y,commas:x,talk:M,unread:R,asks:h,aside:a}}const xu=(n,t)=>n.teeth.some(e=>!e.is_missing&&String(e.tooth)===t);function Vm(n){return{code:n.replace(new RegExp("(?<![0-9①-⑩０-９⑴-⑽₀-₉])(?:1[0-5]|[0-9])(?: +(?:1[0-5]|[0-9])(?![0-9①-⑩０-９⑴-⑽₀-₉]))+(?![0-9①-⑩０-９⑴-⑽₀-₉])","g"),t=>t.trim().split(/ +/).map(ff).join(""))}}function yr(n,t=15){let e=[[]];for(const i of n){const s=en(i),r=s>10&&i>="①"&&i<="⑩";e=e.flatMap(a=>r?[[...a,s],[...a,10,s-10]]:[[...a,s]]),e.length>64&&(e.length=64)}return e.filter(i=>i.every(s=>s<=t))}function pf(n,t){const e=n.replace(/([MF])[0-9①-⑩]/g,"$1$1");for(const{0:i,index:s}of e.matchAll(/[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g)){const r=e.slice(s+i.length),a=/^ *(?:近心|正中|遠心|都)*未?(?:出血|溢膿)/.test(r)&&i.slice(-2),o=a&&xu(t,a)?i.slice(0,-2).trimEnd():i,c=Gm(o),l=c??Wm(i,r,t);if(!l)continue;const u=s+(l.skip??0),h=s+(c?o:i).length,f=g=>jn(n.slice(0,u)+" ")+g+jn(" "+n.slice(h)),d=n.slice(0,u)+l.code+n.slice(h);return l.choices?{code:d,ask:{label:df(jn(n.slice(u,h)).trim()),note:l.note,choices:l.choices.map(({label:g,insert:v})=>({label:g,text:f(v)}))}}:(n=d,pf(n,t))}return{code:n}}const ga=n=>" "+n.map(t=>t>=10?uf(t):Xr(String(t))).join("")+" ",mf=n=>n.map(t=>({label:df(oc(t)),insert:oc(t)}));function Gm(n){const t=n.match(/[0-9①-⑩]+/g)?.find(r=>/[②-⑩]/.test(r)&&r[1]);if(!t)return null;let e=n.indexOf(t);n.slice(0,e).replace(/[ 、]/g,"").length%2&&(e=n.slice(0,e).search(/[^ 、][ 、]*$/));let i=[{values:[],deep:!1}];for(const r of n.slice(e).match(/[^ 、]+/g))for(const a of r){const o=en(Fa(Oa(a))),c=o>10&&r[1]&&/[②-⑩]/.test(a),l=({values:u,deep:h},...f)=>({values:[...u,...f],deep:h||a>="①"&&a<="⑩"&&f[0]>15});i=i.flatMap(u=>c?[l(u,o),l(u,10,o-10)]:[l(u,o)]),i.length>64&&(i.length=64)}if(i=i.filter(r=>r.values.length%2===0),!i.length)return null;const s=i.filter(r=>!r.deep);return s.length&&(i=s),i=i.map(r=>r.values),s.length===1?{skip:e,code:ga(i[0])}:{skip:e,code:ga(i[0]),note:"「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",choices:mf(i.slice(0,6))}}function Wm(n,t,e){const i=n.match(/[^ 、]+/g);if(i.length<2||!i.every(a=>/^(?:[0-9]|1[0-5])$/.test(a))||!i.some(a=>a[1])||/^[ 、]*(?:[₁-₄]|未?(?:出血|溢膿))/.test(t)&&i.every(a=>xu(e,a)))return null;const s=i.map(Number),r=[...i.join("")].map(Number);return s.length%2?null:r.length%2?{code:ga(s)}:{code:ga(r),note:"兩位數有兩種讀法。也可以改打 10/11 這種寫法。",choices:mf([s,r])}}function jn(n,t=2){return t===1&&(n=n.replace(/[０-９⑴-⑽]+/g,e=>" "+kr([...e].map(en),1)+" ")),Zo(Fa(n).replace(/([₁-₄][₁-₈])/g," $1號").replace(/([١-٤][١-٨])/g," $1、").replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g,e=>/^[０-９①-⑩]{2}$/.test(e)&&/[０-９]/.test(e)?" "+[...e].map(i=>i>="①"&&i<="⑩"?en(i):i).join("/")+" ":e)).replace(/[①-⑩]/g,e=>" 十"+" 一二三四五六七八九"[en(e)-10].trim()+" ").replace(/([MF])x/g,"$1未檢查").replaceAll("R"," 重來 ").replaceAll("下顆"," 下一顆 ").replaceAll("M","動搖度").replaceAll("F","根叉").replace(/[⊖⊕⊟⊞]/g,e=>Fm[e]).replace(/[\u0001\u0002]/g," ")}function de(n,t){if(!n)throw Error(t)}const Ke="[1-4][1-8]",mi="(?:近心|正中|遠心)",Fi="[0-9①-⑩⑴-⑽]",go=n=>n.match(/../g),Fe=n=>RegExp("^"+n),De={signTeeth:Fe("((?:"+Ke+")+)(未)?(出血|溢膿)"),sites:Fe("((?:"+Ke+")+)(外側|內側)("+mi+"+|都)(未)?(出血|溢膿)"),sideless:Fe("("+Ke+")("+mi+"+|都)(未)?(出血|溢膿)"),sign:Fe("(外側|內側)?("+mi+"+|都)?(未)?(出血|溢膿)"),missing:Fe("((?:"+Ke+")+)缺牙"),implant:Fe("((?:"+Ke+")+)植體"),grade:Fe("((?:"+Ke+")+)([MF])([0-9dx①-⑩])"),entrance:Fe("("+Ke+")?(外側|內側近心|內側遠心|內側|近心|遠心)F([0-9x①-⑩])"),rest:Fe("其餘([MF])0"),restDry:Fe("其餘未(出血|溢膿)"),next:Fe("下顆"),wrap:Fe("(繞回|換內側|換外側|換[上下]顎)"),notMissing:Fe("不對(?=((?:"+Ke+")+)缺牙)"),back:Fe("(?:R|重報|不對(?=[0-9①-⑩⑴-⑽]))"),again:Fe("(從)?("+Ke+")(外側|內側)?重報"),jump:Fe("跳到("+Ke+")(外側|內側)?"),skip:Fe("("+Ke+")?(外側|內側)?跳過"),clear:Fe("("+Ke+")清空"),change:Fe("("+Ke+")?(外側|內側)?("+mi+")?改("+Fi+"+)"),margin:Fe("("+Ke+")?(外側|內側)?("+mi+")?(退縮|蓋過)("+Fi+"+)"),signed:Fe("(?:(?:"+Ke+")?(?:外側|內側)?(?:"+mi+")?(?:退縮|蓋過)"+Fi+"*)?[⊖⊕⊟⊞](?:"+Fi+"|[⊖⊕⊟⊞])*"),noMargin:Fe("("+Ke+")?(外側|內側)?("+mi+")?無退縮")},jm=RegExp("^(?:"+Ke+")+缺牙"),Xm=RegExp("從("+Ke+")(外側|內側)?重報"),$m=RegExp("^(?:"+Fi+"\\s*(?=下顆))?(?:下顆)?((?:"+Fi+"|\\s)*)(?:下顆)?\\s*R"),hh=/[0-9①-⑩]/,zn=/[0-9①-⑩⑴-⑽]/,Sr=n=>+(n==="內側"),qm=n=>ps[Je.indexOf(n)];function vu(n,t){let e=structuredClone(n),i=[],s=[],r=[],a=[],o="",c="",l=new Set,u=new Set,h=new Set,f=new Map,d="",g=[],v=[],m=[],p=[];const y=Zn(e),M=y===1,x=w=>{const X=Ie(e,w);return de(X,"請確認目前象限與牙位 "+w),X},R=w=>{let X=x(w);return de(!X.is_missing,w+" 已標記缺牙"),X},E=(w,X)=>w+" "+he(X),C=e.h.at(-1);let S=C?$t(x(C.n),C.j)[C.p]:null,_=C?{n:C.n,j:C.j}:null,T=null,D=!1,U=!1;const k=w=>{w?e.straddled=!0:delete e.straddled},W=w=>/^[₀-₉]{2}/.test(c.slice(w)),F=w=>/^[٠-٩]{2}/.test(c.slice(w)),O=w=>/^[０-９]{2}/.test(c.slice(w)),H=w=>W(w)||!O(w)&&Sn(e).some(X=>String(X.tooth)===o.slice(w,w+2)),B=()=>{const w=ie(e);return w&&!w.wait?{n:w.t.tooth,j:w.j,p:w.p,step:3-w.left}:null},Q=(w,X=c.length)=>jn(Array.from(c.slice(w,X),(b,$)=>($&&l.has(w+$)?" ":"")+b).join(""),y),st=w=>[...f.entries()].filter(([X])=>X>=w).reduce((X,[b,$],et,ut)=>X+$.map(it=>" "+it.said).join("")+" "+Q(b,ut[et+1]?.[0]),Q(w,[...f.keys()].find(X=>X>=w))),rt=w=>{const X=Q(0,w);return jm.test(o.slice(w))?X:X.replace(/不對\s*$/," 重來 ")},gt=(w,X,b,$,et)=>{g.push({label:b,note:$,items:[],offset:w,end:w+X,choices:et.map(([ut,it])=>({label:ut,text:rt(w)+" "+jn(it,y)+" "+st(w+X)}))}),i.push(b+" 待確認")},St=(w,X)=>Ge(e)[e.leg].faces.findIndex($=>$.t.tooth===w&&$.j===X),yt=(w,X,b)=>{const $=a.find(it=>it.n===w&&it.j===X),et=$t(x(w),X),ut=$?$.stored:et.some(it=>it.pd!==null);return rt($?$.offset:b)+(ut?" "+w+"號"+he(X)+"重報 ":" ")},At=()=>{const w=hs(e);return Ge(e).flatMap(X=>X.faces).map(X=>({n:X.t.tooth,j:X.j})).filter(X=>w.includes(ic(X.n,X.j)))},tt=w=>At().every(X=>X.n===w.t.tooth&&X.j===w.j),K=w=>{const X=At(),[b]=X,$=z=>X.some(Y=>Y.n===z.n&&Y.j===z.j),et=a.filter($),ut=X.filter(z=>et.find(Y=>Y.n===z.n&&Y.j===z.j)?.stored??!et.some(Y=>Y.n===z.n&&Y.j===z.j)),{faces:it}=Ge(e).find(z=>z.faces.some(Y=>Y.t.tooth===b.n&&Y.j===b.j)),nt=it.slice(it.findIndex(z=>z.t.tooth===b.n)).map(z=>({n:z.t.tooth,j:z.j,t:z.t})).filter(z=>$t(z.t,z.j).some(Y=>Y.pd!==null)),I=z=>z.n+"號"+he(z.j)+"重報 ";return{label:"從 "+E(b.n,b.j)+" 重報",text:rt(et[0]?.offset??w)+" "+(ut.length?nt.every($)&&X.every(z=>z.j===b.j)?"從"+I(b):[...ut].reverse().map(I).join("")+(ut[0].n===b.n&&ut[0].j===b.j?"":"跳到"+b.n+"號"+he(b.j)+" "):"")}},pt=(w,{label:X,note:b,options:$=[],range:et=!1,open:ut=!1,partial:it=!1,fill:nt})=>{const I=B(),z=o.slice(w),Y=z.match(Xm);if(Y){const[,Nt,Yt]=Y,ge=St(+Nt,Yt?Sr(Yt):I?.j??ie(e)?.j),Ne=I?St(I.n,I.j):1/0;if(ge>=0&&ge<=Ne){i.push("放棄後面沒對齊的內容");for(const un of[...f.keys()])un<=w+Y.index&&f.delete(un);const In=At().filter(un=>{const hn=St(un.n,un.j);return hn>=0&&hn<ge});return et&&In.length&&s.push(In.map(un=>E(un.n,un.j)).join("、")+" 沒有對齊過，你從 "+Nt+" 重報，請核對。"),w+Y.index}}const mt=z.match($m),Ct=At(),Ft=e.h.at(-1);if(mt&&Ct.length===1&&Ct[0].n===Ft.n&&Ct[0].j===Ft.j&&mt[1].replace(/\s/g,"").length<6){const Nt=w+mt[0].length-1;i.push("放棄後面沒對齊的內容");for(const Yt of[...f.keys()])Yt<=Nt&&f.delete(Yt);return Nt}const ce=[];et&&Ct.some(Nt=>Nt.n!==I?.n||Nt.j!==I.j)?ce.push(K(w)):I?ce.push({label:"從這一面重報",text:yt(I.n,I.j,w)}):ce.push({label:"從這裡重報",text:rt(w)});for(const Nt of I?p:[])Nt.n===I.n&&Nt.j===I.j&&ce.push({label:"前面那句是 "+Nt.tooth+" 號牙，不是深度",text:Nt.text});g.push({label:X,note:b,items:[],offset:w,end:w,halt:!0,since:z.slice(1).match(/下顆|R/g)?.length??0,open:ut,partial:it,at:I&&{n:I.n,j:I.j,p:I.p},choices:[...ce,...$]});for(const Nt of nt??[]){const Yt=ie(e);if(!Yt||Yt.wait)break;ot(Yt,[Nt],w,1)}throw Error(b)},dt=()=>{const w=ie(e),X=Ge(e)[w.leg].faces,b=St(w.t.tooth,w.j);return X.slice(b+1).find($=>$t($.t,$.j).every(et=>et.pd===null))?.t.tooth},xt=()=>{const w=At(),X=B()??w.at(-1),[b=X]=w;return b.n!==X.n||b.j!==X.j?E(b.n,b.j)+"到 "+E(X.n,X.j):E(X.n,X.j)},Pt=w=>M?w.left+" 個數字":w.left+" 組",Bt=(w,X,b)=>{const $=ie(e);if(!$||$.wait||$.left===3)return null;const et=dt(),ut=st(w+X),it=tt($);return pt(w,{label:b,range:!0,note:E($.t.tooth,$.j)+"還差 "+Pt($)+"就說「"+b+"」。"+(it?"":xt()+" 沒有對齊，")+"後面的還沒存。",options:et&&it&&zn.test(Zo(ut))&&b==="下一顆"?[{label:$.t.tooth+" 先留白，後面從 "+et+" 照收",text:yt($.t.tooth,$.j,w)+" 跳到"+et+"號 "+ut}]:[]})},N=()=>{ds(e,[]),D=!0,k(!1)},ee=(w,X)=>{const b=go(X[1]).map((et,ut)=>({n:+et,at:w+ut*2})),$=b.findIndex(et=>W(et.at));return{teeth:b,doubtful:B()?$<0?b.length-1:$:0}},Ht=w=>{const X=w.slice(1).map((b,$)=>Math.sign(b-w[$]));return X.every(b=>b&&b===X[0])},zt=(w,X)=>{const{teeth:b,doubtful:$}=ee(w,X),et=B()?.step;return b.every(ut=>H(ut.at))&&(!$||Ht(b.map(ut=>ut.n)))&&!(et&&$&&(et+$)%3===0&&b.slice(0,$).every(ut=>!F(ut.at)&&!Qo(ut.n)))},Lt=(w,X,b)=>{const{teeth:$,doubtful:et}=ee(w,X);if(!et)return $.map(nt=>nt.n);const ut=X[0].slice(X[1].length),it=nt=>nt.map(I=>I.n).join("、");return gt(w,X[0].length,it($)+b,it($.slice(0,et))+" 是牙號，還是深度？",Array.from({length:et+1},(nt,I)=>[(I?"深度 "+$.slice(0,I).map(z=>[...String(z.n)].join("/")).join(" ")+"，":"")+it($.slice(I))+" 號"+b,$.map((z,Y)=>(Y<I?Xr:Pn)(String(z.n))).join("")+ut])),[]},ne=w=>w==="都"?Je:w.match(RegExp(mi,"g")),V=(w,X,b)=>$t(w,X).find($=>$.site===qm(b)),ht=w=>{const X=B();return!!X&&ne(w).every(b=>Dn(X.j,X.p)===b||V(x(X.n),X.j,b).pd!==null)},vt={出血:"bop",溢膿:"pus"},Tt=(w,X,b,$,et,ut=!0)=>{const it=R(w),nt=ne(b).filter(I=>V(it,X,I).pd===null);for(const I of ne(b))V(it,X,I)[vt[et]]=!$;nt.length&&!$&&r.push(E(w,X)+nt.join("、")),i.push(E(w,X)+(b==="都"?"三點":b)+" "+$+et),_={n:w,j:X,said:ut}},L=w=>Sn(e).some(X=>X.tooth===w&&Bn(X).some(b=>b.pd!==null)),A=w=>(!a.length||B()?.step===0)&&L(w),j=w=>{const X=Math.floor(w/10);return X>=2&&w%10-X<=3},lt=w=>{const X=d.match(De.signTeeth);if(!X)return null;const b=go(X[1]),$=w+2*b.length-2,et=b.every((nt,I)=>!I||h.has(w+2*I)),ut=!M&&!W($)&&B();if(!et&&(!Ht(b)||zn.test(o[w-1]??"")||ut?.step)||ut&&j(+b.at(-1))&&!(b.length>1&&et&&b.every(nt=>L(+nt))))return null;const it=go(X[1]).map((nt,I)=>({n:+nt,offset:w+I*2,depth:null}));return it.every(nt=>H(nt.offset))?{items:it,no:!!X[2],what:X[3],label:it.map(nt=>nt.n).join("、")+(X[2]??"")+X[3],offset:w,end:w+X[0].length}:null},ft=w=>{let X=w,b=w;for(;X>0&&!l.has(X)&&zn.test(o[X-1]);)X--;for(;b<o.length&&zn.test(o[b])&&!(++b!==w&&l.has(b)););return{from:X,to:b}},ot=(w,X,b,$)=>{const{t:et,j:ut,p:it,left:nt}=w,I=et.tooth;if(nt===3){const Y=Mt(w.leg),mt=Y.indexOf(I),Ct=e.h.at(-1),Ft=U?mt-1:Ct&&Ct.j===ut&&Y.includes(Ct.n)?Y.indexOf(Ct.n):w.leg&&!e.at?mt-1:e.at?Y.indexOf(e.at)-1:-1,ce=Y.slice(Ft+1,mt),Nt=ce.filter(ge=>x(ge).is_missing),Yt=ce.filter(ge=>!x(ge).is_missing);Nt.length&&s.push(Nt.join("、")+" 缺牙，請確認本組屬於 "+I),Yt.length&&s.push(Yt.join("、")+" 之前已經報過，這組記到 "+I+"，請核對")}U=!1;const z=nt<3&&!a.some(Y=>Y.n===I&&Y.j===ut);S=$t(et,ut)[it],nf(e,et,ut,it,{pd:X[0],al:X[1]}),ds(e,[...hs(e),ic(I,ut)]),_={n:I,j:ut},a.push({n:I,j:ut,p:it,step:3-nt,done:nt===1,offset:b,size:$,stored:z}),D=!1,i.push(I+" "+he(ut)[0]+Dn(ut,it).replace(/心|正/,"")+" "+X.join("/"))},Mt=w=>{const X=e.teeth.filter($=>$.is_missing);for(const $ of X)$.is_missing=!1;const b=Ge(e)[w].faces.map($=>$.t.tooth);for(const $ of X)$.is_missing=!0;return b},_t=(w,X)=>{const b=Bt(w,X[0].length,"繞回");if(b!==null)return b;const $=ie(e),et=Ge(e);de($,"這裡已經量完"),de(e.h.length,"請先完成外側三個位點");const ut=$.wait?$.gaps:et.slice(0,e.leg+1).flatMap(z=>z.faces).filter(z=>$t(z.t,z.j).some(Y=>Y.pd===null)&&!z.t.skipped?.includes(z.j?"lingual":"buccal"));if(ut.length){const z=[...new Set(ut.map(Ft=>Ft.j))].map(Ft=>he(Ft)+" "+ut.filter(ce=>ce.j===Ft).map(ce=>ce.t.tooth).join("、")).join("，"),Y=ut[0],mt=At().length?xt():"",Ct="跳到"+Y.t.tooth+"號"+he(Y.j);throw g.push({label:"繞回",note:z+" 還沒報完，還不能換邊。"+(mt&&mt+" 沒有對齊，前面可能漏報了一面。"),items:[],offset:w,end:w,halt:!0,at:{n:Y.t.tooth,j:Y.j},choices:[...mt?[K(w)]:[],{label:"回去報 "+E(Y.t.tooth,Y.j),text:rt(w)+" "+Ct+" "},{label:"這幾面留白，換邊",text:rt(w)+" "+ut.map(Ft=>Ft.t.tooth+"號"+he(Ft.j)+"跳過").join(" ")+" "+Q(w)}]}),Error(g.at(-1).note)}const it=et[e.leg+1],[,nt]=X;de(it,"這裡已經量完"),de(nt==="繞回"||nt==="換內側"&&it.j===1||nt==="換外側"&&it.j===0||it.jaw===nt.slice(1)&&it.jaw!==et[e.leg].jaw,"接下來是"+it.name+"，請確認要去的地方"),mo(e,e.leg+1),N(),U=!0;const I=ie(e);return i.push("繞回 "+(I?E(I.t.tooth,I.j):it.name)),S=_=null,null},Rt=(w,X)=>{const b=R(w),$=Ge(e),et=X?Sr(X):ie(e)?.j??$[e.leg].j,ut=$.findIndex(it=>it.j===et&&it.faces.some(nt=>nt.t===b));return{t:b,j:et,leg:ut}},Ot=(w,X,b,$)=>{const et=bt(w,X);if(!et)return null;const{n:ut,j:it}=et,nt=x(ut),I=b.map(Y=>V(nt,it,Y)),z=X[0].replace(RegExp(Fi+"+$"),"")+($??"");return I.some(Y=>Y.pd===null)?pt(w,{label:z,note:E(ut,it)+"還沒有深度，先報深度才能記牙齦邊緣。"}):$&&I.some((Y,mt)=>Y.pd+$[mt]<0)?pt(w,{label:z,note:E(ut,it)+"算出來 AL 會小於 0，有一個量錯了，請重量。",options:[{label:"先不收牙齦邊緣",text:rt(w)+" "+st(w+X[0].length)}]}):(I.forEach((Y,mt)=>Object.assign(Y,$?{margin_mm:$[mt],cej:null}:{margin_mm:null,cej:"hidden"})),i.push(E(ut,it)+b.map((Y,mt)=>$?Y+($[mt]<0?" 蓋 "+-$[mt]:" 退 "+$[mt])+(nt.is_implant?"":"，AL "+Gi(nt,I[mt])):Y+" 看不到 CEJ").join("、")),_={n:ut,j:it},null)},bt=(w,X)=>{const b=+(X[1]??_?.n),$=X[2]?Sr(X[2]):b===_?.n?_.j:void 0;if(de(b,"請先報數，或說出牙號和位置"),R(b),$!==void 0)return{n:b,j:$};const et=X[0].slice(X[1].length);return gt(w,X[0].length,Q(w,w+X[0].length).trim(),b+" 是哪一側？",[...[0,1].map(ut=>[b+" 號"+he(ut),Pn(String(b))+he(ut)+c.slice(w+X[1].length,w+X[1].length+et.length)])]),null},It=(w,X)=>fu(e,w,X).map(b=>Dn(X,b));try{if(!M)for(const[,w,X]of t.replaceAll("／","/").replace(/[０-９]/g,Zo).matchAll(/(\d+)\s*\/\s*(\d+)/g))de([w,X].every(b=>/^(?:1[0-9]|[0-9])$/.test(b)),"PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。");for({marked:c,starts:l,commas:h,talk:u,unread:f,asks:g,aside:v}=Hm(t,e,y),d=o=Zo(c);;){let w,X=null;const b=o.length-d.length,$=!M&&zn.test(d[0]??"")&&!W(b);for(const I of $?[b,b+1]:[b]){const z=B(),Y=I>b;u.delete(I)&&z&&(z.step||Y)&&m.push(z.n+"-"+z.j);const mt=f.get(I);if(!mt||X!==null)continue;const[Ct,...Ft]=mt;if(Ct.talk&&!Y){v.push(Ct.talk),z&&(z.step||Ct.tight)&&m.push(z.n+"-"+z.j),Ft.length?f.set(I,Ft):f.delete(I),X=b;continue}X=pt(b,{...Ct,label:Y?Ct.lead+Ct.stretch:Ct.label,options:Ct.choices})}if(X!==null){d=o.slice(X);continue}if(!d)break;const et=I=>I===null?!1:(d=o.slice(I),!0);if(b>=(g.at(-1)?.end??0)&&(!M||W(b))){const I=lt(b);if(I){for(const z of I.items)R(z.n);g.push(I)}}const ut=g.at(-1),it=ut?.items.find(I=>I.offset===b);if(it&&!W(b)){const I=B();it.depth=I&&{n:I.n,j:I.j,p:I.p}}const nt=M&&zn.test(d[0])&&!W(b);if(it&&!it.depth)w=[d.slice(0,ut.end-b)],i.push(ut.label+" 待確認");else if(nt){const{to:I}=ft(b),z=ie(e),Y=c.slice(b,I),mt=o.slice(I).match(/^(未)?(出血|溢膿)/);if(de(z,Nr(p)+"本象限已完成，請切換象限或補註"),z.wait)w=Xt(z,b);else{const Ct=Ne=>z.left===3?Ne%3===0:Ne===z.left,Ft=yr(Y),ce=Ft.filter(Ne=>Ct(Ne.length)),Nt=o.slice(I-2,I),Yt=mt&&I-b>=2&&!ce.length&&H(I-2)&&yr(Y.slice(0,-2)).filter(Ne=>!Ne.length||Ct(Ne.length));let ge=ce;if(Yt?.length&&(ge=Yt,!Yt[0].length)){const Ne=Nt+(mt[1]??"")+mt[2];R(Nt),w=[Nt+mt[0]],g.push({items:[{n:+Nt,offset:b,depth:null}],no:!!mt[1],what:mt[2],label:Ne,offset:b,end:b+w[0].length}),i.push(Ne+" 待確認")}if(!w){!ge.length&&I===o.length&&!f.has(I)&&Ft.some(hn=>hn.length<z.left)&&(ge=Ft.filter(hn=>hn.length<z.left));const In=[...Y].map(en).join(" ");if(ge.length!==1){const hn=pt(b,{label:jn(Y,1).trim(),note:ge.length>1?"「"+In+"」有不同的拆法，請選一種。":z.left<3?E(z.t.tooth,z.j)+"還差 "+Pt(z)+"，這段的數量不對。":"「"+In+"」不是三個一組，"+E(z.t.tooth,z.j)+" 沒有對齊。",open:I===o.length,partial:I===o.length&&Ft.length===1,fill:I===o.length&&Ft.length===1?Ft[0]:null,options:ge.length>1?ge.slice(0,4).map(vr=>({label:kr(vr,1),text:rt(b)+" "+kr(vr,1)+" "+st(I)})):[]});if(et(hn))continue}let un=b;for(const hn of ge[0])ot(ie(e),[hn],un,1),un=Math.min(un+1,I-1);w=[o.slice(b,Yt?.length?I-2:I)]}}}else if((w=d.match(De.notMissing))&&zt(b+2,[w[1]+"缺牙",w[1]])){const I=e.h.at(-1)?.n;if(go(w[1]).includes(String(I))){const{j:z}=e.h.at(-1);nl(e,x(I),z),i.push("清掉 "+E(I,z));for(let Y=a.length-1;Y>=0;Y--)a[Y].n===I&&a[Y].j===z&&a.splice(Y,1);S=_=null}}else if((w=d.match(De.missing))&&zt(b,w)){const I=Lt(b,w,"缺牙"),z=I.filter(Y=>mu(x(Y)));if(z.length)gt(b,w[0].length,I.join("、")+"缺牙",z.join("、")+" 已有檢查資料，標成缺牙會清掉。",[["清掉 "+z.join("、")+" 的資料，標成缺牙",z.map(Y=>Pn(String(Y))+"清空").join("")+I.map(Y=>Pn(String(Y))).join("")+"缺牙"],["略過「"+I.join("、")+"缺牙」",""]]);else for(const Y of I)pa(e,Y,!0),i.push(Y+" 缺牙")}else if((w=d.match(De.implant))&&zt(b,w))for(const I of Lt(b,w,"植體")){const z=R(I);z.furcation!==null?gt(b,w[0].length,I+"植體",I+" 已經記了根叉，植體沒有根叉。",[["清掉根叉，標成植體",Pn(String(I))+"Fx"+Pn(String(I))+"植體"],["略過「"+I+"植體」",""]]):(z.is_implant=!0,delete z.unsure,i.push(I+" 植體"))}else if((w=d.match(De.clear))&&W(b)){const I=x(w[1]).tooth;pa(e,I,!1),i.push(I+" 清空"),S=_=null}else if((w=d.match(De.entrance))&&(!w[1]||H(b))){const I=w[1]??T;de(I,"請說出牙號，例如「16 外側根叉二」");const z=R(I),Y=w[3]==="x"?null:en(w[3]),mt={外側:"buccal",內側:"lingual",近心:"mesial",遠心:"distal"}[w[2].slice(-2)],Ct=Kn("furcation",z.furcation_scale);w[1]&&B()&&!W(b)&&Lt(b,w,""),de(ms(z),I+" 未開放根叉紀錄"),de(!z.is_implant,I+" 是植體，沒有根叉"),de(sf(z).includes(mt),I+" 的根叉沒有"+w[2]+"這個入口"),de(Y===null||fa("furcation",z.furcation_scale,Y),"根叉目前用「"+Ct.name+"」，沒有 "+Y+" 級"),lm(z,mt,Y),T=I,i.push(I+" "+w[2]+"根叉 "+(Y??"未記"))}else if((w=d.match(De.grade))&&zt(b,w)){const I=w[2]==="F"?"furcation":"mobility",z=w[3]==="d"?"D":w[3]==="x"?null:en(w[3]),Y=ze[I]+" "+(z??"未記");for(const mt of Lt(b,w,Y)){const Ct=R(mt),Ft=Kn(I,Ct[I+"_scale"]);if(de(I==="mobility"||ms(Ct),mt+" 未開放根叉紀錄"),I==="furcation"&&Ct.is_implant){gt(b,w[0].length,mt+Y,mt+" 是植體，沒有根叉。",[["不收「"+mt+Y+"」",""]]);continue}de(z===null||fa(I,Ct[I+"_scale"],z),ze[I]+"目前用「"+Ft.name+"」，只能記 "+Ft.grades[0][0]+" 到 "+Ft.grades.at(-1)[0]),or(Ct,I,z),T=mt,i.push(mt+" "+Y)}}else if(w=d.match(De.rest)){const I=w[1]==="F"?"furcation":"mobility",z=ao(e,I).length;gu(e,I),i.push(ze[I]+"其餘正常 "+z+" 顆")}else if((w=d.match(De.sites))&&zt(b,w)){const I=Sr(w[2]),z=w[4]??"";for(const Y of Lt(b,w,w[2]+w[3]+z+w[5]))Tt(Y,I,w[3],z,w[5])}else if(w=d.match(De.restDry)){const I=vt[w[1]],z=Sn(e).flatMap(Bn).filter(Y=>Y.pd!=null&&Y[I]==null);de(z.length,"沒有已量測而未記"+w[1]+"的位點");for(const Y of z)Y[I]=!1;i.push("其餘 "+z.length+" 點未"+w[1])}else if((w=d.match(De.sideless))&&H(b)&&(W(b)||Qo(+w[1])||!ht(w[2])||A(+w[1]))){const I=R(w[1]),z=ie(e),Y=[0,1].filter(Nt=>ne(w[2]).every(Yt=>V(I,Nt,Yt).pd!==null)),mt=!W(b)&&!Qo(I.tooth)&&b>0&&zn.test(o[b-1]);if((!z||z.wait)&&Y.length===1&&!mt){Tt(I.tooth,Y[0],w[2],w[3]??"",w[4]),d=d.slice(w[0].length);continue}const Ct=R(w[1]).tooth,Ft=w[2]+(w[3]??"")+w[4],ce=!W(b)&&ht(w[2]);gt(b,w[0].length,Ct+Ft,z?.wait&&mt?"這一側已經報滿，"+Ct+" 是牙號，還是前面多報了一組？":Ct+" 是哪一側？",[...[0,1].map(Nt=>[Ct+" 號 "+he(Nt)+Ft,Pn(String(Ct))+he(Nt)+Ft]),...ce?[["深度 "+[...String(Ct)].join("/")+"，再記"+Ft,Xr(String(Ct))+Ft]]:[]]),z?.wait&&mt&&At().length&&g.at(-1).choices.unshift({...K(b),label:"前面多報了一組，"+K(b).label})}else if(w=d.match(De.sign)){const I=w[3]??"",z=w[4];if(w[1]||w[2]){const Y=w[2];de(_&&Y,"請說出牙號和位點，例如「16 外側近心出血」");const mt=w[1]?Sr(w[1]):_.j,Ct=R(_.n),Ft=ne(Y).filter(ce=>V(Ct,mt,ce).pd===null);if(Ft.length&&!_.said){const ce=E(_.n,mt)+Ft.join("、"),Nt=pt(b,{label:w[0],range:!0,note:ce+"還沒有數字，可能漏報了一組。",options:[{label:"先不收「"+w[0]+"」",text:rt(b)+" "+st(b+w[0].length)}]});if(et(Nt))continue}Tt(_.n,mt,Y,I,z,_.said)}else{de(S,"請指定"+z+"位點或接在數值對後方");const Y=a.length?e.h.at(-1):C;S[vt[z]]=!I,i.push((a.length?"":"前一批最後一點 ")+E(Y.n,Y.j)+Dn(Y.j,Y.p)+" "+I+z)}}else if(w=d.match(De.next)){if(et(Bt(b,w[0].length,"下一顆")))continue;const I=ie(e);if(I&&!I.wait&&(D||!a.length&&!e.h.length)){const z=E(I.t.tooth,I.j),Y=pt(b,{label:"下一顆",note:z+"還沒有數字就說「下一顆」，可能漏聽了一整面。",options:[{label:z+" 留白，往下一顆",text:rt(b)+" 跳過 "+st(b+w[0].length)},{label:"不收這句「下一顆」",text:rt(b)+" "+st(b+w[0].length)}]});if(et(Y))continue}N()}else if(w=d.match(De.wrap)){if(et(_t(b,w)))continue}else if((w=d.match(De.skip))&&(!w[1]||W(b))){const I=ie(e),{t:z,j:Y}=w[1]||w[2]?Rt(w[1]??I?.t.tooth,w[2]):{t:I?.t,j:I?.j};if(de(z&&(w[1]||!I.wait),"這一側沒有要跳過的牙"),$t(z,Y).some(mt=>mt.pd!==null)){const mt=E(z.tooth,Y),Ct=pt(b,{label:Q(b,b+w[0].length).trim(),range:!0,note:mt+"已經有數字，跳過會清掉。",options:[{label:"清掉 "+mt+"，留白",text:yt(z.tooth,Y,b)+" "+z.tooth+"號"+he(Y)+"跳過 "+st(b+w[0].length)}]});if(et(Ct))continue}jr(z,Y,!0),i.push(E(z.tooth,Y)+" 留白"),I&&z===I.t&&Y===I.j&&ds(e,[]),D=!1,U=!0,S=_=null}else if(w=d.match(De.jump)){if(et(Bt(b,w[0].length,Q(b,b+w[0].length).trim())))continue;const{t:I,j:z,leg:Y}=Rt(w[1],w[2]),mt=I.tooth;$t(I,z).every(Ct=>Ct.pd!==null)?gt(b,w[0].length,"跳到 "+mt,E(mt,z)+"已經有數字了。",[["重報 "+E(mt,z),Pn(String(mt))+he(z)+"重報"],["略過「跳到 "+mt+"」",""]]):(jr(I,z,!1),mo(e,Y,mt),i.push("跳到 "+E(mt,z)),N(),U=!0,D=!1,S=_=null)}else if((w=d.match(De.again))&&W(b+!!w[1])){const{t:I,j:z,leg:Y}=Rt(w[2],w[3]),mt=Ge(e)[Y].faces,Ct=mt.findIndex(Nt=>Nt.t===I),Ft=w[1]?mt.slice(Ct):[mt[Ct]],ce=Ft.filter(Nt=>$t(Nt.t,Nt.j).some(Yt=>Yt.pd!==null));for(const Nt of Ft)nl(e,Nt.t,Nt.j);a=a.filter(Nt=>!Ft.some(Yt=>Yt.t.tooth===Nt.n&&Yt.j===Nt.j)),mo(e,Y,I.tooth),i.push((w[1]?"從 ":"")+E(I.tooth,z)+" 重報"+(ce.length>1?"，清掉 "+ce.length+" 面":"")),k(!1),U=!0,D=!1,S=_=null}else if(w=d.match(De.back)){de(e.h.length,"沒有可回退的紀錄");const{n:I,j:z}=e.h.at(-1);nl(e,x(I),z),a=a.filter(Y=>Y.n!==I||Y.j!==z),mo(e,Ge(e).findIndex(Y=>Y.j===z&&Y.faces.some(mt=>mt.t.tooth===I)),I),D=!1,k(!1),U=!0,i.push("重填 "+E(I,z)),S=_=null}else if((w=d.match(De.change))&&(!w[1]||H(b))){const I=b+w[0].length-w[4].length,z=M?ft(I).to:I+2;w[0]=o.slice(b,z);const Y=M?yr(c.slice(I,z)).filter(Ne=>Ne.length===1):[[...w[4].slice(0,2)].map(en)];de(Y.length===1&&Y[0].length===y,M?"請說要改成幾 mm":"請說 PD 和 AL 兩個數字");const mt=bt(b,w);if(!mt){d=o.slice(z);continue}const{n:Ct,j:Ft}=mt,ce=x(Ct),Nt=w[3]??(w[1]||w[2]||!S?null:Je[ps.indexOf(S.site)]),Yt=Nt&&V(ce,Ft,Nt);if(de(Yt,"請說出是近心、正中還是遠心"),Yt.pd===null){const Ne=pt(b,{label:Q(b,b+w[0].length).trim(),note:E(Ct,Ft)+Nt+"還沒有數字，不能改。"});if(et(Ne))continue}const ge=M?Yt.pd:Yt.pd+"/"+Yt.al;de(!M||Yt.margin_mm===null||Y[0][0]+Yt.margin_mm>=0,E(Ct,Ft)+Nt+"算出來 AL 會小於 0，請重量"),Object.assign(Yt,{pd:Y[0][0],al:M?null:Y[0][1]}),i.push(E(Ct,Ft)+Nt+" "+ge+" 改成 "+Y[0].join("/")),S=Yt,_={n:Ct,j:Ft}}else if(w=d.match(De.signed)){const I=w[0].search(/[⊖⊕⊟⊞][^⊖⊕⊟⊞]*$/)+b+1;let{to:z}=ft(I);for(;z-I<3&&!RegExp(mi).test(w[0])&&ft(I).to===I+1&&ft(z).to===z+1;)z++;w[0]=o.slice(b,z),gt(b,w[0].length,Q(b,b+w[0].length).trim(),"聽到正負號，各家的意思不同，所以沒有記。牙齦退到 CEJ 以下請說「退縮」，蓋過 CEJ 請說「蓋過」，後面只報數字。",[["先不收這段，等一下重說",""]])}else if((w=d.match(De.margin)??d.match(De.noMargin))&&(!w[1]||H(b)))if(!M)gt(b,w[0].length,Q(b,b+w[0].length).trim(),"現在是 PD、AL 成對報，AL 已經報了，不收牙齦邊緣。",[["不收這段",""]]);else if(w[4]){const I=b+w[0].length-w[5].length,{to:z}=ft(I);w[0]=o.slice(b,z);const Y=bt(b,w);if(!Y){d=o.slice(z);continue}const{n:mt,j:Ct}=Y,Ft=w[3]?[w[3]]:It(mt,Ct),ce=yr(c.slice(I,z)).filter(Nt=>Nt.length===Ft.length);if(ce.length!==1){const Nt=c.slice(I,z),Yt=yr(Nt).filter(ge=>ge.length===1);gt(b,w[0].length,Q(b,z).trim(),Yt.length===1?w[4]+"是哪一點？":w[4]+"要三個數字，或說出是哪一點。",[...Yt.length===1&&!w[3]?Ft.map(ge=>[ge+w[4]+" "+Yt[0][0],(w[1]?Pn(w[1]):"")+(w[2]??"")+ge+w[4]+Nt]):[],["不收這段",""]])}else{const Nt=Ot(b,w,Ft,ce[0].map(Yt=>w[4]==="蓋過"&&Yt?-Yt:Yt));if(et(Nt))continue}}else{const I=Ot(b,w,w[3]?[w[3]]:Je,null);if(et(I))continue}else if(W(b)){const I=+d.slice(0,2),z=d.slice(2);R(I),de(hh.test(z[0]??"")||zn.test(z[0]??"")||/^(?:下顆|$)/.test(z),I+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");const Y=ie(e);if(!z&&Y?.t.tooth!==I)throw Error(I+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");if(de(Y,Nr(p)+"本象限已完成，請切換象限或補註"),w=[d.slice(0,2)],Y.wait)w=Xt(Y,b);else if(Y.t.tooth!==I){const mt=Ge(e)[e.leg].faces,Ct=mt.find(Nt=>Nt.t.tooth===I),Ft=Ct&&$t(Ct.t,Ct.j).every(Nt=>Nt.pd!==null),ce=Bt(b,2,I+"號")??pt(b,{range:!0,label:I+"號",note:"接下來應該是 "+E(Y.t.tooth,Y.j)+"，你說 "+I+"。前面可能多報或少報了一面。",options:Ct?[{label:Ft?"重報 "+E(I,Ct.j):"就從 "+I+" 開始，中間先留白",text:rt(b)+" "+(Ft?I+"號"+he(Ct.j)+"重報 ":"跳到"+I+"號 ")+st(b+2)}]:[]});if(et(ce))continue}else if(Y.left<3){if(et(Bt(b,2,I+"號")))continue}else N();D=!1}else if(!M&&zn.test(d[0])&&/^.[^0-9①-⑩]/.test(d)){const I=ie(e),z=I&&!I.wait&&dt(),Y=d.slice(1).match(De.next),mt=pt(b,{range:!0,label:en(d[0])+(Y?" 下一顆":""),note:(I&&!I.wait?E(I.t.tooth,I.j)+"的":"")+"「"+en(d[0])+"」沒有成對，漏了一個數字。後面的還沒存。",options:Y&&z&&tt(I)&&zn.test(o.slice(b+1))?[{label:I.t.tooth+" 先留白，後面從 "+z+" 照收",text:yt(I.t.tooth,I.j,b)+" 跳到"+z+"號 "+st(b+1+Y[0].length)}]:[]});if(et(mt))continue}else if(!M&&zn.test(d[0])){de(d.length>1,"最後的「"+en(d)+"」還沒有成對，請補另一個數字");const I=ie(e);if(de(I,Nr(p)+"本象限已完成，請切換象限或補註"),I.wait)w=Xt(I,b);else{const z=l.has(b+1),{to:Y}=ft(b+z),mt=Y-b-z,Ct=z||l.has(b)||!b,Ft=Ct&&mt>0&&mt%6===0&&hh.test(c[b+z])&&(z||I.left<3),ce=Ft&&(z||e.straddled);if(Ct&&k(Ft),ce){const ge=dt(),Ne=st(b+z),In=pt(b,{label:Ym(Q(b+z,Y).trim()),range:!0,note:E(I.t.tooth,I.j)+"還差 "+Pt(I)+"，"+(z?"":"連續兩段")+"後面卻是完整的一面，前面可能少報或多報了。",open:Y===o.length,options:[...ge&&tt(I)?[{label:I.t.tooth+" 先留白，後面從 "+ge+" 照收",text:yt(I.t.tooth,I.j,b)+" 跳到"+ge+"號 "+Ne}]:[],...z?[]:[{label:"沒有少，照順序收",text:rt(b)+" "+kr([...o.slice(b,Y)].map(en),2)+" "+st(Y)}]]});if(et(In))continue}const Nt=+d.slice(0,2),Yt=d.slice(2).match(/^未?(?:出血|溢膿)/);Yt&&!O(b)&&j(Nt)&&A(Nt)&&p.push({n:I.t.tooth,j:I.j,p:I.p,offset:b,tooth:Nt,text:rt(b)+" "+Nt+"號"+Yt[0]+" "+st(b+2+Yt[0].length)}),ot(I,[en(d[0]),en(d[1])],b,2),w=[d.slice(0,2)]}}else if(f.size){const I=[...f.values()][0][0],z=pt(b,{...I,options:I.choices});if(et(z))continue}else throw Error(d.startsWith("不對")?"「不對」後面請接這一面新的數字":"無法解析「"+jn(d.slice(0,10),y).trim()+"」，請確認"+(M?"數字":" PD／AL 成對")+"及口令");d=d.slice(w[0].length),!/(?:出血|溢膿)$/.test(w[0])&&!a.length&&(S=_=null)}if(!i.length&&D){const w=ie(e);i.push("已對齊"+(w&&!w.wait?"，接著報 "+E(w.t.tooth,w.j):""))}de(i.length||v.length||g.length,"請輸入口令"),de(!g.length,g[0]?.note??"「"+g[0]?.label+"」可能是牙號，也可能是"+(M?"深度":" PD／AL")+"，請先確認。")}catch(w){throw w.prefix=Gt(d),w}return Gt("");function Xt(w,X){if(!w.gaps.length)throw Error(he(w.j)+"已完成，請先說「繞回」");const{t:b,j:$}=w.gaps[0],et=E(b.tooth,$);throw g.push({label:jn(d.slice(0,2),y).trim(),note:"這一側走到底了，"+et+"還空著。",items:[],offset:X,end:X,halt:!0,at:{n:b.tooth,j:$},choices:[{label:"這些數字從 "+et+" 開始",text:rt(X)+" 跳到"+b.tooth+"號"+he($)+" "+st(X)},{label:"先不收這些數字",text:rt(X)}]}),Error(g.at(-1).note)}function Gt(w){return{s:e,log:i,warn:s,early:r,asks:g,aside:v,broken:m,maybeTooth:p.filter(X=>a.some(b=>b.n===X.n&&b.j===X.j&&b.offset===X.offset)),source:o,marked:c,starts:l,spans:a,loose:hs(e),tail:w}}}const Ym=n=>n.length>42?n.slice(0,40)+"…":n,gf=({marked:n,starts:t})=>Array.from(n,(e,i)=>(t?.has(i)?" ":"")+e);function sl(n,t,e=[]){const i=gf(n),s=Zn(n.s);for(const{items:r,no:a,what:o="出血",offset:c,end:l}of[...t].reverse()){if(!r.length)continue;const u=(a?"未":"")+o;i.splice(c,l-c," ",...r.map(({n:h},f)=>e[f]?.map(d=>" "+h+d+u+" ").join("")??Xr(String(h))),e[r.length-1]?"":u)}return jn(i.join(""),s)}function Km(n,t,e,i,s){const r=n.spans.filter(f=>f.n===t&&f.j===e),a=Zn(n.s),o=a===1?"請只報三個 PD":"請只報三組 PD／AL";de(r.length&&r[0].step===0,"此面從先前批次開始，請改用表格更正"),de(!/出血|溢膿/.test(i),o);const c=vu(rf([oo(1)],Ms(n.s))[0],i);de(c.spans.length===3&&c.log.length===3,o);const l=r[0].offset,u=gf(n),h=c.spans.map(({n:f,j:d,p:g})=>{const v=$t(Ie(c.s,f),d)[g];return kr(a===1?[v.pd]:[v.pd,v.al],a)});if(s!==r.length*a)de(RegExp("^"+Fi+"+$").test(n.source.slice(l,l+s))&&l+s<=n.source.length,"範圍跨越指令，請直接修正口令"),u.splice(l,s," "+h.join(a===1?"/":" ")+" ");else if(a===1)u.splice(l,s," "+h.join("/")+" ");else for(let f=r.length-1;f>=0;f--)u.splice(r[f].offset,2," "+h.slice(f,f===r.length-1?3:f+1).join(" ")+" ");return jn(u.join(""),a)}const Br=Array.from("零一二三四五六七八九");function Zm(){const n=Br.flatMap((t,e)=>[t,...Br.slice(e+1).flatMap(i=>[t,i])]);return Br.map(t=>{const e=n.indexOf(t);return[...n.slice(e),...n.slice(0,e),t].join(" ")})}const ka="下一顆",_f={"下 一颗":ka,出血:"出血",返回:"繞回",前往:"跳到",跳过:"跳過",重来:"重來"},xf=JSON.stringify([...Zm(),...Object.keys(_f).flatMap(n=>Br.map(t=>[t,n,t].join(" ")))]),Mu=n=>Br.includes(n);function vf(n,t=!1){let e="";return n.forEach((i,s)=>{if(Mu(i))return e+=i;if(i==="一颗"&&n[s-1]==="下"||i==="下"&&t&&s===n.length-1)return;const r=/^(?:下|一颗)$/.test(i)?ka:_f[i];r&&(e+=" "+r+" ")}),e.replace(/  +/g," ").trim()}function Jm(n,t,e,i=""){const s=[...n],r=a=>a==="下"||a==="一颗";for(const a of t.filter(o=>o<=e)){const o=s.findIndex(u=>(u.start+u.end)/2>a),c=o<0?s.length:o;!(c?r(s[c-1].word):i.endsWith(ka))&&!r(s[c]?.word)&&s.splice(c,0,{word:"一颗",start:a,end:a})}return{words:s,ahead:t.filter(a=>a>e)}}const yu=n=>Array.from(n.replaceAll(ka,"")).filter(Mu).length,Qm="一二五",tg=1.4,dh=8;function Mf(n){const t=n.filter(i=>Mu(i.word)),e=t.map(i=>i.end-i.start);return t.flatMap(({word:i},s)=>{if(!Qm.includes(i))return[];const r=[...e.slice(Math.max(0,s-dh),s),...e.slice(s+1,s+1+dh)].sort((c,l)=>c-l);if(r.length<3)return[];const a=r.length>>1,o=r.length%2?r[a]:(r[a-1]+r[a])/2;return e[s]>o*tg?[s]:[]})}const yf=(n,t)=>[n,t].filter(Boolean).join(" ");let $r;const eg=()=>!!$r;async function Sf(){if($r)return;window.Vosk||await new Promise((t,e)=>{const i=document.createElement("script");i.src="./local/vosk.js",i.onload=t,i.onerror=e,document.head.append(i)});let n;$r=await Promise.race([window.Vosk.createModel(new URL("./local/cn022.tar.gz",location.href).href,-1),new Promise((t,e)=>n=setTimeout(e,12e4))]).finally(()=>clearTimeout(n))}async function ng(n,t,e,{silence:i=8e3,grace:s=1500}={}){const r=new AudioContext;let a,o,c,l,u,h,f=!1,d=!1,g="",v=[],m=0,p=!1,y=null,M=[],x=0,R=0,E=[],C=0;function S(W){m++,x+=W/r.sampleRate,R=performance.now(),E.push(x)}function _(){c&&(c.onaudioprocess=null,c.disconnect()),o?.disconnect(),a?.getTracks().forEach(W=>W.stop()),r.close().catch(()=>{})}function T(){clearTimeout(h),!f&&!p&&(h=setTimeout(()=>U("離線語音沒有回應，已停止聆聽"),i))}function D(W,F){setTimeout(()=>{!f&&!d&&W()&&U(F)},s)}function U(W){d||(d=!0,clearTimeout(u),clearTimeout(h),r.state!=="closed"&&_(),l?.remove(),t(W),y?.())}try{let W=function(F,O){if(d)return;m--,C=E.shift()??1/0,T();let H=F.split(/\s+/).filter(Boolean);if(O){const Q=Jm(O,M,C,g);H=Q.words.map(st=>st.word),M=Q.ahead}const B=yf(g,vf(H,!O));if(O){const Q=yu(g);v=v.concat(Mf(O).map(st=>Q+st)),g=B}n(B,v),f&&m===0?U():p&&m===0&&y?.()};var k=W;await r.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:!0,echoCancellation:!0}});for(const F of a.getTracks())F.onended=()=>{f||U("麥克風斷線了")},F.onmute=()=>D(()=>F.muted,"麥克風被其他程式占用了");if(r.onstatechange=()=>D(()=>r.state!=="running","裝置暫停了收音"),e?.(a),l=new $r.KaldiRecognizer(r.sampleRate,xf),l.setWords(!0),l.on("partialresult",F=>W(F.result.partial)),l.on("result",F=>W(F.result.text,F.result.result||[])),l.on("error",()=>U("辨識錯誤，請核對草稿")),o=r.createMediaStreamSource(a),r.audioWorklet){const F=URL.createObjectURL(new Blob([`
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
      `],{type:"text/javascript"}));try{await r.audioWorklet.addModule(F),c=new AudioWorkletNode(r,"perio-capture"),c.port.onmessage=({data:O})=>{if(!d){if(O===null){_(),l.retrieveFinalResult();return}p||(S(O.length),l.acceptWaveformFloat(O,r.sampleRate))}}}catch{c=null}finally{URL.revokeObjectURL(F)}}return c||(c=r.createScriptProcessor(4096,1,1),c.onaudioprocess=F=>{!f&&!p&&(S(F.inputBuffer.length),l.acceptWaveform(F.inputBuffer))}),o.connect(c),c.connect(r.destination),T(),{mark(){!f&&!p&&M.push(x+(R?(performance.now()-R)/1e3:0))},hold(){return f||d||p?Promise.resolve():(p=!0,clearTimeout(h),m++,E.push(x),new Promise(F=>{const O=setTimeout(F,s);y=()=>{clearTimeout(O),F()},l.retrieveFinalResult()}))},release(){f||d||!p||(p=!1,y=null,g="",v=[],M=[],T())},stop(){f||(f=!0,clearTimeout(h),m++,c.port?c.port.postMessage("flush"):(_(),l.retrieveFinalResult()),u=setTimeout(()=>U("處理逾時，請核對草稿"),2e4))}}}catch(W){throw _(),l?.remove(),W}}async function ig(n){await Sf();const t=await fetch(n);if(!t.ok)throw Error("音檔無法讀取");const i=(await new OfflineAudioContext(1,1,16e3).decodeAudioData(await t.arrayBuffer())).getChannelData(0),s=new $r.KaldiRecognizer(16e3,xf);s.setWords(!0);try{return await new Promise((r,a)=>{let o="",c=[],l=0;const u=setTimeout(()=>a(Error("辨識逾時")),9e4);function h(){if(l>i.length){clearTimeout(u),r({text:o,suspects:c});return}if(l===i.length){l++,s.retrieveFinalResult();return}const f=l;l=Math.min(l+4e3,i.length),s.acceptWaveformFloat(i.slice(f,l),16e3)}s.on("partialresult",h),s.on("result",f=>{const d=f.result.result||[],g=yu(o);c.push(...Mf(d).map(v=>g+v)),o=yf(o,vf(d.map(v=>v.word))),h()}),s.on("error",()=>{clearTimeout(u),a(Error("辨識失敗"))}),h()})}finally{s.remove()}}const sg=[{file:"repeat.wav",seconds:5.2709375,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"fast.wav",seconds:4.2725,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"quadrant.wav",seconds:20.990875,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六",edits:4}],rg=[{file:"repeat.wav",seconds:7.1245,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"八四八四八四八四八四三四八四八四八四八四八四八",edits:12},{file:"fast.wav",seconds:4.5658125,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"四三九三九三九三九三九三九三九三九三九三九三",edits:12},{file:"quadrant.wav",seconds:22.385375,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"四三六六二三三六八三三六六七三三六二三三八三六六八六六八三六六二三六八六六七三三三六三六六八六六",edits:66}];function og(){return[1,2,3,4].map(n=>{const t=[14,28,38,48][n-1],e=Array.from({length:8},(r,a)=>n*10+a+1).filter(r=>r!==t),i=(r,a)=>[0,1,2].map(o=>{const c=r*7+a*5+o*2,l=r===16&&!a&&o===1?6:r%10>=6?3+c%5:2+c%3,u=l+(l>=6?3:c%2);return l+"/"+u+(l>=5||c%11===0?"出血":"未出血")}).join(" "),s=vu(oo(n),[t+"缺牙",...e.map(r=>i(r,0)),"繞回",...e.reverse().map(r=>i(r,1)),n===1?"16根叉一 17動搖度二":""].join(" ")).s;return tn.reduce(gu,s)})}function ag(n,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(const i of n){const s=[e[0]+1];for(let r=0;r<t.length;r++)s.push(Math.min(e[r+1]+1,s[r]+1,e[r]+ +(i!==t[r])));e=s}return e.at(-1)}function lg(){const n=r=>document.getElementById(r),t=[sg,rg].flatMap((r,a)=>r.map(({expected:o,file:c},l)=>({expected:o,url:"./clips/"+(a?"basic":"neural")+"-"+c,label:(a?"eSpeak NG":"Piper")+" · "+["重複","加速","長句"][l]+" "+o.length+" 碼"}))),e=document.querySelector(".right");e.hidden=!0,e.insertAdjacentHTML("afterend",`<article class="lab" data-for="read">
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
 </article>`);const i=n("clip"),s=n("testClip");i.onchange=()=>{const r=t[i.selectedIndex];n("player").src=r.url,n("truth").textContent="原文　"+r.expected,n("heardClip").textContent="",n("score").textContent="",n("maybe").textContent=""},i.onchange(),s.onclick=async()=>{const r=t[i.selectedIndex];s.disabled=i.disabled=!0,n("score").textContent="載入模型並辨識中…",n("heardClip").textContent="",n("maybe").textContent="";try{const{text:a,suspects:o}=await ig(r.url),c=a.replace(/[^零一二三四五六七八九]/g,"");n("heardClip").textContent="辨識　"+(c||"無輸出"),n("score").textContent="辨識 "+c.length+" 碼 · 編輯距離 "+ag(r.expected,c),o.length&&(n("maybe").textContent="疑似漏碼，請核對："+o.map(l=>"第 "+(l+1)+" 碼「"+c[l]+"」").join("、"))}catch{n("score").textContent="無法完成辨識，請確認網路與可用記憶體後重試。"}finally{s.disabled=i.disabled=!1}}}function cg(n,t){const e=Math.min(19,210/Math.max(1,t),93/Math.max(1,n-t)),i=142;return{scale:e,cej:i,base:i+t*e,margin:i+(t-n)*e}}function ug(n){const{pd:t,al:e,bop:i}=n,s=t!=null&&e!=null,{scale:r,cej:a,base:o,margin:c}=cg(t??0,e??0),l=c+7,u=o-c,h=(v,m,p,y)=>`<path d="M${v} ${m}V${p} M${v-5} ${m}h10 M${v-5} ${p}h10" stroke="${y}" stroke-width="2" fill="none"/>`,f=`M210 ${c} Q216 ${c+u*.3} 209 ${o} C220 ${o} 237 ${c+u*.6} 241 ${c}Z`,d=`M209 388 L209 ${o} C229 ${o} 232 ${l+Math.max(0,u*.5)} 238 ${l} Q241 ${c-6} 257 ${c+2} C278 ${c+12} 284 ${c+53} 331 ${c+63} Q364 ${c+69} 430 ${c+68} L430 388Z`,g=Array.from({length:Math.ceil(o/r)},(v,m)=>`<rect x="216" y="${o-(m+1)*r}" width="8" height="${(m+1)%5===0?5:1.8}" fill="#233a48"/>`).join("");return`<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${s?"PD "+t+"，AL "+e+" 毫米":"未測量"}，局部牙周剖面示意">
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
 ${Array.from({length:24},(v,m)=>`<path d="M215 ${o+6+m*8} Q${252+m%4*8} ${o+28+m*8} 345 ${o-35+m*12}" stroke="#ffd9c3" stroke-width="1.3" opacity=".19" fill="none"/>`).join("")}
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
 </svg>`}const Su="180",Zs={ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hg=0,fh=1,dg=2,bf=1,fg=2,pi=3,Wi=0,bn=1,nn=2,Bi=0,Js=1,ph=2,mh=3,gh=4,pg=5,ss=100,mg=101,gg=102,_g=103,xg=104,vg=200,Mg=201,yg=202,Sg=203,ac=204,lc=205,bg=206,Eg=207,Tg=208,wg=209,Ag=210,Rg=211,Cg=212,Pg=213,Dg=214,cc=0,uc=1,hc=2,ar=3,dc=4,fc=5,pc=6,mc=7,Ef=0,Lg=1,Ig=2,zi=0,Ug=1,Ng=2,Og=3,Fg=4,kg=5,Bg=6,zg=7,Tf=300,lr=301,cr=302,gc=303,_c=304,Ba=306,xc=1e3,as=1001,vc=1002,qn=1003,Hg=1004,_o=1005,ti=1006,rl=1007,ls=1008,ii=1009,wf=1010,Af=1011,qr=1012,bu=1013,xs=1014,vi=1015,lo=1016,Eu=1017,Tu=1018,Yr=1020,Rf=35902,Cf=35899,Pf=1021,Df=1022,$n=1023,Kr=1026,Zr=1027,Lf=1028,wu=1029,If=1030,Au=1031,Ru=1033,ta=33776,ea=33777,na=33778,ia=33779,Mc=35840,yc=35841,Sc=35842,bc=35843,Ec=36196,Tc=37492,wc=37496,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Dc=37812,Lc=37813,Ic=37814,Uc=37815,Nc=37816,Oc=37817,Fc=37818,kc=37819,Bc=37820,zc=37821,Hc=36492,Vc=36494,Gc=36495,Wc=36283,jc=36284,Xc=36285,$c=36286,Vg=3200,Gg=3201,Uf=0,Wg=1,Ui="",Fn="srgb",ur="srgb-linear",_a="linear",ve="srgb",As=7680,_h=519,jg=512,Xg=513,$g=514,Nf=515,qg=516,Yg=517,Kg=518,Zg=519,xh=35044,xo=35048,vh="300 es",ei=2e3,xa=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mh=1234567;const zr=Math.PI/180,Jr=180/Math.PI;function fr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Cu(n,t){return(n%t+t)%t}function Jg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qg(n,t,e){return n!==t?(e-n)/(t-n):0}function Hr(n,t,e){return(1-e)*n+e*t}function t0(n,t,e,i){return Hr(n,t,1-Math.exp(-e*i))}function e0(n,t=1){return t-Math.abs(Cu(n,t*2)-t)}function n0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function i0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function s0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function r0(n,t){return n+Math.random()*(t-n)}function o0(n){return n*(.5-Math.random())}function a0(n){n!==void 0&&(Mh=n);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l0(n){return n*zr}function c0(n){return n*Jr}function u0(n){return(n&n-1)===0&&n!==0}function h0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function d0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function f0(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ws(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const va={DEG2RAD:zr,RAD2DEG:Jr,generateUUID:fr,clamp:ae,euclideanModulo:Cu,mapLinear:Jg,inverseLerp:Qg,lerp:Hr,damp:t0,pingpong:e0,smoothstep:n0,smootherstep:i0,randInt:s0,randFloat:r0,randFloatSpread:o0,seededRandom:a0,degToRad:l0,radToDeg:c0,isPowerOfTwo:u0,ceilPowerOfTwo:h0,floorPowerOfTwo:d0,setQuaternionFromProperEuler:f0,normalize:fn,denormalize:Ws};class te{constructor(t=0,e=0){te.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-o;const p=c*f+l*d+u*g+h*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),E=Math.atan2(R,p*y);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}const x=o*y;if(c=c*m+f*x,l=l*m+d*x,u=u*m+g*x,h=h*m+v*x,m===1-o){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-o*d,t[e+2]=l*g+u*d+o*f-c*h,t[e+3]=u*g-o*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new q,yh=new ji;class oe{constructor(t,e,i,s,r,a,o,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],x=s[7],R=s[2],E=s[5],C=s[8];return r[0]=a*v+o*y+c*R,r[3]=a*m+o*M+c*E,r[6]=a*p+o*x+c*C,r[1]=l*v+u*y+h*R,r[4]=l*m+u*M+h*E,r[7]=l*p+u*x+h*C,r[2]=f*v+d*y+g*R,r[5]=f*m+d*M+g*E,r[8]=f*p+d*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const al=new oe;function Of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p0(){const n=Ma("canvas");return n.style.display="block",n}const Sh={};function Qr(n){n in Sh||(Sh[n]=!0,console.warn(n))}function m0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const bh=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){const n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}const pe=g0();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class _0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rs===void 0&&(Rs=Ma("canvas")),Rs.width=t.width,Rs.height=t.height;const s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ma("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let x0=0;class Pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let v0=0;const cl=new q;class En extends Ss{constructor(t=En.DEFAULT_IMAGE,e=En.DEFAULT_MAPPING,i=as,s=as,r=ti,a=ls,o=$n,c=ii,l=En.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=fr(),this.name="",this.source=new Pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xc:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xc:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Tf;En.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(d+1)/2,R=(p+1)/2,E=(u+f)/4,C=(h+v)/4,S=(g+m)/4;return M>x&&M>R?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=C/i):x>R?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=C/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class M0 extends Ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new En(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends M0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ff extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class y0 extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class co{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),Mo.subVectors(this.max,br),Cs.subVectors(t.a,br),Ps.subVectors(t.b,br),Ds.subVectors(t.c,br),Ai.subVectors(Ps,Cs),Ri.subVectors(Ds,Ps),qi.subVectors(Cs,Ds);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!ul(e,Cs,Ps,Ds,Mo)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Cs,Ps,Ds,Mo))?!1:(yo.crossVectors(Ai,Ri),e=[yo.x,yo.y,yo.z],ul(e,Cs,Ps,Ds,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new q,new q,new q,new q,new q,new q,new q,new q],Hn=new q,vo=new co,Cs=new q,Ps=new q,Ds=new q,Ai=new q,Ri=new q,qi=new q,br=new q,Mo=new q,yo=new q,Yi=new q;function ul(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yi.fromArray(n,r);const o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const S0=new co,Er=new q,hl=new q;class pr{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):S0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);const e=Er.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(hl)),this.expandByPoint(Er.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ui=new q,dl=new q,So=new q,Ci=new q,fl=new q,bo=new q,pl=new q;class uo{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dl.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(dl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(So),o=Ci.dot(this.direction),c=-Ci.dot(So),l=Ci.lengthSq(),u=Math.abs(1-a*a);let h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dl).addScaledVector(So,f),d}intersectSphere(t,e){ui.subVectors(t.center,this.origin);const i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){fl.subVectors(e,t),bo.subVectors(i,t),pl.crossVectors(fl,bo);let a=this.direction.dot(pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);const c=o*this.direction.dot(bo.crossVectors(Ci,bo));if(c<0)return null;const l=o*this.direction.dot(fl.cross(Ci));if(l<0||c+l>a)return null;const u=-o*Ci.dot(pl);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,i,s,r,a,o,c,l,u,h,f,d,g,v,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,h,f,d,g,v,m)}set(t,e,i,s,r,a,o,c,l,u,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,g=o*u,v=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f-v*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,d=a*h,g=o*u,v=o*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,E0)}lookAt(t,e,i){const s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Pi.crossVectors(i,Rn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Pi.crossVectors(i,Rn)),Pi.normalize(),Eo.crossVectors(Rn,Pi),s[0]=Pi.x,s[4]=Eo.x,s[8]=Rn.x,s[1]=Pi.y,s[5]=Eo.y,s[9]=Rn.y,s[2]=Pi.z,s[6]=Eo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],M=i[7],x=i[11],R=i[15],E=s[0],C=s[4],S=s[8],_=s[12],T=s[1],D=s[5],U=s[9],k=s[13],W=s[2],F=s[6],O=s[10],H=s[14],B=s[3],Q=s[7],st=s[11],rt=s[15];return r[0]=a*E+o*T+c*W+l*B,r[4]=a*C+o*D+c*F+l*Q,r[8]=a*S+o*U+c*O+l*st,r[12]=a*_+o*k+c*H+l*rt,r[1]=u*E+h*T+f*W+d*B,r[5]=u*C+h*D+f*F+d*Q,r[9]=u*S+h*U+f*O+d*st,r[13]=u*_+h*k+f*H+d*rt,r[2]=g*E+v*T+m*W+p*B,r[6]=g*C+v*D+m*F+p*Q,r[10]=g*S+v*U+m*O+p*st,r[14]=g*_+v*k+m*H+p*rt,r[3]=y*E+M*T+x*W+R*B,r[7]=y*C+M*D+x*F+R*Q,r[11]=y*S+M*U+x*O+R*st,r[15]=y*_+M*k+x*H+R*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*o*f+i*l*f+s*o*d-i*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+m*(+e*l*h-e*o*d-r*a*h+i*a*d+r*o*u-i*l*u)+p*(-s*o*u-e*c*h+e*o*f+s*a*h-i*a*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=h*m*l-v*f*l+v*c*d-o*m*d-h*c*p+o*f*p,M=g*f*l-u*m*l-g*c*d+a*m*d+u*c*p-a*f*p,x=u*v*l-g*h*l+g*o*d-a*v*d-u*o*p+a*h*p,R=g*h*c-u*v*c-g*o*f+a*v*f+u*o*m-a*h*m,E=e*y+i*M+s*x+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=y*C,t[1]=(v*f*r-h*m*r-v*s*d+i*m*d+h*s*p-i*f*p)*C,t[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*C,t[3]=(h*c*r-o*f*r-h*s*l+i*f*l+o*s*d-i*c*d)*C,t[4]=M*C,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*C,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*C,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*d+e*c*d)*C,t[8]=x*C,t[9]=(g*h*r-u*v*r-g*i*d+e*v*d+u*i*p-e*h*p)*C,t[10]=(a*v*r-g*o*r+g*i*l-e*v*l-a*i*p+e*o*p)*C,t[11]=(u*o*r-a*h*r-u*i*l+e*h*l+a*i*d-e*o*d)*C,t[12]=R*C,t[13]=(u*v*s-g*h*s+g*i*f-e*v*f-u*i*m+e*h*m)*C,t[14]=(g*o*s-a*v*s-g*i*c+e*v*c+a*i*m-e*o*m)*C,t[15]=(a*h*s-u*o*s+u*i*c-e*h*c-a*i*f+e*o*f)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,v=a*u,m=a*h,p=o*h,y=c*l,M=c*u,x=c*h,R=i.x,E=i.y,C=i.z;return s[0]=(1-(v+p))*R,s[1]=(d+x)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(f+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+M)*C,s[9]=(m-y)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const l=1/r,u=1/a,h=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,e.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ei,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===xa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,c=!1){const l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===ei)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===xa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ls=new q,Vn=new we,b0=new q(0,0,0),E0=new q(1,1,1),Pi=new q,Eo=new q,Rn=new q,Th=new we,wh=new ji;class si{constructor(t=0,e=0,i=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Du{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let T0=0;const Ah=new q,Is=new ji,hi=new we,To=new q,Tr=new q,w0=new q,A0=new ji,Rh=new q(1,0,0),Ch=new q(0,1,0),Ph=new q(0,0,1),Dh={type:"added"},R0={type:"removed"},Us={type:"childadded",child:null},ml={type:"childremoved",child:null};class Xe extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new q,e=new si,i=new ji,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new oe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Tr,To,this.up):hi.lookAt(To,Tr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dh),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R0),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dh),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,w0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,A0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new q(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new q,di=new q,gl=new q,fi=new q,Ns=new q,Os=new q,Lh=new q,_l=new q,xl=new q,vl=new q,Ml=new ke,yl=new ke,Sl=new ke;class Xn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),di.subVectors(i,e),gl.subVectors(t,e);const a=Gn.dot(Gn),o=Gn.dot(di),c=Gn.dot(gl),l=di.dot(di),u=di.dot(gl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ml.setScalar(0),yl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,i),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),di.subVectors(t,e),Gn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ns.subVectors(s,i),Os.subVectors(r,i),_l.subVectors(t,i);const c=Ns.dot(_l),l=Os.dot(_l);if(c<=0&&l<=0)return e.copy(i);xl.subVectors(t,s);const u=Ns.dot(xl),h=Os.dot(xl);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(Ns,a);vl.subVectors(t,r);const d=Ns.dot(vl),g=Os.dot(vl);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Os,o);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Lh.subVectors(r,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Lh,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(Ns,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},wo={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class se{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Cu(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){const i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return pe.workingToColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(rn.copy(this),e);const i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Fn){pe.workingToColorSpace(rn.copy(this),t);const e=rn.r,i=rn.g,s=rn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(wo);const i=Hr(Di.h,wo.h,e),s=Hr(Di.s,wo.s,e),r=Hr(Di.l,wo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new se;se.NAMES=kf;let C0=0;class bs extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Js,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=lc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ac&&(i.blendSrc=this.blendSrc),this.blendDst!==lc&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class to extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new q,Ao=new te;let P0=0;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}}class Bf extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zf extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ue extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let D0=0;const On=new we,El=new Xe,Fs=new q,Cn=new co,wr=new co,Ye=new q;class Qe extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?zf:Bf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Cn.min,wr.min),Cn.expandByPoint(Ye),Ye.addVectors(Cn.max,wr.max),Cn.expandByPoint(Ye)):(Cn.expandByPoint(wr.min),Cn.expandByPoint(wr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ye.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(t,l),Ye.add(Fs)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<i.count;S++)o[S]=new q,c[S]=new q;const l=new q,u=new q,h=new q,f=new te,d=new te,g=new te,v=new q,m=new q;function p(S,_,T){l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,T),f.fromBufferAttribute(r,S),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,T),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),o[S].add(v),o[_].add(v),o[T].add(v),c[S].add(m),c[_].add(m),c[T].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,_=y.length;S<_;++S){const T=y[S],D=T.start,U=T.count;for(let k=D,W=D+U;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new q,x=new q,R=new q,E=new q;function C(S){R.fromBufferAttribute(s,S),E.copy(R);const _=o[S];M.copy(_),M.sub(R.multiplyScalar(R.dot(_))).normalize(),x.crossVectors(E,_);const D=x.dot(c[S])<0?-1:1;a.setXYZW(S,M.x,M.y,M.z,D)}for(let S=0,_=y.length;S<_;++S){const T=y[S],D=T.start,U=T.count;for(let k=D,W=D+U;k<W;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,u=new q,h=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new ln(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new we,Ki=new uo,Ro=new pr,Uh=new q,Co=new q,Po=new q,Do=new q,Tl=new q,Lo=new q,Nh=new q,Io=new q;class Be extends Xe{constructor(t=new Qe,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Tl.fromBufferAttribute(h,t),a?Lo.addScaledVector(Tl,u):Lo.addScaledVector(Tl.sub(e),u))}e.add(Lo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Ro.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ro,Uh)===null||Ki.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,R=M;x<R;x+=3){const E=o.getX(x),C=o.getX(x+1),S=o.getX(x+2);s=Uo(this,p,t,i,l,u,h,E,C,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Uo(this,a,t,i,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,R=M;x<R;x+=3){const E=x,C=x+1,S=x+2;s=Uo(this,p,t,i,l,u,h,E,C,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,M=m+1,x=m+2;s=Uo(this,a,t,i,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function L0(n,t,e,i,s,r,a,o){let c;if(t.side===bn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Wi,o),c===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Io);return l<e.near||l>e.far?null:{distance:l,point:Io.clone(),object:n}}function Uo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Co),n.getVertexPosition(c,Po),n.getVertexPosition(l,Do);const u=L0(n,t,e,i,Co,Po,Do,Nh);if(u){const h=new q;Xn.getBarycoord(Nh,Co,Po,Do,h),s&&(u.uv=Xn.getInterpolatedAttribute(s,o,c,l,h,new te)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,o,c,l,h,new te)),a&&(u.normal=Xn.getInterpolatedAttribute(a,o,c,l,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new q,materialIndex:0};Xn.getNormal(Co,Po,Do,f.normal),u.face=f,u.barycoord=h}return u}class ho extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(h,2));function g(v,m,p,y,M,x,R,E,C,S,_){const T=x/C,D=R/S,U=x/2,k=R/2,W=E/2,F=C+1,O=S+1;let H=0,B=0;const Q=new q;for(let st=0;st<O;st++){const rt=st*D-k;for(let gt=0;gt<F;gt++){const St=gt*T-U;Q[v]=St*y,Q[m]=rt*M,Q[p]=W,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(gt/C),h.push(1-st/S),H+=1}}for(let st=0;st<S;st++)for(let rt=0;rt<C;rt++){const gt=f+rt+F*st,St=f+rt+F*(st+1),yt=f+(rt+1)+F*(st+1),At=f+(rt+1)+F*st;c.push(gt,St,At),c.push(St,yt,At),B+=6}o.addGroup(d,B,_),d+=B,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=hr(n[e]);for(const s in i)t[s]=i[s]}return t}function I0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const U0={clone:hr,merge:pn};var N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Vf extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new q,Oh=new te,Fh=new te;class Wn extends Vf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Fh),e.subVectors(Fh,Oh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Bs=1;class F0 extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(ks,Bs,t,e);s.layers=this.layers,this.add(s);const r=new Wn(ks,Bs,t,e);r.layers=this.layers,this.add(r);const a=new Wn(ks,Bs,t,e);a.layers=this.layers,this.add(a);const o=new Wn(ks,Bs,t,e);o.layers=this.layers,this.add(o);const c=new Wn(ks,Bs,t,e);c.layers=this.layers,this.add(c);const l=new Wn(ks,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gf extends En{constructor(t=[],e=lr,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class k0 extends vs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ho(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Bi});r.uniforms.tEquirect.value=e;const a=new Be(s,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=ti),new F0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Xs extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B0={type:"move"};class wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class qc extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Al=new q,z0=new q,H0=new oe;class Ii{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Al.subVectors(i,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||H0.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new pr,V0=new te(.5,.5),No=new q;class Lu{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],M=r[13],x=r[14],R=r[15];if(s[0].setComponents(l-a,d-u,p-g,R-y).normalize(),s[1].setComponents(l+a,d+u,p+g,R+y).normalize(),s[2].setComponents(l+o,d+h,p+v,R+M).normalize(),s[3].setComponents(l-o,d-h,p-v,R-M).normalize(),i)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,d-f,p-m,R-x).normalize();else if(s[4].setComponents(l-c,d-f,p-m,R-x).normalize(),e===ei)s[5].setComponents(l+c,d+f,p+m,R+x).normalize();else if(e===xa)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=V0.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wf extends bs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ya=new q,Sa=new q,kh=new we,Ar=new uo,Oo=new pr,Rl=new q,Bh=new q;class G0 extends Xe{constructor(t=new Qe,e=new Wf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ya.fromBufferAttribute(e,s-1),Sa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ya.distanceTo(Sa);t.setAttribute("lineDistance",new Ue(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;kh.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(kh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){const p=u.getX(v),y=u.getX(v+1),M=Fo(this,t,Ar,c,p,y,v);M&&e.push(M)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),p=Fo(this,t,Ar,c,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){const p=Fo(this,t,Ar,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Fo(this,t,Ar,c,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fo(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(ya.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),e.distanceSqToSegment(ya,Sa,Rl,Bh)>i)return;Rl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Rl);if(!(l<t.near||l>t.far))return{distance:l,point:Bh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const zh=new q,Hh=new q;class W0 extends G0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)zh.fromBufferAttribute(e,s),Hh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zh.distanceTo(Hh);t.setAttribute("lineDistance",new Ue(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class j0 extends bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vh=new we,Yc=new uo,ko=new pr,Bo=new q;class Gh extends Xe{constructor(t=new Qe,e=new j0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;Vh.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(Vh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);Bo.fromBufferAttribute(h,m),Wh(Bo,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Bo.fromBufferAttribute(h,g),Wh(Bo,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wh(n,t,e,i,s,r,a){const o=Yc.distanceSqToPoint(n);if(o<e){const c=new q;Yc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class jf extends En{constructor(t,e,i=xs,s,r,a,o=qn,c=qn,l,u=Kr,h=1){if(u!==Kr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xf extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Iu extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=i/2;let p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function y(){const x=new q,R=new q;let E=0;const C=(e-t)/i;for(let S=0;S<=r;S++){const _=[],T=S/r,D=T*(e-t)+t;for(let U=0;U<=s;U++){const k=U/s,W=k*c+o,F=Math.sin(W),O=Math.cos(W);R.x=D*F,R.y=-T*i+m,R.z=D*O,h.push(R.x,R.y,R.z),x.set(F,C,O).normalize(),f.push(x.x,x.y,x.z),d.push(k,1-T),_.push(g++)}v.push(_)}for(let S=0;S<s;S++)for(let _=0;_<r;_++){const T=v[_][S],D=v[_+1][S],U=v[_+1][S+1],k=v[_][S+1];(t>0||_!==0)&&(u.push(T,D,k),E+=3),(e>0||_!==r-1)&&(u.push(D,U,k),E+=3)}l.addGroup(p,E,0),p+=E}function M(x){const R=g,E=new te,C=new q;let S=0;const _=x===!0?t:e,T=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const W=U/s*c+o,F=Math.cos(W),O=Math.sin(W);C.x=_*O,C.y=m*T,C.z=_*F,h.push(C.x,C.y,C.z),f.push(0,T,0),E.x=F*.5+.5,E.y=O*.5*T+.5,d.push(E.x,E.y),g++}for(let U=0;U<s;U++){const k=R+U,W=D+U;x===!0?u.push(W,W+1,k):u.push(W+1,W,k),S+=3}l.addGroup(p,S,x===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uu extends Iu{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Uu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class X0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new te:new q);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],r=[],a=[],o=new q,c=new we;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Nu(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const zo=new q,Cl=new Nu,Pl=new Nu,Dl=new Nu;class $0 extends X0{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(zo.subVectors(s[0],s[1]).add(s[0]),l=zo);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Cl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Pl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Dl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Pl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Dl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Cl.calc(c),Pl.calc(c),Dl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class fo extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*f-a;for(let M=0;M<l;M++){const x=M*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const M=y+l*p,x=y+l*(p+1),R=y+1+l*(p+1),E=y+1+l*p;d.push(M,x,E),d.push(x,R,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fo(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ou extends Qe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new q,g=new te;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const y=p+m,M=y,x=y+i+1,R=y+i+2,E=y+1;o.push(M,x,E),o.push(x,R,E)}}this.setIndex(o),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class za extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new q,f=new q,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],M=p/i;let x=0;p===0&&a===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const E=R/e;h.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),h.y=t*Math.cos(a+M*o),h.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+x,1-M),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const M=u[p][y+1],x=u[p][y],R=u[p+1][y],E=u[p+1][y+1];(p!==0||a>0)&&d.push(M,x,E),(p!==i-1||c<Math.PI)&&d.push(x,R,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tr extends bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uf,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ll extends tr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class q0 extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Y0 extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $f extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kc extends $f{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Il=new we,jh=new q,Xh=new q;class K0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lu,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class eo extends Vf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Z0 extends K0{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zc extends $f{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Z0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class J0 extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const $h=new we;class Q0{constructor(t,e,i=0,s=1/0){this.ray=new uo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Du,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(t,e=!0,i=[]){return Jc(t,this,i,e),i.sort(qh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jc(t[s],this,i,e);return i.sort(qh),i}}function qh(n,t){return n.distance-t.distance}function Jc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Jc(r[a],t,e,!0)}}class Yh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class t1 extends Ss{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Kh(n,t,e,i){const s=e1(i);switch(e){case Pf:return n*t;case Lf:return n*t/s.components*s.byteLength;case wu:return n*t/s.components*s.byteLength;case If:return n*t*2/s.components*s.byteLength;case Au:return n*t*2/s.components*s.byteLength;case Df:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case Ru:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case Mc:case Sc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e1(n){switch(n){case ii:case wf:return{byteLength:1,components:1};case qr:case Af:case lo:return{byteLength:2,components:1};case Eu:case Tu:return{byteLength:2,components:4};case xs:case bu:case vi:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);function qf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function n1(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,u1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,A1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q1=`uniform bool receiveShadow;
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
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,K1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,e_=`struct PhysicalMaterial {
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:i1,alphahash_pars_fragment:s1,alphamap_fragment:r1,alphamap_pars_fragment:o1,alphatest_fragment:a1,alphatest_pars_fragment:l1,aomap_fragment:c1,aomap_pars_fragment:u1,batching_pars_vertex:h1,batching_vertex:d1,begin_vertex:f1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:_1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:y1,color_fragment:S1,color_pars_fragment:b1,color_pars_vertex:E1,color_vertex:T1,common:w1,cube_uv_reflection_fragment:A1,defaultnormal_vertex:R1,displacementmap_pars_vertex:C1,displacementmap_vertex:P1,emissivemap_fragment:D1,emissivemap_pars_fragment:L1,colorspace_fragment:I1,colorspace_pars_fragment:U1,envmap_fragment:N1,envmap_common_pars_fragment:O1,envmap_pars_fragment:F1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:Y1,envmap_vertex:B1,fog_vertex:z1,fog_pars_vertex:H1,fog_fragment:V1,fog_pars_fragment:G1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:j1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:$1,lights_pars_begin:q1,lights_toon_fragment:K1,lights_toon_pars_fragment:Z1,lights_phong_fragment:J1,lights_phong_pars_fragment:Q1,lights_physical_fragment:t_,lights_physical_pars_fragment:e_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:u_,map_particle_fragment:h_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:__,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:M_,normal_fragment_maps:y_,normal_pars_fragment:S_,normal_pars_vertex:b_,normal_vertex:E_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:D_,premultiplied_alpha_fragment:L_,project_vertex:I_,dithering_fragment:U_,dithering_pars_fragment:N_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:B_,shadowmap_vertex:z_,shadowmask_pars_fragment:H_,skinbase_vertex:V_,skinning_pars_vertex:G_,skinning_vertex:W_,skinnormal_vertex:j_,specularmap_fragment:X_,specularmap_pars_fragment:$_,tonemapping_fragment:q_,tonemapping_pars_fragment:Y_,transmission_fragment:K_,transmission_pars_fragment:Z_,uv_pars_fragment:J_,uv_pars_vertex:Q_,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:ux,distanceRGBA_frag:hx,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:Mx,meshmatcap_frag:yx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:Ex,meshphong_frag:Tx,meshphysical_vert:wx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Dx,shadow_vert:Lx,shadow_frag:Ix,sprite_vert:Ux,sprite_frag:Nx},Dt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Jn={basic:{uniforms:pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:pn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:pn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:pn([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:pn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:pn([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:pn([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:pn([Dt.common,Dt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:pn([Dt.lights,Dt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Jn.physical={uniforms:pn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const Ho={r:0,b:0,g:0},Ji=new si,Ox=new we;function Fx(n,t,e,i,s,r,a){const o=new se(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const R=g(M);R===null?p(o,c):R&&R.isColor&&(p(R,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===Ba)?(u===void 0&&(u=new Be(new ho(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:hr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ji.copy(x.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(Ji)),u.material.toneMapped=pe.getTransfer(R.colorSpace)!==ve,(h!==R||f!==R.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Be(new fo(2,2),new ri({name:"BackgroundMaterial",uniforms:hr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=pe.getTransfer(R.colorSpace)!==ve,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Ho,Hf(n)),i.buffers.color.setClear(Ho.r,Ho.g,Ho.b,x,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m,dispose:y}}function kx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(T,D,U,k,W){let F=!1;const O=h(k,U,D);r!==O&&(r=O,l(r.object)),F=d(T,k,U,W),F&&g(T,k,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(T,D,U,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,D,U){const k=U.wireframe===!0;let W=i[T.id];W===void 0&&(W={},i[T.id]=W);let F=W[D.id];F===void 0&&(F={},W[D.id]=F);let O=F[k];return O===void 0&&(O=f(c()),F[k]=O),O}function f(T){const D=[],U=[],k=[];for(let W=0;W<e;W++)D[W]=0,U[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:k,object:T,attributes:{},index:null}}function d(T,D,U,k){const W=r.attributes,F=D.attributes;let O=0;const H=U.getAttributes();for(const B in H)if(H[B].location>=0){const st=W[B];let rt=F[B];if(rt===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(rt=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(rt=T.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function g(T,D,U,k){const W={},F=D.attributes;let O=0;const H=U.getAttributes();for(const B in H)if(H[B].location>=0){let st=F[B];st===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(st=T.instanceColor));const rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),W[B]=rt,O++}r.attributes=W,r.attributesNum=O,r.index=k}function v(){const T=r.newAttributes;for(let D=0,U=T.length;D<U;D++)T[D]=0}function m(T){p(T,0)}function p(T,D){const U=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;U[T]=1,k[T]===0&&(n.enableVertexAttribArray(T),k[T]=1),W[T]!==D&&(n.vertexAttribDivisor(T,D),W[T]=D)}function y(){const T=r.newAttributes,D=r.enabledAttributes;for(let U=0,k=D.length;U<k;U++)D[U]!==T[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function M(T,D,U,k,W,F,O){O===!0?n.vertexAttribIPointer(T,D,U,W,F):n.vertexAttribPointer(T,D,U,k,W,F)}function x(T,D,U,k){v();const W=k.attributes,F=U.getAttributes(),O=D.defaultAttributeValues;for(const H in F){const B=F[H];if(B.location>=0){let Q=W[H];if(Q===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){const st=Q.normalized,rt=Q.itemSize,gt=t.get(Q);if(gt===void 0)continue;const St=gt.buffer,yt=gt.type,At=gt.bytesPerElement,tt=yt===n.INT||yt===n.UNSIGNED_INT||Q.gpuType===bu;if(Q.isInterleavedBufferAttribute){const K=Q.data,pt=K.stride,dt=Q.offset;if(K.isInstancedInterleavedBuffer){for(let xt=0;xt<B.locationSize;xt++)p(B.location+xt,K.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<B.locationSize;xt++)m(B.location+xt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let xt=0;xt<B.locationSize;xt++)M(B.location+xt,rt/B.locationSize,yt,st,pt*At,(dt+rt/B.locationSize*xt)*At,tt)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,Q.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);n.bindBuffer(n.ARRAY_BUFFER,St);for(let K=0;K<B.locationSize;K++)M(B.location+K,rt/B.locationSize,yt,st,rt*At,rt/B.locationSize*K*At,tt)}}else if(O!==void 0){const st=O[H];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(B.location,st);break;case 3:n.vertexAttrib3fv(B.location,st);break;case 4:n.vertexAttrib4fv(B.location,st);break;default:n.vertexAttrib1fv(B.location,st)}}}}y()}function R(){S();for(const T in i){const D=i[T];for(const U in D){const k=D[U];for(const W in k)u(k[W].object),delete k[W];delete D[U]}delete i[T]}}function E(T){if(i[T.id]===void 0)return;const D=i[T.id];for(const U in D){const k=D[U];for(const W in k)u(k[W].object),delete k[W];delete D[U]}delete i[T.id]}function C(T){for(const D in i){const U=i[D];if(U[T.id]===void 0)continue;const k=U[T.id];for(const W in k)u(k[W].object),delete k[W];delete U[T.id]}}function S(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Bx(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function zx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==$n&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const S=C===lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ii&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vi&&!S)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function Hx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Ii,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,M=y*4;let x=p.clippingState||null;c.value=x,x=u(g,f,M,d);for(let R=0;R!==M;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Vx(n){let t=new WeakMap;function e(a,o){return o===gc?a.mapping=lr:o===_c&&(a.mapping=cr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===gc||o===_c)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new k0(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const $s=4,Zh=[.125,.215,.35,.446,.526,.582],rs=20,Ul=new eo,Jh=new se;let Nl=null,Ol=0,Fl=0,kl=!1;const ns=(1+Math.sqrt(5))/2,zs=1/ns,Qh=[new q(-ns,zs,0),new q(ns,zs,0),new q(-zs,0,ns),new q(zs,0,ns),new q(0,ns,-zs),new q(0,ns,zs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Gx=new q;class td{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Gx}=r;Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Ol,Fl),this._renderer.xr.enabled=kl,t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:lo,format:$n,colorSpace:ur,depthBuffer:!1},s=ed(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wx(r)),this._blurMaterial=jx(r,t,e)}return s}_compileMaterial(t){const e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,Ul)}_sceneToCubeUV(t,e,i,s,r){const c=new Wn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Jh),h.toneMapping=zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new to({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new Be(new ho,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(Jh),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const R=this._cubeSize;Vo(s,x*R,M>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Vo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ul)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Be(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);const p=[];let y=0;for(let C=0;C<rs;++C){const S=C/v,_=Math.exp(-S*S/2);p.push(_),C===0?y+=_:C<m&&(y+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const x=this._sizeLods[s],R=3*x*(s>M-$s?s-M+$s:0),E=4*(this._cubeSize-x);Vo(e,R,E,3*x,2*x),c.setRenderTarget(e),c.render(h,Ul)}}function Wx(n){const t=[],e=[],i=[];let s=n;const r=n-$s+1+Zh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-$s?c=Zh[a-n+$s-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let E=0;E<d;E++){const C=E%3*2/3-1,S=E>2?0:-1,_=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];y.set(_,v*g*E),M.set(f,m*g*E);const T=[E,E,E,E,E,E];x.set(T,p*g*E)}const R=new Qe;R.setAttribute("position",new ln(y,v)),R.setAttribute("uv",new ln(M,m)),R.setAttribute("faceIndex",new ln(x,p)),t.push(R),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ed(n,t,e){const i=new vs(n,t,e);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function jx(n,t,e){const i=new Float32Array(rs),s=new q(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function nd(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function id(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function Xx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===gc||c===_c,u=c===lr||c===cr;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new td(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new td(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function $x(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qx(n,t,e,i){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let M=0,x=y.length;M<x;M+=3){const R=y[M+0],E=y[M+1],C=y[M+2];f.push(R,E,E,C,C,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const R=M+0,E=M+1,C=M+2;f.push(R,E,E,C,C,R)}}else return;const m=new(Of(f)?zf:Bf)(f,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Yx(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Kx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zx(n,t,e){const i=new WeakMap,s=new ke;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let T=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",T)};var d=T;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let R=o.attributes.position.count*x,E=1;R>t.maxTextureSize&&(E=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*E*4*h),S=new Ff(C,R,E,h);S.type=vi,S.needsUpdate=!0;const _=x*4;for(let D=0;D<h;D++){const U=p[D],k=y[D],W=M[D],F=R*E*4*D;for(let O=0;O<U.count;O++){const H=O*_;g===!0&&(s.fromBufferAttribute(U,O),C[F+H+0]=s.x,C[F+H+1]=s.y,C[F+H+2]=s.z,C[F+H+3]=0),v===!0&&(s.fromBufferAttribute(k,O),C[F+H+4]=s.x,C[F+H+5]=s.y,C[F+H+6]=s.z,C[F+H+7]=0),m===!0&&(s.fromBufferAttribute(W,O),C[F+H+8]=s.x,C[F+H+9]=s.y,C[F+H+10]=s.z,C[F+H+11]=W.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new te(R,E)},i.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Jx(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Yf=new En,sd=new jf(1,1),Kf=new Ff,Zf=new y0,Jf=new Gf,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function mr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ha(n,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function iv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),qe(e,i)}}function sv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),qe(e,i)}}function rv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),qe(e,i)}}function ov(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function av(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function dv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function fv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function pv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sd.compareFunction=Nf,r=sd):r=Yf,e.setTexture2D(t||r,s)}function mv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zf,s)}function gv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Jf,s)}function _v(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kf,s)}function xv(n){switch(n){case 5126:return Qx;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return uv;case 36294:return hv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}function vv(n,t){n.uniform1fv(this.addr,t)}function Mv(n,t){const e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function yv(n,t){const e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Sv(n,t){const e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function bv(n,t){const e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ev(n,t){const e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tv(n,t){const e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wv(n,t){n.uniform1iv(this.addr,t)}function Av(n,t){n.uniform2iv(this.addr,t)}function Rv(n,t){n.uniform3iv(this.addr,t)}function Cv(n,t){n.uniform4iv(this.addr,t)}function Pv(n,t){n.uniform1uiv(this.addr,t)}function Dv(n,t){n.uniform2uiv(this.addr,t)}function Lv(n,t){n.uniform3uiv(this.addr,t)}function Iv(n,t){n.uniform4uiv(this.addr,t)}function Uv(n,t,e){const i=this.cache,s=t.length,r=Ha(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yf,r[a])}function Nv(n,t,e){const i=this.cache,s=t.length,r=Ha(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zf,r[a])}function Ov(n,t,e){const i=this.cache,s=t.length,r=Ha(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Jf,r[a])}function Fv(n,t,e){const i=this.cache,s=t.length,r=Ha(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kf,r[a])}function kv(n){switch(n){case 5126:return vv;case 35664:return Mv;case 35665:return yv;case 35666:return Sv;case 35674:return bv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return wv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Dv;case 36295:return Lv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Fv}}class Bv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xv(e.type)}}class zv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kv(e.type)}}class Hv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function ud(n,t){n.seq.push(t),n.map[t.id]=t}function Vv(n,t,e){const i=n.name,s=i.length;for(Bl.lastIndex=0;;){const r=Bl.exec(i),a=Bl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ud(e,l===void 0?new Bv(o,n,t):new zv(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Hv(o),ud(e,h)),e=h}}}class sa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Vv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function hd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Gv=37297;let Wv=0;function jv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const dd=new oe;function Xv(n){pe._getMatrix(dd,pe.workingColorSpace,n);const t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jv(n.getShaderSource(t),o)}else return r}function $v(n,t){const e=Xv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qv(n,t){let e;switch(t){case Ug:e="Linear";break;case Ng:e="Reinhard";break;case Og:e="Cineon";break;case Fg:e="ACESFilmic";break;case Bg:e="AgX";break;case zg:e="Neutral";break;case kg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Go=new q;function Yv(){pe.getLuminanceCoefficients(Go);const n=Go.x.toFixed(4),t=Go.y.toFixed(4),e=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Zv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ir(n){return n!==""}function pd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(n){return n.replace(Qv,eM)}const tM=new Map;function eM(n,t){let e=le[t];if(e===void 0){const i=tM.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}const nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(nM,iM)}function iM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function sM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function rM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cr&&(t="ENVMAP_MODE_REFRACTION"),t}function aM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case Lg:t="ENVMAP_BLENDING_MIX";break;case Ig:t="ENVMAP_BLENDING_ADD";break}return t}function lM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cM(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=sM(e),l=rM(e),u=oM(e),h=aM(e),f=lM(e),d=Kv(e),g=Zv(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(m=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?le.tonemapping_pars_fragment:"",e.toneMapping!==zi?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Qc(a),a=pd(a,e),a=md(a,e),o=Qc(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+a,x=y+p+o,R=hd(s,s.VERTEX_SHADER,M),E=hd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(D){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(E)||"",F=U.trim(),O=k.trim(),H=W.trim();let B=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,E);else{const st=fd(s,R,"vertex"),rt=fd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+st+`
`+rt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(Q=!1);Q&&(D.diagnostics={runnable:B,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(R),s.deleteShader(E),S=new sa(s,v),_=Jv(s,v)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Gv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let uM=0;class hM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new dM(t),e.set(t,i)),i}}class dM{constructor(t){this.id=uM++,this.code=t,this.usedTimes=0}}function fM(n,t,e,i,s,r,a){const o=new Du,c=new hM,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,D,U,k){const W=U.fog,F=k.geometry,O=_.isMeshStandardMaterial?U.environment:null,H=(_.isMeshStandardMaterial?e:t).get(_.envMap||O),B=H&&H.mapping===Ba?H.image.height:null,Q=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,rt=st!==void 0?st.length:0;let gt=0;F.morphAttributes.position!==void 0&&(gt=1),F.morphAttributes.normal!==void 0&&(gt=2),F.morphAttributes.color!==void 0&&(gt=3);let St,yt,At,tt;if(Q){const mt=Jn[Q];St=mt.vertexShader,yt=mt.fragmentShader}else St=_.vertexShader,yt=_.fragmentShader,c.update(_),At=c.getVertexShaderID(_),tt=c.getFragmentShaderID(_);const K=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),dt=k.isInstancedMesh===!0,xt=k.isBatchedMesh===!0,Pt=!!_.map,Bt=!!_.matcap,N=!!H,ee=!!_.aoMap,Ht=!!_.lightMap,zt=!!_.bumpMap,Lt=!!_.normalMap,ne=!!_.displacementMap,V=!!_.emissiveMap,ht=!!_.metalnessMap,vt=!!_.roughnessMap,Tt=_.anisotropy>0,L=_.clearcoat>0,A=_.dispersion>0,j=_.iridescence>0,lt=_.sheen>0,ft=_.transmission>0,ot=Tt&&!!_.anisotropyMap,Mt=L&&!!_.clearcoatMap,_t=L&&!!_.clearcoatNormalMap,Rt=L&&!!_.clearcoatRoughnessMap,Ot=j&&!!_.iridescenceMap,bt=j&&!!_.iridescenceThicknessMap,It=lt&&!!_.sheenColorMap,Xt=lt&&!!_.sheenRoughnessMap,Gt=!!_.specularMap,w=!!_.specularColorMap,X=!!_.specularIntensityMap,b=ft&&!!_.transmissionMap,$=ft&&!!_.thicknessMap,et=!!_.gradientMap,ut=!!_.alphaMap,it=_.alphaTest>0,nt=!!_.alphaHash,I=!!_.extensions;let z=zi;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(z=n.toneMapping);const Y={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:yt,defines:_.defines,customVertexShaderID:At,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:xt,batchingColor:xt&&k._colorsTexture!==null,instancing:dt,instancingColor:dt&&k.instanceColor!==null,instancingMorph:dt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ur,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:Bt,envMap:N,envMapMode:N&&H.mapping,envMapCubeUVHeight:B,aoMap:ee,lightMap:Ht,bumpMap:zt,normalMap:Lt,displacementMap:f&&ne,emissiveMap:V,normalMapObjectSpace:Lt&&_.normalMapType===Wg,normalMapTangentSpace:Lt&&_.normalMapType===Uf,metalnessMap:ht,roughnessMap:vt,anisotropy:Tt,anisotropyMap:ot,clearcoat:L,clearcoatMap:Mt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Rt,dispersion:A,iridescence:j,iridescenceMap:Ot,iridescenceThicknessMap:bt,sheen:lt,sheenColorMap:It,sheenRoughnessMap:Xt,specularMap:Gt,specularColorMap:w,specularIntensityMap:X,transmission:ft,transmissionMap:b,thicknessMap:$,gradientMap:et,opaque:_.transparent===!1&&_.blending===Js&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:it,alphaHash:nt,combine:_.combine,mapUv:Pt&&v(_.map.channel),aoMapUv:ee&&v(_.aoMap.channel),lightMapUv:Ht&&v(_.lightMap.channel),bumpMapUv:zt&&v(_.bumpMap.channel),normalMapUv:Lt&&v(_.normalMap.channel),displacementMapUv:ne&&v(_.displacementMap.channel),emissiveMapUv:V&&v(_.emissiveMap.channel),metalnessMapUv:ht&&v(_.metalnessMap.channel),roughnessMapUv:vt&&v(_.roughnessMap.channel),anisotropyMapUv:ot&&v(_.anisotropyMap.channel),clearcoatMapUv:Mt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:_t&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(_.sheenRoughnessMap.channel),specularMapUv:Gt&&v(_.specularMap.channel),specularColorMapUv:w&&v(_.specularColorMap.channel),specularIntensityMapUv:X&&v(_.specularIntensityMap.channel),transmissionMapUv:b&&v(_.transmissionMap.channel),thicknessMapUv:$&&v(_.thicknessMap.channel),alphaMapUv:ut&&v(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Lt||Tt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(Pt||ut),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pt,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:gt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:V&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:I&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(I&&_.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y}function p(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)T.push(D),T.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(y(T,_),M(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function y(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function M(_,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const T=g[_.type];let D;if(T){const U=Jn[T];D=U0.clone(U.uniforms)}else D=_.uniforms;return D}function R(_,T){let D;for(let U=0,k=u.length;U<k;U++){const W=u[U];if(W.cacheKey===T){D=W,++D.usedTimes;break}}return D===void 0&&(D=new cM(n,T,_,r),u.push(D)),D}function E(_){if(--_.usedTimes===0){const T=u.indexOf(_);u[T]=u[u.length-1],u.pop(),_.destroy()}}function C(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:S}}function pM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function mM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,f,d,g,v,m){const p=a(h,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,v,m){const p=a(h,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||mM),i.length>1&&i.sort(f||xd),s.length>1&&s.sort(f||xd)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function gM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new vd,n.set(i,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _M(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new se};break;case"SpotLight":e={position:new q,direction:new q,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function xM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let vM=0;function MM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yM(n){const t=new _M,e=xM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);const s=new q,r=new we,a=new we;function o(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,M=0,x=0,R=0,E=0,C=0;l.sort(MM);for(let _=0,T=l.length;_<T;_++){const D=l[_],U=D.color,k=D.intensity,W=D.distance,F=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*k,h+=U.g*k,f+=U.b*k;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],k);C++}else if(D.isDirectionalLight){const O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const H=D.shadow,B=e.get(D);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=D.shadow.matrix,y++}i.directional[d]=O,d++}else if(D.isSpotLight){const O=t.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(U).multiplyScalar(k),O.distance=W,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[v]=O;const H=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,H.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[v]=H.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=F,x++}v++}else if(D.isRectAreaLight){const O=t.get(D);O.color.copy(U).multiplyScalar(k),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=O,m++}else if(D.isPointLight){const O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const H=D.shadow,B=e.get(D);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=O,g++}else if(D.isHemisphereLight){const O=t.get(D);O.skyColor.copy(D.color).multiplyScalar(k),O.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const S=i.hash;(S.directionalLength!==d||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==y||S.numPointShadows!==M||S.numSpotShadows!==x||S.numSpotMaps!==R||S.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,S.directionalLength=d,S.pointLength=g,S.spotLength=v,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=y,S.numPointShadows=M,S.numSpotShadows=x,S.numSpotMaps=R,S.numLightProbes=C,i.version=vM++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Md(n){const t=new yM(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function SM(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Md(n),t.set(s,[o])):r>=a.length?(o=new Md(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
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
}`;function TM(n,t,e){let i=new Lu;const s=new te,r=new te,a=new ke,o=new q0({depthPacking:Gg}),c=new Y0,l={},u=e.maxTextureSize,h={[Wi]:bn,[bn]:Wi,[nn]:nn},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:bM,fragmentShader:EM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let p=this.type;this.render=function(E,C,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const _=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==pi&&this.type===pi,W=p===pi&&this.type!==pi;for(let F=0,O=E.length;F<O;F++){const H=E[F],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Q=B.getFrameExtents();if(s.multiply(Q),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y)),B.map===null||k===!0||W===!0){const rt=this.type!==pi?{minFilter:qn,magFilter:qn}:{};B.map!==null&&B.map.dispose(),B.map=new vs(s.x,s.y,rt),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const st=B.getViewportCount();for(let rt=0;rt<st;rt++){const gt=B.getViewport(rt);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),U.viewport(a),B.updateMatrices(H,rt),i=B.getFrustum(),x(C,S,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===pi&&y(B,S),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,T,D)};function y(E,C){const S=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vs(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,S,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,S,d,v,null)}function M(E,C,S,_){let T=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=T.uuid,k=C.uuid;let W=l[U];W===void 0&&(W={},l[U]=W);let F=W[k];F===void 0&&(F=T.clone(),W[k]=F,C.addEventListener("dispose",R)),T=F}if(T.visible=C.visible,T.wireframe=C.wireframe,_===pi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:h[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const U=n.properties.get(T);U.light=S}return T}function x(E,C,S,_,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const k=t.update(E),W=E.material;if(Array.isArray(W)){const F=k.groups;for(let O=0,H=F.length;O<H;O++){const B=F[O],Q=W[B.materialIndex];if(Q&&Q.visible){const st=M(E,Q,_,T);E.onBeforeShadow(n,E,C,S,k,st,B),n.renderBufferDirect(S,null,k,st,E,B),E.onAfterShadow(n,E,C,S,k,st,B)}}}else if(W.visible){const F=M(E,W,_,T);E.onBeforeShadow(n,E,C,S,k,F,null),n.renderBufferDirect(S,null,k,F,E,null),E.onAfterShadow(n,E,C,S,k,F,null)}}const U=E.children;for(let k=0,W=U.length;k<W;k++)x(U[k],C,S,_,T)}function R(E){E.target.removeEventListener("dispose",R);for(const S in l){const _=l[S],T=E.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}const wM={[cc]:uc,[hc]:pc,[dc]:mc,[ar]:fc,[uc]:cc,[pc]:hc,[mc]:dc,[fc]:ar};function AM(n,t){function e(){let b=!1;const $=new ke;let et=null;const ut=new ke(0,0,0,0);return{setMask:function(it){et!==it&&!b&&(n.colorMask(it,it,it,it),et=it)},setLocked:function(it){b=it},setClear:function(it,nt,I,z,Y){Y===!0&&(it*=z,nt*=z,I*=z),$.set(it,nt,I,z),ut.equals($)===!1&&(n.clearColor(it,nt,I,z),ut.copy($))},reset:function(){b=!1,et=null,ut.set(-1,0,0,0)}}}function i(){let b=!1,$=!1,et=null,ut=null,it=null;return{setReversed:function(nt){if($!==nt){const I=t.get("EXT_clip_control");nt?I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT):I.clipControlEXT(I.LOWER_LEFT_EXT,I.NEGATIVE_ONE_TO_ONE_EXT),$=nt;const z=it;it=null,this.setClear(z)}},getReversed:function(){return $},setTest:function(nt){nt?K(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(nt){et!==nt&&!b&&(n.depthMask(nt),et=nt)},setFunc:function(nt){if($&&(nt=wM[nt]),ut!==nt){switch(nt){case cc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=nt}},setLocked:function(nt){b=nt},setClear:function(nt){it!==nt&&($&&(nt=1-nt),n.clearDepth(nt),it=nt)},reset:function(){b=!1,et=null,ut=null,it=null,$=!1}}}function s(){let b=!1,$=null,et=null,ut=null,it=null,nt=null,I=null,z=null,Y=null;return{setTest:function(mt){b||(mt?K(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(mt){$!==mt&&!b&&(n.stencilMask(mt),$=mt)},setFunc:function(mt,Ct,Ft){(et!==mt||ut!==Ct||it!==Ft)&&(n.stencilFunc(mt,Ct,Ft),et=mt,ut=Ct,it=Ft)},setOp:function(mt,Ct,Ft){(nt!==mt||I!==Ct||z!==Ft)&&(n.stencilOp(mt,Ct,Ft),nt=mt,I=Ct,z=Ft)},setLocked:function(mt){b=mt},setClear:function(mt){Y!==mt&&(n.clearStencil(mt),Y=mt)},reset:function(){b=!1,$=null,et=null,ut=null,it=null,nt=null,I=null,z=null,Y=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,M=null,x=null,R=null,E=null,C=new se(0,0,0),S=0,_=!1,T=null,D=null,U=null,k=null,W=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=H>=2);let Q=null,st={};const rt=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),St=new ke().fromArray(rt),yt=new ke().fromArray(gt);function At(b,$,et,ut){const it=new Uint8Array(4),nt=n.createTexture();n.bindTexture(b,nt),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let I=0;I<et;I++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D($+I,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return nt}const tt={};tt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(ar),zt(!1),Lt(fh),K(n.CULL_FACE),ee(Bi);function K(b){u[b]!==!0&&(n.enable(b),u[b]=!0)}function pt(b){u[b]!==!1&&(n.disable(b),u[b]=!1)}function dt(b,$){return h[b]!==$?(n.bindFramebuffer(b,$),h[b]=$,b===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),b===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function xt(b,$){let et=d,ut=!1;if(b){et=f.get($),et===void 0&&(et=[],f.set($,et));const it=b.textures;if(et.length!==it.length||et[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,I=it.length;nt<I;nt++)et[nt]=n.COLOR_ATTACHMENT0+nt;et.length=it.length,ut=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,ut=!0);ut&&n.drawBuffers(et)}function Pt(b){return g!==b?(n.useProgram(b),g=b,!0):!1}const Bt={[ss]:n.FUNC_ADD,[mg]:n.FUNC_SUBTRACT,[gg]:n.FUNC_REVERSE_SUBTRACT};Bt[_g]=n.MIN,Bt[xg]=n.MAX;const N={[vg]:n.ZERO,[Mg]:n.ONE,[yg]:n.SRC_COLOR,[ac]:n.SRC_ALPHA,[Ag]:n.SRC_ALPHA_SATURATE,[Tg]:n.DST_COLOR,[bg]:n.DST_ALPHA,[Sg]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[wg]:n.ONE_MINUS_DST_COLOR,[Eg]:n.ONE_MINUS_DST_ALPHA,[Rg]:n.CONSTANT_COLOR,[Cg]:n.ONE_MINUS_CONSTANT_COLOR,[Pg]:n.CONSTANT_ALPHA,[Dg]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(b,$,et,ut,it,nt,I,z,Y,mt){if(b===Bi){v===!0&&(pt(n.BLEND),v=!1);return}if(v===!1&&(K(n.BLEND),v=!0),b!==pg){if(b!==m||mt!==_){if((p!==ss||x!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,x=ss),mt)switch(b){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}y=null,M=null,R=null,E=null,C.set(0,0,0),S=0,m=b,_=mt}return}it=it||$,nt=nt||et,I=I||ut,($!==p||it!==x)&&(n.blendEquationSeparate(Bt[$],Bt[it]),p=$,x=it),(et!==y||ut!==M||nt!==R||I!==E)&&(n.blendFuncSeparate(N[et],N[ut],N[nt],N[I]),y=et,M=ut,R=nt,E=I),(z.equals(C)===!1||Y!==S)&&(n.blendColor(z.r,z.g,z.b,Y),C.copy(z),S=Y),m=b,_=!1}function Ht(b,$){b.side===nn?pt(n.CULL_FACE):K(n.CULL_FACE);let et=b.side===bn;$&&(et=!et),zt(et),b.blending===Js&&b.transparent===!1?ee(Bi):ee(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);const ut=b.stencilWrite;o.setTest(ut),ut&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),V(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(b){T!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),T=b)}function Lt(b){b!==hg?(K(n.CULL_FACE),b!==D&&(b===fh?n.cullFace(n.BACK):b===dg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),D=b}function ne(b){b!==U&&(O&&n.lineWidth(b),U=b)}function V(b,$,et){b?(K(n.POLYGON_OFFSET_FILL),(k!==$||W!==et)&&(n.polygonOffset($,et),k=$,W=et)):pt(n.POLYGON_OFFSET_FILL)}function ht(b){b?K(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function vt(b){b===void 0&&(b=n.TEXTURE0+F-1),Q!==b&&(n.activeTexture(b),Q=b)}function Tt(b,$,et){et===void 0&&(Q===null?et=n.TEXTURE0+F-1:et=Q);let ut=st[et];ut===void 0&&(ut={type:void 0,texture:void 0},st[et]=ut),(ut.type!==b||ut.texture!==$)&&(Q!==et&&(n.activeTexture(et),Q=et),n.bindTexture(b,$||tt[b]),ut.type=b,ut.texture=$)}function L(){const b=st[Q];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function lt(){try{n.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ft(){try{n.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _t(){try{n.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Rt(){try{n.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ot(){try{n.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function bt(){try{n.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function It(b){St.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),St.copy(b))}function Xt(b){yt.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),yt.copy(b))}function Gt(b,$){let et=l.get($);et===void 0&&(et=new WeakMap,l.set($,et));let ut=et.get(b);ut===void 0&&(ut=n.getUniformBlockIndex($,b.name),et.set(b,ut))}function w(b,$){const ut=l.get($).get(b);c.get($)!==ut&&(n.uniformBlockBinding($,ut,b.__bindingPointIndex),c.set($,ut))}function X(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,st={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,M=null,x=null,R=null,E=null,C=new se(0,0,0),S=0,_=!1,T=null,D=null,U=null,k=null,W=null,St.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:pt,bindFramebuffer:dt,drawBuffers:xt,useProgram:Pt,setBlending:ee,setMaterial:Ht,setFlipSided:zt,setCullFace:Lt,setLineWidth:ne,setPolygonOffset:V,setScissorTest:ht,activeTexture:vt,bindTexture:Tt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:j,texImage2D:Ot,texImage3D:bt,updateUBOMapping:Gt,uniformBlockBinding:w,texStorage2D:_t,texStorage3D:Rt,texSubImage2D:lt,texSubImage3D:ft,compressedTexSubImage2D:ot,compressedTexSubImage3D:Mt,scissor:It,viewport:Xt,reset:X}}function RM(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return d?new OffscreenCanvas(L,A):Ma("canvas")}function v(L,A,j){let lt=1;const ft=Tt(L);if((ft.width>j||ft.height>j)&&(lt=j/Math.max(ft.width,ft.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ot=Math.floor(lt*ft.width),Mt=Math.floor(lt*ft.height);h===void 0&&(h=g(ot,Mt));const _t=A?g(ot,Mt):h;return _t.width=ot,_t.height=Mt,_t.getContext("2d").drawImage(L,0,0,ot,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Mt+")."),_t}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,A,j,lt,ft=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ot=A;if(A===n.RED&&(j===n.FLOAT&&(ot=n.R32F),j===n.HALF_FLOAT&&(ot=n.R16F),j===n.UNSIGNED_BYTE&&(ot=n.R8)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.R8UI),j===n.UNSIGNED_SHORT&&(ot=n.R16UI),j===n.UNSIGNED_INT&&(ot=n.R32UI),j===n.BYTE&&(ot=n.R8I),j===n.SHORT&&(ot=n.R16I),j===n.INT&&(ot=n.R32I)),A===n.RG&&(j===n.FLOAT&&(ot=n.RG32F),j===n.HALF_FLOAT&&(ot=n.RG16F),j===n.UNSIGNED_BYTE&&(ot=n.RG8)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RG8UI),j===n.UNSIGNED_SHORT&&(ot=n.RG16UI),j===n.UNSIGNED_INT&&(ot=n.RG32UI),j===n.BYTE&&(ot=n.RG8I),j===n.SHORT&&(ot=n.RG16I),j===n.INT&&(ot=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),j===n.UNSIGNED_INT&&(ot=n.RGB32UI),j===n.BYTE&&(ot=n.RGB8I),j===n.SHORT&&(ot=n.RGB16I),j===n.INT&&(ot=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),j===n.UNSIGNED_INT&&(ot=n.RGBA32UI),j===n.BYTE&&(ot=n.RGBA8I),j===n.SHORT&&(ot=n.RGBA16I),j===n.INT&&(ot=n.RGBA32I)),A===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),A===n.RGBA){const Mt=ft?_a:pe.getTransfer(lt);j===n.FLOAT&&(ot=n.RGBA32F),j===n.HALF_FLOAT&&(ot=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ot=Mt===ve?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(L,A){let j;return L?A===null||A===xs||A===Yr?j=n.DEPTH24_STENCIL8:A===vi?j=n.DEPTH32F_STENCIL8:A===qr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xs||A===Yr?j=n.DEPTH_COMPONENT24:A===vi?j=n.DEPTH_COMPONENT32F:A===qr&&(j=n.DEPTH_COMPONENT16),j}function R(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==qn&&L.minFilter!==ti?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function E(L){const A=L.target;A.removeEventListener("dispose",E),S(A),A.isVideoTexture&&u.delete(A)}function C(L){const A=L.target;A.removeEventListener("dispose",C),T(A)}function S(L){const A=i.get(L);if(A.__webglInit===void 0)return;const j=L.source,lt=f.get(j);if(lt){const ft=lt[A.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&_(L),Object.keys(lt).length===0&&f.delete(j)}i.remove(L)}function _(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const j=L.source,lt=f.get(j);delete lt[A.__cacheKey],a.memory.textures--}function T(L){const A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let ft=0;ft<A.__webglFramebuffer[lt].length;ft++)n.deleteFramebuffer(A.__webglFramebuffer[lt][ft]);else n.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[lt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const j=L.textures;for(let lt=0,ft=j.length;lt<ft;lt++){const ot=i.get(j[lt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(j[lt])}i.remove(L)}let D=0;function U(){D=0}function k(){const L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function W(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function F(L,A){const j=i.get(L);if(L.isVideoTexture&&ht(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){const lt=L.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(j,L,A);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function O(L,A){const j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){tt(j,L,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function H(L,A){const j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){tt(j,L,A);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function B(L,A){const j=i.get(L);if(L.version>0&&j.__version!==L.version){K(j,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}const Q={[xc]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},st={[qn]:n.NEAREST,[Hg]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},rt={[jg]:n.NEVER,[Zg]:n.ALWAYS,[Xg]:n.LESS,[Nf]:n.LEQUAL,[$g]:n.EQUAL,[Kg]:n.GEQUAL,[qg]:n.GREATER,[Yg]:n.NOTEQUAL};function gt(L,A){if(A.type===vi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ti||A.magFilter===rl||A.magFilter===_o||A.magFilter===ls||A.minFilter===ti||A.minFilter===rl||A.minFilter===_o||A.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Q[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Q[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Q[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,st[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,st[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,rt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===qn||A.minFilter!==_o&&A.minFilter!==ls||A.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function St(L,A){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",E));const lt=A.source;let ft=f.get(lt);ft===void 0&&(ft={},f.set(lt,ft));const ot=W(A);if(ot!==L.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ft[ot].usedTimes++;const Mt=ft[L.__cacheKey];Mt!==void 0&&(ft[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&_(A)),L.__cacheKey=ot,L.__webglTexture=ft[ot].texture}return j}function yt(L,A,j){return Math.floor(Math.floor(L/j)/A)}function At(L,A,j,lt){const ot=L.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,j,lt,A.data);else{ot.sort((bt,It)=>bt.start-It.start);let Mt=0;for(let bt=1;bt<ot.length;bt++){const It=ot[Mt],Xt=ot[bt],Gt=It.start+It.count,w=yt(Xt.start,A.width,4),X=yt(It.start,A.width,4);Xt.start<=Gt+1&&w===X&&yt(Xt.start+Xt.count-1,A.width,4)===w?It.count=Math.max(It.count,Xt.start+Xt.count-It.start):(++Mt,ot[Mt]=Xt)}ot.length=Mt+1;const _t=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let bt=0,It=ot.length;bt<It;bt++){const Xt=ot[bt],Gt=Math.floor(Xt.start/4),w=Math.ceil(Xt.count/4),X=Gt%A.width,b=Math.floor(Gt/A.width),$=w,et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,X),n.pixelStorei(n.UNPACK_SKIP_ROWS,b),e.texSubImage2D(n.TEXTURE_2D,0,X,b,$,et,j,lt,A.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function tt(L,A,j){let lt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=n.TEXTURE_3D);const ft=St(L,A),ot=A.source;e.bindTexture(lt,L.__webglTexture,n.TEXTURE0+j);const Mt=i.get(ot);if(ot.version!==Mt.__version||ft===!0){e.activeTexture(n.TEXTURE0+j);const _t=pe.getPrimaries(pe.workingColorSpace),Rt=A.colorSpace===Ui?null:pe.getPrimaries(A.colorSpace),Ot=A.colorSpace===Ui||_t===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let bt=v(A.image,!1,s.maxTextureSize);bt=vt(A,bt);const It=r.convert(A.format,A.colorSpace),Xt=r.convert(A.type);let Gt=M(A.internalFormat,It,Xt,A.colorSpace,A.isVideoTexture);gt(lt,A);let w;const X=A.mipmaps,b=A.isVideoTexture!==!0,$=Mt.__version===void 0||ft===!0,et=ot.dataReady,ut=R(A,bt);if(A.isDepthTexture)Gt=x(A.format===Zr,A.type),$&&(b?e.texStorage2D(n.TEXTURE_2D,1,Gt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,bt.width,bt.height,0,It,Xt,null));else if(A.isDataTexture)if(X.length>0){b&&$&&e.texStorage2D(n.TEXTURE_2D,ut,Gt,X[0].width,X[0].height);for(let it=0,nt=X.length;it<nt;it++)w=X[it],b?et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,w.width,w.height,It,Xt,w.data):e.texImage2D(n.TEXTURE_2D,it,Gt,w.width,w.height,0,It,Xt,w.data);A.generateMipmaps=!1}else b?($&&e.texStorage2D(n.TEXTURE_2D,ut,Gt,bt.width,bt.height),et&&At(A,bt,It,Xt)):e.texImage2D(n.TEXTURE_2D,0,Gt,bt.width,bt.height,0,It,Xt,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){b&&$&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Gt,X[0].width,X[0].height,bt.depth);for(let it=0,nt=X.length;it<nt;it++)if(w=X[it],A.format!==$n)if(It!==null)if(b){if(et)if(A.layerUpdates.size>0){const I=Kh(w.width,w.height,A.format,A.type);for(const z of A.layerUpdates){const Y=w.data.subarray(z*I/w.data.BYTES_PER_ELEMENT,(z+1)*I/w.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,z,w.width,w.height,1,It,Y)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,w.width,w.height,bt.depth,It,w.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Gt,w.width,w.height,bt.depth,0,w.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,w.width,w.height,bt.depth,It,Xt,w.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Gt,w.width,w.height,bt.depth,0,It,Xt,w.data)}else{b&&$&&e.texStorage2D(n.TEXTURE_2D,ut,Gt,X[0].width,X[0].height);for(let it=0,nt=X.length;it<nt;it++)w=X[it],A.format!==$n?It!==null?b?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,w.width,w.height,It,w.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Gt,w.width,w.height,0,w.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,w.width,w.height,It,Xt,w.data):e.texImage2D(n.TEXTURE_2D,it,Gt,w.width,w.height,0,It,Xt,w.data)}else if(A.isDataArrayTexture)if(b){if($&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Gt,bt.width,bt.height,bt.depth),et)if(A.layerUpdates.size>0){const it=Kh(bt.width,bt.height,A.format,A.type);for(const nt of A.layerUpdates){const I=bt.data.subarray(nt*it/bt.data.BYTES_PER_ELEMENT,(nt+1)*it/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,bt.width,bt.height,1,It,Xt,I)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,It,Xt,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,bt.width,bt.height,bt.depth,0,It,Xt,bt.data);else if(A.isData3DTexture)b?($&&e.texStorage3D(n.TEXTURE_3D,ut,Gt,bt.width,bt.height,bt.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,It,Xt,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,bt.width,bt.height,bt.depth,0,It,Xt,bt.data);else if(A.isFramebufferTexture){if($)if(b)e.texStorage2D(n.TEXTURE_2D,ut,Gt,bt.width,bt.height);else{let it=bt.width,nt=bt.height;for(let I=0;I<ut;I++)e.texImage2D(n.TEXTURE_2D,I,Gt,it,nt,0,It,Xt,null),it>>=1,nt>>=1}}else if(X.length>0){if(b&&$){const it=Tt(X[0]);e.texStorage2D(n.TEXTURE_2D,ut,Gt,it.width,it.height)}for(let it=0,nt=X.length;it<nt;it++)w=X[it],b?et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,It,Xt,w):e.texImage2D(n.TEXTURE_2D,it,Gt,It,Xt,w);A.generateMipmaps=!1}else if(b){if($){const it=Tt(bt);e.texStorage2D(n.TEXTURE_2D,ut,Gt,it.width,it.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Xt,bt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,It,Xt,bt);m(A)&&p(lt),Mt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function K(L,A,j){if(A.image.length!==6)return;const lt=St(L,A),ft=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);const ot=i.get(ft);if(ft.version!==ot.__version||lt===!0){e.activeTexture(n.TEXTURE0+j);const Mt=pe.getPrimaries(pe.workingColorSpace),_t=A.colorSpace===Ui?null:pe.getPrimaries(A.colorSpace),Rt=A.colorSpace===Ui||Mt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ot=A.isCompressedTexture||A.image[0].isCompressedTexture,bt=A.image[0]&&A.image[0].isDataTexture,It=[];for(let nt=0;nt<6;nt++)!Ot&&!bt?It[nt]=v(A.image[nt],!0,s.maxCubemapSize):It[nt]=bt?A.image[nt].image:A.image[nt],It[nt]=vt(A,It[nt]);const Xt=It[0],Gt=r.convert(A.format,A.colorSpace),w=r.convert(A.type),X=M(A.internalFormat,Gt,w,A.colorSpace),b=A.isVideoTexture!==!0,$=ot.__version===void 0||lt===!0,et=ft.dataReady;let ut=R(A,Xt);gt(n.TEXTURE_CUBE_MAP,A);let it;if(Ot){b&&$&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,X,Xt.width,Xt.height);for(let nt=0;nt<6;nt++){it=It[nt].mipmaps;for(let I=0;I<it.length;I++){const z=it[I];A.format!==$n?Gt!==null?b?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,0,0,z.width,z.height,Gt,z.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,X,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,0,0,z.width,z.height,Gt,w,z.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,X,z.width,z.height,0,Gt,w,z.data)}}}else{if(it=A.mipmaps,b&&$){it.length>0&&ut++;const nt=Tt(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,X,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(bt){b?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,It[nt].width,It[nt].height,Gt,w,It[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,X,It[nt].width,It[nt].height,0,Gt,w,It[nt].data);for(let I=0;I<it.length;I++){const Y=it[I].image[nt].image;b?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,0,0,Y.width,Y.height,Gt,w,Y.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,X,Y.width,Y.height,0,Gt,w,Y.data)}}else{b?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Gt,w,It[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,X,Gt,w,It[nt]);for(let I=0;I<it.length;I++){const z=it[I];b?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,0,0,Gt,w,z.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,X,Gt,w,z.image[nt])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),ot.__version=ft.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function pt(L,A,j,lt,ft,ot){const Mt=r.convert(j.format,j.colorSpace),_t=r.convert(j.type),Rt=M(j.internalFormat,Mt,_t,j.colorSpace),Ot=i.get(A),bt=i.get(j);if(bt.__renderTarget=A,!Ot.__hasExternalTextures){const It=Math.max(1,A.width>>ot),Xt=Math.max(1,A.height>>ot);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Rt,It,Xt,A.depth,0,Mt,_t,null):e.texImage2D(ft,ot,Rt,It,Xt,0,Mt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),V(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,ft,bt.__webglTexture,0,ne(A)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,ft,bt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(L,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const lt=A.depthTexture,ft=lt&&lt.isDepthTexture?lt.type:null,ot=x(A.stencilBuffer,ft),Mt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=ne(A);V(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ot,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ot,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ot,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,L)}else{const lt=A.textures;for(let ft=0;ft<lt.length;ft++){const ot=lt[ft],Mt=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),Rt=M(ot.internalFormat,Mt,_t,ot.colorSpace),Ot=ne(A);j&&V(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Rt,A.width,A.height):V(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,Rt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=i.get(A.depthTexture);lt.__renderTarget=A,(!lt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);const ft=lt.__webglTexture,ot=ne(A);if(A.depthTexture.format===Kr)V(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(A.depthTexture.format===Zr)V(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Pt(L){const A=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const lt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){const ft=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",ft)};lt.addEventListener("dispose",ft),A.__depthDisposeCallback=ft}A.__boundDepthTexture=lt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const lt=L.texture.mipmaps;lt&&lt.length>0?xt(A.__webglFramebuffer[0],L):xt(A.__webglFramebuffer,L)}else if(j){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=n.createRenderbuffer(),dt(A.__webglDepthbuffer[lt],L,!1);else{const ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ot)}}else{const lt=L.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),dt(A.__webglDepthbuffer,L,!1);else{const ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ot)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(L,A,j){const lt=i.get(L);A!==void 0&&pt(lt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Pt(L)}function N(L){const A=L.texture,j=i.get(L),lt=i.get(A);L.addEventListener("dispose",C);const ft=L.textures,ot=L.isWebGLCubeRenderTarget===!0,Mt=ft.length>1;if(Mt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=A.version,a.memory.textures++),ot){j.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[_t]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)j.__webglFramebuffer[_t][Rt]=n.createFramebuffer()}else j.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let _t=0;_t<A.mipmaps.length;_t++)j.__webglFramebuffer[_t]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let _t=0,Rt=ft.length;_t<Rt;_t++){const Ot=i.get(ft[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&V(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let _t=0;_t<ft.length;_t++){const Rt=ft[_t];j.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[_t]);const Ot=r.convert(Rt.format,Rt.colorSpace),bt=r.convert(Rt.type),It=M(Rt.internalFormat,Ot,bt,Rt.colorSpace,L.isXRRenderTarget===!0),Xt=ne(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,It,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,j.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),gt(n.TEXTURE_CUBE_MAP,A);for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)pt(j.__webglFramebuffer[_t][Rt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt);else pt(j.__webglFramebuffer[_t],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(A)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let _t=0,Rt=ft.length;_t<Rt;_t++){const Ot=ft[_t],bt=i.get(Ot);let It=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(It=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(It,bt.__webglTexture),gt(It,Ot),pt(j.__webglFramebuffer,L,Ot,n.COLOR_ATTACHMENT0+_t,It,0),m(Ot)&&p(It)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_t=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,lt.__webglTexture),gt(_t,A),A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)pt(j.__webglFramebuffer[Rt],L,A,n.COLOR_ATTACHMENT0,_t,Rt);else pt(j.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,_t,0);m(A)&&p(_t),e.unbindTexture()}L.depthBuffer&&Pt(L)}function ee(L){const A=L.textures;for(let j=0,lt=A.length;j<lt;j++){const ft=A[j];if(m(ft)){const ot=y(L),Mt=i.get(ft).__webglTexture;e.bindTexture(ot,Mt),p(ot),e.unbindTexture()}}}const Ht=[],zt=[];function Lt(L){if(L.samples>0){if(V(L)===!1){const A=L.textures,j=L.width,lt=L.height;let ft=n.COLOR_BUFFER_BIT;const ot=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(L),_t=A.length>1;if(_t)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const Rt=L.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ot]);const bt=i.get(A[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,j,lt,0,0,j,lt,ft,n.NEAREST),c===!0&&(Ht.length=0,zt.length=0,Ht.push(n.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ht.push(ot),zt.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ot]);const bt=i.get(A[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ne(L){return Math.min(s.maxSamples,L.samples)}function V(L){const A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ht(L){const A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function vt(L,A){const j=L.colorSpace,lt=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ur&&j!==Ui&&(pe.getTransfer(j)===ve?(lt!==$n||ft!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function Tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=Bt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=V}function CM(n,t){function e(i,s=Ui){let r;const a=pe.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wf)return n.BYTE;if(i===Af)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Df)return n.RGB;if(i===$n)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===Lf)return n.RED;if(i===wu)return n.RED_INTEGER;if(i===If)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===yc||i===Sc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Tc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Tc)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Rc||i===Cc||i===Pc||i===Dc||i===Lc||i===Ic||i===Uc||i===Nc||i===Oc||i===Fc||i===kc||i===Bc||i===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Vc||i===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===jc||i===Xc||i===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`;class LM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ri({vertexShader:PM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new fo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IM extends Ss{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new LM,p={},y=e.getContextAttributes();let M=null,x=null;const R=[],E=[],C=new te;let S=null;const _=new Wn;_.viewport=new ke;const T=new Wn;T.viewport=new ke;const D=[_,T],U=new J0;let k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let K=R[tt];return K===void 0&&(K=new wl,R[tt]=K),K.getTargetRaySpace()},this.getControllerGrip=function(tt){let K=R[tt];return K===void 0&&(K=new wl,R[tt]=K),K.getGripSpace()},this.getHand=function(tt){let K=R[tt];return K===void 0&&(K=new wl,R[tt]=K),K.getHandSpace()};function F(tt){const K=E.indexOf(tt.inputSource);if(K===-1)return;const pt=R[K];pt!==void 0&&(pt.update(tt.inputSource,tt.frame,l||a),pt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let tt=0;tt<R.length;tt++){const K=E[tt];K!==null&&(E[tt]=null,R[tt].disconnect(K))}k=null,W=null,m.reset();for(const tt in p)delete p[tt];t.setRenderTarget(M),d=null,f=null,h=null,s=null,x=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,dt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?Zr:Kr,dt=y.stencil?Yr:xs);const Pt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new vs(f.textureWidth,f.textureHeight,{format:$n,type:ii,depthTexture:new jf(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new vs(d.framebufferWidth,d.framebufferHeight,{format:$n,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(tt){for(let K=0;K<tt.removed.length;K++){const pt=tt.removed[K],dt=E.indexOf(pt);dt>=0&&(E[dt]=null,R[dt].disconnect(pt))}for(let K=0;K<tt.added.length;K++){const pt=tt.added[K];let dt=E.indexOf(pt);if(dt===-1){for(let Pt=0;Pt<R.length;Pt++)if(Pt>=E.length){E.push(pt),dt=Pt;break}else if(E[Pt]===null){E[Pt]=pt,dt=Pt;break}if(dt===-1)break}const xt=R[dt];xt&&xt.connect(pt)}}const B=new q,Q=new q;function st(tt,K,pt){B.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(pt.matrixWorld);const dt=B.distanceTo(Q),xt=K.projectionMatrix.elements,Pt=pt.projectionMatrix.elements,Bt=xt[14]/(xt[10]-1),N=xt[14]/(xt[10]+1),ee=(xt[9]+1)/xt[5],Ht=(xt[9]-1)/xt[5],zt=(xt[8]-1)/xt[0],Lt=(Pt[8]+1)/Pt[0],ne=Bt*zt,V=Bt*Lt,ht=dt/(-zt+Lt),vt=ht*-zt;if(K.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(vt),tt.translateZ(ht),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),xt[10]===-1)tt.projectionMatrix.copy(K.projectionMatrix),tt.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=Bt+ht,L=N+ht,A=ne-vt,j=V+(dt-vt),lt=ee*N/L*Tt,ft=Ht*N/L*Tt;tt.projectionMatrix.makePerspective(A,j,lt,ft,Tt,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function rt(tt,K){K===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(K.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let K=tt.near,pt=tt.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),U.near=T.near=_.near=K,U.far=T.far=_.far=pt,(k!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,W=U.far),U.layers.mask=tt.layers.mask|6,_.layers.mask=U.layers.mask&3,T.layers.mask=U.layers.mask&5;const dt=tt.parent,xt=U.cameras;rt(U,dt);for(let Pt=0;Pt<xt.length;Pt++)rt(xt[Pt],dt);xt.length===2?st(U,_,T):U.projectionMatrix.copy(_.projectionMatrix),gt(tt,U,dt)};function gt(tt,K,pt){pt===null?tt.matrix.copy(K.matrixWorld):(tt.matrix.copy(pt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(K.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(K.projectionMatrix),tt.projectionMatrixInverse.copy(K.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Jr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(tt){return p[tt]};let St=null;function yt(tt,K){if(u=K.getViewerPose(l||a),g=K,u!==null){const pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let dt=!1;pt.length!==U.cameras.length&&(U.cameras.length=0,dt=!0);for(let N=0;N<pt.length;N++){const ee=pt[N];let Ht=null;if(d!==null)Ht=d.getViewport(ee);else{const Lt=h.getViewSubImage(f,ee);Ht=Lt.viewport,N===0&&(t.setRenderTargetTextures(x,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(x))}let zt=D[N];zt===void 0&&(zt=new Wn,zt.layers.enable(N),zt.viewport=new ke,D[N]=zt),zt.matrix.fromArray(ee.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(ee.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),N===0&&(U.matrix.copy(zt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),dt===!0&&U.cameras.push(zt)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const N=h.getDepthInformation(pt[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<pt.length;N++){const ee=pt[N].camera;if(ee){let Ht=p[ee];Ht||(Ht=new Xf,p[ee]=Ht);const zt=h.getCameraImage(ee);Ht.sourceTexture=zt}}}}for(let pt=0;pt<R.length;pt++){const dt=E[pt],xt=R[pt];dt!==null&&xt!==void 0&&xt.update(dt,K,l||a)}St&&St(tt,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const At=new qf;At.setAnimationLoop(yt),this.setAnimationLoop=function(tt){St=tt},this.dispose=function(){}}}const Qi=new si,UM=new we;function NM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,Qi.copy(x),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(Qi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OM(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const R=M.program;i.updateUBOMapping(y,R);const E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){const M=h();y.__bindingPointIndex=M;const x=n.createBuffer(),R=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],x=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,C=x.length;E<C;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,T=S.length;_<T;_++){const D=S[_];if(d(D,E,_,R)===!0){const U=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let F=0;F<k.length;F++){const O=k[F],H=v(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,U+W,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,M,x,R){const E=y.value,C=M+"_"+x;if(R[C]===void 0)return typeof E=="number"||typeof E=="boolean"?R[C]=E:R[C]=E.clone(),!0;{const S=R[C];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return R[C]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function g(y){const M=y.uniforms;let x=0;const R=16;for(let C=0,S=M.length;C<S;C++){const _=Array.isArray(M[C])?M[C]:[M[C]];for(let T=0,D=_.length;T<D;T++){const U=_[T],k=Array.isArray(U.value)?U.value:[U.value];for(let W=0,F=k.length;W<F;W++){const O=k[W],H=v(O),B=x%R,Q=B%H.boundary,st=B+Q;x+=Q,st!==0&&R-st<H.storage&&(x+=R-st),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=H.storage}}}const E=x%R;return E>0&&(x+=R-E),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Qf{constructor(t={}){const{canvas:e=p0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=Fn;let E=0,C=0,S=null,_=-1,T=null;const D=new ke,U=new ke;let k=null;const W=new se(0);let F=0,O=e.width,H=e.height,B=1,Q=null,st=null;const rt=new ke(0,0,O,H),gt=new ke(0,0,O,H);let St=!1;const yt=new Lu;let At=!1,tt=!1;const K=new we,pt=new q,dt=new ke,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function Bt(){return S===null?B:1}let N=i;function ee(P,Z){return e.getContext(P,Z)}try{const P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Su}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",it,!1),N===null){const Z="webgl2";if(N=ee(Z,P),N===null)throw ee(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ht,zt,Lt,ne,V,ht,vt,Tt,L,A,j,lt,ft,ot,Mt,_t,Rt,Ot,bt,It,Xt,Gt,w,X;function b(){Ht=new $x(N),Ht.init(),Gt=new CM(N,Ht),zt=new zx(N,Ht,t,Gt),Lt=new AM(N,Ht),zt.reversedDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),ne=new Kx(N),V=new pM,ht=new RM(N,Ht,Lt,V,zt,Gt,ne),vt=new Vx(x),Tt=new Xx(x),L=new n1(N),w=new kx(N,L),A=new qx(N,L,ne,w),j=new Jx(N,A,L,ne),bt=new Zx(N,zt,ht),_t=new Hx(V),lt=new fM(x,vt,Tt,Ht,zt,w,_t),ft=new NM(x,V),ot=new gM,Mt=new SM(Ht),Ot=new Fx(x,vt,Tt,Lt,j,d,c),Rt=new TM(x,j,zt),X=new OM(N,ne,zt,Lt),It=new Bx(N,Ht,ne),Xt=new Yx(N,Ht,ne),ne.programs=lt.programs,x.capabilities=zt,x.extensions=Ht,x.properties=V,x.renderLists=ot,x.shadowMap=Rt,x.state=Lt,x.info=ne}b();const $=new IM(x,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=Ht.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ht.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(O,H,!1))},this.getSize=function(P){return P.set(O,H)},this.setSize=function(P,Z,at=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,H=Z,e.width=Math.floor(P*B),e.height=Math.floor(Z*B),at===!0&&(e.style.width=P+"px",e.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(O*B,H*B).floor()},this.setDrawingBufferSize=function(P,Z,at){O=P,H=Z,B=at,e.width=Math.floor(P*at),e.height=Math.floor(Z*at),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(rt)},this.setViewport=function(P,Z,at,ct){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,Z,at,ct),Lt.viewport(D.copy(rt).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,Z,at,ct){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,Z,at,ct),Lt.scissor(U.copy(gt).multiplyScalar(B).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(P){Lt.setScissorTest(St=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){st=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,at=!0){let ct=0;if(P){let J=!1;if(S!==null){const Et=S.texture.format;J=Et===Ru||Et===Au||Et===wu}if(J){const Et=S.texture.type,Ut=Et===ii||Et===xs||Et===qr||Et===Yr||Et===Eu||Et===Tu,Vt=Ot.getClearColor(),kt=Ot.getClearAlpha(),Kt=Vt.r,Jt=Vt.g,Wt=Vt.b;Ut?(g[0]=Kt,g[1]=Jt,g[2]=Wt,g[3]=kt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Kt,v[1]=Jt,v[2]=Wt,v[3]=kt,N.clearBufferiv(N.COLOR,0,v))}else ct|=N.COLOR_BUFFER_BIT}Z&&(ct|=N.DEPTH_BUFFER_BIT),at&&(ct|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Ot.dispose(),ot.dispose(),Mt.dispose(),V.dispose(),vt.dispose(),Tt.dispose(),j.dispose(),w.dispose(),X.dispose(),lt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ft),$.removeEventListener("sessionend",ce),Nt.stop()};function et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const P=ne.autoReset,Z=Rt.enabled,at=Rt.autoUpdate,ct=Rt.needsUpdate,J=Rt.type;b(),ne.autoReset=P,Rt.enabled=Z,Rt.autoUpdate=at,Rt.needsUpdate=ct,Rt.type=J}function it(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function nt(P){const Z=P.target;Z.removeEventListener("dispose",nt),I(Z)}function I(P){z(P),V.remove(P)}function z(P){const Z=V.get(P).programs;Z!==void 0&&(Z.forEach(function(at){lt.releaseProgram(at)}),P.isShaderMaterial&&lt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,at,ct,J,Et){Z===null&&(Z=xt);const Ut=J.isMesh&&J.matrixWorld.determinant()<0,Vt=tm(P,Z,at,ct,J);Lt.setMaterial(ct,Ut);let kt=at.index,Kt=1;if(ct.wireframe===!0){if(kt=A.getWireframeAttribute(at),kt===void 0)return;Kt=2}const Jt=at.drawRange,Wt=at.attributes.position;let ue=Jt.start*Kt,xe=(Jt.start+Jt.count)*Kt;Et!==null&&(ue=Math.max(ue,Et.start*Kt),xe=Math.min(xe,(Et.start+Et.count)*Kt)),kt!==null?(ue=Math.max(ue,0),xe=Math.min(xe,kt.count)):Wt!=null&&(ue=Math.max(ue,0),xe=Math.min(xe,Wt.count));const Oe=xe-ue;if(Oe<0||Oe===1/0)return;w.setup(J,ct,Vt,at,kt);let Te,ye=It;if(kt!==null&&(Te=L.get(kt),ye=Xt,ye.setIndex(Te)),J.isMesh)ct.wireframe===!0?(Lt.setLineWidth(ct.wireframeLinewidth*Bt()),ye.setMode(N.LINES)):ye.setMode(N.TRIANGLES);else if(J.isLine){let qt=ct.linewidth;qt===void 0&&(qt=1),Lt.setLineWidth(qt*Bt()),J.isLineSegments?ye.setMode(N.LINES):J.isLineLoop?ye.setMode(N.LINE_LOOP):ye.setMode(N.LINE_STRIP)}else J.isPoints?ye.setMode(N.POINTS):J.isSprite&&ye.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ye.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const qt=J._multiDrawStarts,Ce=J._multiDrawCounts,fe=J._multiDrawCount,wn=kt?L.get(kt).bytesPerElement:1,Ts=V.get(ct).currentProgram.getUniforms();for(let An=0;An<fe;An++)Ts.setValue(N,"_gl_DrawID",An),ye.render(qt[An]/wn,Ce[An])}else if(J.isInstancedMesh)ye.renderInstances(ue,Oe,J.count);else if(at.isInstancedBufferGeometry){const qt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ce=Math.min(at.instanceCount,qt);ye.renderInstances(ue,Oe,Ce)}else ye.render(ue,Oe)};function Y(P,Z,at){P.transparent===!0&&P.side===nn&&P.forceSinglePass===!1?(P.side=bn,P.needsUpdate=!0,hn(P,Z,at),P.side=Wi,P.needsUpdate=!0,hn(P,Z,at),P.side=nn):hn(P,Z,at)}this.compile=function(P,Z,at=null){at===null&&(at=P),p=Mt.get(at),p.init(Z),M.push(p),at.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),P!==at&&P.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const ct=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Et=J.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){const Vt=Et[Ut];Y(Vt,at,J),ct.add(Vt)}else Y(Et,at,J),ct.add(Et)}),p=M.pop(),ct},this.compileAsync=function(P,Z,at=null){const ct=this.compile(P,Z,at);return new Promise(J=>{function Et(){if(ct.forEach(function(Ut){V.get(Ut).currentProgram.isReady()&&ct.delete(Ut)}),ct.size===0){J(P);return}setTimeout(Et,10)}Ht.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let mt=null;function Ct(P){mt&&mt(P)}function Ft(){Nt.stop()}function ce(){Nt.start()}const Nt=new qf;Nt.setAnimationLoop(Ct),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(P){mt=P,$.setAnimationLoop(P),P===null?Nt.stop():Nt.start()},$.addEventListener("sessionstart",Ft),$.addEventListener("sessionend",ce),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(Z),Z=$.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,Z,S),p=Mt.get(P,M.length),p.init(Z),M.push(p),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),yt.setFromProjectionMatrix(K,ei,Z.reversedDepth),tt=this.localClippingEnabled,At=_t.init(this.clippingPlanes,tt),m=ot.get(P,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){const Et=x.xr.getDepthSensingMesh();Et!==null&&Yt(Et,Z,-1/0,x.sortObjects)}Yt(P,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,st),Pt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Pt&&Ot.addToRenderList(m,P),this.info.render.frame++,At===!0&&_t.beginShadows();const at=p.state.shadowsArray;Rt.render(at,P,Z),At===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(J.length>0)for(let Ut=0,Vt=Et.length;Ut<Vt;Ut++){const kt=Et[Ut];Ne(ct,J,P,kt)}Pt&&Ot.render(P);for(let Ut=0,Vt=Et.length;Ut<Vt;Ut++){const kt=Et[Ut];ge(m,P,kt,kt.viewport)}}else J.length>0&&Ne(ct,J,P,Z),Pt&&Ot.render(P),ge(m,P,Z);S!==null&&C===0&&(ht.updateMultisampleRenderTarget(S),ht.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(x,P,Z),w.resetDefaultState(),_=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],At===!0&&_t.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Yt(P,Z,at,ct){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||yt.intersectsSprite(P)){ct&&dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);const Ut=j.update(P),Vt=P.material;Vt.visible&&m.push(P,Ut,Vt,at,dt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||yt.intersectsObject(P))){const Ut=j.update(P),Vt=P.material;if(ct&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),dt.copy(P.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),dt.copy(Ut.boundingSphere.center)),dt.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Vt)){const kt=Ut.groups;for(let Kt=0,Jt=kt.length;Kt<Jt;Kt++){const Wt=kt[Kt],ue=Vt[Wt.materialIndex];ue&&ue.visible&&m.push(P,Ut,ue,at,dt.z,Wt)}}else Vt.visible&&m.push(P,Ut,Vt,at,dt.z,null)}}const Et=P.children;for(let Ut=0,Vt=Et.length;Ut<Vt;Ut++)Yt(Et[Ut],Z,at,ct)}function ge(P,Z,at,ct){const J=P.opaque,Et=P.transmissive,Ut=P.transparent;p.setupLightsView(at),At===!0&&_t.setGlobalState(x.clippingPlanes,at),ct&&Lt.viewport(D.copy(ct)),J.length>0&&In(J,Z,at),Et.length>0&&In(Et,Z,at),Ut.length>0&&In(Ut,Z,at),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Ne(P,Z,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ct.id]===void 0&&(p.state.transmissionRenderTarget[ct.id]=new vs(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?lo:ii,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const Et=p.state.transmissionRenderTarget[ct.id],Ut=ct.viewport||D;Et.setSize(Ut.z*x.transmissionResolutionScale,Ut.w*x.transmissionResolutionScale);const Vt=x.getRenderTarget(),kt=x.getActiveCubeFace(),Kt=x.getActiveMipmapLevel();x.setRenderTarget(Et),x.getClearColor(W),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Pt&&Ot.render(at);const Jt=x.toneMapping;x.toneMapping=zi;const Wt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),p.setupLightsView(ct),At===!0&&_t.setGlobalState(x.clippingPlanes,ct),In(P,at,ct),ht.updateMultisampleRenderTarget(Et),ht.updateRenderTargetMipmap(Et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let xe=0,Oe=Z.length;xe<Oe;xe++){const Te=Z[xe],ye=Te.object,qt=Te.geometry,Ce=Te.material,fe=Te.group;if(Ce.side===nn&&ye.layers.test(ct.layers)){const wn=Ce.side;Ce.side=bn,Ce.needsUpdate=!0,un(ye,at,ct,qt,Ce,fe),Ce.side=wn,Ce.needsUpdate=!0,ue=!0}}ue===!0&&(ht.updateMultisampleRenderTarget(Et),ht.updateRenderTargetMipmap(Et))}x.setRenderTarget(Vt,kt,Kt),x.setClearColor(W,F),Wt!==void 0&&(ct.viewport=Wt),x.toneMapping=Jt}function In(P,Z,at){const ct=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Et=P.length;J<Et;J++){const Ut=P[J],Vt=Ut.object,kt=Ut.geometry,Kt=Ut.group;let Jt=Ut.material;Jt.allowOverride===!0&&ct!==null&&(Jt=ct),Vt.layers.test(at.layers)&&un(Vt,Z,at,kt,Jt,Kt)}}function un(P,Z,at,ct,J,Et){P.onBeforeRender(x,Z,at,ct,J,Et),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(x,Z,at,ct,P,Et),J.transparent===!0&&J.side===nn&&J.forceSinglePass===!1?(J.side=bn,J.needsUpdate=!0,x.renderBufferDirect(at,Z,ct,J,P,Et),J.side=Wi,J.needsUpdate=!0,x.renderBufferDirect(at,Z,ct,J,P,Et),J.side=nn):x.renderBufferDirect(at,Z,ct,J,P,Et),P.onAfterRender(x,Z,at,ct,J,Et)}function hn(P,Z,at){Z.isScene!==!0&&(Z=xt);const ct=V.get(P),J=p.state.lights,Et=p.state.shadowsArray,Ut=J.state.version,Vt=lt.getParameters(P,J.state,Et,Z,at),kt=lt.getProgramCacheKey(Vt);let Kt=ct.programs;ct.environment=P.isMeshStandardMaterial?Z.environment:null,ct.fog=Z.fog,ct.envMap=(P.isMeshStandardMaterial?Tt:vt).get(P.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,Kt===void 0&&(P.addEventListener("dispose",nt),Kt=new Map,ct.programs=Kt);let Jt=Kt.get(kt);if(Jt!==void 0){if(ct.currentProgram===Jt&&ct.lightsStateVersion===Ut)return sh(P,Vt),Jt}else Vt.uniforms=lt.getUniforms(P),P.onBeforeCompile(Vt,x),Jt=lt.acquireProgram(Vt,kt),Kt.set(kt,Jt),ct.uniforms=Vt.uniforms;const Wt=ct.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Wt.clippingPlanes=_t.uniform),sh(P,Vt),ct.needsLights=nm(P),ct.lightsStateVersion=Ut,ct.needsLights&&(Wt.ambientLightColor.value=J.state.ambient,Wt.lightProbe.value=J.state.probe,Wt.directionalLights.value=J.state.directional,Wt.directionalLightShadows.value=J.state.directionalShadow,Wt.spotLights.value=J.state.spot,Wt.spotLightShadows.value=J.state.spotShadow,Wt.rectAreaLights.value=J.state.rectArea,Wt.ltc_1.value=J.state.rectAreaLTC1,Wt.ltc_2.value=J.state.rectAreaLTC2,Wt.pointLights.value=J.state.point,Wt.pointLightShadows.value=J.state.pointShadow,Wt.hemisphereLights.value=J.state.hemi,Wt.directionalShadowMap.value=J.state.directionalShadowMap,Wt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Wt.spotShadowMap.value=J.state.spotShadowMap,Wt.spotLightMatrix.value=J.state.spotLightMatrix,Wt.spotLightMap.value=J.state.spotLightMap,Wt.pointShadowMap.value=J.state.pointShadowMap,Wt.pointShadowMatrix.value=J.state.pointShadowMatrix),ct.currentProgram=Jt,ct.uniformsList=null,Jt}function vr(P){if(P.uniformsList===null){const Z=P.currentProgram.getUniforms();P.uniformsList=sa.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function sh(P,Z){const at=V.get(P);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function tm(P,Z,at,ct,J){Z.isScene!==!0&&(Z=xt),ht.resetTextureUnits();const Et=Z.fog,Ut=ct.isMeshStandardMaterial?Z.environment:null,Vt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ur,kt=(ct.isMeshStandardMaterial?Tt:vt).get(ct.envMap||Ut),Kt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Jt=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Wt=!!at.morphAttributes.position,ue=!!at.morphAttributes.normal,xe=!!at.morphAttributes.color;let Oe=zi;ct.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Oe=x.toneMapping);const Te=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ye=Te!==void 0?Te.length:0,qt=V.get(ct),Ce=p.state.lights;if(At===!0&&(tt===!0||P!==T)){const dn=P===T&&ct.id===_;_t.setState(ct,P,dn)}let fe=!1;ct.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ce.state.version||qt.outputColorSpace!==Vt||J.isBatchedMesh&&qt.batching===!1||!J.isBatchedMesh&&qt.batching===!0||J.isBatchedMesh&&qt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&qt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&qt.instancing===!1||!J.isInstancedMesh&&qt.instancing===!0||J.isSkinnedMesh&&qt.skinning===!1||!J.isSkinnedMesh&&qt.skinning===!0||J.isInstancedMesh&&qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qt.instancingMorph===!1&&J.morphTexture!==null||qt.envMap!==kt||ct.fog===!0&&qt.fog!==Et||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==_t.numPlanes||qt.numIntersection!==_t.numIntersection)||qt.vertexAlphas!==Kt||qt.vertexTangents!==Jt||qt.morphTargets!==Wt||qt.morphNormals!==ue||qt.morphColors!==xe||qt.toneMapping!==Oe||qt.morphTargetsCount!==ye)&&(fe=!0):(fe=!0,qt.__version=ct.version);let wn=qt.currentProgram;fe===!0&&(wn=hn(ct,Z,J));let Ts=!1,An=!1,Mr=!1;const Pe=wn.getUniforms(),Un=qt.uniforms;if(Lt.useProgram(wn.program)&&(Ts=!0,An=!0,Mr=!0),ct.id!==_&&(_=ct.id,An=!0),Ts||T!==P){Lt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pe.setValue(N,"projectionMatrix",P.projectionMatrix),Pe.setValue(N,"viewMatrix",P.matrixWorldInverse);const _n=Pe.map.cameraPosition;_n!==void 0&&_n.setValue(N,pt.setFromMatrixPosition(P.matrixWorld)),zt.logarithmicDepthBuffer&&Pe.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Pe.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,An=!0,Mr=!0)}if(J.isSkinnedMesh){Pe.setOptional(N,J,"bindMatrix"),Pe.setOptional(N,J,"bindMatrixInverse");const dn=J.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Pe.setValue(N,"boneTexture",dn.boneTexture,ht))}J.isBatchedMesh&&(Pe.setOptional(N,J,"batchingTexture"),Pe.setValue(N,"batchingTexture",J._matricesTexture,ht),Pe.setOptional(N,J,"batchingIdTexture"),Pe.setValue(N,"batchingIdTexture",J._indirectTexture,ht),Pe.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&Pe.setValue(N,"batchingColorTexture",J._colorsTexture,ht));const Nn=at.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&bt.update(J,at,wn),(An||qt.receiveShadow!==J.receiveShadow)&&(qt.receiveShadow=J.receiveShadow,Pe.setValue(N,"receiveShadow",J.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Un.envMap.value=kt,Un.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Z.environment!==null&&(Un.envMapIntensity.value=Z.environmentIntensity),An&&(Pe.setValue(N,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&em(Un,Mr),Et&&ct.fog===!0&&ft.refreshFogUniforms(Un,Et),ft.refreshMaterialUniforms(Un,ct,B,H,p.state.transmissionRenderTarget[P.id]),sa.upload(N,vr(qt),Un,ht)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(sa.upload(N,vr(qt),Un,ht),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Pe.setValue(N,"center",J.center),Pe.setValue(N,"modelViewMatrix",J.modelViewMatrix),Pe.setValue(N,"normalMatrix",J.normalMatrix),Pe.setValue(N,"modelMatrix",J.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const dn=ct.uniformsGroups;for(let _n=0,Qa=dn.length;_n<Qa;_n++){const $i=dn[_n];X.update($i,wn),X.bind($i,wn)}}return wn}function em(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function nm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,Z,at){const ct=V.get(P);ct.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),V.get(P.texture).__webglTexture=Z,V.get(P.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:at,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){const at=V.get(P);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0};const im=N.createFramebuffer();this.setRenderTarget=function(P,Z=0,at=0){S=P,E=Z,C=at;let ct=!0,J=null,Et=!1,Ut=!1;if(P){const kt=V.get(P);if(kt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(N.FRAMEBUFFER,null),ct=!1;else if(kt.__webglFramebuffer===void 0)ht.setupRenderTarget(P);else if(kt.__hasExternalTextures)ht.rebindTextures(P,V.get(P.texture).__webglTexture,V.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Wt=P.depthTexture;if(kt.__boundDepthTexture!==Wt){if(Wt!==null&&V.has(Wt)&&(P.width!==Wt.image.width||P.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(P)}}const Kt=P.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ut=!0);const Jt=V.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Jt[Z])?J=Jt[Z][at]:J=Jt[Z],Et=!0):P.samples>0&&ht.useMultisampledRTT(P)===!1?J=V.get(P).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[at]:J=Jt,D.copy(P.viewport),U.copy(P.scissor),k=P.scissorTest}else D.copy(rt).multiplyScalar(B).floor(),U.copy(gt).multiplyScalar(B).floor(),k=St;if(at!==0&&(J=im),Lt.bindFramebuffer(N.FRAMEBUFFER,J)&&ct&&Lt.drawBuffers(P,J),Lt.viewport(D),Lt.scissor(U),Lt.setScissorTest(k),Et){const kt=V.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,kt.__webglTexture,at)}else if(Ut){const kt=Z;for(let Kt=0;Kt<P.textures.length;Kt++){const Jt=V.get(P.textures[Kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Kt,Jt.__webglTexture,at,kt)}}else if(P!==null&&at!==0){const kt=V.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,at)}_=-1},this.readRenderTargetPixels=function(P,Z,at,ct,J,Et,Ut,Vt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=V.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){Lt.bindFramebuffer(N.FRAMEBUFFER,kt);try{const Kt=P.textures[Vt],Jt=Kt.format,Wt=Kt.type;if(!zt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-ct&&at>=0&&at<=P.height-J&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Vt),N.readPixels(Z,at,ct,J,Gt.convert(Jt),Gt.convert(Wt),Et))}finally{const Kt=S!==null?V.get(S).__webglFramebuffer:null;Lt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(P,Z,at,ct,J,Et,Ut,Vt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=V.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt)if(Z>=0&&Z<=P.width-ct&&at>=0&&at<=P.height-J){Lt.bindFramebuffer(N.FRAMEBUFFER,kt);const Kt=P.textures[Vt],Jt=Kt.format,Wt=Kt.type;if(!zt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ue),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Vt),N.readPixels(Z,at,ct,J,Gt.convert(Jt),Gt.convert(Wt),0);const xe=S!==null?V.get(S).__webglFramebuffer:null;Lt.bindFramebuffer(N.FRAMEBUFFER,xe);const Oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await m0(N,Oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.deleteBuffer(ue),N.deleteSync(Oe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,at=0){const ct=Math.pow(2,-at),J=Math.floor(P.image.width*ct),Et=Math.floor(P.image.height*ct),Ut=Z!==null?Z.x:0,Vt=Z!==null?Z.y:0;ht.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,at,0,0,Ut,Vt,J,Et),Lt.unbindTexture()};const sm=N.createFramebuffer(),rm=N.createFramebuffer();this.copyTextureToTexture=function(P,Z,at=null,ct=null,J=0,Et=null){Et===null&&(J!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=J,J=0):Et=0);let Ut,Vt,kt,Kt,Jt,Wt,ue,xe,Oe;const Te=P.isCompressedTexture?P.mipmaps[Et]:P.image;if(at!==null)Ut=at.max.x-at.min.x,Vt=at.max.y-at.min.y,kt=at.isBox3?at.max.z-at.min.z:1,Kt=at.min.x,Jt=at.min.y,Wt=at.isBox3?at.min.z:0;else{const Nn=Math.pow(2,-J);Ut=Math.floor(Te.width*Nn),Vt=Math.floor(Te.height*Nn),P.isDataArrayTexture?kt=Te.depth:P.isData3DTexture?kt=Math.floor(Te.depth*Nn):kt=1,Kt=0,Jt=0,Wt=0}ct!==null?(ue=ct.x,xe=ct.y,Oe=ct.z):(ue=0,xe=0,Oe=0);const ye=Gt.convert(Z.format),qt=Gt.convert(Z.type);let Ce;Z.isData3DTexture?(ht.setTexture3D(Z,0),Ce=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ht.setTexture2DArray(Z,0),Ce=N.TEXTURE_2D_ARRAY):(ht.setTexture2D(Z,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);const fe=N.getParameter(N.UNPACK_ROW_LENGTH),wn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ts=N.getParameter(N.UNPACK_SKIP_PIXELS),An=N.getParameter(N.UNPACK_SKIP_ROWS),Mr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Te.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wt);const Pe=P.isDataArrayTexture||P.isData3DTexture,Un=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){const Nn=V.get(P),dn=V.get(Z),_n=V.get(Nn.__renderTarget),Qa=V.get(dn.__renderTarget);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let $i=0;$i<kt;$i++)Pe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(P).__webglTexture,J,Wt+$i),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(Z).__webglTexture,Et,Oe+$i)),N.blitFramebuffer(Kt,Jt,Ut,Vt,ue,xe,Ut,Vt,N.DEPTH_BUFFER_BIT,N.NEAREST);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||V.has(P)){const Nn=V.get(P),dn=V.get(Z);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,sm),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,rm);for(let _n=0;_n<kt;_n++)Pe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nn.__webglTexture,J,Wt+_n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nn.__webglTexture,J),Un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dn.__webglTexture,Et,Oe+_n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dn.__webglTexture,Et),J!==0?N.blitFramebuffer(Kt,Jt,Ut,Vt,ue,xe,Ut,Vt,N.COLOR_BUFFER_BIT,N.NEAREST):Un?N.copyTexSubImage3D(Ce,Et,ue,xe,Oe+_n,Kt,Jt,Ut,Vt):N.copyTexSubImage2D(Ce,Et,ue,xe,Kt,Jt,Ut,Vt);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Un?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ce,Et,ue,xe,Oe,Ut,Vt,kt,ye,qt,Te.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,Et,ue,xe,Oe,Ut,Vt,kt,ye,Te.data):N.texSubImage3D(Ce,Et,ue,xe,Oe,Ut,Vt,kt,ye,qt,Te):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Et,ue,xe,Ut,Vt,ye,qt,Te.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Et,ue,xe,Te.width,Te.height,ye,Te.data):N.texSubImage2D(N.TEXTURE_2D,Et,ue,xe,Ut,Vt,ye,qt,Te);N.pixelStorei(N.UNPACK_ROW_LENGTH,fe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ts),N.pixelStorei(N.UNPACK_SKIP_ROWS,An),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Mr),Et===0&&Z.generateMipmaps&&N.generateMipmap(Ce),Lt.unbindTexture()},this.initRenderTarget=function(P){V.get(P).__webglFramebuffer===void 0&&ht.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ht.setTextureCube(P,0):P.isData3DTexture?ht.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ht.setTexture2DArray(P,0):ht.setTexture2D(P,0),Lt.unbindTexture()},this.resetState=function(){E=0,C=0,S=null,Lt.reset(),w.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const yd={type:"change"},ku={type:"start"},tp={type:"end"},Wo=new uo,Sd=new Ii,FM=Math.cos(70*va.DEG2RAD),je=new q,xn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zl=1e-6;class ep extends t1{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new ji,this._lastTargetPosition=new q,this._quat=new ji().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yh,this._sphericalDelta=new Yh,this._scale=1,this._panOffset=new q,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new q,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BM.bind(this),this._onPointerDown=kM.bind(this),this._onPointerUp=zM.bind(this),this._onContextMenu=$M.bind(this),this._onMouseWheel=GM.bind(this),this._onKeyDown=WM.bind(this),this._onTouchStart=jM.bind(this),this._onTouchMove=XM.bind(this),this._onMouseDown=HM.bind(this),this._onMouseMove=VM.bind(this),this._interceptControlDown=qM.bind(this),this._interceptControlUp=YM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yd),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=je.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wo.origin.copy(this.object.position),Wo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wo.direction))<FM?this.object.lookAt(this.target):(Sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wo.intersectPlane(Sd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zl||this._lastTargetPosition.distanceToSquared(this.target)>zl?(this.dispatchEvent(yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function kM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function BM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function zM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tp),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function HM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case Zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case Zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(ku)}function VM(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function GM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(tp))}function WM(n){this.enabled!==!1&&this._handleKeyDown(n)}function jM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(ku)}function XM(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function $M(n){this.enabled!==!1&&n.preventDefault()}function qM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function YM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KM(n,t){const e=new Qf({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),n.append(e.domElement);const i=new qc,s=new eo(-2,2,1.5,-1.5,.01,50),r=new ep(s,e.domElement);s.position.set(.5,1.65,8),r.enablePan=!1,r.minPolarAngle=.72,r.maxPolarAngle=1.81,r.minAzimuthAngle=-.84,r.maxAzimuthAngle=.84,r.minZoom=.84,r.maxZoom=2.2,r.update(),r.saveState();const a=()=>e.render(i,s);r.addEventListener("change",a);const o=new ResizeObserver(()=>{const M=n.clientWidth,x=n.clientHeight;if(!M||!x)return;const R=Math.max(3.03/M,2.75/x)/2;Object.assign(s,{left:-R*M,right:R*M,top:R*x,bottom:-R*x}),s.updateProjectionMatrix(),e.setSize(M,x),a()});o.observe(n),i.add(new Kc(16775669,12820380,1.36));for(const[M,x,R,E]of[[-3,5,4,2.3],[4,2,3,.8],[1,4,-3,1.75]]){const C=new Zc(16775406,E);C.position.set(M,x,R),i.add(C)}const c=new Ll({color:16775398,roughness:.33,clearcoat:.44,clearcoatRoughness:.18,side:nn}),l=new tr({color:15254160,roughness:.54,side:nn}),u=new Xs;i.add(u);const h=new Ll({color:16777215,vertexColors:!0,clearcoat:.26,clearcoatRoughness:.32,roughness:.57,side:nn}),f=new Ll({color:11534360,clearcoat:.78,roughness:.21}),d=new za(.053,20,14),g=new tr({color:5302233,metalness:.18,roughness:.4}),v=new Uu(.062,.122,24),m=new fo(1,1,192,56);m.setAttribute("color",new ln(new Float32Array(m.attributes.position.count*3),3));const p=new Be(m,h);i.add(p);function y(M,x,R,E){u.clear();const C=M.tooth,S=t.toothShape(C),_=2.03*S.w,T=[10767189,13923708,15570577,15769758,13002092].map(O=>new se(O)),D=x?[...$t(M,1)].reverse():$t(M,0),U=D.map(O=>O.pd==null?0:va.clamp((O.al-O.pd)*.09,-.35,1.08)),k=x?1:-1;for(let O=-1;O<=1;O++){const H=new Be(S.crown,c);H.rotation.x=-Math.PI/2,H.scale.y=k,H.position.set(O*_,-.024*Math.abs(O),-.075*Math.abs(O));const B=new Be(S.root,l);H.add(B),u.add(H)}const W=O=>O*O*(3-2*O);function F(O,H){const B=Math.round(O/_),Q=(O/_-B)*2,st=Math.abs(Q),rt=W(Math.min(1,st/.65)),gt=B===0?va.lerp(U[1],U[Q<0?0:2],rt)*(1-W(Math.max(0,(st-.65)/.35))):0,St=-.065+.25*Math.pow(st,2.4)-gt,yt=S.h*(.83-.39*st**4)-.045*Math.abs(B)-.072*gt,At=Math.sin(Math.min(1,H/.22)*Math.PI),tt=W(Math.max(0,(H-.12)/.88)),K=St+.06*At-(1.86+St)*tt,pt=yt+(.22+.2*st**4)*(1-Math.exp(-H*15))+.064*At+.105*Math.sin(tt*3.4)-.36*tt*tt;return[O,K,pt]}for(let O=0;O<=56;O++)for(let H=0;H<=192;H++){const B=(H/192-.5)*3.7*_,Q=O/56,st=O*193+H,rt=F(B,Q),gt=Math.min(3.999,Q<.12?Q/.12*3:3+(Q-.12)/.88),St=T[Math.floor(gt)].clone().lerp(T[Math.floor(gt)+1],gt%1);St.multiplyScalar(1+.022*Math.sin(73*H+21*O)),m.attributes.position.setXYZ(st,...rt),m.attributes.color.setXYZ(st,St.r,St.g,St.b)}m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),h.transparent=E,h.opacity=E?.36:1,h.depthWrite=!E,h.needsUpdate=!0,D.forEach((O,H)=>{const B=(H-1)*.65*S.w,[,Q,st]=F(B,.07);if(O.bop){const rt=new Be(d,f);rt.position.set(B,Q+.01,st+.03),rt.scale.set(.9,1.25,.8),u.add(rt)}if(H===(x?2-R:R)){const rt=new Be(v,g);rt.rotation.z=Math.PI,rt.position.set(B,Q+.205,Math.max(st+.07,S.h+.06)),u.add(rt)}}),a()}return{set:y,reset:()=>r.reset(),dispose(){o.disconnect(),r.dispose();for(const M of[m,d,v,h,g,f,c,l])M.dispose();e.dispose(),e.domElement.remove()}}}const Se=n=>document.getElementById(n);function ZM(){const n=[1,2,3,4].map(oo);for(const[t,e]of[[16,[[4,5],[6,9,!0],[5,7],[3,4],[4,5],[3,4]]],[15,[[3,3],[2,2],[3,4],[3,3],[2,3],[3,3]]],[46,[[5,6],[4,5],[6,7,!0],[3,3],[3,4],[3,4]]]]){const i=n[Math.floor(t/10)-1].teeth[t%10-1];e.forEach(([s,r,a=!1],o)=>Object.assign($t(i,+(o>=3))[o%3],{pd:s,al:r,bop:a}))}return n}function np(n,t,e=!1){const s=af(n).flatMap(m=>m.teeth).filter(m=>!m.is_missing).filter(m=>Object.values(m.measurements).flat().some(p=>p.pd!=null&&p.al!=null));if(!s.length)return;const r=Se("patient");let a,o,c,l=!1,u,h;const f=s.reduce((m,p)=>m+Object.values(p.measurements).flat().filter(y=>y.pd!=null).length,0);r.innerHTML=`<div class="phead"><div><small>${e?"模擬案例 · 不寫入紀錄":"已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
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
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`,r.showModal(),Se("returnChart").onclick=()=>r.close(),r.onclose=()=>{h?.cancel(),u?.dispose(),r.replaceChildren()};try{t.toothShape&&(u=KM(Se("pScene"),t))}catch{}let d=!u;Se("natural").disabled=!u;function g(){h?.cancel(),Se("natural").setAttribute("aria-pressed",!d),Se("cut").setAttribute("aria-pressed",d),Se("pScene").hidden=Se("transparent").hidden=Se("straight").hidden=d,Se("pSlice").hidden=Se("playProbe").hidden=!d,Se("gesture").textContent=d?"探針由牙齦緣到探診底":"拖曳旋轉 · 雙指縮放",d?Se("pSlice").innerHTML=ug($t(a,o)[c]):u.set(a,o,c,l)}Se("playProbe").onclick=()=>{h?.cancel();const m=Se("probeMove");m&&(h=m.animate([{transform:"translateY(-"+m.dataset.distance+"px)"},{transform:"translateY(0)"}],{duration:2e3,easing:"ease-in-out",fill:"forwards"}))},Se("natural").onclick=()=>{d=!1,g()},Se("cut").onclick=()=>{d=!0,g()},Se("transparent").onclick=()=>{l=!l,Se("transparent").textContent=l?"顯示牙齦":"透視牙根",g()},Se("straight").onclick=()=>u.reset();function v(){const m=$t(a,o)[c],p=m.al-m.pd,{quadrant:y}=a;Se("pSites").innerHTML="<div><small>PD / AL</small>"+Vi(y,0).map(M=>"<small>"+Dn(0,M)+"</small>").join("")+"</div>"+[0,1].map(M=>"<div><b>"+he(M)+"</b>"+Vi(y,M).map(x=>{const R=$t(a,M)[x];return'<button data-pick="'+M+x+'" aria-pressed="'+(M===o&&c===x)+'" '+(R.pd==null||R.al==null?"disabled":"")+">"+(R.pd==null?"–":R.pd+" / "+(R.al??"–"))+"</button>"}).join("")+"</div>").join(""),Se("pSites").querySelectorAll("button").forEach(M=>M.onclick=()=>{[o,c]=[...M.dataset.pick].map(Number),v()}),Se("pReading").innerHTML=`<h3>${a.tooth} 號牙 · ${he(o)}${Dn(o,c)}</h3>
 <div><span>探診深度 PD</span><strong>${m.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${m.al} mm</strong></div>
 <div><span>探診出血</span><strong>${m.bop==null?"未記錄":m.bop?"有":"無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${m.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${p===0?"估計齦緣與交界齊平。":"估計齦緣朝牙"+(p>0?"根":"冠")+"方向 "+Math.abs(p)+" mm。"}</p>`,g()}Se("pTooth").onchange=()=>{a=s.find(y=>y.tooth===+Se("pTooth").value);const m=[...$t(a,0),...$t(a,1)],p=m.reduce((y,M,x)=>M.pd!=null&&M.al!=null&&(y<0||M.pd>m[y].pd)?x:y,-1);o=+(p>=3),c=p%3,v()},e&&(Se("pTooth").value="16"),Se("pTooth").onchange()}const JM=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],QM=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],ip=(n,t,e)=>n==null?"#a9c4d4":n>=e?"#ff855f":n>=t?"#ffce65":"#48e8cb";function bd(n,t,e,i,s,r,a,o){const c=n.tooth,l=c%10,u=c<30,h=c<20||c>40,f=l>=6,d=l===4&&u,g=[0,u?18:14,15,17,17,17,21,20,19][l],v=[0,55,56,67,54,55,56,52,46][l],m=f?u?[[0,-2,1,11],[-7,-15,.93,8],[7,15,.85,7]]:[[-7,-14,.98,9],[7,14,.92,8]]:d?[[-3,-8,1,9],[3,8,.89,8]]:[[0,3,1,12]],y="M-14 0 C-16 7 -22 14 -20 24 "+(f?"Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24":l===3?"Q-6 34 0 37 Q5 36 20 24":l<3?"Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24":"Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24")+" C22 14 16 7 14 0 Q0 -5 -14 0Z",M=n.is_missing?"×":o?Wr(n).join("/"):"";let x="";if(i==="layers"&&s.bone&&(x+='<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>'),i!=="layers"||s.roots)for(const[C,S,_,T]of m){const D=-v*_,U=S<0?4:1,k=`M${C-T} 1 C${C-T} -20 ${S-T*.42} ${D+13} ${S+U-1.6} ${D+1.3} Q${S+U} ${D-2} ${S+U+1.6} ${D+1.3} C${S+T*.68} ${D+17} ${C+T} -20 ${C+T} 1Z`;x+='<path class="radix" d="'+k+'"/><path class="canal" d="M'+C+" 5 Q"+S+" -29 "+(S+U)+" "+(D+7)+'"/>'}(i!=="layers"||s.crowns)&&(x+='<path class="enamel" d="'+y+'"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>'),i==="layers"&&s.gums&&(x+='<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>');const R=[...n.measurements.buccal,...n.measurements.lingual];let E="";return!n.is_missing&&(i!=="layers"||s.findings)&&R.forEach((C,S)=>{if(C[e]==null&&!C.bop)return;const _=(S<3?S-1:4-S)*12;E+='<circle cx="'+_+'" cy="'+(S<3?17:4)+'" r="4.4" fill="'+ip(C[e],r,a)+'" stroke="'+(C.bop?"#ff435d":"#0c2233")+'" stroke-width="'+(C.bop?3:1)+'"/>'}),`<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${t?"hot":""} ${n.is_missing?"absent":""}" style="transform:scaleY(${u?1:-1})"><g transform="scale(${(h?-1:1)*g/20} 1)">${x}${E}</g>${M?'<text y="-14" transform="scale(1 '+(u?1:-1)+')" text-anchor="middle" font-size="'+(n.is_missing?35:13)+'" fill="#ffc6a5">'+M+"</text>":""}</svg>`}const ty=n=>n.is_missing||!Wr(n).length?"":'<em class="toothSigns">'+Wr(n).join("<br>")+"</em>";function ey(n,t){return n.addEventListener("click",e=>{const i=e.target.closest("[data-fdi]");i&&t(+i.dataset.fdi)}),function(i,s,r,a,o,c,l,u,h=4,f=6){const d=R=>i[Math.floor(R/10)-1].teeth[R%10-1],g=a?.n??r?.t.tooth??i[s-1].h.at(-1)?.n??s*10+1,v=a?.j??r?.j??i[s-1].h.at(-1)?.j??0,m=d(g),p=c==="dots"?"dots":c;n.dataset.kind=p;function y(R){return'<div class="panRow">'+R.map(E=>`<button class="panTooth ${g===E?"picked":""}" data-fdi="${E}" aria-label="${E} 號牙${d(E).is_missing?"，缺牙":""}">${bd(d(E),g===E,o,c,l,h,f)}<span>${E}</span>${ty(d(E))}</button>`).join("")+"</div>"}const M=Math.floor(g/10),x=[m.measurements.buccal,m.measurements.lingual].map((R,E)=>'<div class="siteRow '+(v===E?"onSide":"")+'"><b>'+he(E)[0]+"</b>"+Vi(M,E).map(C=>[R[C],C]).map(([C,S])=>`<span class="${C.bop?"bleeding":""} ${r&&!r.wait&&r.t.tooth===g&&r.j===E&&r.p===S?"nextSite":""}" style="color:${ip(C[o],h,f)}">${C.pd==null?"–":C.pd+" / "+(C.al??"–")}</span>`).join("")+"</div>").join("");n.innerHTML=`<div class="panHeader"><b>全口展開</b><span>${u?"2D 備用視圖 · ":""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${y(JM)}${y(QM)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${g}" aria-label="放大牙位 ${g}">${bd(m,!0,o,c,l,h,f,!0)}</button><div class="readings"><div><b>${g} 號牙　${he(v)}</b><small>${m.is_missing?"缺牙":"PD / AL · mm"}</small></div><div class="siteRow"><i></i>${Vi(M,0).map(R=>"<small>"+Dn(0,R)+"</small>").join("")}</div>${x}</div></div>`}}const Bu=document.getElementById("replays");let be,Qn=[];function sp(n,t=!1){if(!window.MediaRecorder){t&&n.getTracks().forEach(e=>e.stop());return}try{const e=new MediaRecorder(n),i=[],s={stream:n,owned:t,recorder:e,marks:new Map,start:performance.now(),end:0,skipped:0,restedAt:null};e.ondataavailable=r=>{r.data.size&&i.push(r.data)},e.onstop=()=>{if(!Qn.includes(s)||!i.length)return;const r=s.url=URL.createObjectURL(new Blob(i,{type:e.mimeType})),a=s.audio=document.createElement("audio");a.src=r,a.controls=!0,a.preload="metadata";const o=document.createElement("div"),c=document.createElement("small");c.textContent="錄音 "+(Qn.indexOf(s)+1)+" · 點上方牙位可定位約略片段";const l=document.createElement("button");l.textContent="刪除",l.onclick=()=>{Hu(s),Qn=Qn.filter(u=>u!==s),o.remove()},o.append(c,l,a),Bu.append(o)},e.start(),Qn.push(s),be=s}catch{t&&n.getTracks().forEach(e=>e.stop())}}function ny(n){if(!be)return;let t=((be.restedAt??performance.now())-be.start-be.skipped)/1e3;for(const e of n)be.marks.has(e)||be.marks.set(e,{start:be.end,end:t}),be.marks.get(e).end=t;be.end=t}function ra(n){if(!(!be||n===(be.restedAt!==null))){try{n?be.recorder.pause():be.recorder.resume()}catch{return}n?be.restedAt=performance.now():(be.skipped+=performance.now()-be.restedAt,be.restedAt=null)}}function iy(){if(!be)return rp();const{stream:n,owned:t,recorder:e,restedAt:i}=be;be=null,Qn.forEach(Hu),Qn=[],Bu.replaceChildren(),e.state!=="inactive"&&e.stop(),sp(n,t),i!==null&&ra(!0)}function zu(){be&&(be.recorder.state!=="inactive"&&be.recorder.stop(),be.owned&&be.stream.getTracks().forEach(n=>n.stop()),be=null)}function Hu(n){n.audio?.pause(),n.url&&URL.revokeObjectURL(n.url)}function rp(){zu(),Qn.forEach(Hu),Qn=[],Bu.replaceChildren()}function sy(n){const t=Qn.findLast(r=>r.audio&&r.marks.has(n));if(!t)return;const{start:e,end:i}=t.marks.get(n),s=document.createElement("audio");return s.src=t.url,s.controls=!0,s.preload="metadata",s.onloadedmetadata=()=>{s.currentTime=Math.max(0,e-1.5)},s.ontimeupdate=()=>{s.currentTime>i+.6&&!s.paused&&s.pause()},s}const op={web:"瀏覽器語音",local:"離線語音",typed:"打字",tap:"點選",import:"匯入",undo:"復原",example:"範例"},ry=5e3,ap=["pd","al","margin_mm","cej","bop","pus"],lp=["is_missing","is_implant",...tn,"furcation_sites","skipped"],cp=[...tn.map(n=>n+"_scale"),"report"],oy=["exam_date","exam_stage"],up=(n,t)=>JSON.stringify(n)===JSON.stringify(t);function Hl(n,t,e){const i={},s={};for(const r of e){const[a,o]=[n[r]??null,t[r]??null];up(a,o)||(i[r]=a,s[r]=o)}return Object.keys(s).length?{from:i,to:s}:null}function ay(n,t){const e=[],i=new Map(n.flatMap(a=>a.teeth).map(a=>[a.tooth,a])),s=t.flatMap(a=>a.teeth),r=Hl(i.get(s[0].tooth),s[0],cp);r&&e.push(r);for(const a of s){const o=i.get(a.tooth);if(o===a)continue;const c=Hl(o,a,lp);c&&e.push({tooth:a.tooth,...c});for(const l of Ln)a.measurements[l].forEach((u,h)=>{const f=Hl(o.measurements[l][h],u,ap);f&&e.push({tooth:a.tooth,side:l,site:u.site,...f})})}return e}function hp(n,t=ry){let e=n.reduce((s,r)=>s+r.changes.length,0),i=0;for(;e-i>t&&n.length>1;)i+=n.shift().changes.length;return i}const ly=n=>n===null||n===!1,Vl=n=>Object.values(n.from).some(t=>!ly(t)),jo="空白",cy=n=>n>0?"退縮 "+n:n<0?"蓋過 "+-n:"齊平",Ed=n=>n===null?"未記":String(n),tu={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},Td=n=>t=>t===null?"未註明":Kn(n,t).name,uy={pd:["PD",n=>n??jo],al:["AL",n=>n??jo],margin_mm:["牙齦邊緣",n=>n===null?jo:cy(n)],cej:["CEJ",n=>n?"看不到":jo],bop:["出血",n=>n===null?"未記":n?"有":"無"],pus:["溢膿",n=>n===null?"未記":n?"有":"無"],is_missing:["缺牙",n=>n?"是":"否"],is_implant:["植體",n=>n?"是":"否"],mobility:[ze.mobility,Ed],furcation:[ze.furcation,Ed],furcation_sites:["根叉入口",n=>n?Object.entries(n).map(([t,e])=>tu[t]+" "+e).join("、"):"未記"],skipped:["留白",n=>n?n.map(t=>tu[t]).join("、"):"無"],mobility_scale:["動搖度標準",Td("mobility")],furcation_scale:["根叉標準",Td("furcation")],report:["報法",n=>n==="pd"?"只報 PD":"報 PD、AL"],exam_date:["檢查日期",n=>n??"未記"],exam_stage:["術前或術後",n=>({before:"術前",after:"術後"})[n]??"未選"]};function hy({tooth:n,side:t,site:e}){return n?t?n+" "+he(Ln.indexOf(t))+Je[ps.indexOf(e)]:n+" 號牙":"整份"}const dy=n=>hy(n)+"　"+Object.keys(n.to).map(t=>{const[e,i]=uy[t];return e+" "+i(n.from[t])+" → "+i(n.to[t])}).join("，"),fy=n=>n.by.map(t=>op[t]).join("加")+(n.written==="key"?"，按鍵寫入":""),no={pd:n=>Number.isInteger(n)&&n>=0&&n<=19,margin_mm:n=>Number.isInteger(n)&&Math.abs(n)<=38,cej:n=>n==="hidden",mobility:n=>[0,1,2,3,"D"].includes(n),furcation:n=>[0,1,2,3,4].includes(n),furcation_sites:n=>typeof n=="object"&&Object.entries(n).every(([t,e])=>Object.hasOwn(tu,t)&&no.furcation(e)),skipped:n=>Array.isArray(n)&&n.every(t=>Ln.includes(t)),mobility_scale:n=>Object.hasOwn(rr.mobility,n),furcation_scale:n=>Object.hasOwn(rr.furcation,n),report:n=>["pair","pd"].includes(n),exam_date:Vu,exam_stage:n=>["before","after"].includes(n)};no.al=no.pd;for(const n of["bop","pus","is_missing","is_implant"])no[n]=t=>typeof t=="boolean";function Vu(n){if(typeof n!="string"||!/^\d{4}-\d\d-\d\d$/.test(n))return!1;const t=new Date(n+"T00:00:00Z");return!isNaN(t)&&t.toISOString().startsWith(n)}function py(n){const t=n.side?ap:n.tooth?lp:[...cp,...oy],e=Object.keys(n.to);if(!((n.tooth===void 0||Number.isInteger(n.tooth)&&/^[1-4][1-8]$/.test(n.tooth))&&(n.side===void 0?n.site===void 0:n.tooth&&Ln.includes(n.side)&&ps.includes(n.site))&&e.length&&up([...e].sort(),Object.keys(n.from).sort())&&e.every(l=>t.includes(l)&&[n.from[l],n.to[l]].every(u=>u===null||no[l](u)))))throw Error();const{tooth:s,side:r,site:a,from:o,to:c}=n;return JSON.parse(JSON.stringify({tooth:s,side:r,site:a,from:o,to:c}))}function dp(n){try{return n.map(t=>{const e=new Date(t.at);if(!(!isNaN(e)&&t.by.length&&t.by.every(s=>Object.hasOwn(op,s))&&[void 0,"key"].includes(t.written)))throw Error();return{at:e.toISOString(),by:[...t.by],...t.written&&{written:t.written},...Number.isInteger(t.sites)&&{sites:t.sites},changes:t.changes.map(py)}})}catch{return null}}const fp="PerioVoice",oa=2,Vr={before:"術前",after:"術後"},Gu=n=>Vr[n]??"未選術前術後",ba=()=>({date:null,stage:null});function Rr(n=new Date){const t=e=>String(e).padStart(2,"0");return[n.getFullYear(),t(n.getMonth()+1),t(n.getDate())].join("-")}const my=(n,t)=>{const e=n[0].teeth[0][t+"_scale"],{name:i,grades:s}=Kn(t,e);return{id:e,name:i,grades:Object.fromEntries(s)}},gy=(n,{exam:t=ba(),history:e=[],dropped:i=0}={},s=new Date)=>({format:fp,version:oa,exported_at:s.toISOString(),exam:{date:t.date,stage:t.stage},scales:Object.fromEntries(tn.map(r=>[r,my(n,r)])),teeth:gs(n),history:e,history_dropped:i}),_y=n=>["PerioVoice-full",n.date,n.stage].filter(Boolean).join("-")+".json";function Hs(n,t){if(!n)throw Error(t)}function xy(n){if(Array.isArray(n))return{teeth:n,exam:ba(),history:[],dropped:0,version:1};Hs(n?.format===fp,"這不是 PerioVoice 的匯出檔。"),Hs(n.version===oa,n.version>oa?"這個檔案來自較新的版本，請重新整理網頁後再試。":"檔案的格式版本無法辨識。");const{date:t=null,stage:e=null}=n.exam??{};Hs(t===null||Vu(t),"檔案的檢查日期有誤。"),Hs(e===null||Object.hasOwn(Vr,e),"檔案的術前術後無法辨識。"),Hs(Array.isArray(n.teeth),"檔案裡沒有牙位資料。");for(const r of tn)Hs(n.scales?.[r]?.id===n.teeth[0]?.[r+"_scale"],ze[r]+"的分級標準前後不一致。");const i=dp(n.history??[]),s=Number.isInteger(n.history_dropped)?n.history_dropped:0;return{teeth:n.teeth,exam:{date:t,stage:e},dropped:s+(i?hp(i):0),history:i,version:oa}}const Ur=2,Xo=n=>n.flatMap(t=>t.teeth);function vy(n,t){const e=new Map(Xo(t).map(l=>[l.tooth,l])),i={sites:[],implants:[],gone:[],goneDepth:{},returned:[],absent:[],implanted:[],unmeasured:0,grades:[],gradeSkips:[],mixed:Xo(n)[0].report!==Xo(t)[0].report};for(const l of Xo(n)){const u=e.get(l.tooth);if(l.is_missing||u.is_missing){(l.is_missing&&u.is_missing?i.absent:l.is_missing?i.returned:i.gone).push(l.tooth);const f=Bn(l).flatMap(d=>d.pd??[]);!l.is_missing&&f.length&&(i.goneDepth[l.tooth]=Math.max(...f));continue}if(l.is_implant!==u.is_implant){i.implanted.push(l.tooth);continue}const h=l.is_implant?i.implants:i.sites;if(Ln.forEach((f,d)=>$t(l,d).forEach((g,v)=>{const m=$t(u,d)[v];if(g.pd===null||m.pd===null){l.is_implant||i.unmeasured++;return}const p=[Gi(l,g),Gi(u,m)];h.push({tooth:l.tooth,side:f,site:g.site,pd:[g.pd,m.pd],al:p.includes(null)?null:p,bop:g.bop===null||m.bop===null?null:[g.bop,m.bop]})})),!l.is_implant)for(const f of tn){if(l[f]===null||u[f]===null)continue;const d=f+"_scale";l[d]!==u[d]||l[d]===null?i.gradeSkips.includes(f)||i.gradeSkips.push(f):l[f]!==u[f]&&i.grades.push({tooth:l.tooth,kind:f,scale:l[d],grade:[l[f],u[f]]})}}const{sites:s}=i,r=l=>u=>u[l]?u[l][1]-u[l][0]:0,a=(l,u)=>s.filter(h=>u*r(l)(h)>=Ur).sort((h,f)=>u*(r(l)(f)-r(l)(h))),o=l=>new Set(s.filter(u=>u.pd[l]>=Na).map(u=>u.tooth)).size,c=s.filter(l=>l.bop);return{...i,teeth:new Set(s.map(l=>l.tooth)).size,deep:[o(0),o(1)],deeper:a("pd",1),shallower:a("pd",-1),alMore:a("al",1),alLess:a("al",-1),alCompared:s.filter(l=>l.al).length,bop:[0,1].map(l=>c.filter(u=>u.bop[l]).length),bopCompared:c.length}}const wd=({date:n,stage:t})=>(n??"日期未記")+"　"+Gu(t),pp=n=>n.tooth+" "+he(Ln.indexOf(n.side))+Je[ps.indexOf(n.site)],$o=(n,t,e)=>t.length?"<h3>"+n+"（"+t.length+" 點）</h3><ul>"+t.map(i=>"<li>"+pp(i)+"　"+e.toUpperCase()+" <b>"+i[e][0]+" → "+i[e][1]+"</b></li>").join("")+"</ul>":"";function My(n,t){const e=n,i=[e.gone.length&&"後一次缺牙："+e.gone.map(o=>o in e.goneDepth?o+"（前一次最深 "+e.goneDepth[o]+" mm）":o).join("、"),e.returned.length&&"只有前一次標缺牙："+e.returned.join("、"),e.absent.length&&"兩次都缺牙："+e.absent.join("、"),e.implanted.length&&"只有一次標成植體："+e.implanted.join("、"),e.unmeasured&&"至少有一次沒量到："+e.unmeasured+" 點"].filter(Boolean),s='<div class="exams"><span>前一次<b>'+wd(t[0])+"</b></span><span>後一次<b>"+wd(t[1])+"</b></span></div>",r=i.length?"<h3>沒有拿來比的</h3><p>"+i.join("<br>")+"</p>":"";if(!e.sites.length)return s+'<p class="warn">兩次沒有同時量到的自然牙位點，沒辦法比較。</p>'+r;const a=e.sites.length-e.deeper.length-e.shallower.length;return s+'<div class="summaryBox"><b>PD ≥ '+Na+" mm："+e.deep[0]+" 顆 → "+e.deep[1]+" 顆</b><br>只算兩次都量到的位點，"+e.teeth+" 顆牙、"+e.sites.length+" 點<br>PD 變淺 "+Ur+" mm 以上 "+e.shallower.length+" 點 · 變深 "+e.deeper.length+" 點 · 其餘 "+a+" 點差不到 "+Ur+" mm<br>"+(e.alCompared?"AL 增加 "+Ur+" mm 以上 "+e.alMore.length+" 點 · 減少 "+e.alLess.length+" 點（可比 "+e.alCompared+" 點）":"AL 沒有兩次都有的位點")+"<br>"+(e.bopCompared?"出血 "+e.bop[0]+" 點 → "+e.bop[1]+" 點（兩次都記了的 "+e.bopCompared+" 點）":"出血沒有兩次都記的位點")+'</div><p class="auditNote">同一點重量常差 1 mm，所以差 '+Ur+" mm 以上才算變化。這個界線由 AI 提出，還沒有牙醫確認。"+(e.mixed?"兩次的報法不同，AL 一次是報的、一次是算的，請留意。":"")+"</p>"+$o("PD 變深",e.deeper,"pd")+$o("PD 變淺",e.shallower,"pd")+$o("AL 增加",e.alMore,"al")+$o("AL 減少",e.alLess,"al")+(e.grades.length?"<h3>分級不同</h3><ul>"+e.grades.map(o=>"<li>"+o.tooth+" "+ze[o.kind]+"　<b>"+o.grade.join(" → ")+"</b>（"+Kn(o.kind,o.scale).name+"）</li>").join("")+"</ul>":"")+(e.gradeSkips.length?'<p class="warn">'+e.gradeSkips.map(o=>ze[o]).join("、")+"兩次用的分級標準不同或沒註明，數字不能直接比，所以沒有列。</p>":"")+(e.implants.length?"<h3>植體，不算進上面</h3><ul>"+e.implants.map(o=>"<li>"+pp(o)+"　PD <b>"+o.pd.join(" → ")+"</b></li>").join("")+"</ul>":"")+r}function yy(n,t){return n.date&&t.date&&n.date!==t.date?n.date<t.date?0:1:n.stage&&t.stage&&n.stage!==t.stage?n.stage==="before"?0:1:null}const Sy=n=>n.n+"-"+n.j,Wu=n=>n?n.spans.filter(t=>t.done).map(Sy):[],mp=({at:n,label:t})=>(n?"停在 "+n.n+" "+he(n.j)+"，":"")+"「"+t+"」";function ju(n){if(!n)return null;if(n.asks?.length){const a=mp(n.asks[0]),o=Nr(n.maybeTooth);return{kind:n.asks[0].partial?"short":n.asks[0].open?"unsaid":"ask",id:"ask-"+a+"-"+(n.asks[0].since??0),text:a+"待確認"+(o&&"。"+o)}}const t=ie(n.s),e=n.tail||"",i=Ms(n.s)==="pd",s=i?" 個數字":" 組";if((!t||t.wait)&&(i?/^[0-9①-⑩⑴-⑽]/:/^[0-9①-⑩]{2}/).test(e)&&!/^[₀-₉]/.test(n.marked.slice(-e.length)))return{kind:Sn(n.s).some(a=>String(a.tooth)===e)?"unsaid":"extra",id:"extra-"+n.s.h.length,text:(t?he(t.j):"本象限")+"已經滿了，又多收到數字。"+Nr(n.maybeTooth)};if(n.early?.length)return{kind:"ask",id:"early-"+n.early[0],text:n.early[0]+"還沒有數字，前面可能漏報"};const r=/^[0-9①-⑩]$/.test(e);return!r&&(!t||t.wait||t.left===3)?null:{kind:r?"odd":"short",id:r?"odd-"+n.s.h.length:"short-"+t.t.tooth+"-"+t.j,text:!t||t.wait?"多一個數字":t.t.tooth+(t.j?" 內側":" 外側")+"還差 "+t.left+s+(r?"，還有一個數字沒有成對":"")}}const aa={ask:0,extra:0,unsaid:1500,odd:4e3,short:6e3};function by(n,t){const e=ju(n);return e&&t>=aa[e.kind]?{...e,tone:e.kind==="short"?"wait":"count"}:null}const Ad=n=>n?"inner":"ready",gp=({said:n,draft:t,doubt:e})=>!n||!t||e?"count":Ia(t.s)?"end":"partway",_p=(n,t)=>n.length===1?[]:[1,2,3].map(e=>(t-1+e)%4+1),Va=(n,t)=>_p(n,t).find(e=>ie(n[e-1]))??null,Ey=(n,t,{picked:e,fewWords:i}={})=>ie(n[t-1]??n[0])||e===t&&!i?t:Va(n,t)??t,Ga=n=>Sn(n).flatMap(Bn).filter(t=>t.pd!=null&&t.bop==null),Ty=(n,t)=>_p(n,t).find(e=>Ga(n[e-1]).length)??null;function wy(n){const t=Ga(n);for(const e of t)e.bop=!1;return t.length}const dr=n=>!!ie(n)&&Ia(n),Ay=(n,t,e)=>t.trim()?!!e&&dr(e.s):dr(n),Ry=n=>n.filter(t=>t.unchecked),is=n=>n.teeth.every(t=>!t.is_missing&&!t.is_implant&&!mu(t)),Cy=n=>n.spans.some(({n:t,j:e,p:i})=>wi(Ei(Ie(n.s,t),e),i));function Py({recording:n,typed:t,state:e,draft:i,live:s,doubt:r,fewWords:a,more:o}){return n?"stop":t.trim()?i?ie(i.s)?"start":r||i.aside.length||i.maybeTooth.length||Cy(i)?"look":"confirm":s&&!s.asks?.length&&/^[0-9]$/.test(s.tail)?"start":"look":a&&!ie(e)&&!o?"full":"start"}const Dy={code:"Space",key:" "},Ly={code:"",key:"Enter"},xp=n=>!n.ctrlKey&&!n.altKey&&!n.metaKey&&!["Tab","Escape","Shift","Control","Alt","Meta","Unidentified","Process","Dead"].includes(n.key)&&!!(n.key||n.code),io=(n,t)=>xp(t)&&(n.code&&t.code?n.code===t.code:n.key.toLowerCase()===(t.key||"").toLowerCase()),la=({key:n,code:t})=>n===" "?"空白鍵":{Enter:"Enter",PageDown:"Page Down",PageUp:"Page Up",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[n]||(n?.length===1?n.toUpperCase():n||t),vp="perio.way",Xu={pair:{name:"每點報 PD、AL",note:"SOP v3.0 的報法，一面六個數字。AL 照報的存。"},pd:{name:"每點只報 PD",note:"一面三個數字。有退縮才加報，例如「三二三 退縮一二一」，AL 由程式算。沒報牙齦邊緣時 AL 留空。"}};function Iy(){const n={route:"sop",report:"pair"};try{const t=JSON.parse(localStorage.getItem(vp))??{};Qd(t.route)&&(n.route=t.route),Object.hasOwn(Xu,t.report)&&(n.report=t.report)}catch{}return n}const Uy=n=>du[n[0].route].name+"，"+Xu[Ms(n[0])].name;function Ny(n,t,e){const i={route:t[0].route,report:Ms(t[0])},s=t.some(c=>c.h.length),r=(c,l)=>Object.entries(l).map(([u,{name:h,note:f}])=>'<label class="way"><input type="radio" name="'+c+'" value="'+u+'"'+(u===i[c]?" checked":"")+(c==="report"&&s?" disabled":"")+"/><span><b>"+h+"</b><small>"+f+"</small></span></label>").join("");n("<h2>報法</h2><p>預設照 SOP v3.0。其他選項由 AI 提出，還沒有牙醫確認。</p><h3>順序</h3>"+r("route",du)+"<p>換順序不會動到已經記好的數字。</p><h3>每點報什麼</h3>"+r("report",Xu)+(s?"<p>這份紀錄已經有數字，中途不能換。同一串數字在兩種報法裡意思不同。</p>":"")+'<button class="solid" id="useWay">套用</button>');const a=document.getElementById("modal"),o=c=>a.querySelector('[name="'+c+'"]:checked').value;document.getElementById("useWay").onclick=()=>{const c={route:o("route"),report:o("report")};try{localStorage.setItem(vp,JSON.stringify(c))}catch{}if(c.route===i.route&&c.report===i.report)return a.close();const l=structuredClone(t);if(c.report!==i.report)for(const u of l.flatMap(h=>h.teeth))u.report=c.report;e(Ua(l,c.route))}}const Mp="perio.scales";function Wa(){const n={...ec};try{const t=JSON.parse(localStorage.getItem(Mp))??{};for(const e of tn)Object.hasOwn(rr[e],t[e])&&(n[e]=t[e])}catch{}return n}function Oy(n,t){try{localStorage.setItem(Mp,JSON.stringify({...Wa(),[n]:t}))}catch{}}const yp=(n,t,e)=>{for(const i of n.flatMap(s=>s.teeth))i[t+"_scale"]=e;return n};function Sp(){const n=Wa(),t=[1,2,3,4].map(i=>oo(i));for(const i of tn)yp(t,i,n[i]);const e=Iy();return Ua(rf(t,e.report),e.route)}const Fy=(n,t)=>{const e=Kn(t,n[t+"_scale"]);return n[t]+"，"+e.grades.find(([i])=>i===n[t])[1]+"（"+e.name+"）"},ky={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},bp=n=>n.furcation===null?"":n.furcation_sites?Object.entries(n.furcation_sites).map(([t,e])=>ky[t]+" "+e+" 級").join("、"):"入口未記";function By(n,t){const e=n.teeth[0][t+"_scale"];return ze[t]+"<small"+(e===null?' class="warn"':"")+">"+Kn(t,e).name+"</small>"}function zy(n,t){return n.is_missing||t==="furcation"&&(!ms(n)||n.is_implant)?' title="不適用">—':n.unsure?.includes(t)?' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？':n[t]===null?' title="未記">未記':' class="filled" title="'+Fy(n,t)+(t==="furcation"?"。"+bp(n):"")+'">'+n[t]}function Hy(n,t){const e=new Map;for(const i of tn){if(i==="furcation"&&(!ms(t)||t.is_implant))continue;const s=Kn(i,t[i+"_scale"]),r=document.createElement("label"),a=document.createElement("select");r.className="gradeField",r.append(ze[i]+"（"+s.name+"）",a),a.id=i,a.add(new Option("未記",""));for(const[o,c]of s.grades)a.add(new Option(o+"　"+c,o));if(a.value=t[i]??"",n.append(r),t.unsure?.includes(i)){const o=document.createElement("small");o.className="warn",o.textContent="舊檔寫 0，看不出有沒有檢查，請確認。",n.append(o)}i==="furcation"&&t.furcation!==null&&n.append(Object.assign(document.createElement("small"),{textContent:bp(t)+"。說「16 外側根叉二」可以記入口。"})),e.set(i,a)}return()=>{const i={};for(const[s,r]of e){const a=Kn(s,t[s+"_scale"]).grades.find(([o])=>String(o)===r.value)?.[0]??null;a!==t[s]&&(i[s]=a)}return i}}function Vy(n){const t=n.flatMap(e=>e.teeth);return tn.map(e=>{const i=t.filter(r=>r.unsure?.includes(e)).length,s=t[0][e+"_scale"]===null;return(i?'<p class="warn">'+ze[e]+"有 "+i+" 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>":"")+(s?'<p class="warn">'+ze[e]+"沒有註明分級標準，匯入後請按「分級標準」選擇。</p>":"")}).join("")}function Gy(n,t,e){const i=o=>t.flatMap(c=>c.teeth).filter(c=>c[o]).length;n("<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>"+tn.map(o=>{const c=t[0].teeth[0][o+"_scale"];return'<label class="gradeField">'+ze[o]+'<select data-kind="'+o+'">'+(c===null?'<option value="">標準未註明</option>':"")+Object.entries(rr[o]).map(([l,u])=>'<option value="'+l+'"'+(l===c?" selected":"")+">"+u.name+"</option>").join("")+'</select></label><div data-about="'+o+'"></div>'}).join("")+'<button class="solid" id="useScales">套用</button>');const s=document.getElementById("modal"),r=[...s.querySelectorAll("[data-kind]")],a=o=>{const c=o.dataset.kind,l=Kn(c,o.value),u=s.querySelector('[data-about="'+c+'"]'),h=t[0].teeth[0][c+"_scale"],f=i(c),d=document.createElement("ul");u.replaceChildren(Object.assign(document.createElement("small"),{textContent:l.note}));for(const[g,v]of l.grades)d.append(Object.assign(document.createElement("li"),{textContent:g+"："+v}));u.append(d),f&&o.value!==(h??"")&&u.append(Object.assign(document.createElement("p"),{className:"warn",textContent:h===null?"已記的 "+f+" 顆數字不變，會當成用這套標準記的。":"數字不能直接換算，已記的 "+f+" 顆會改回未記，請重新分級。可按復原。"}))};for(const o of r)o.onchange=()=>a(o),a(o);document.getElementById("useScales").onclick=()=>{let o=structuredClone(t),c=!1;for(const{dataset:l,value:u}of r){const{kind:h}=l,f=t[0].teeth[0][h+"_scale"];if(u&&(Oy(h,u),u!==f)){if(c=!0,f!==null)for(const d of o.flatMap(g=>g.teeth))d[h]&&or(d,h,null);yp(o,h,u)}}c?e(o):s.close()}}function Wy(n,t,e){const i=tn.map(r=>[r,ao(t,r)]).filter(([,r])=>r.length);if(!i.length)return n("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");const s=i.map(([r])=>[r]);i.length>1&&s.push(tn),n("<h2>其餘正常 · "+(t.q?"Q"+t.q:"全口")+"</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>"+i.map(([r,a])=>"<p><b>"+ze[r]+"未記：</b>"+a.map(o=>o.tooth).join("、")+"</p>").join("")+'<div class="row restRow">'+s.map((r,a)=>'<button class="'+(a===s.length-1?"solid":"")+'">'+(r.length>1?"兩項都":ze[r[0]]+"其餘")+"正常</button>").join("")+"</div>"),document.getElementById("modal").querySelectorAll(".restRow button").forEach((r,a)=>r.onclick=()=>{const o=structuredClone(t);for(const c of s[a])gu(o,c);e(o)})}const Vs="perio.record.",Rd="perio.keep",Cd=36e5,jy=12,Ea=30,$u=[[1,"1 小時"],[4,"4 小時"],[12,"12 小時"],[72,"3 天"],[168,"7 天"]],Gl=n=>$u.find(([t])=>t===n)[1];function Xy(n,t=Date.now){const e=s=>n.removeItem(Vs+s),i={hours(){const s=Number(n.getItem(Rd));return $u.some(([r])=>r===s)?s:jy},setHours:s=>n.setItem(Rd,String(s)),isExpired:s=>t()-s>i.hours()*Cd,get(s){let r;try{r=JSON.parse(n.getItem(Vs+s))}catch{}return Number.isFinite(r?.at)?(r.at=Math.min(r.at,t()),i.isExpired(r.at)?(e(s),null):r):(e(s),null)},put(s,r){const a=t();return n.setItem(Vs+s,JSON.stringify({...r,at:a})),a},drop:e,list(){return Array.from({length:n.length},(r,a)=>n.key(a)).filter(r=>r?.startsWith(Vs)).map(r=>r.slice(Vs.length)).map(r=>({id:r,record:i.get(r)})).filter(r=>r.record).sort((r,a)=>a.record.at-r.record.at)},expiredBy:s=>i.list().filter(({record:r})=>t()-r.at>s*Cd),clear:()=>i.list().forEach(({id:s})=>e(s)),wasRemoved:(s,r)=>s.storageArea===n&&(s.key===null||s.key===Vs+r&&s.newValue===null)};return i}const re=n=>document.getElementById(n),os="perio.tab",$y=500,Wl=6e4,qy=5e6,jl=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),Cr=n=>new Date(n).toLocaleString("zh-TW",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}),Yy=n=>new Date(n).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1}),Ky=n=>({data:gs(n),route:n[0].route,sections:n.map(t=>({leg:t.leg,at:t.at,h:t.h,loose:hs(t),straddled:!!t.straddled,unchecked:!!t.unchecked}))});function Zy({data:n,route:t,sections:e=[]}){const i=Ua(lf(n,[],Wa()),Qd(t)?t:"sop",e);return i.forEach((s,r)=>{const a=e[r]??{},o=l=>l.n+"-"+l.j+"-"+l.p,c=new Set(s.h.map(o));a.h?.length===s.h.length&&new Set(a.h.map(o)).size===s.h.length&&a.h.every(l=>c.has(o(l)))&&(s.h=a.h.map(({n:l,j:u,p:h})=>({n:l,j:u,p:h}))),ds(s,a.loose??[]),a.straddled&&(s.straddled=!0),a.unchecked&&(s.unchecked=!0)}),i}async function Ep(n){if(n.size>qy)throw Error("檔案超過 5 MB。");let t;try{t=JSON.parse(await n.text())}catch{throw Error("無法解析 JSON，原紀錄未變更。")}const{teeth:e,...i}=xy(t);return{...i,all:lf(e,[],Wa())}}function Pr(n,t,e=!1){return navigator.locks?new Promise(i=>{const s=new AbortController,r=setTimeout(()=>s.abort(),1500);let a=!1;navigator.locks.request(os+"."+n,e?{steal:e}:{signal:s.signal},()=>(clearTimeout(r),a=!0,new Promise(o=>i(o)))).catch(o=>a?t():i(o.name==="AbortError"?null:()=>{}))}):Promise.resolve(()=>{})}async function Pd(){const{held:n=[]}=await navigator.locks?.query()??{};return new Set(n.map(t=>t.name.slice(os.length+1)))}function Jy(n){let t=null,e=null;if(n.save)try{e=sessionStorage,t=Xy(localStorage),t.hours()}catch{t=null}let i=null,s=()=>{},r=!0,a=[],o=0,c="",l=ba(),u=!1,h=null,f=[],d=0,g=new Set,v=null,m=null,p=Date.now(),y=!1,M=!1,x=!1,R=!1,E=!1;const C=({all:V,text:ht})=>!!ht.trim()||!!f.length||!!l.date||!!l.stage||!V.every(is);function S(){const V=re("saved");if(V.classList.toggle("warn",M),!t)return V.textContent="僅此頁，請匯出備份";if(M)return V.textContent="沒有存到，請匯出備份";const ht=document.createElement("span"),vt=document.createElement("b"),Tt=n.read().text.trim();ht.className="wide",ht.textContent="，沒用就自動清除。限模擬資料",vt.textContent=y?K({exam:l,started:h,all:n.read().all})+"。":"",V.replaceChildren(vt,(Tt&&y?"草稿已存，還沒確認":y?"已存":"自動存")+"，留 "+Gl(t.hours()),ht)}function _(){if(clearTimeout(m),m=null,!t||r)return;const V=n.read();p=Date.now(),C(V)&&(h??=p);try{C(V)?t.put(i,{v:1,...Ky(V.all),q:V.q,exam:l,dated:u,started:h,history:f,dropped:d,draft:V.text.trim()?{text:V.text,by:[...g],flagged:[...V.flagged],missed:[...V.missed]}:null}):t.drop(i),y=C(V),M=!1}catch{M=!0}S()}function T(V,ht){!V.length&&!ht||(f.push({at:new Date().toISOString(),by:g.size?[...g]:["tap"],...v&&{written:v},...ht,changes:V}),d+=hp(f))}function D(){if(r)return;const{all:V,q:ht,text:vt}=n.read(),Tt=V.length!==a.length||V.some((j,lt)=>j!==a[lt]);if(Tt){const j=a.every(is);T(ay(a,V).filter(lt=>lt.tooth||!j)),a=V.slice(),!u&&!V.every(is)&&(l={...l,date:l.date??Rr()},u=!0)}const L=Tt||ht!==o||c&&!vt.trim(),A=vt!==c;o=ht,c=vt,vt.trim()||(g.clear(),v=null),L?_():A&&!m&&(m=setTimeout(_,$y))}function U(V,ht){r=!0,x=!1,clearTimeout(m),m=null,l=V.exam??ba(),u=V.dated??!!l.date,h=V.started??null,f=V.history??[],d=V.dropped??0,n.load(V);const vt=n.read();if(a=vt.all.slice(),o=vt.q,c=vt.text,g=new Set(V.draft?.by??[]),v=null,r=!1,!ht)return _();p=ht,y=!0,S()}const k=()=>U({all:Sp(),q:1});function W(V){const ht=dp(V.history??[]),{date:vt=null,stage:Tt=null}=V.exam??{},L=V.draft;return{all:Zy(V),q:[1,2,3,4].includes(V.q)?V.q:1,exam:{date:Vu(vt)?vt:null,stage:Object.hasOwn(Vr,Tt)?Tt:null},dated:!!V.dated,started:Number.isFinite(V.started)?V.started:Date.parse(ht?.[0]?.at)||V.at,history:ht??[],dropped:V.dropped||0,draft:L?.text?.trim()?{text:L.text,by:L.by??[],flagged:L.flagged??[],missed:L.missed??[]}:null}}const F=V=>{try{return W(V)}catch{return null}};async function O(V,ht){const vt=t.get(V),Tt=vt&&F(vt);if(!Tt)return!1;const L=await Pr(V,Q,ht);return L?(H(),i=V,s=L,e.setItem(os,i),U(Tt),!0):!1}function H(){_(),s()}async function B(){const V=jl(),ht=await Pr(V,Q);H(),i=V,s=ht??(()=>{}),e.setItem(os,i),k()}async function Q(){r=!0,clearTimeout(m),i=jl(),e.setItem(os,i),s=await Pr(i,Q)??(()=>{}),k(),n.dialog("<h2>這份紀錄搬走了</h2><p>它已經在另一個分頁打開，請到那裡繼續。這個分頁現在是空白的。</p>")}function st(){const V=Gl(t.hours());k(),n.dialog("<h2>紀錄已自動清除</h2><p>這份紀錄超過 "+V+"沒有使用，已經從這台裝置清掉。要改保留多久，請到「紀錄管理」。</p>")}function rt(){if(r||!t)return;const V=n.read();V.busy?p=Date.now():t.isExpired(p)&&C(V)&&st(),t.list()}function gt(V){return V.preventDefault?.(),V.stopImmediatePropagation?.(),!0}function St(V){return V.key==="Tab"&&(R=!0),R?!1:(V.repeat||n.refuse?.(),gt(V))}function yt(V,ht){if(r||!t)return!1;if(x&&!re("modal").open&&(x=!1),x)return ht&&St(V);const vt=n.read();if(vt.busy)return!1;if(t.isExpired(p))rt();else if(C(vt)&&tt(p))pt();else return Date.now()-p<=Wl||(y?_():p=Date.now()),!1;return E=!ht,ht&&x?St(V):gt(V)}const At=V=>(E=!1,yt(V,!0)),tt=V=>Date.now()-V>Ea*Wl;function K({exam:V,started:ht,all:vt}){const Tt=ht&&Rr(new Date(ht));return(V.date?"檢查日期 "+V.date:vt?.every(is)?"新紀錄":"檢查日期未記")+(V.stage?"，"+Vr[V.stage]:"")+(ht?"，"+(Tt===V.date?Yy(ht):Cr(ht))+" 開始":"")}function pt(V=!1){const ht=tt(p),vt=n.read(),Tt=Or(vt.all);if(n.dialog((ht?"<h2>還是同一位嗎？</h2><p>這份紀錄超過 "+Ea+" 分鐘沒有使用。</p>":"<h2>接回剛才的紀錄</h2>")+"<p><b>"+K({exam:l,started:h,all:vt.all})+"</b><br>最後使用 "+Cr(p)+"<br>已量 "+Tt.done+" / "+Tt.total+" 點，停在 Q"+vt.q+"</p>"+(vt.text.trim()?'<p class="warn">還有一段草稿沒有確認'+(V?"，已經放回報數區":"")+"。它還不算紀錄，請核對後再寫入。</p>":"")+(l.date&&l.date!==Rr()?"<p>接著量的數值也會算在這個檢查日期。</p>":"")+'<button id="resume" class="solid">'+(ht?"同一位，接著做":"繼續這份紀錄")+'</button><button id="nextPatient">下一位，另開一份</button>'+(ht?"":'<button id="reviewOld">核對或清空</button>')+"<p>另開一份時，這一份會留在裝置上。</p>"),re("resume").onclick=()=>{x=!1,_(),re("modal").close()},re("nextPatient").onclick=B,!ht)return re("reviewOld").onclick=()=>{re("modal").close(),Ht()};x=!0,R=!1,re("close").remove()}const dt=V=>{const ht=F(V);if(!ht)return null;const vt=Or(ht.all);return K(ht)+"，"+vt.done+" / "+vt.total+" 點"+(ht.draft?"，有草稿還沒確認":"")+"，最後使用 "+Cr(V.at)};function xt(V,ht,vt){V.replaceChildren(...t.list().filter(Tt=>Tt.id!==i).map(({id:Tt,record:L})=>{const A=document.createElement("div"),j=document.createElement("span"),lt=dt(L);if(A.className="savedRow",j.textContent=(lt??"有一份讀不出來，"+Cr(L.at))+(ht.has(Tt)?"。另一個分頁還開著":""),A.append(j),lt){const ot=document.createElement("button");ot.textContent=ht.has(Tt)?"搬到這裡":vt.open,ot.className=vt.main?"solid":"",ot.onclick=async()=>{ot.disabled=!0,!await O(Tt,ht.has(Tt))&&(ot.disabled=!1,j.textContent="這份打不開。可能剛被清除，或另一個分頁正在用。")},A.append(ot)}if(ht.has(Tt))return A;const ft=document.createElement("button");return ft.className="danger",ft.textContent="刪除",ft.onclick=()=>{if(ft.textContent!=="刪除")return t.drop(Tt),A.remove();ft.textContent="確定刪除？"},A.append(ft),A}))}function Pt(){const V="perio.tab.v1."+location.pathname;try{const ht=JSON.parse(e.getItem(V));if(e.removeItem(V),!ht)return null;const vt=ht.places??ht.wrapped?.map(Tt=>({leg:+!!Tt}));return F({...ht,sections:vt?.map((Tt,L)=>({...Tt,loose:ht.loose?.[L],unchecked:ht.unchecked?.[L]}))})}catch{return null}}async function Bt(){if(a=n.read().all.slice(),!t)return r=!1,S();let V=e.getItem(os),ht=V&&await Pr(V,Q);ht?i=V:(V=null,i=jl(),ht=await Pr(i,Q)),s=ht??(()=>{}),e.setItem(os,i);const vt=V&&t.get(V),Tt=vt&&F(vt)||Pt();if(r=!1,a=n.read().all.slice(),addEventListener("pagehide",()=>m&&_()),document.addEventListener("visibilitychange",()=>document.hidden?m&&_():rt()),addEventListener("pointerdown",A=>{E=!1,yt(A,!1)},!0),addEventListener("keydown",At,!0),addEventListener("keyup",A=>x&&!R&&A.preventDefault(),!0),addEventListener("click",A=>{E?gt(A):yt(A,!1),E=!1},!0),addEventListener("storage",A=>{t.wasRemoved(A,i)&&y&&!n.read().busy?(k(),n.dialog("<h2>紀錄已清除</h2><p>另一個分頁清除了這台裝置上的紀錄，或這份已經超過保留時間。</p>")):S()}),setInterval(rt,Wl/2),S(),Tt)return U(Tt,vt?.at),pt(!0);const L=await Pd();!t.list().some(A=>A.id!==i)||C(n.read())||re("modal").open||(n.dialog('<h2>這台裝置上有先前的紀錄</h2><p>選一份繼續，或開新的一份。沒選的會留到保留時間到為止。</p><div id="others"></div><button id="newRecord">開新的一份</button>'),xt(re("others"),L,{open:"繼續這份",main:!0}),re("newRecord").onclick=()=>re("modal").close(),x=!0,R=!1)}const N=()=>'<div class="examFields"><label>檢查日期<input type="date" id="examDate" max="'+Rr()+'"/></label><label>術前或術後<select id="examStage"><option value="">未選</option>'+Object.entries(Vr).map(([V,ht])=>'<option value="'+V+'">'+ht+"</option>").join("")+'</select></label><small id="examNote" class="warn" role="status"></small></div>';function ee(){const V=re("examDate"),ht=re("examStage"),vt=Tt=>{const L={},A={};for(const j of["date","stage"])Tt[j]!==l[j]&&(L["exam_"+j]=l[j],A["exam_"+j]=Tt[j]);Object.values(L).some(Boolean)&&T([{from:L,to:A}]),l=Tt,u=!0,_()};V.value=l.date??"",ht.value=l.stage??"",V.onchange=()=>{const Tt=V.value>Rr()||!!V.validity?.badInput;if(re("examNote").textContent=Tt?"日期不對或晚於今天，沒有更改。":"",Tt)return V.value=l.date??"";vt({...l,date:V.value||null})},ht.onchange=()=>vt({...l,stage:ht.value||null})}function Ht(){if(!n.idle()||(n.dialog("<h2>全口核對</h2>"+cf(n.read().all)+'<div id="unchecked"></div>'+N()+'<div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button id="compare">前後比較</button><button id="changes">修改紀錄</button>'+(t?'<button id="another">下一位，另開一份</button>':"")+'<button class="danger" id="resetChart">清除</button></div>'+(t?'<label class="keep">沒有使用多久就自動清除<select id="keep">'+$u.map(([vt,Tt])=>'<option value="'+vt+'">'+Tt+"</option>").join("")+'</select></label><p class="auditNote">紀錄、草稿和修改紀錄都存在這台裝置的瀏覽器裡，沒有加密，也不會傳出去。別人用同一個瀏覽器就看得到。共用裝置用完請按「清除」。只能放模擬資料。</p><div id="others"></div>':'<p class="auditNote">這個頁面不會自動存，關掉前請匯出完整版。只能放模擬資料。</p>')),n.jump(),ee(),re("saveFile").onclick=n.exportFile,re("importFile").onclick=n.importFile,re("compare").onclick=ne,re("changes").onclick=Lt,re("resetChart").onclick=zt,!t))return;re("another").onclick=B,re("keep").value=t.hours();const V=re("others"),ht=async()=>{const vt=await Pd();V.isConnected&&(xt(V,vt,{open:"打開"}),V.childElementCount&&V.prepend(Object.assign(document.createElement("h3"),{textContent:"這台裝置上的其他紀錄"})))};re("keep").onchange=()=>{const vt=+re("keep").value,Tt=()=>{try{t.setHours(vt)}catch{M=!0}S()},L=t.expiredBy(vt).filter(j=>j.id!==i).length;if(!L)return Tt(),ht();const A=Gl(vt);n.dialog("<h2>保留時間改成 "+A+"？</h2><p>這台裝置上另外 "+L+" 份已經超過 "+A+'沒有使用，改了會馬上刪除，找不回來。</p><button id="shorten" class="danger">改成 '+A+"，刪除 "+L+' 份</button><button id="keepLonger">不要改</button>'),re("shorten").onclick=()=>{Tt(),Ht()},re("keepLonger").onclick=Ht},ht()}function zt(){if(!n.idle())return;const V=t?t.list().filter(ht=>ht.id!==i).length:0;n.dialog('<h2>清除紀錄</h2><p>清掉的紀錄、草稿和修改紀錄都找不回來。要留著請先匯出完整版。</p><button id="erase" class="danger">清空這一份</button>'+(t?'<button id="eraseAll" class="danger">全部清除'+(V?"，含另外 "+V+" 份":"")+'</button><p class="auditNote">「全部清除」會清掉這台裝置上的每一份，其他開著的分頁也會清空，正在錄音的分頁除外。按鍵、提示音等設定和離線語音模型會留著。</p>':"")),re("erase").onclick=k,t&&(re("eraseAll").onclick=()=>{t.clear(),k()})}function Lt(){n.dialog('<h2>修改紀錄</h2><p>程式沒有帳號，只知道在這台裝置上什麼時候改了哪裡，不知道是誰改的。完整版匯出會帶著這份紀錄。</p><div class="examFields"><label>牙位<select id="onlyTooth"><option value="">全部</option></select></label><label class="tick"><input type="checkbox" id="onlyFixes"/>只看改掉原有數值的</label></div><div id="log"></div>');const V=new Set(f.flatMap(vt=>vt.changes.map(Tt=>Tt.tooth)).filter(Boolean));for(const vt of[...V].sort((Tt,L)=>Tt-L))re("onlyTooth").add(new Option(vt+" 號牙",vt));const ht=()=>{const vt=+re("onlyTooth").value,Tt=re("onlyFixes").checked,L=f.map(A=>({e:A,changes:A.changes.filter(j=>(!vt||j.tooth===vt)&&(!Tt||Vl(j)))})).filter(({e:A,changes:j})=>j.length||!vt&&!Tt&&A.sites).reverse();re("log").replaceChildren(...L.map(({e:A,changes:j})=>{const lt=document.createElement("details"),ft=document.createElement("summary"),ot=j.filter(Vl).length,Mt=j.length-ot;ft.textContent=Cr(A.at)+"　"+fy(A)+"　"+[A.sites!==void 0&&"帶入 "+A.sites+" 點",Mt&&"新增 "+Mt+" 處",ot&&"改 "+ot+" 處"].filter(Boolean).join("、"),lt.append(ft);const _t=()=>{if(lt.childElementCount>1)return;const Rt=document.createElement("ul");Rt.append(...j.map(Ot=>Object.assign(document.createElement("li"),{textContent:dy(Ot),className:Vl(Ot)?"fixed":""}))),lt.append(Rt)};return lt.ontoggle=_t,j.length&&j.length<=6&&(lt.open=!0,_t()),lt})),L.length||(re("log").textContent=f.length?"沒有符合的修改。":"還沒有修改。"),d&&re("log").append(Object.assign(document.createElement("p"),{textContent:"更早的 "+d+" 處已經刪掉，因為紀錄太長。"}))};re("onlyTooth").onchange=re("onlyFixes").onchange=ht,ht()}function ne(){const V=n.read(),ht=t?t.list().filter(Mt=>Mt.id!==i):[],vt=[null,null];let Tt=null;const L='<option value="">請選擇</option><option value="file">選檔案</option>'+(V.all.every(is)?"":'<option value="now">目前這份</option>')+ht.map(({id:Mt,record:_t})=>[Mt,dt(_t)]).filter(([,Mt])=>Mt).map(([Mt,_t])=>'<option value="'+Mt+'">裝置上：'+_t+"</option>").join("");n.dialog("<h2>前後比較</h2><p>選兩次檢查。程式不知道是不是同一位病人，請自己核對。</p>"+[0,1].map(Mt=>'<div class="pick"><label>第 '+(Mt+1)+' 份<select data-source="'+Mt+'">'+L+'</select></label><input type="file" data-file="'+Mt+'" accept=".json,application/json" aria-label="第 '+(Mt+1)+' 份的檔案"/><small data-note="'+Mt+'" role="status"></small></div>').join("")+'<div id="result"></div>');const A=re("modal"),j=(Mt,_t)=>A.querySelector("[data-"+Mt+'="'+_t+'"]'),lt=()=>{if(!vt[0]||!vt[1])return re("result").replaceChildren();const Mt=yy(vt[0].exam,vt[1].exam),[_t,Rt]=Tt??Mt===1?[vt[1],vt[0]]:vt,Ot=[Mt===null&&"看不出哪一次在前，請確認順序，不對就按「前後對調」。",Mt!==null&&Tt!==null&&Tt!==(Mt===1)&&"現在的順序和檢查日期或術前術後相反。",_t.exam.stage==="after"&&Rt.exam.stage==="before"&&"前一次是術後、後一次是術前，請核對有沒有選錯。",JSON.stringify(gs(_t.all))===JSON.stringify(gs(Rt.all))&&"兩份的內容一樣，可能選到同一份。"].filter(Boolean);re("result").innerHTML=Ot.map(bt=>'<p class="warn">'+bt+"</p>").join("")+My(vy(_t.all,Rt.all),[_t.exam,Rt.exam])+'<button id="flip">前後對調</button>',re("flip").onclick=()=>{Tt=!(Tt??Mt===1),lt()}},ft=Mt=>{const _t=j("source",Mt).value,Rt=j("file",Mt);if(Tt=null,vt[Mt]=null,Rt.hidden=_t!=="file",j("note",Mt).textContent="",!_t)return lt();if(_t==="now")vt[Mt]={all:V.all,exam:l};else if(_t!=="file"){const Ot=t.get(_t);vt[Mt]=Ot&&F(Ot)}else if(Rt.files[0])return ot(Mt,Rt.files[0]);lt()},ot=async(Mt,_t)=>{try{const Rt=await Ep(_t);if(j("file",Mt)?.files[0]!==_t)return;vt[Mt]=Rt,j("note",Mt).textContent=(Rt.exam.date??"沒有檢查日期")+"，"+Gu(Rt.exam.stage)}catch(Rt){j("note",Mt)&&(j("note",Mt).textContent=Rt.message)}re("result")&&lt()};for(const Mt of[0,1])j("source",Mt).onchange=j("file",Mt).onchange=()=>ft(Mt);V.all.every(is)||(j("source",1).value="now"),ft(0),ft(1)}return{start:Bt,sync:D,write:_,manage:Ht,clearDialog:zt,historyDialog:Lt,compareDialog:ne,examHtml:N,wireExam:ee,from:V=>g.add(V),guardKey:At,isAsking:()=>x&&re("modal").open,lastUsed(V){_(),p=V},byKey:()=>v="key",atRisk:({busy:V,text:ht})=>V||(!t||M)&&!!ht.trim(),file:()=>gy(n.read().all,{exam:l,history:f,dropped:d}),fileName:()=>_y(l),take({all:V,exam:ht,history:vt,dropped:Tt}){const L=[...vt??[]];L.push({at:new Date().toISOString(),by:["import"],sites:Or(V).done,changes:[]}),U({all:V,q:V.length===1?Math.floor((ie(V[0])?.t.tooth??11)/10):V.find(A=>ie(A))?.q??1,exam:ht,dated:!0,history:L,dropped:Tt})}}}const vn=(n,t,e,i="")=>{const s=Object.assign(document.createElement(t),{textContent:e,className:i});return n.append(s),s},Qy=n=>Math.floor(n/10),tS=({n,j:t,p:e})=>n+" "+he(t)+Dn(t,e),Dd=n=>n.map(t=>tS(t.depth)+" "+[...String(t.n)].join("/")).join("、");function eS(n,t){const{asks:e}=n,[i]=e,{items:s}=i,r=(i.no?"未":"")+(i.what??"出血"),a=e.flatMap(u=>u.items),o=[],c=document.createElement("section");if(c.className="ask",i.choices){vn(c,"b",i.note),i.at?vn(c,"small","停在 "+i.at.n+" "+he(i.at.j)):i.label&&vn(c,"small","聽到的是「"+i.label+"」");for(const{label:u,text:h}of i.choices)vn(c,"button",u).onclick=()=>t(h);return c}const l=u=>{const{n:h,depth:f}=s[u],d=u===s.length-1,g=s.slice(0,u).map(y=>y.n);c.replaceChildren(),vn(c,"b",d&&!f?h+" 號牙哪裡"+r+"？":d?"「"+i.label+"」的 "+h+" 是深度，還是 "+h+" 號牙？":"前面的 "+h+" 是深度，還是 "+h+" 號牙？"),d&&e.length>1&&vn(c,"small","共 "+e.length+" 處要確認，先看第一處。"),g.length&&vn(c,"small",(f?h+" 選牙號的話，":"")+"會接著問前面的 "+g.join("、")+"。"),f&&(vn(c,"button",(u?"都是深度，記成 ":"深度，記成 ")+Dd(s.slice(0,u+1))).onclick=()=>t(sl(n,[i],o)),d&&e.length>1&&e.every(y=>y.items.length)&&a.every(y=>y.depth)&&(vn(c,"button","全部 "+e.length+" 處都是深度").onclick=()=>t(sl(n,e)),vn(c,"small",Dd(a)))),vn(c,"span",h+" 號牙，請點選"+r+"的位點，可複選");const v=new Set,m=vn(c,"div","","askSites");for(const y of[0,1])for(const M of Vi(Qy(h),y)){const x=he(y)+Dn(y,M),R=vn(m,"button",x);R.setAttribute("aria-pressed",!1),R.onclick=()=>{v.delete(x)||v.add(x),R.setAttribute("aria-pressed",v.has(x)),p.disabled=!v.size}}const p=vn(c,"button","記為 "+h+" 號牙"+r);p.disabled=!0,p.onclick=()=>{o[u]=[...v],u?l(u-1):t(sl(n,[i],o))}};return l(s.length-1),c}const nS={fewWords:!0,available:()=>!0,ready:eg,load:Sf,async start(n){let t=!1;const e=await ng(n.text,i=>t?n.ended(i):n.broken(i),n.capture);return{stop(){t=!0,e.stop()},mark:e.mark,hold:e.hold,release(){e.release(),n.resumed?.()}}}},Ld={"not-allowed":"麥克風沒有開放使用，請到瀏覽器設定允許","service-not-allowed":"這個瀏覽器不允許使用語音辨識","audio-capture":"找不到麥克風","language-not-supported":"這個瀏覽器不支援中文語音",network:"網路斷線，瀏覽器語音無法使用"},Id=()=>globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,iS={fewWords:!1,available:()=>!!Id(),ready:()=>!0,load:async()=>{},async start(n,{quiet:t=15e3,retry:e=150,limit:i=3,closing:s=4e3}={}){const r=/Android/i.test(globalThis.navigator?.userAgent||"");let a="",o="",c=!1,l=!1,u=!1,h=!1,f=!1,d,g=0,v,m;const p=()=>[a,o].filter(Boolean).join(" ");function y(S){u||(u=!0,clearTimeout(m),S(),d?.())}function M(S){clearTimeout(m),m=setTimeout(()=>{try{S.abort?.()}catch{}R(S,"")},t)}function x(){h&&(h=!1,n.resumed?.())}function R(S,_){if(u||S!==v)return;v=null,clearTimeout(m);const T=!!o.trim();a=p(),o="";const D=c;if(c=!1,l)return y(()=>n.ended(D?"保留未定稿語音，請逐點核對":void 0));if(Ld[_])return y(()=>n.broken(Ld[_]));if(f)return d?.();if(g=T||n.resting?.()?0:g+1,g>=i)return y(()=>n.broken("一段時間沒有聽到聲音，已停止聆聽"));h=!0,n.paused?.(r&&T),m=setTimeout(E,e)}function E(){try{C()}catch{y(()=>n.broken("瀏覽器語音無法重新啟動"))}}function C(){const S=v=new(Id());let _="";S.lang="zh-TW",S.continuous=!r,S.interimResults=!0,S.onstart=()=>S===v&&x(),S.onresult=T=>{if(u||S!==v)return;x(),!l&&!f&&M(S);const D=Array.from(T.results).filter(k=>k[0].transcript.trim()),U=r?D.slice(-1):D;o=U.map(k=>k[0].transcript).join(" "),c=U.some(k=>!k.isFinal),n.text(p(),[])},S.onerror=T=>_=T.error,S.onend=()=>R(S,_),M(S),S.start()}try{C()}catch(S){throw u=!0,clearTimeout(m),S}return n.capture&&globalThis.navigator?.mediaDevices?.getUserMedia({audio:!0}).then(S=>{u?S.getTracks().forEach(_=>_.stop()):n.capture(S,!0)}).catch(()=>{}),{stop(){if(l||u)return;l=!0;const S=v;if(!S)return y(()=>n.ended());clearTimeout(m),m=setTimeout(()=>R(S,""),s),S.stop()},hold(){if(l||u||f)return Promise.resolve();f=!0,clearTimeout(m);const S=v;return S?new Promise(_=>{d=_,m=setTimeout(()=>R(S,""),s),S.stop()}):Promise.resolve()},release(){l||u||!f||(f=!1,d=null,a=o="",g=0,h=!0,E())}}}},Es={web:iS,local:nS},qu={ready:{name:"開始聽了",notes:[[660,0,.08],[990,.1,.12]]},inner:{name:"開始聽了，從內側開始",notes:[[880,0,.06],[880,.1,.06],[1320,.2,.14]]},face:{name:"收到一面（三組）",notes:[[1320,0,.07]]},count:{name:"數量不對，或有地方要核對",notes:[[520,0,.16],[520,.22,.24]]},wait:{name:"一面還沒報完，正在等",volume:.12,notes:[[1100,0,.06],[880,.12,.1]]},partway:{name:"停止，這一側還有牙沒報",notes:[[740,0,.32]]},end:{name:"停止，這一側報完了",notes:[[990,0,.08],[660,.1,.12]]},side:{name:"這一側報滿了，等你確認",notes:[[990,0,.08],[990,.12,.08],[1320,.24,.16]]},rest:{name:"已暫停，說什麼都不記",notes:[[880,0,.1],[590,.13,.2]]},saved:{name:"已寫入",notes:[[660,0,.08],[830,.1,.08],[1100,.2,.16]]},lost:{name:"語音自己停了一下，正在接回",notes:[[440,0,.14]],always:!0},alarm:{name:"語音中斷，後面的數字沒有收到",notes:[0,.3,.6,1.1,1.4,1.7].map((n,t)=>[t%2?620:930,n,.24]),always:!0}},sS=.3,rS=n=>Math.max(...qu[n].notes.map(([,t,e])=>t+e));let Ni,Ud=0,ja=!1;try{ja=localStorage.getItem("perio.sound")==="off"}catch{}const Tp=()=>ja;function oS(n){ja=n;try{localStorage.setItem("perio.sound",n?"off":"on")}catch{}}function gr(){try{Ni??=new AudioContext,Ni.state!=="running"&&Ni.resume().catch(()=>{})}catch{}}function Le(n,t=1,e=!1){const{notes:i,always:s,volume:r=sS}=qu[n];if(ja&&!s&&!e||(gr(),!Ni))return!1;try{for(let a=0;a<t;a++){const o=Math.max(Ni.currentTime+.01,Ud);for(const[c,l,u]of i){const h=Ni.createOscillator(),f=Ni.createGain();h.frequency.value=c,f.gain.setValueAtTime(0,o+l),f.gain.linearRampToValueAtTime(r,o+l+.008),f.gain.setValueAtTime(r,o+l+u-.02),f.gain.linearRampToValueAtTime(0,o+l+u),h.connect(f).connect(Ni.destination),h.start(o+l),h.stop(o+l+u)}Ud=o+rS(n)+.07}return!0}catch{return!1}}const yi=()=>globalThis.speechSynthesis,aS=n=>n.lang.replace("_","-").toLowerCase(),lS=[/^(zh|cmn)-(hant-)?tw/,/^(zh|cmn)(?!-(hant-)?(hk|mo))/],wp=()=>!!yi()&&typeof globalThis.SpeechSynthesisUtterance=="function";function Ap(n){const t=yi().getVoices().filter(e=>!n||e.localService);for(const e of lS){const i=t.filter(s=>e.test(aS(s)));if(i.length)return i.find(s=>s.localService)??i[0]}return null}try{yi()?.getVoices()}catch{}let Xa=!1;try{Xa=localStorage.getItem("perio.voice")==="off"}catch{}const Nd=()=>Xa;function cS(n){Xa=n,n&&xi();try{localStorage.setItem("perio.voice",n?"off":"on")}catch{}}function Rp(n=!1){return Xa||!wp()?!1:yi().getVoices().length>0?!!Ap(n):!n}let Od=!1;function uS(){if(!(Od||!wp()))try{const n=new SpeechSynthesisUtterance(" ");n.volume=0,yi().speak(n),Od=!0}catch{}}let qs=null;function xi(){if(!qs)return;const{end:n}=qs;n(!1);try{yi().cancel()}catch{}}function Ta(n,{local:t=!1,start:e=3e3,perChar:i=450}={}){return xi(),Rp(t)?new Promise(s=>{let r;const a=c=>{qs?.end===a&&(clearTimeout(r),qs=null,s(c))},o=()=>{a(!1);try{yi().cancel()}catch{}};try{const c=new SpeechSynthesisUtterance(n),l=Ap(t);c.lang=l?.lang??"zh-TW",l&&(c.voice=l),c.rate=1.1,c.onstart=()=>{clearTimeout(r),r=setTimeout(o,2e3+n.length*i)},c.onend=()=>a(!0),c.onerror=()=>a(!1),qs={line:c,end:a},r=setTimeout(o,e),yi().resume?.(),yi().speak(c)}catch{qs={end:a},a(!1)}}):Promise.resolve(!1)}const Yu="[0-9零〇一二兩三四五六七八九十]",Cp="[\\s、,，。.；;！!？?]",Xl="(?<=^|"+Cp+"|"+Yu+"|[好嗯喔哦啊恩血膿顆颗來来回牙報报過过對对號号])",$l="[了喔哦啊吧囉啦呀]*(?=$|"+Cp+"|"+Yu+"{2})",hS=RegExp("(?<pause>(?<![不別别沒没有要])(?:暫停|暂停)(?:一下)?)|(?<go>(?:"+Xl+"|(?<=我們|我们|那|請|请))(?:繼續|继续)"+$l+")|(?<yes>"+Xl+"(?:確認|确认)(?:寫入|写入)?"+$l+")|(?<no>(?:"+Xl+"|(?<=確認|确认))取消"+$l+")","g"),dS={go:"continue",yes:"confirm",no:"cancel"};function eu(n,t=!1){let e="",i=0,s=!1;for(const{0:a,index:o,groups:c}of n.matchAll(hS)){const[l]=Object.entries(c).find(([,u])=>u!==void 0);if(s){if(l!=="go")continue;s=!1,i=o+a.length;continue}if(e+=n.slice(i,o)+" ",i=o+a.length,l==="pause")s=!0;else if(l!=="go"||t)return{text:nu(e),resting:s,order:dS[l],after:n.slice(i).trim(),during:""}}const r=n.slice(i);return{text:nu(s?e:e+r),resting:s,order:null,after:"",during:s?r.trim():""}}function Pp(n){const{order:t,after:e,text:i,resting:s}=eu(n,!0);return t?nu(i+" "+Pp(e)):s?n:i}const fS=n=>RegExp("(?:"+Yu+"\\s*){6}|下[一1]?[顆颗棵課科]").test(n),nu=n=>n.replace(/\s+/g," ").trim(),_i=n=>n===2?"兩":String(n),$a=n=>Array.from(String(n),t=>"零一二三四五六七八九"[t]).join(""),Ku=n=>n.replace(new RegExp("(?<![0-9])[1-4][1-8](?=\\s*(?:外側|內側|號|缺牙))","g"),$a).replace(/[「」]/g," "),Ys=n=>n.slice(0,3).map($a).join("、")+(n.length>3?"這幾顆":""),Zu=(n,t,e)=>Ge(n).findIndex(i=>i.faces.some(s=>s.t.tooth===t&&s.j===e)),pS=n=>$t(n.t,n.j).some(t=>t.pd!==null);function Fd(n){const t=n?.spans.at(-1);if(!t)return!1;if(Ia(n.s))return!0;const e=ie(n.s);return Zu(n.s,t.n,t.j)<e.leg&&!Ge(n.s)[e.leg].faces.some(pS)}const Dr=n=>JSON.stringify(n.s.teeth),kd="零一二三四五六七八九十",Bd=n=>n>10?"十"+kd[n-10]:n===null?"沒有":kd[n],zd=n=>n.flatMap(t=>$t(t.t,t.j)).filter(t=>t.bop).length;function Dp({s:n,spans:t}){const e=Ge(n);return[...new Set(t.map(i=>Zu(n,i.n,i.j)))].sort((i,s)=>i-s).map(i=>({...e[i],i,full:e[i].faces.filter(s=>$t(s.t,s.j).every(r=>r.pd!==null))}))}const Lp=n=>Dp(n).map(({i:t,full:e})=>t+":"+e.length).join(),Ip=(n,t)=>!!t&&!!n&&t.sides===Lp(n);function mS(n,t,e){const i={bleeding:0,values:0,graded:[],gone:[],back:[],implants:[]};for(const s of t.teeth){const r=Ie(n,s.tooth);if(s.is_missing!==r.is_missing&&i[s.is_missing?"gone":"back"].push(s.tooth),!s.is_missing){s.is_implant&&!r.is_implant&&i.implants.push(s.tooth),(s.mobility!==r.mobility||s.furcation!==r.furcation)&&i.graded.push(s.tooth);for(const a of[0,1])e.has(Zu(t,s.tooth,a))||$t(s,a).forEach((o,c)=>{const l=$t(r,a)[c];o.bop&&!l.bop&&i.bleeding++,(o.pd!==l.pd||o.al!==l.al)&&i.values++})}}return[i.gone.length&&"缺牙，"+Ys(i.gone),i.back.length&&"不再是缺牙，"+Ys(i.back),i.implants.length&&"植體 "+Ys(i.implants),i.graded.length&&"動搖度或根叉，"+Ys(i.graded),i.values&&"另外改了 "+_i(i.values)+" 點深度",i.bleeding&&"另外補了出血 "+_i(i.bleeding)+" 點"].filter(Boolean)}function gS(n,t){const{s:e,spans:i}=n,s=new Set([...t,...n.broken]),r=new Map;for(const a of n.maybeTooth)s.add(a.n+"-"+a.j);for(const{n:a,j:o,p:c}of i){const l=Ei(Ie(e,a),o);if(!wi(l,c))continue;const{pd:u,al:h}=l[c];r.set([a,o,c,u,h].join(),{key:a+"-"+o,words:$a(a)+Dn(o,c)+" PD "+Bd(u)+(h===null?"":"、AL "+Bd(h))})}return{vague:s,rare:r}}const _S=2;function ca(n,t,e,i=[],s=null){const{s:r}=t,a=Ip(t,s)?s:null,o=Dp(t),c=new Set(o.map(({i:x})=>x)),{vague:l,rare:u}=gS(t,i),h=o.reduce((x,R)=>x+zd(R.faces),0),f=[];if(a){const x=o.flatMap(({faces:R})=>R).filter(R=>{const E=$t(Ie(a.s,R.t.tooth),R.j);return $t(R.t,R.j).some((C,S)=>C.pd!==E[S].pd||C.al!==E[S].al||C.margin_mm!==E[S].margin_mm)});x.length&&f.push(Ys([...new Set(x.map(R=>R.t.tooth))])+"改過"),h!==a.bleeding&&f.push(h?"出血共 "+_i(h)+" 點":"沒有出血了")}else for(const{faces:x,full:R,name:E}of o){const C=x.filter(_=>!R.includes(_)&&!La(_.t,_.j)),S=zd(x);f.push((Ge(r).length>2?"":e)+E+" "+_i(R.length)+" 顆，"+(S?"出血 "+_i(S)+" 點":"沒有報出血")+(C.length?"，還有 "+_i(C.length)+" 顆沒報完":""))}f.push(...mS(a?.s??n,r,c));const d=[...u].filter(([x])=>!a?.rare.has(x)),g=[...l].filter(x=>!a?.vague.has(x)),v=new Set([...d.map(([,x])=>x.key),...g]),m=d.length<=_S?d:[],p=[...new Set([...v].filter(x=>!m.some(([,R])=>R.key===x)).map(x=>x.split("-")[0]))];v.size&&f.push(_i(v.size)+" 處要看，"+[...m.map(([,x])=>x.words),p.length&&Ys(p)].filter(Boolean).join("，"));const y=t.aside.length-(a?.aside??0);if(y>0&&f.push(_i(y)+" 句話沒有記"),a&&!f.length)return ca(n,t,e,i);f.length||f.push(Ku(t.log.slice(0,3).join("，")));const M=new Set([...a?.said??[],...m.map(([x])=>x)]);return{text:f.filter(Boolean).join("。")+"。",clear:!l.size&&!t.aside.length&&[...u.keys()].every(x=>M.has(x)),sides:Lp(t),s:r,bleeding:h,rare:u,vague:l,aside:t.aside.length,said:M}}const xS=n=>n.warn.some(t=>!/缺牙，請確認本組屬於/.test(t))||!!n.early.length;function vS(n){const t=ie(n);return t?(t.wait&&!t.gaps.length?"":"從"+$a(t.t.tooth))+he(t.j)+(t.wait&&!t.gaps.length?"報完了":""):"都量完了"}const ql=n=>{const t=new Set(n?.spans.map(e=>e.n+"-"+e.j)).size;return"要清掉這次"+(t?"報的 "+_i(t)+" 面":"還沒寫入的內容")+"嗎？再說一次取消就清掉，要留著請說繼續。"};const Up={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Np=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Np(s);i.appendChild(r)}),i},MS=(n,t={})=>{const i={...Up,...t};return Np(["svg",i,n])};const yS=(...n)=>{const t=new Set;for(const e of n)if(typeof e=="string")for(const i of e.split(/\s+/))i&&t.add(i);return[...t].join(" ")};const SS=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1};const bS=n=>{let t="",e=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){e=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=e?i.toUpperCase():i,e=!1}return t};const ES=n=>{const t=bS(n);return t.charAt(0).toUpperCase()+t.slice(1)};const TS=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Hd=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],Vd=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=ES(s),a=e[r];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const o=TS(n),c=SS(o)?{}:{"aria-hidden":"true"},l={...Up,"data-lucide":s,...c,...i,...o},u=Hd(o),h=Hd(i),f=yS("lucide",`lucide-${s}`,...u,...h);f&&Object.assign(l,{class:f});const d=MS(a,l);return n.parentNode?.replaceChild(d,n)};const wS=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const AS=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];const RS=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const CS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const PS=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];const DS=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const LS=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];const IS=[["path",{d:"M5 12h14"}]];const US=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const NS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const OS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const FS=[["path",{d:"M3 9h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const kS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Op=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document,inTemplates:s}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach(a=>Vd(a,{nameAttr:t,icons:n,attrs:e})),s&&Array.from(i.querySelectorAll("template")).forEach(o=>Op({icons:n,nameAttr:t,attrs:e,root:o.content,inTemplates:s})),t==="data-lucide"){const a=i.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>Vd(o,{nameAttr:"icon-name",icons:n,attrs:e})))}},Yl=new WeakMap;function Kl(n){if(Yl.has(n))return Yl.get(n);const t=n.attributes.position,e=n.attributes.normal,i=n.index,s=[],r=[],a=new Map,o=i?i.count:t.count,c=[new q,new q,new q],l=c.map(()=>new q),u=new q,h=new q;function f(g,v,m,p,y,M){const x=Math.round(m*1e3)*1e6+Math.round(g*30)*500+Math.round(v*30);a.has(x)||(a.set(x,!0),s.push(g,v,m),r.push(p,y,M))}for(let g=0;g<o;g+=3){for(let y=0;y<3;y++){const M=i?i.getX(g+y):g+y;c[y].fromBufferAttribute(t,M),l[y].fromBufferAttribute(e,M)}const v=Math.min(c[0].z,c[1].z,c[2].z),m=Math.max(c[0].z,c[1].z,c[2].z),p=.092;for(let y=Math.ceil(v/p)*p;y<m;y+=p)for(let M=0;M<3;M++){const x=c[M],R=(M+1)%3,E=c[R];if(x.z<=y==E.z<=y)continue;const C=(y-x.z)/(E.z-x.z);u.lerpVectors(x,E,C),h.lerpVectors(l[M],l[R],C),f(u.x,u.y,u.z,h.x,h.y,h.z)}}const d=new Qe;return d.setAttribute("position",new Ue(s,3)),d.setAttribute("normal",new Ue(r,3)),Yl.set(n,d),d}function Zl(n){return new ri({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{tint:{value:new se(n)},size:{value:2}},vertexShader:`uniform float size;varying float intensity;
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
  }`})}class BS extends Be{constructor(t,e,i=!1,s=!1,r=1e4){const a=new Qe;super(a,e),this.isMarchingCubes=!0;const o=this,c=new Float32Array(36),l=new Float32Array(36),u=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(y){this.resolution=y,this.isolation=80,this.size=y,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const M=r*3;this.positionArray=new Float32Array(M*3);const x=new ln(this.positionArray,3);x.setUsage(xo),a.setAttribute("position",x),this.normalArray=new Float32Array(M*3);const R=new ln(this.normalArray,3);if(R.setUsage(xo),a.setAttribute("normal",R),this.enableUvs){this.uvArray=new Float32Array(M*2);const E=new ln(this.uvArray,2);E.setUsage(xo),a.setAttribute("uv",E)}if(this.enableColors){this.colorArray=new Float32Array(M*3);const E=new ln(this.colorArray,3);E.setUsage(xo),a.setAttribute("color",E)}a.boundingSphere=new pr(new q,1)};function h(y,M,x){return y+(M-y)*x}function f(y,M,x,R,E,C,S,_,T,D){const U=(x-S)/(_-S),k=o.normal_cache;c[M+0]=R+U*o.delta,c[M+1]=E,c[M+2]=C,l[M+0]=h(k[y+0],k[y+3],U),l[M+1]=h(k[y+1],k[y+4],U),l[M+2]=h(k[y+2],k[y+5],U),u[M+0]=h(o.palette[T*3+0],o.palette[D*3+0],U),u[M+1]=h(o.palette[T*3+1],o.palette[D*3+1],U),u[M+2]=h(o.palette[T*3+2],o.palette[D*3+2],U)}function d(y,M,x,R,E,C,S,_,T,D){const U=(x-S)/(_-S),k=o.normal_cache;c[M+0]=R,c[M+1]=E+U*o.delta,c[M+2]=C;const W=y+o.yd*3;l[M+0]=h(k[y+0],k[W+0],U),l[M+1]=h(k[y+1],k[W+1],U),l[M+2]=h(k[y+2],k[W+2],U),u[M+0]=h(o.palette[T*3+0],o.palette[D*3+0],U),u[M+1]=h(o.palette[T*3+1],o.palette[D*3+1],U),u[M+2]=h(o.palette[T*3+2],o.palette[D*3+2],U)}function g(y,M,x,R,E,C,S,_,T,D){const U=(x-S)/(_-S),k=o.normal_cache;c[M+0]=R,c[M+1]=E,c[M+2]=C+U*o.delta;const W=y+o.zd*3;l[M+0]=h(k[y+0],k[W+0],U),l[M+1]=h(k[y+1],k[W+1],U),l[M+2]=h(k[y+2],k[W+2],U),u[M+0]=h(o.palette[T*3+0],o.palette[D*3+0],U),u[M+1]=h(o.palette[T*3+1],o.palette[D*3+1],U),u[M+2]=h(o.palette[T*3+2],o.palette[D*3+2],U)}function v(y){const M=y*3;o.normal_cache[M]===0&&(o.normal_cache[M+0]=o.field[y-1]-o.field[y+1],o.normal_cache[M+1]=o.field[y-o.yd]-o.field[y+o.yd],o.normal_cache[M+2]=o.field[y-o.zd]-o.field[y+o.zd])}function m(y,M,x,R,E){const C=R+1,S=R+o.yd,_=R+o.zd,T=C+o.yd,D=C+o.zd,U=R+o.yd+o.zd,k=C+o.yd+o.zd;let W=0;const F=o.field[R],O=o.field[C],H=o.field[S],B=o.field[T],Q=o.field[_],st=o.field[D],rt=o.field[U],gt=o.field[k];F<E&&(W|=1),O<E&&(W|=2),H<E&&(W|=8),B<E&&(W|=4),Q<E&&(W|=16),st<E&&(W|=32),rt<E&&(W|=128),gt<E&&(W|=64);const St=zS[W];if(St===0)return 0;const yt=o.delta,At=y+yt,tt=M+yt,K=x+yt;St&1&&(v(R),v(C),f(R*3,0,E,y,M,x,F,O,R,C)),St&2&&(v(C),v(T),d(C*3,3,E,At,M,x,O,B,C,T)),St&4&&(v(S),v(T),f(S*3,6,E,y,tt,x,H,B,S,T)),St&8&&(v(R),v(S),d(R*3,9,E,y,M,x,F,H,R,S)),St&16&&(v(_),v(D),f(_*3,12,E,y,M,K,Q,st,_,D)),St&32&&(v(D),v(k),d(D*3,15,E,At,M,K,st,gt,D,k)),St&64&&(v(U),v(k),f(U*3,18,E,y,tt,K,rt,gt,U,k)),St&128&&(v(_),v(U),d(_*3,21,E,y,M,K,Q,rt,_,U)),St&256&&(v(R),v(_),g(R*3,24,E,y,M,x,F,Q,R,_)),St&512&&(v(C),v(D),g(C*3,27,E,At,M,x,O,st,C,D)),St&1024&&(v(T),v(k),g(T*3,30,E,At,tt,x,B,gt,T,k)),St&2048&&(v(S),v(U),g(S*3,33,E,y,tt,x,H,rt,S,U)),W<<=4;let pt,dt,xt,Pt=0,Bt=0;for(;qo[W+Bt]!=-1;)pt=W+Bt,dt=pt+1,xt=pt+2,p(c,l,u,3*qo[pt],3*qo[dt],3*qo[xt]),Bt+=3,Pt++;return Pt}function p(y,M,x,R,E,C){const S=o.count*3;if(o.positionArray[S+0]=y[R],o.positionArray[S+1]=y[R+1],o.positionArray[S+2]=y[R+2],o.positionArray[S+3]=y[E],o.positionArray[S+4]=y[E+1],o.positionArray[S+5]=y[E+2],o.positionArray[S+6]=y[C],o.positionArray[S+7]=y[C+1],o.positionArray[S+8]=y[C+2],o.material.flatShading===!0){const _=(M[R+0]+M[E+0]+M[C+0])/3,T=(M[R+1]+M[E+1]+M[C+1])/3,D=(M[R+2]+M[E+2]+M[C+2])/3;o.normalArray[S+0]=_,o.normalArray[S+1]=T,o.normalArray[S+2]=D,o.normalArray[S+3]=_,o.normalArray[S+4]=T,o.normalArray[S+5]=D,o.normalArray[S+6]=_,o.normalArray[S+7]=T,o.normalArray[S+8]=D}else o.normalArray[S+0]=M[R+0],o.normalArray[S+1]=M[R+1],o.normalArray[S+2]=M[R+2],o.normalArray[S+3]=M[E+0],o.normalArray[S+4]=M[E+1],o.normalArray[S+5]=M[E+2],o.normalArray[S+6]=M[C+0],o.normalArray[S+7]=M[C+1],o.normalArray[S+8]=M[C+2];if(o.enableUvs){const _=o.count*2;o.uvArray[_+0]=y[R+0],o.uvArray[_+1]=y[R+2],o.uvArray[_+2]=y[E+0],o.uvArray[_+3]=y[E+2],o.uvArray[_+4]=y[C+0],o.uvArray[_+5]=y[C+2]}o.enableColors&&(o.colorArray[S+0]=x[R+0],o.colorArray[S+1]=x[R+1],o.colorArray[S+2]=x[R+2],o.colorArray[S+3]=x[E+0],o.colorArray[S+4]=x[E+1],o.colorArray[S+5]=x[E+2],o.colorArray[S+6]=x[C+0],o.colorArray[S+7]=x[C+1],o.colorArray[S+8]=x[C+2]),o.count+=3}this.addBall=function(y,M,x,R,E,C){const S=Math.sign(R);R=Math.abs(R);const _=C!=null;let T=new se(y,M,x);if(_)try{T=C instanceof se?C:Array.isArray(C)?new se(Math.min(Math.abs(C[0]),1),Math.min(Math.abs(C[1]),1),Math.min(Math.abs(C[2]),1)):new se(C)}catch{T=new se(y,M,x)}const D=this.size*Math.sqrt(R/E),U=x*this.size,k=M*this.size,W=y*this.size;let F=Math.floor(U-D);F<1&&(F=1);let O=Math.floor(U+D);O>this.size-1&&(O=this.size-1);let H=Math.floor(k-D);H<1&&(H=1);let B=Math.floor(k+D);B>this.size-1&&(B=this.size-1);let Q=Math.floor(W-D);Q<1&&(Q=1);let st=Math.floor(W+D);st>this.size-1&&(st=this.size-1);let rt,gt,St,yt,At,tt,K,pt,dt,xt,Pt;for(St=F;St<O;St++)for(At=this.size2*St,pt=St/this.size-x,dt=pt*pt,gt=H;gt<B;gt++)for(yt=At+this.size*gt,K=gt/this.size-M,xt=K*K,rt=Q;rt<st;rt++)if(tt=rt/this.size-y,Pt=R/(1e-6+tt*tt+xt+dt)-E,Pt>0){this.field[yt+rt]+=Pt*S;const Bt=Math.sqrt((rt-W)*(rt-W)+(gt-k)*(gt-k)+(St-U)*(St-U))/D,N=1-Bt*Bt*Bt*(Bt*(Bt*6-15)+10);this.palette[(yt+rt)*3+0]+=T.r*N,this.palette[(yt+rt)*3+1]+=T.g*N,this.palette[(yt+rt)*3+2]+=T.b*N}},this.addPlaneX=function(y,M){const x=this.size,R=this.yd,E=this.zd,C=this.field;let S,_,T,D,U,k,W,F=x*Math.sqrt(y/M);for(F>x&&(F=x),S=0;S<F;S++)if(k=S/x,D=k*k,U=y/(1e-4+D)-M,U>0)for(_=0;_<x;_++)for(W=S+_*R,T=0;T<x;T++)C[E*T+W]+=U},this.addPlaneY=function(y,M){const x=this.size,R=this.yd,E=this.zd,C=this.field;let S,_,T,D,U,k,W,F,O=x*Math.sqrt(y/M);for(O>x&&(O=x),_=0;_<O;_++)if(k=_/x,D=k*k,U=y/(1e-4+D)-M,U>0)for(W=_*R,S=0;S<x;S++)for(F=W+S,T=0;T<x;T++)C[E*T+F]+=U},this.addPlaneZ=function(y,M){const x=this.size,R=this.yd,E=this.zd,C=this.field;let S,_,T,D,U,k,W,F,O=x*Math.sqrt(y/M);for(O>x&&(O=x),T=0;T<O;T++)if(k=T/x,D=k*k,U=y/(1e-4+D)-M,U>0)for(W=E*T,_=0;_<x;_++)for(F=W+_*R,S=0;S<x;S++)C[F+S]+=U},this.setCell=function(y,M,x,R){const E=this.size2*x+this.size*M+y;this.field[E]=R},this.getCell=function(y,M,x){const R=this.size2*x+this.size*M+y;return this.field[R]},this.blur=function(y=1){const M=this.field,x=M.slice(),R=this.size,E=this.size2;for(let C=0;C<R;C++)for(let S=0;S<R;S++)for(let _=0;_<R;_++){const T=E*_+R*S+C;let D=x[T],U=1;for(let k=-1;k<=1;k+=2){const W=k+C;if(!(W<0||W>=R))for(let F=-1;F<=1;F+=2){const O=F+S;if(!(O<0||O>=R))for(let H=-1;H<=1;H+=2){const B=H+_;if(B<0||B>=R)continue;const Q=E*B+R*O+W,st=x[Q];U++,D+=y*(st-D)/U}}}M[T]=D}},this.reset=function(){for(let y=0;y<this.size3;y++)this.normal_cache[y*3]=0,this.field[y]=0,this.palette[y*3]=this.palette[y*3+1]=this.palette[y*3+2]=0},this.update=function(){this.count=0;const y=this.size-2;for(let M=1;M<y;M++){const x=this.size2*M,R=(M-this.halfsize)/this.halfsize;for(let E=1;E<y;E++){const C=x+this.size*E,S=(E-this.halfsize)/this.halfsize;for(let _=1;_<y;_++){const T=(_-this.halfsize)/this.halfsize,D=C+_;m(T,S,R,D,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}}const zS=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),qo=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),wa=n=>Math.max(0,Math.min(1,n));function Yo(n){return n=wa(n),n*n*(3-2*n)}function HS(n,t,e=.045){const i=wa(.5+.5*(t-n)/e);return n*i+t*(1-i)-e*i*(1-i)}const Jl=new Map;let ts;function Ql(n,t,e,i){const s=n+":"+t;if(Jl.has(s))return Jl.get(s);const r=48;ts??=new BS(r,new to,!1,!1,26e3),ts.reset(),ts.isolation=0;const a=n>=5,o=n===3&&t,c=[1,.79,.51][n-5],l=(t?[1.37,1.39,1.77,1.34,1.38,1.43,1.34,1.12]:[1.23,1.33,1.56,1.42,1.43,1.39,1.32,1.09])[n],u=e*(a?.81:t?.74:.63),h=i*(a?.8:.86),f=a?t?[[l*.98,-.347*c,.285*c,.156,.206,.1,-.035],[l*.88,.312*c,.215*c,.15,.164,-.028,.014],[l,.014,-.45*c,.229,.184,.045,.145]]:[[l,-.337*c,0,.181,.364,.119,.03],[l*.93,.31*c,0,.184,.303,.038,-.025]]:o?[[l,0,.242,.188,.18,.063,-.034],[l*.92,0,-.22,.173,.165,.053,.018]]:[[l,.048,n===2?.095:-.028,u,h,n===1?.123:.068,n===1?-.052:.018]],d=o?.57:n===5?.245:n===6?.32:.45,g=.8,v=1.26,m=-.87;for(let y=0;y<r;y++){const M=-(y*2/r-1)*v-m,x=Math.max(0,M/l),R=.93-.16*Yo(x/d),E=Yo((x-d+.26)/.43),C=f.map(([S,_,T,D,U,k,W])=>{const F=wa(M/S),O=Yo((F-.62)/.38),H=f.length>1?Yo((F-d+.32)/.95)**.55:F,B=(1-.31*F-.36*F*F)*Math.sqrt(wa((1-F)/.11));return[_*H+k*O,T*H+W*O,D,U,B,S]});for(let S=0;S<r;S++)for(let _=0;_<r;_++){const T=(_*2/r-1)*g,D=(S*2/r-1)*g;let U=10;for(const[k,W,F,O,H,B]of C){const Q=(T-k)/F,st=(D-W)/O,rt=a||n===3?.13*Math.exp(-st*st*9):0,gt=Math.sqrt(Q*Q*(1+rt)+st*st);U=HS(U,Math.max((gt-H)*Math.min(F,O),M-B))}f.length>1&&E<1&&(U=(Math.hypot(T/u,D/h)-R)*u*(1-E)+U*E),ts.field[_+r*(S+r*y)]=-Math.max(U,-M+.085)}}ts.update();const p=new Qe;for(const y of["position","normal"])p.setAttribute(y,new ln(ts.geometry.attributes[y].array.slice(0,ts.count*3),3));return p.scale(g,g,v),p.translate(0,0,m),Jl.set(s,p),p}function VS(n,t){let e;try{e=new Qf({antialias:!0,alpha:!0})}catch{return{unavailable:!0,reset(){},zoom(){},update(){}}}e.setPixelRatio(Math.min(2,devicePixelRatio)),n.append(e.domElement);const i=new qc,s=new eo(-5,5,5,-5,.1,100),r=new ep(s,e.domElement);r.enablePan=!1,r.minZoom=.7,r.maxZoom=2.4,s.position.set(0,-3,20),r.update(),r.saveState();const a=new Xs;i.add(a,new Kc(16775935,13404313,1.7));for(let[F,O,H,B]of[[-4,6,8,2.1],[5,-4,4,.65]]){let Q=new Zc(16777215,B);Q.position.set(F,O,H),i.add(Q)}const o=[[.47,2.54],[1.33,2.33],[2,1.87],[2.43,1.14],[2.68,.33],[2.84,-.62],[2.92,-1.72],[2.94,-2.78]],c=(F,O,H=0)=>new q(F,O,H),l=new $0([...o.map(([F,O])=>c(-F,O)).reverse(),...o.map(([F,O])=>c(F,O))]);function u(F,O,H,B){let Q=[],st=[],rt=[];for(let yt=0;yt<=F;yt++)for(let At=0;At<O;At++){let[tt,K,pt,dt]=H(yt/F,At*2*Math.PI/O);Q.push(tt,K,pt),rt.push(dt,dt,dt);let xt=yt*O+At,Pt=yt*O+(At+1)%O;yt&&st.push(xt-O,Pt-O,xt,Pt-O,Pt,xt)}let gt=new Qe;gt.setAttribute("position",new Ue(Q,3)),gt.setAttribute("color",new Ue(rt,3)),gt.setIndex(st),gt.computeVertexNormals();let St=new Be(gt,new tr({color:B,vertexColors:!0,side:nn,roughness:.38}));return a.add(St),St}const h=u(340,80,(F,O)=>{let H=Math.max(0,Math.min(1,(F-.04)/.92)),B=l.getPoint(H),Q=l.getTangent(H),st=(F-.04-.92*H)*23;B.addScaledVector(Q,st);let rt=(.62+.23*Math.abs(H*2-1)+.035*Math.cos(H*30*Math.PI))*Math.sqrt(Math.max(0,1-(st/.92)**2)),gt=rt*Math.cos(O);return[B.x-Q.y*gt,B.y+Q.x*gt,rt*Math.sin(O)*.78-.53,.88-.38*Math.max(0,Math.sin(O))**8]},15700123);function f(F,O,H,B,Q,st,rt){const gt=F.geometry.attributes.position,St=[];function yt(K,pt){let dt=K*H+pt%H;St.push(gt.getX(dt),gt.getY(dt),gt.getZ(dt))}for(let K of B)for(let pt=0;pt<H;pt++)yt(K,pt),yt(K,pt+1);for(let K=0;K<H;K+=Q)for(let pt=0;pt<O;pt++)yt(pt,K),yt(pt+1,K);const At=new Qe;At.setAttribute("position",new Ue(St,3));const tt=new W0(At,new Wf({color:st,transparent:!0,opacity:rt,depthWrite:!1,depthTest:!1}));return F.add(tt),tt}const d=f(h,340,80,Array.from({length:35},(F,O)=>O*10),8,6597053,.26),g=new za(.073,12,8),v=new Ou(.085,.118,24);function m(F,O,H,B,Q,st){const rt=new Be(O,new to({color:H,transparent:!0,depthWrite:!1,depthTest:!1,side:nn}));return rt.position.set(B,Q,st),rt.renderOrder=5,F.add(rt),rt}const p=new Be(h.geometry,new tr({color:15193773,transparent:!0,opacity:.52,depthWrite:!1,side:nn}));p.position.z=-.94,p.scale.set(.99,.99,1.25),a.add(p);const M=new ri({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}",side:nn}),x=Zl(12381951),R=Zl(8505085),E=Zl(5767130),C=new to({visible:!1}),S=[x,R,E];let _=1;const T=new tr({color:16770488,roughness:.6,side:nn});let D="";const U=[];for(let F of[-1,1])o.forEach(([O,H],B)=>{let Q=B>=5,st=B<3,rt=[.47,.41,.45,.42,.43,.57,.54,.5][B],gt=[.33,.32,.4,.49,.5,.59,.57,.52][B];const St=Bt=>Math.sign(Bt)*Math.abs(Bt)**(st?.74:.62);let yt=u(68,96,(Bt,N)=>{let ee=Bt>.55,Ht=ee?Math.cos((Bt-.55)/.45*Math.PI/2):.66+.34*Math.sin(Bt/.55*Math.PI/2),zt=Ht*St(Math.cos(N)),Lt=Ht*St(Math.sin(N)),ne=(vt,Tt,L)=>Math.exp(-((zt-vt)**2+(Lt-Tt)**2)/L),V=0;if(st)V=.22*ne(0,.22,B===2?.34:.5)+.08*ne(.55,.3,.22)+.08*ne(-.55,.3,.22);else for(let vt of[-1,1])V+=Q?.18*ne(.46,vt*.47,.16)+.21*ne(-.46,vt*.47,.16):.23*ne(0,vt*.48,.23);let ht=ee?.57+.16*Math.sqrt(1-Ht*Ht)+V-.07*ne(0,0,.2):-.28+.85*Bt/.55;return[zt*rt,Lt*gt,ht,ee?.78+V*1.1-.17*ne(0,0,.12):.36+.44*Bt/.55]},16775658);yt.position.set(F*O,H,0);let At=l.getTangent((7.5+F*(B+.5))/15);yt.rotation.z=Math.atan2(At.y,At.x);let tt=document.createElement("button");tt.className="number",n.append(tt);let K=f(yt,68,96,[0,22,38,48,55,61],8,10280685,.52),pt=Array.from({length:6},(Bt,N)=>{let ee=N<3?0:1,Ht=F*(ee?1:-1)*(1-N%3)*rt*.62,zt=(ee?-1:1)*gt*.83;return[m(yt,g,16777215,Ht,zt,.42),m(yt,v,16733289,Ht,zt,.42)]}),dt=document.createElement("span");dt.className="badge",n.append(dt);const xt=new Be(new Qe,T);yt.add(xt);const Pt={roots:xt,w:rt,h:gt,solid:yt.material,lines:K,marks:pt,badge:dt,mesh:yt,label:tt,side:F,i:B,pos:c(F*O-At.y*(gt+.57),H+At.x*(gt+.57),.4)};tt.onclick=()=>t(Pt.n),U.push(Pt)});function k(){if(!(!n.clientWidth||!n.clientHeight)){for(const F of S)F.uniforms.size.value=e.getPixelRatio()*Math.min(3.6,Math.max(1.55,_*s.zoom*.042));s.updateMatrixWorld(),e.render(i,s);for(let{label:F,pos:O,mesh:H,badge:B,marks:Q}of U){if(!B.hidden){let rt=H.position.clone().applyMatrix4(a.matrixWorld).project(s);B.style.left=(rt.x+1)*50+"%",B.style.top=(1-rt.y)*50+"%"}for(let[,rt]of Q)rt.visible&&rt.quaternion.copy(H.getWorldQuaternion(new ji).invert().multiply(s.quaternion));let st=O.clone().applyMatrix4(a.matrixWorld).project(s);F.style.left=(st.x+1)*50+"%",F.style.top=(1-st.y)*50+"%"}}}new ResizeObserver(()=>{if(!n.clientWidth||!n.clientHeight)return;let F=n.clientWidth,O=n.clientHeight,H=Math.max(10/F,8.65/O)/2;Object.assign(s,{left:-F*H,right:F*H,top:O*H,bottom:-O*H}),s.updateProjectionMatrix(),_=1/(2*H),e.setSize(F,O),k()}).observe(n),r.addEventListener("change",k);let W;return e.domElement.onpointerdown=F=>W=[F.clientX,F.clientY],e.domElement.onclick=F=>{if(!W||Math.hypot(F.clientX-W[0],F.clientY-W[1])>5)return;let O=new Q0,H=n.getBoundingClientRect();O.setFromCamera({x:2*(F.clientX-H.left)/H.width-1,y:1-2*(F.clientY-H.top)/H.height},s);let B=O.intersectObjects(U.flatMap(Q=>[Q.mesh,...Q.roots.visible?[Q.roots]:[]]),!1)[0];B&&t(U.find(Q=>Q.mesh===B.object||Q.roots===B.object).n)},{toothShape(F){const O=U.find(H=>H.i===F%10-1);return{crown:O.mesh.geometry,root:Ql(O.i,F<30,O.w,O.h),w:O.w,h:O.h}},profiles(F){const O=U.find(tt=>tt.i===F%10-1&&tt.side===([1,4].includes(Math.floor(F/10))?-1:1));if(!O)return;const H=F<30,B=new qc,Q=n.clientWidth||480,st=n.clientHeight||410,rt=new eo(-2.15,2.15,1.48,-1.48,.1,25);rt.position.set(0,0,10),B.add(new Kc(16775922,11836301,1.72));const gt=new Zc(16777215,2.5);gt.position.set(-3,5,4),B.add(gt);const St=O.solid.clone();St.color.set(16775661),St.visible=!0,St.vertexColors=!1;for(const tt of[-1,1]){const K=new Be(O.mesh.geometry,St),pt=new Be(Ql(O.i,H,O.w,O.h),T);K.add(pt),pt.scale.x=O.side,K.rotation.order="XYZ",K.rotation.x=H?Math.PI/2:-Math.PI/2,K.rotation.z=tt===-1?H?.17:Math.PI+.17:Math.PI/2+.06,K.position.set(tt*1.02,H?-.37:.37,0),B.add(K)}const yt=document.createElement("canvas");yt.width=640,yt.height=440;const At=yt.getContext("2d");return e.setSize(640/e.getPixelRatio(),440/e.getPixelRatio(),!1),e.render(B,rt),At.drawImage(e.domElement,0,0),e.setSize(Q,st),St.dispose(),k(),yt},reset:()=>{r.reset(),k()},zoom:F=>{s.zoom=va.clamp(s.zoom*F,.7,2.4),s.updateProjectionMatrix(),k()},update(F,O,H,B,Q,st){const rt=B==="wire",gt=B==="radio",St=B==="layers",yt=B==="dots",At=gt||St||yt,tt=B!=="solid"&&(!St||st.findings);D!==B&&(s.position.set(yt?5:0,yt?-12:At?-15:-3,yt?17:At?13:20),s.zoom=1,s.updateProjectionMatrix(),r.update(),r.saveState(),D=B),h.material.visible=B==="solid"||St&&st.gums,h.material.transparent=St,h.material.opacity=St?.55:1,h.material.depthWrite=!St,d.visible=rt,p.visible=St&&st.bone,a.scale.y=F>2?-1:1;for(let K of U){let{mesh:pt,label:dt,side:xt,i:Pt}=K,Bt=K.n=(F>2?xt<0?4:3:xt<0?1:2)*10+Pt+1,N=O[Math.floor(Bt/10)-1].teeth[Pt];pt.visible=!0,pt.material=yt?C:gt&&!N.is_missing?M:K.solid,K.solid.visible=!rt&&!N.is_missing&&(!St||st.crowns),K.roots.visible=At&&!N.is_missing&&(!St||st.roots),At&&(K.roots.material=yt?C:gt?M:T,K.roots.geometry=Ql(Pt,F<=2,K.w,K.h),K.roots.scale.x=xt),yt&&(K.cloud||(K.cloud=new Gh(Kl(pt.geometry),x),K.fibers=new Gh(Kl(K.roots.geometry),R),pt.add(K.cloud),K.roots.add(K.fibers)),K.cloud.material=Bt===H?E:x,K.fibers.material=Bt===H?E:R,K.fibers.geometry=Kl(K.roots.geometry)),K.cloud&&(K.cloud.visible=K.fibers.visible=yt&&!N.is_missing),K.lines.visible=rt,K.lines.material.color.set(N.is_missing?8820133:Bt===H?3211215:10610170),K.lines.material.opacity=N.is_missing?.18:Bt===H?.95:.55,K.badge.textContent=N.is_missing?"×":Wr(N).join(" "),K.badge.hidden=!tt||!K.badge.textContent;const ee=[...N.measurements.buccal,...N.measurements.lingual];K.marks.forEach(([Ht,zt],Lt)=>{let ne=ee[Lt],V=ne[Q];Ht.visible=tt&&!N.is_missing&&V!=null,Ht.material.color.set(V>=6?16744532:V>=4?16764763:3467207),zt.visible=tt&&!N.is_missing&&ne.bop===!0}),K.solid.color.set(Bt===H?2344117:N.measurements.buccal[0].pd!=null?12185314:16775658),dt.textContent=Bt,dt.className="number"+(H===Bt?" active":"")+(N.is_missing?" missing":"")}k()}}}Op({icons:{Box:RS,CircleHelp:CS,Download:DS,RotateCcw:OS,Plus:NS,Minus:IS,AudioLines:AS,Mic:LS,ArrowRight:wS,Undo2:kS,CornerDownLeft:PS,Play:US,Table2:FS}});const G=n=>document.getElementById(n),Ee=G("words"),He=G("modal"),yn=G("preview");let _e=Sp(),Zt=1,_r=[],Qt,qa=!1,jt;const Ti=()=>_e.length===1,oi=()=>Ti()?0:Zt-1,me=()=>_e[oi()],ki=["右上","左上","左下","右下"],cn=["外側","內側"],Ks=(n=oi())=>Ti()?"全口":ki[n],Ya=n=>Math.floor(n/10),Ka=(n,t)=>t.pd==null?"·":Ms(me())==="pd"?t.pd+(t.margin_mm===null?"":Ju(t)):t.pd+"/"+t.al,Ju=n=>n.cej==="hidden"?"看不到":n.margin_mm===null?"–":n.margin_mm>0?"退"+n.margin_mm:n.margin_mm<0?"蓋"+-n.margin_mm:"平";function Qu(n){if(wt&&!jt){const t=wt.spans.findLast(e=>e.n===n);if(t)return Jp(n,t.j)}Ze()&&(Zt=Math.floor(n/10),Tn(),iu(Ie(me(),n)))}const kn=VS(G("scene"),Qu);let Fp=[4,6];const GS=_m(G("clinical"),Qu,(n,t)=>{Fp=[n,t],Tn()}),WS=ey(G("pan"),Qu);kn.unavailable&&(G("views").querySelector('[data-view="radio"]').textContent="牙根圖");G("plus").onclick=()=>kn.zoom(1.2);G("minus").onclick=()=>kn.zoom(.83);G("reset").onclick=kn.reset;document.querySelectorAll(".wave").forEach(n=>n.innerHTML=[6,13,8,20,12,28,16,42,23,14,34,20,11,25,14,7].map((t,e)=>'<div style="height:'+t+"px;animation-delay:-"+e*.13+'s"></div>').join(""));let er="read";function Xi(n){const t=er!==n;er=n,document.body.dataset.mode=n;for(const e of G("modes").children)e.setAttribute("aria-pressed",e.dataset.mode===n);t&&(scrollTo(0,0),Tn())}for(const n of G("modes").children)n.onclick=()=>Xi(n.dataset.mode);function Ze(){if(jt||Ee.value.trim()){let n=G("pending");n||(n=document.createElement("div"),n.id="pending",n.className="warn",n.role="status",yn.prepend(n)),n.textContent=jt?"請先停止錄音。":"還有草稿，請先確認寫入或取消。",yn.scrollTop=0;let t=G("pendingHint");return t||(t=document.createElement("button"),t.id="pendingHint",document.body.append(t),t.onclick=()=>{Xi("read"),(jt?G("mic"):yn).scrollIntoView({block:"center"}),t.remove()}),t.textContent=jt?"錄音中 · 回到麥克風":"草稿尚未確認 · 前往核對",clearTimeout(Zd),Zd=setTimeout(()=>t.remove(),4500),!1}return!0}function po(n){_r.push({q:Zt,s:me()}),_e[oi()]=n,Yn()}function Yn(){eh(),qa=!1,G("restDone").textContent="",G("pendingHint")?.remove(),au(),gi(),clearTimeout(lu),xi(),jt?iy():rp(),wt=null,bi.clear(),mn.clear(),fs.clear(),Ee.value="",Qt=null,yn.replaceChildren(),Si(!1),Tn()}function cs(n){let t=structuredClone(me());n(t),He.close(),po(t)}function gn(n){He.innerHTML=n+'<button id="close">關閉</button>',G("close").onclick=()=>He.close(),He.showModal()}function iu(n){let t=n.tooth;const e=mu(n);if(gn("<h2>"+t+" 號牙 · "+ki[Ya(t)-1]+(n.is_implant?" · 植體":"")+"</h2>"+(n.is_missing?"已標記缺牙":'<div id="grades"></div><button class="solid" id="save">儲存分級</button>')+'<div class="row"><button id="missing">'+(n.is_missing?"恢復牙位":e?"標記缺牙，清掉這顆的資料":"標記缺牙")+"</button>"+(n.is_missing?"":'<button id="implant">'+(n.is_implant?"改回自然牙":"標成植體")+"</button>")+"</div>"+[0,1].filter(s=>La(n,s)).map(s=>'<button data-unskip="'+s+'">'+cn[s]+"已留白，改回要報</button>").join("")),!n.is_missing){let s=document.createElement("table");s.style.minWidth="0",s.innerHTML="<tr><th>位點</th><th>PD</th><th>"+(n.is_implant&&n.report==="pair"?"第二個數字":"AL")+"</th><th>BOP</th></tr>"+[0,1].map(a=>$t(n,a).map((o,c)=>"<tr><td>"+cn[a]+Je[a?2-c:c]+"</td><td>"+(o.pd??"–")+(o.margin_mm===null&&!o.cej?"":" "+Ju(o))+"</td><td>"+((n.is_implant?o.al:Gi(n,o))??"–")+"</td><td>"+(o.bop==null?"–":o.bop?"出血":"未出血")+(o.pus?"、溢膿":"")+"</td></tr>").join("")).join(""),He.querySelector("h2").after(s);const r=kn.profiles?.(t);if(r){let a=document.createElement("section");a.className="profile",a.innerHTML="<b>"+t+" · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>",a.lastChild.before(r),s.before(a)}}if(G("missing").onclick=()=>cs(s=>pa(s,t,!n.is_missing)),He.querySelectorAll("[data-unskip]").forEach(s=>s.onclick=()=>cs(r=>jr(Ie(r,t),+s.dataset.unskip,!1))),n.is_missing)return;G("implant").onclick=()=>cs(s=>{const r=Ie(s,t);r.is_implant=!n.is_implant,r.is_implant&&or(r,"furcation",null)});const i=Hy(G("grades"),n);G("save").onclick=()=>{const s=i();cs(r=>{for(const[a,o]of Object.entries(s))or(Ie(r,t),a,o)})}}function jS(n,t,e,i){let s=Ie(me(),n),r=$t(s,t)[e];if(i)return cs(h=>$t(Ie(h,n),t)[e].bop=r.bop?null:!0);const a=s.report==="pd",o=(h,f)=>f+' <input type="number" required min="0" max="19" id="'+h+'" value="'+(r[h]??"")+'">',c=(h,f)=>'<option value="'+h+'"'+(String(r.cej??r.margin_mm??"")===String(h)?" selected":"")+">"+f+"</option>",l=Array.from({length:15},(h,f)=>f+1);gn("<h2>"+n+" "+cn[t]+Je[t?2-e:e]+'（mm）</h2><form><div class="row">'+o("pd","PD")+(a?'牙齦邊緣 <select id="edge">'+c("","沒量")+c(0,"和 CEJ 齊平")+l.map(h=>c(h,"退縮 "+h)).join("")+l.map(h=>c(-h,"蓋過 "+h)).join("")+c("hidden","看不到 CEJ")+"</select>":o("al",s.is_implant?"第二個數字":"AL"))+'</div><label><input type="checkbox" id="pus"'+(r.pus?" checked":"")+'/> 溢膿</label><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>');let u="";G("pd").focus(),He.querySelector("form").onsubmit=h=>{h.preventDefault();const f={pd:+G("pd").value,al:a?null:+G("al").value},d=a?G("edge").value:"",g=d===""||d==="hidden"?null:+d,v=d==="hidden"?"hidden":null,m=[f.pd,f.al,d].join();if(g!==null&&f.pd+g<0){G("second").textContent="算出來 AL 會小於 0，有一個量錯了，請重量。";return}const p={...s,measurements:structuredClone(s.measurements)};Object.assign($t(p,t)[e],f,{margin_mm:g,cej:v});const y=wi(Ei(p,t),e);if(y&&u!==m){u=m,G("second").textContent=y+"，數值少見。確定的話再按一次就會記錄。";return}const M=G("pus").checked||(r.pus===null?null:!1);cs(x=>{const R=Ie(x,n);nf(x,R,t,e,f),Object.assign($t(R,t)[e],{margin_mm:g,cej:v,pus:M})})}}let wt=null,xr=null,nr=!1,on="pano",ua="pd";const Gd=()=>Object.fromEntries(Array.from(G("layers").querySelectorAll("input"),n=>[n.id,n.checked]));G("layers").onchange=()=>Tn();for(const n of G("views").children)n.onclick=()=>{on===n.dataset.view&&kn.reset(),on=n.dataset.view;const t=on==="pano"||!!kn.unavailable;if(G("stage").classList.toggle("expanded",t),G("pan").hidden=!t,location.protocol!=="file:")try{er==="show"&&history.replaceState(null,"","#"+on)}catch{}for(const e of G("views").children)e.setAttribute("aria-pressed",e===n);G("stage").classList.toggle("xray",on==="wire"||on==="radio"||on==="dots"),G("scale").hidden=on==="solid",G("layers").hidden=on!=="layers",G("sketch").hidden=on!=="layers"&&on!=="radio"&&on!=="dots",document.querySelector(".legend").hidden=on!=="solid",Tn()};G("metric").onchange=n=>{ua=n.target.value,Tn()};function th(){G("present").hidden=!!jt||!!Ee.value.trim()||!_e.some(n=>Sn(n).some(t=>Bn(t).some(e=>Gi(t,e)!==null)))}G("present").onclick=()=>{Ze()&&np(_e,kn)};function Tn(){Re.sync(),th();const n=_e.slice();wt&&(n[oi()]=wt.s);const t=af(n),e=t[Zt-1],i=Ms(n[0])==="pd";let s=n[oi()],r=ie(s),a=r?.t.tooth,o=n.reduce((S,_)=>S+Sn(_).length*6,0),c=n.reduce((S,_)=>S+_.h.length,0);G("progress").innerHTML=(wt?"含草稿 <b>":"全口進度 <b>")+c+" / "+o+' 位點</b><div class="track"><div style="width:'+(o?c/o*100:0)+'%"></div></div>',G("quadrants").innerHTML=ki.map((S,_)=>'<button class="'+(Zt===_+1?"chosen":"")+'">'+S+" Q"+(_+1)+"</button>").join(""),Array.from(G("quadrants").children).forEach((S,_)=>S.onclick=()=>{Ze()&&(Zt=xr=_+1,Yn(),Tn())}),G("arch").textContent=Zt<3?"上顎":"下顎";const[l,u]=ua==="pd"?Fp:[4,6];G("range1").textContent="0–"+(l-1),G("range2").textContent=l===u-1?l:l+"–"+(u-1),G("range3").textContent="≥"+u;const h=wt?.spans.at(-1),f=h&&(!r||r.j===h.j)?h:!r&&ai==="sample"&&!e.teeth[5].is_missing?{n:Zt*10+6,j:0}:null;er==="check"&&GS(e,f?.n??a??e.h.at(-1)?.n??Zt*10+1,f?.j??r?.j??e.h.at(-1)?.j??0,r,!!wt),er==="show"&&(on==="pano"||kn.unavailable?WS(t,Zt,r,f,ua,on,Gd(),kn.unavailable,l,u):kn.update(Zt,t,a,on,ua,Gd()));const d=r?.gaps??[];if(G("target").innerHTML=r?"<strong>"+a+"</strong><div><b>"+(wt&&!r.wait?"下一點 · ":"")+ki[Ya(a)-1]+" · "+cn[r.j]+" · "+(d.length?"還有 "+d.length+" 面沒報":r.wait?"等待繞回":Je[r.j?2-r.p:r.p])+"</b><br><small>"+(d.length?[...new Set(d.map(S=>S.t.tooth+" "+cn[S.j]))].join("、")+"。說「跳到 "+d[0].t.tooth+"」回去報":r.wait?"說「繞回」切換至"+Ge(s)[r.leg+1].name:Gs(s)===0?"可先宣告缺牙，或直接報數":r.order.map(S=>Je[r.j?2-S:S]).join(" → ")+(i?"　只報 PD":"　PD / AL")+" · 每面說完接「下一顆」")+"</small></div>"+Wd()+'<div class="sp"></div><button id="info">'+(Gs(s)?"牙位詳情":"設定缺牙")+"</button>":"<b>"+(Ti()?"全口":"本象限")+"已完成 · 可補註"+(Ti()?"":"或切換象限")+"</b>"+Wd(),G("way").textContent="報法："+Uy(n),G("way").disabled=!!jt,wt&&er==="show"&&wt.spans.length){const S=document.querySelector("#magnify .readings b");S&&S.prepend("草稿 · ")}r&&(G("info").onclick=()=>{if(!Ze())return;if(Gs(s))return iu(Ie(me(),a));gn("<h2>設定缺牙 · "+ki[Zt-1]+'</h2>選取缺牙牙位<div class="opts">'+nc(e).map(_=>'<button data-tooth="'+_.tooth+'" class="'+(_.is_missing?"solid":"")+'">'+_.tooth+"</button>").join("")+'</div><button id="save">套用</button>');let S=[...He.querySelectorAll(".opts button")];S.forEach(_=>_.onclick=()=>_.classList.toggle("solid")),G("save").onclick=()=>cs(_=>S.forEach(T=>{const D=+T.dataset.tooth,U=T.classList.contains("solid");U!==Ie(_,D).is_missing&&pa(_,D,U)}))}),G("undo").disabled=G("undoChart").disabled=!_r.length||!!jt||!!Ee.value.trim(),G("back").disabled=!s.h.length,da(),G("wrap").disabled=!dr(s),G("qname").textContent=ki[Zt-1]+" Q"+Zt;const g=S=>nc(e).map(S).join("");let v='<tr><th colspan="2">牙位 FDI</th>'+g(S=>'<th colspan="3" class="'+(S.tooth===a?"current":"")+'" data-i="'+S.tooth%10+'">'+S.tooth+(S.is_missing?" 缺牙":S.is_implant?" 植體":"")+"</th>")+"</tr>";const m=["pd",...i?["margin_mm"]:[],"al","bop"];e.teeth.some(S=>Bn(S).some(_=>_.pus!==null))&&m.push("pus");const p={margin_mm:"邊緣",pus:"溢膿"},y=(S,_,T,D)=>{const U=$t(S,_)[T];if(D==="margin_mm")return U.pd===null?"–":Ju(U);if(D==="bop"||D==="pus")return U[D]?"●":U[D]===!1?"−":"○";if(D==="al"&&S.is_implant&&!i){const k=$t(Ie(s,S.tooth),_)[T].al;return k===null?"–":"("+k+")"}return U[D]??"–"};for(let S of[0,1]){v+='<tr><th rowspan="'+(m.length+1)+'">'+cn[S]+"</th><th>位點</th>"+g(()=>Vi(Zt,S).map(_=>"<th>"+Je[S?2-_:_]+"</th>").join(""))+"</tr>";for(let _ of m)v+="<tr><th>"+(p[_]??_.toUpperCase())+"</th>"+g(T=>T.is_missing?'<td colspan="3">×</td>':Vi(Zt,S).map(D=>{const U=$t(T,S)[D],k=_==="pd"||_==="al"?wi($t(T,S),D):"";return'<td class="'+(r&&!r.wait&&T.tooth===a&&S===r.j&&D===r.p?"cursor":"")+'"><button class="'+((_==="bop"||_==="pus")&&U[_]?"red":U[_]!=null?"filled":"")+(k?' odd" title="請再確認：'+k:_==="al"&&T.is_implant&&!i?'" title="植體的第二個數字，不是 AL':"")+'" data-edit="'+[T.tooth,S,D,+(_==="bop")].join()+'">'+y(T,S,D,_)+"</button></td>"}).join(""))+"</tr>"}for(let S of tn)v+='<tr><th colspan="2">'+By(e,S)+"</th>"+g(_=>'<td colspan="3"><button data-i="'+_.tooth%10+'"'+zy(_,S)+"</button></td>")+"</tr>";const M=G("grid"),x=M.scrollLeft;M.innerHTML="<table>"+v+"</table>";const R=M.querySelector("td.cursor");if(R&&(wt||!x||M.dataset.q!==String(Zt))){const S=R.getBoundingClientRect().left-M.getBoundingClientRect().left+M.scrollLeft;M.scrollLeft=S-M.clientWidth/2}else M.scrollLeft=x;M.dataset.q=String(Zt),G("grid").querySelectorAll("[data-i]").forEach(S=>S.onclick=()=>Ze()&&iu(Ie(me(),Zt*10+ +S.dataset.i))),G("grid").querySelectorAll("[data-edit]").forEach(S=>S.onclick=()=>Ze()&&jS(...S.dataset.edit.split(",").map(Number))),G("qname").textContent+=wt?" · 未寫入":s.unchecked?" · 未核對":"",Ca();const E=i?"三二三":"三四 三四 五六";let C={0:[Zt+"4、"+Zt+"8缺牙",E,"下一顆"],1:[E,"下一顆",i?"退縮一二一":"遠心出血","重來"],3:[Zt+"7動搖度二",Zt+"6根叉一"]};C=C[Gs(s)===2?1:Gs(s)],G("quick").innerHTML=C.map(S=>"<button>"+S+"</button>").join("");for(let S of G("quick").children)S.onclick=()=>{jt||an(Ee.value+" "+S.textContent)}}function Wd(){const n=wt?.spans.at(-1);if(!n)return"";const{n:t,j:e,p:i}=n,s=Ie(wt.s,t),r=Ei(s,e),a=$t(s,e)[i],o=wt.maybeTooth.find(c=>c.n===t&&c.j===e&&c.p===i);return'<div class="got'+(wi(r,i)||o?" odd":"")+'"><small>剛收到 '+t+" "+cn[e]+Je[e?2-i:i]+"</small><b>"+Ka(s,a)+(a.bop?'<i class="red">●</i>':"")+"</b>"+(o?"<small>也可能是 "+o.tooth+" 號牙</small>":"")+"</div>"}function an(n){jt&&Ee.value===n.trim()||(Ee.value=n.trim(),ni())}function ni(){if(G("mic").setAttribute("aria-label",jt?"停止報數":"開始語音"),G("pendingHint")?.remove(),yn.replaceChildren(),Qt=null,wt=null,nr=!1,eh(),!Ee.value.trim()){jt||Si(!1),Tn();return}const n=(s,r="")=>{r&&r!=="aside"&&!/缺牙，請確認本組屬於|^本面尚差/.test(s)&&(nr=!0),yn.append(Object.assign(document.createElement("div"),{textContent:s,className:r}))};try{wt=Qt=vu(me(),Ee.value),jd(),n(Qt.log.join("　"));const s=Zn(me())===1?" 個數字":" 組";if(Qt.s.h.length>me().h.length){const r=ie(Qt.s);n("本批新增 "+(Qt.s.h.length-me().h.length)+" 點 · "+(r?r.wait?r.gaps.length?"還有 "+r.gaps.length+" 面沒報":cn[r.j]+"完成":"下一點 "+r.t.tooth+" "+cn[r.j]+Je[r.j?2-r.p:r.p]:(Ti()?"全口":"本象限")+"完成")),r&&!r.wait&&r.left<3&&n("本面尚差 "+r.left+s+"，請確認有無漏報。","warn")}Qt.warn.forEach(r=>n(r,"warn")),Qt.early.length&&n(Qt.early.join("、")+"還沒有深度就先記了，前面可能漏報，請核對。","warn");for(const{n:r,j:a,p:o}of Qt.spans){const c=Ie(Qt.s,r),l=Ei(c,a),u=$t(c,a)[o],h=wi(l,o);h&&n("請再確認 "+r+" "+cn[a]+Je[a?2-o:o]+" "+Ka(c,u)+"："+h+"。沒錯就直接寫入。","warn")}Zn(me())===2&&Qt.spans.some(({offset:r})=>/^1[0-9]/.test(Qt.marked.slice(r,r+2)))&&n("請核對分組，兩位數請用 10/11 或「十、十一」。","warn")}catch(s){wt=s.prefix||null,jd(),nr=!0,!jt&&wt?.asks.length?yn.append(eS(wt,r=>{fs.clear(),an(r)})):n(jt&&(wt?.tail?.length===1||wt?.asks.length&&!Zp())?"等待下一碼…":s.message,"warn")}if(qa&&n("這段草稿是上次留下的，還沒確認，請核對後再寫入。","warn"),wt&&!wt.asks.length)for(const{n:s,j:r,p:a,tooth:o,text:c}of wt.maybeTooth){if(n(s+" "+cn[r]+Je[r?2-a:a]+" 先記成深度，也可能是 "+o+" 號牙。沒錯就直接寫入。","warn"),jt)continue;const l=document.createElement("button");l.className="swap",l.textContent="改成 "+o+" 號牙",l.onclick=()=>{fs.clear(),an(c),Ja()},yn.append(l)}wt?.aside.length&&n("放旁邊沒有記錄："+wt.aside.map(s=>"「"+s+"」").join("、"),"aside");const t=wt?.log.filter(s=>/^跳到 \d/.test(s))??[];if(t.length&&Es[We.value].fewWords&&n("離線語音聽到「"+t.join("、")+"」，請核對牙號。","warn"),Ti()&&wt){const s=wt.spans.at(-1)?.n??ie(wt.s)?.t.tooth;s&&(Zt=Ya(s))}Tn(),!jt&&Qt&&bi.size&&n("語音曾修訂已完成的牙面，請先核對橘框。","warn"),!jt&&wt?.broken.length&&n("橘框旁有聽不懂的話，可能少了一組，請先核對。","warn"),!jt&&wt&&mn.size&&n("橘框內有一碼拖得較長，可能是重複的數字少聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。","warn");let e=document.createElement("div");if(e.className="row",yn.append(e),Qt?.log.length){let s=document.createElement("button");if(s.className="solid",s.textContent="確認寫入",s.disabled=!!jt,s.onclick=()=>nh(),e.append(s),dr(Qt.s)&&!jt){const r=document.createElement("button");r.textContent="接續繞回",r.onclick=()=>an(Ee.value+" 繞回 "),e.append(r)}}let i=document.createElement("button");i.textContent="取消",i.disabled=!!jt,i.onclick=Yn,e.append(i),yn.scrollTop=yn.scrollHeight}Ee.oninput=()=>{Re.from("typed"),ni()};Ee.onkeydown=n=>{n.key==="Enter"&&!n.isComposing&&ni()};G("send").onclick=ni;G("undo").onclick=G("undoChart").onclick=()=>{if(Ze()){let n=_r.pop();if(!n)return;Re.from("undo"),Zt=n.q,n.all?_e=n.all:_e[oi()]=n.s,Yn(),Tn()}};G("wrap").onclick=()=>{Ze()&&an("繞回")};G("back").onclick=()=>{Ze()&&an("上一顆")};G("sample").onclick=()=>{if(!Ze())return;if(!Sn(me()).length){gn("<h2>本象限全數缺牙</h2>請切換象限。");return}const n=me(),t=Zn(n)===1,e=t?"三二三":"三四 三四 五六",i=t?"四三四":"四五 三四 三三",s=ie(n);if(Re.from("example"),!Gs(n)&&!n.teeth.some(r=>r.is_missing))an(Zt+"4、"+Zt+"8缺牙 "+(Ti()?e:e+"出血"));else if(!s)an((Sn(n).at(-1)?.tooth??Zt+"7")+"動搖度二");else if(dr(n))an("繞回 "+i);else if(s.wait)an("跳到"+s.gaps[0].t.tooth+"號"+cn[s.gaps[0].j]);else{const r=Ge(n)[s.leg].faces,a=r.slice(r.findIndex(c=>c.t===s.t)).filter(c=>$t(c.t,c.j).every(l=>l.pd===null)).length,o=s.j?i:e;an([s.left<3?t?[...o].slice(-s.left).join(""):o.split(" ").slice(-s.left).join(" "):"",...Array(a).fill(o)].filter(Boolean).join(t?" ":" 下一顆 "))}};let Aa;function eh(){clearInterval(Aa),Aa=null}function nh(n=!1){if(jt||!Qt||Aa)return;if(!Qt.log.length)return Yn(),Ae("剛才沒有要記錄的內容");if(/其[餘余]未出血/.test(Qt.source)&&Hi()){const e=()=>{if(Hi())return Ae("出血會晚幾秒出現，"+Hi()+" 秒後自動寫入");eh(),nh(n)};return Aa=setInterval(e,250),e()}n&&Re.byKey(),kp(n)&&Bp(Ks()+"已寫入。")}function kp(n){const t=!!ie(me())&&!ie(Qt.s);return n&&(Qt.s.unchecked=!0),xr=null,po(Qt.s),Le("saved"),t}const su=()=>{const n=Va(_e,Zt);return n?"再按一下，從"+ki[n-1]+"開始":_e.some(t=>Ga(t).length)?"全口都量完了，請到「核對」點有出血的位置，再按「其餘未出血」":"全口都量完了"},Bp=n=>Ae(n+su()),XS=1e4;let so={},ro;function jd(){const n=wt?.s.h.length??0;n>me().h.length&&so[oi()]?.count!==n&&(so[oi()]={count:n,at:performance.now()})}const Hi=()=>so[oi()]?Math.max(0,Math.ceil((so[oi()].at+XS-performance.now())/1e3)):0;function ha(){clearInterval(ro),ro=null}function da(){const n=Ga(me()).length,t=!!jt||!!Ee.value.trim();(t||!n)&&ha(),G("rest").disabled=t||!n,G("rest").textContent=ro?"等 "+Hi()+" 秒再補，點一下取消":n?"其餘 "+n+" 點未出血":"其餘未出血"}function Xd(){const n=structuredClone(me()),t=wy(n),e=Ks();if(!t)return;po(n),Le("saved"),xr=null;const i=e+"其餘 "+t+" 點記為未出血，可按復原。";if(G("restDone").textContent=i,!ie(n)&&Va(_e,Zt))return Bp(i);ie(n)||(Zt=Ty(_e,Zt)??Zt),Tn(),Ae(i)}G("rest").onclick=()=>{if(ro)return ha(),da();if(!Ze())return;if(gr(),!Hi())return Xd();const n=Zt;ro=setInterval(()=>{if(Zt!==n)ha();else if(!Hi())return ha(),Xd();da()},250),da()};const We=G("asr"),zp=document.querySelector(".privacy"),$S=zp.textContent;location.protocol==="file:"&&(We.options[1].disabled=!0);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});function Hp(n){G("voice").classList.toggle("live",n),G("mic").setAttribute("aria-label",n?"停止報數":"開始語音"),n&&(Xi("read"),scrollTo(0,0),G("between").scrollTop=0)}function Za(){const n=We.value==="local";zp.textContent=n?"只聽得懂 0–9 和六個口令，「暫停」「確認」請用按鍵 · 限模擬資料":$S,G("speak").textContent=n&&!Es.local.ready()?"點麥克風載入離線包（約 50 MB）":"點擊麥克風開始報數"}try{location.protocol!=="file:"&&localStorage.getItem("perio.engine")==="local"&&(We.value="local",Za())}catch{}document.documentElement.hasAttribute("data-local-only")&&(We.options[0].disabled=!0,We.value="local",Za());We.onchange=()=>{try{localStorage.setItem("perio.engine",We.value)}catch{}Za()};let Ra=!0,ru=!1;try{Ra=localStorage.getItem("perio.practice")!=="off"}catch{}for(const n of["三四五五二二","五五三四一一"])G("readingText").append(Object.assign(document.createElement("span"),{textContent:n}));function Si(n){ru=n,G("reading").hidden=!Ra||!ru,G("readingOn").hidden=Ra}function Vp(n){Ra=n;try{localStorage.setItem("perio.practice",n?"on":"off")}catch{}Si(n||ru)}G("readingOff").onclick=()=>Vp(!1);G("readingOn").onclick=()=>Vp(!0);Si(!1);function qS(n,t,e){if(!wt)return;const i=[...mn].join(),s=[...wt.source.matchAll(/[0-9]/g)].map(a=>a.index),r=s.length-yu(n);mn=new Set(e);for(const a of t){const o=wt.spans.find(({offset:l})=>s[r+a]>=l&&s[r+a]<l+Zn(wt.s)),c=o&&o.n+"-"+o.j;wt.loose.includes(c)&&mn.add(c)}[...mn].join()!==i&&Ca()}const Ae=n=>G("speak").textContent=n;let us=new Set,ir=[],Gp=0,ou;function Wp(){Pa.clear(),us=new Set(Wu(wt)),Hp(!0),ou=navigator.wakeLock?.request("screen").catch(()=>{})}function jp(){ir.forEach(clearTimeout),zu(),jt=null,G("nextFace").hidden=G("hold").hidden=!0,Gp=performance.now(),We.disabled=Ee.disabled=G("mic").disabled=!1,Hp(!1),G("status").textContent="● 待命中",ou?.then(n=>n?.release()),ou=null}const YS=300,Xp=2500,KS=5e3;function $p(n,t=Xp){ir.forEach(clearTimeout),ir=[YS,aa.unsaid,aa.odd,aa.short].map(e=>setTimeout(()=>{if(!jt)return;const i=[...new Set(Wu(wt))].filter(r=>!us.has(r));i.forEach(r=>us.add(r)),i.length&&Le("face",i.length);const s=by(wt,e);s&&(us.has(s.id)||(us.add(s.id),Le(s.tone),ni()),G("suspect").textContent=s.text)},e)),n&&ir.push(setTimeout(n,t))}function Ja(){yn.childElementCount&&requestAnimationFrame(()=>yn.scrollIntoView({block:wt?.asks.length?"start":"nearest"}))}function au(n){const t=G("broken");if(t.hidden=!n,t.replaceChildren(),!n)return;const e=wt?.spans.at(-1),i=wt&&ie(wt.s);for(const[s,r]of[["b","語音中斷："+n],["span",(e?"最後收到 "+e.n+" "+cn[e.j]+"第 "+(e.step+1)+(Zn(me())===1?" 個數字。":" 組。"):"這次還沒有收到數字。")+(i&&!i.wait?"請從 "+i.t.tooth+" "+cn[i.j]+Je[i.j?2-i.p:i.p]+"繼續。":"")]])t.append(Object.assign(document.createElement(s),{textContent:r}))}async function ZS(n){const t=G("mic");t.disabled=We.disabled=!0,Ae("正在載入中文模型…");try{await n.load(),Ae("離線模型就緒，再點一次開始報數"),Le("saved")}catch{Si(!1),Ae("模型載入失敗，請確認網路與裝置空間"),Le("count")}finally{We.disabled=t.disabled=!1}}function gi(n,t=[]){const e=G("talk");if(e.hidden=!n,e.replaceChildren(),!n)return;e.append(Object.assign(document.createElement("b"),{textContent:n}));const i=document.createElement("div");i.className="row";for(const[s,r]of t){const a=document.createElement("button");a.textContent=s,a.onclick=r,i.append(a)}t.length&&e.append(i),G("between").scrollTop=0}const tc=()=>[...bi,...mn],es=async(n,t="side")=>{const e=await Ta(Ku(n),{local:Es[We.value].fewWords});return e||Le(t),e};let lu;const Lr=n=>new Promise(t=>setTimeout(t,n)),JS=500,$d=250,qd=1e4,QS=Ea*6e4;async function qp(){const n=Es[We.value],t=G("mic");if(t.disabled||Re.isAsking())return;if(clearTimeout(lu),xi(),gr(),uS(),Xi("read"),au(),gi(),!n.available()){Ae("瀏覽器不支援語音，請使用文字或範例"),Le("count");return}if(Si(!0),!n.ready())return ZS(n);const e=Ee.value;if(!e.trim()){const dt=Ey(_e,Zt,{picked:xr,fewWords:n.fewWords});dt!==Zt&&(Zt=dt,Yn(),Si(!0))}let i=Ay(me(),e,Qt),s=i?e+" 繞回":e,r=e,a=new Set(mn),o="",c="",l=!1,u=!1,h=!1,f,d=null,g=null,v=!1,m=!1,p=!1,y=!1,M="",x=null,R=!1,E=-qd,C=Date.now(),S=null,_=null,T;function D(){C=Date.now(),clearTimeout(_),_=setTimeout(()=>{S=C,jt.stop()},QS)}We.disabled=Ee.disabled=t.disabled=!0,jt={stop:()=>u=!0},th(),an(s),ni(),Ae("正在啟動麥克風…");const U=()=>n.fewWords?"離線報數中，再點一次停止":"聆聽中。報完一側會唸摘要，說「確認」就寫入";function k(dt){m=dt,ir.forEach(clearTimeout),ra(dt),(dt||!p)&&Le(dt?"rest":"ready"),dt?(gi(p?"暫停中，麥克風已關。按「繼續」再報":"暫停中，說什麼都不記。說「繼續」再報",[["繼續",tt]]),Ae("暫停中")):(W(),Ae(U())),G("hold").textContent=dt?"繼續":"暫停",G("status").textContent=dt?p?"● 麥克風已關":"● 暫停中":"● 聆聽中",Ca()}function W(){v?gi(ql(wt),[["清掉",()=>H("cancel")],["留著",()=>H("continue")]]):d&&Qt&&d.key===Dr(Qt)?gi(d.text,[["確認寫入",()=>H("tap")],["取消",()=>H("cancel")]]):gi()}function F(dt,xt){const Pt=[c,dt.trim()].filter(Boolean).join(" "),Bt=o!==Pt,N=n.fewWords?{text:Pt,resting:!1,order:null,during:""}:eu(Pt,v);o=Pt,Pt&&(l=!0,Re.from(We.value));const ee=i?N.text.replace(bm,""):N.text;if(an(s+" "+ee),qS(ee,xt,a),!y&&(N.resting!==m&&k(N.resting),N.order?T??=setTimeout(()=>H(),JS):(clearTimeout(T),T=null),!!Bt)){if(m){fS(N.during)&&performance.now()-E>qd&&O();return}D(),(d||v)&&W(),$p(N.order?null:()=>H("side"),Ip(Qt,g)?KS:Xp)}}async function O(){if(E=performance.now(),y=!0,await f.hold(),h)return;const dt=Q();if(dt.resting&&(c="暫停",Le("count"),await Lr(600),h||await Ta("還在暫停",{local:n.fewWords}),await Lr($d)),!h){if(y=!1,x){const xt=x;return x=null,H(xt)}if(R)return R=!1,K();dt.resting||k(!1),st()}}async function H(dt){if(h||!f||Re.isAsking())return;if(y){dt!=="side"&&!p&&(x=dt,xi());return}if(dt==="side"&&!B()||(y=!0,ir.forEach(clearTimeout),clearTimeout(T),T=null,await f.hold(),h))return;G("status").textContent="● 麥克風先停",ra(!0);const xt=Q();if(xt.resting&&!m)c="暫停";else{for(x=dt==="side"?xt.order??dt:dt??xt.order;x;){const Pt=x;x=null;const Bt=await rt(Pt);if(h)return;if(Bt)return M=Ks()+"已寫入。",jt.stop()}c=Pp(c)}if(m=!1,G("hold").textContent="暫停",ra(!1),await Lr($d),!h){if(y=!1,W(),R)return R=!1,K();st()}}const B=()=>Fd(Qt)&&d?.key!==Dr(Qt);function Q(){const dt=n.fewWords?{text:o,resting:!1,order:null,after:""}:eu(o,v);return s=r=Ee.value,i=!1,a=new Set(mn),c=dt.after,o="",dt}function st(){f.release(),c&&F("",[])}async function rt(dt){if(dt==="cancel")await St();else{if(dt==="confirm")return yt();if(dt==="tap")return yt(!0);if(dt==="continue"){if(!v)return!1;v=!1,g=null,Qt&&await gt()}else B()&&await gt()}return!1}async function gt(){const dt=Dr(Qt),xt=ca(me(),Qt,Ks(),tc(),g),Pt=n.fewWords?ie(Qt.s)?"接內側請說返回。":"請按一下停止。":"確認嗎？";d={key:dt,text:ca(me(),Qt,Ks(),tc()).text},Ae(Rp(n.fewWords)?"正在唸摘要，麥克風先停":d.text),W(),!(!await es(xt.text+Pt)||!d)&&(g=xt,d.heard=xt.clear&&!xS(Qt)&&!qa)}async function St(){if(/^(?:繞回)?$/.test(Ee.value.trim()))return es("沒有還沒寫入的內容。","count");if(!v)return v=!0,d=null,W(),es(ql(wt),"count");v=!1,d=g=null,Yn(),At(),await es("清掉了，"+vS(wt?.s??me())+"。","side")}async function yt(dt){if(v)return await es(ql(wt),"count"),!1;if(!Qt){const N=ju(wt)?.text,ee=N?"還不能寫入。"+N:"沒有還沒寫入的內容。";return Ae(ee),await es(ee,"count"),!1}if(d?.key!==Dr(Qt))return await gt(),!1;for(;/其[餘余]未出血/.test(Qt.source)&&Hi();)if(Ae("出血會晚幾秒出現，"+Hi()+" 秒後寫入"),await Lr(250),h||!Qt)return!1;const xt=!dt&&!d.heard,Pt=Qt.log.length>0,Bt=Pt&&kp(xt);return Pt||Yn(),d=g=null,Bt?!0:(At(),await Lr(400),!1)}function At(){i=dr(me()),r="",s=i?"繞回":"",a=new Set,Pa.clear(),an(s),ni(),us=new Set(Wu(wt))}async function tt(){if(!(h||!f))return p?(k(!1),p=y=!1,st()):m?H("continue"):y?(R=!0,xi()):K()}async function K(){y=p=!0,clearTimeout(T),T=null,await f.hold(),!h&&(Q(),k(!0))}function pt(dt,xt){if(h)return;h=!0,clearTimeout(T),clearTimeout(_),xi();const Pt=d?.key;jp(),G("hold").textContent="暫停",Ee.value.trim()===s.trim()&&(Ee.value=r),ni(),gi();const Bt=!Ee.value.trim();if(xt?(au(dt),Le("alarm")):(!M||!Bt)&&Le(gp({said:l,draft:Qt,doubt:nr})),xt||Ja(),M&&Bt&&!xt)return Si(!1),Ae(M+su()),es(M+su(),"end");if(Ae(dt||(l?n.fewWords?"請逐點核對離線辨識結果":"請核對後寫入":"沒有收到語音，請重試或改用文字。")),S)return Re.lastUsed(S),Ae("超過 "+Ea+" 分鐘沒有報數，已停止收音");if(!xt&&Fd(Qt)&&Pt!==Dr(Qt)){const{text:N}=ca(me(),Qt,Ks(),tc());gi(N),lu=setTimeout(()=>Ta(Ku(N),{local:n.fewWords}),600)}}try{if(f=await n.start({text:F,ended:dt=>pt(dt),broken:dt=>pt(dt,!0),resting:()=>m,paused(dt){if(!l&&/Android/i.test(navigator.userAgent)&&zu(),m)return;dt||Le("lost"),G("status").textContent="● 接回中",Ae("語音停了一下，請等提示音再繼續");const xt=wt&&ie(wt.s);if(xt&&!xt.wait&&(xt.left<3||wt.tail))for(const Pt of[a,mn])Pt.add(xt.t.tooth+"-"+xt.j);Ca()},resumed(){m||(Le(Ad(i&&!o)),G("status").textContent="● 聆聽中",Ae(v?"再說一次「取消」就清掉，說「繼續」留著":d?n.fewWords?"接內側請說「返回」，或點一下停止":"說「確認」寫入，要改直接說":"請繼續報數"))},capture:sp}),h)return;if(jt={stop(){t.disabled=!0,xi(),Ae("正在處理剩餘語音…"),G("nextFace").hidden=G("hold").hidden=!0,f.stop()},mark:f.mark,hold:tt},u)return jt.stop();t.disabled=!1,Wp(),D(),G("nextFace").hidden=!jt.mark,G("hold").hidden=!1,G("status").textContent="● 聆聽中",Ae(U()),Le(Ad(i))}catch{pt("無法啟動語音，請確認麥克風權限",!0)}}G("hold").onclick=()=>jt?.hold?.();G("mic").onclick=()=>jt?jt.stop():qp();const Yp=(n,t)=>{try{const e=JSON.parse(localStorage.getItem(n));if(e?.key)return e}catch{}return t};let sr=Yp("perio.key",Dy),Gr=Yp("perio.next",Ly),Yd=-1e3,Kd=-1e3,cu=!0;function Kp(){const n=performance.now();!jt?.mark||n-Kd<400||(Kd=n,jt.mark())}G("nextFace").onclick=Kp;const uu=()=>G("handsfree").textContent="按鍵與提示音（"+la(sr)+"，聲音"+(Tp()?"關":"開")+"）";uu();function tb(){const n=performance.now();if(n-Yd<400)return;Yd=n;const t=Py({recording:!!jt,typed:Ee.value,state:me(),draft:Qt,live:wt,doubt:nr,fewWords:Es[We.value].fewWords,more:Va(_e,Zt)});if(t==="stop")return jt.stop();if(t==="start")return qp();if(t==="confirm")return n-Gp<700||nh(!0);if(Le("count"),Xi("read"),t==="full")return Ae("全口都量完了");Ae("還有提醒要看，請核對後點確認寫入"),yn.scrollIntoView({block:"center"})}addEventListener("pointerdown",()=>cu=!0,!0);addEventListener("keydown",n=>{if(Re.guardKey(n))return;n.key==="Tab"&&(cu=!1);const t=!!jt?.mark&&io(Gr,n);if(!(t||io(sr,n))||G("patient").open)return;const e=document.activeElement;if(!(e?.matches("input:not([type=checkbox])")&&/^(.|Enter)$/.test(n.key))&&!(!cu&&e?.matches("button,a,select,input"))&&!(He.open&&!G("redo"))&&(n.preventDefault(),n.stopPropagation(),hu=!0,!n.repeat)){if(t)return Kp();if(He.open)return G("redo").disabled||G("redo").click();tb()}},!0);let hu=!1;addEventListener("keyup",n=>{hu&&(io(sr,n)||io(Gr,n))&&n.preventDefault(),hu=!1},!0);G("handsfree").onclick=()=>{if(jt)return;gn('<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p>離線語音沒聽到「下一顆」時，可以在報數中按第二個鍵，或點畫面上的「下一顆」，效果和用說的一樣。</p><div class="row"><b id="nextNow"></b><button id="learnNext">換第二個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="voiceOn" /> 走完一側唸出摘要</label><p>唸的時候麥克風會先停，唸完響一聲再繼續收。關掉後摘要只顯示在畫面上，說「確認」寫入的象限會標「未核對」。</p><button id="tryVoice">▷ 試聽摘要的聲音</button><p id="voiceNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>');const n=()=>{G("keyNow").textContent="目前是 "+la(sr),G("nextNow").textContent="「下一顆」是 "+la(Gr)};n();let t;const e=i=>{t?.(),G("learnNote").textContent="請踩踏板，或按一下要用的鍵";const s=a=>{if(!He.open||!G("learn")||a.key==="Escape")return r();if(!xp(a))return;if(a.preventDefault(),a.stopPropagation(),addEventListener("keyup",c=>c.preventDefault(),{capture:!0,once:!0}),io(i?sr:Gr,a)){G("learnNote").textContent="兩個鍵不能一樣，請換一個";return}const o={key:a.key||a.code,code:a.code||""};i?Gr=o:sr=o;try{localStorage.setItem(i?"perio.next":"perio.key",JSON.stringify(o))}catch{}r(),n(),uu(),G("learnNote").textContent="已改成 "+la(o)},r=t=()=>{removeEventListener("keydown",s,!0),G("learnNote")&&(G("learnNote").textContent="")};addEventListener("keydown",s,!0)};G("learn").onclick=()=>e(!1),G("learnNext").onclick=()=>e(!0),G("voiceOn").checked=!Nd(),G("voiceOn").onchange=()=>cS(!G("voiceOn").checked),G("tryVoice").onclick=async()=>{const i=await Ta("右上外側 8 顆，出血 3 點。確認嗎？",{local:Es[We.value].fewWords});G("voiceNote")&&(G("voiceNote").textContent=i?"":Nd()?"摘要的聲音已關掉":"這台裝置沒有可用的中文聲音，摘要只會顯示在畫面上")},G("soundOn").checked=!Tp(),G("soundOn").onchange=()=>{oS(!G("soundOn").checked),uu()};for(const[i,{name:s}]of Object.entries(qu)){const r=document.createElement("button");r.textContent="▷ "+s,r.onclick=()=>Le(i,1,!0),G("tones").append(r)}};G("scales").onclick=()=>{Ze()&&Gy(gn,_e,n=>{_r.push({q:Zt,all:_e}),_e=n,He.close(),Yn()})};G("way").onclick=()=>{Ze()&&Ny(gn,_e,n=>{_r.push({q:Zt,all:_e}),_e=n,Ti()&&(Zt=Ya(ie(_e[0])?.t.tooth??Zt*10)),He.close(),Yn()})};G("restNormal").onclick=()=>{Ze()&&Wy(gn,me(),n=>{He.close(),po(n)})};G("export").onclick=()=>{if(Ze()){gn("<h2>匯出全口 JSON</h2>"+cf(_e)+'<div id="unchecked"></div><p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。'+fm(_e).join("")+"要保留請用完整版。</p>"+Re.examHtml()+'<p class="auditNote">檢查日期、術前術後和修改紀錄只會放進完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>'),ih(),Re.wireExam();for(let n of["std","full"])G(n).onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n==="std"?dm(_e):Re.file(),null,2)],{type:"application/json"}));const e=n==="std"?"PerioVoice-std.json":Re.fileName();t.download=ai==="sample"?e.replace("-","-sample-"):e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),He.close()}}};G("help").onclick=()=>gn("<h2>操作指南 · SOP v3.0</h2><p>上面三個分頁：「報數」只留牙位、剛收到的數字和麥克風。「核對」放紀錄表、判讀表和紀錄管理。「說明」放圖和患者展示。引擎、報法、打字和範例在「報數」下面的「更多」。</p><p>用瀏覽器語音時，報完一側停一下，程式會唸摘要，例如「右上外側 8 顆，出血 6 點，兩處要看」。唸的時候麥克風先停，唸完響一聲再繼續收。說「確認」才寫入，然後自動接到內側。要改就直接說，改完只再唸有變動的地方。少見的數值超過兩處，或有沒聽懂的話，用說的確認會標「未核對」，有空再看畫面。說「取消」會再問一次。說「暫停」以後說什麼都不記，說「繼續」再接著報。忘了說「繼續」就報數，會聽到「還在暫停」。暫停時瀏覽器語音仍在聽，麥克風旁的「暫停」按鈕才會真的關掉麥克風。離線語音聽不懂「確認」「暫停」，請用按鍵。</p><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。「核對」裡的象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。紀錄表的報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。橘色虛框是少見的數值，請再確認一次，不會擋下寫入。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。草稿和紀錄會自動存在這台裝置，關掉再開可以接著做，太久沒用會自動清除，時間在「紀錄管理」可以改。超過 30 分鐘沒用，會先問是不是同一位。「修改紀錄」列出每次改了什麼，「前後比較」對照兩次檢查。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線語音首次需連線載入約 50 MB，只聽得懂 0–9 和六個口令：「下一顆」「出血」「重來」「返回」（就是繞回）「前往一六」（就是跳到 16）「跳過」。每面說完請接「下一顆」，數量不對會響低音，說「重來」再把那一面報一次就好。沒有出血不要用說的，可能聽成出血，最後按「其餘未出血」。10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」，量到一半才發現也可以說「一二缺牙」。每點先 PD 後 AL，每面三組。每面說完接「下一顆」，數量不對時會停在那一顆，不會往後錯。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。「一一外側遠心改四四」只改一點。「跳到一六」先報別顆，「跳過」留白，「從一三重報」清掉 13 之後的同一側再報。表格任何一格都可以直接點來填。空著的牙面會在換邊時列出來。</p><p>「三六植體」標成植體，第二個數字照存但不當成 AL。「一六外側根叉二」記下入口。「一六內側遠心溢膿」和出血分開記。</p><p>「報法」按鈕可以改成全顎路線，或每點只報 PD。只報 PD 時一面三個數字，有退縮再說「退縮一二一」或「正中退縮二」，牙齦蓋過牙冠說「蓋過三三三」，AL 由程式算。沒報邊緣時 AL 留空。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。「三四出血」是剛報的那一點，若也可能是量過的牙號會標橘框。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>");const Zp=()=>!!wt?.asks.length&&(!jt||us.has(ju(wt).id));function Ca(){const n=wt?.spans||[],t=[...new Set(n.map(c=>c.n+"-"+c.j))];G("stream").hidden=!wt,G("faces").replaceChildren();const e=jt&&wt?.aside.at(-1);if(G("setAside").hidden=!e,G("setAside").textContent=e?"沒有記錄：「"+e+"」":"",!wt)return;const i=ie(wt.s),s=n.at(-1),r=s&&!s.done,a=Zn(wt.s)===1;G("streamLabel").textContent="即時草稿 · "+t.length+" 面 · "+(jt?"辨識中":"點牙位核對")+(wt.loose.length>1&&!Ia(wt.s)?" · "+wt.loose.length+" 面還沒對齊":""),G("suspect").textContent=wt.tail?"核對 "+(s?.n??i?.t.tooth??"")+" 附近":r?"尚差 "+(2-s.step)+(a?" 個數字":" 組"):wt.warn.length?"請看下方提醒":a?"PD":"PD / AL",Zp()&&(G("suspect").textContent=mp(wt.asks[0])+(jt?"停止後":"")+"待確認"),jt&&s&&ny(t.filter(c=>!Pa.has(c)||c===t.at(-1))),jt&&t.forEach(c=>Pa.add(c));let o=!1;for(const c of t){const[l,u]=c.split("-").map(Number),h=document.createElement("button"),f=Ie(wt.s,l),d=fu(wt.s,l,u),g=Ei(f,u),v=g.map(y=>y.pd+"/"+y.al).join(" ");jt&&g.every(y=>y.pd!=null)&&(fs.has(c)&&fs.get(c)!==v&&bi.add(c),fs.set(c,v));const m=mn.has(c)||wt.broken.includes(c);(bi.has(c)||m)&&(h.className="revised",G("suspect").textContent=m?"可能漏碼，請核對橘框":"辨識有變動，請核對橘框");const p=wt.maybeTooth.find(y=>y.n===l&&y.j===u);p&&h.classList.add("revised"),g.some((y,M)=>wi(g,M))&&(h.classList.add("revised"),o=!0),h.innerHTML="<b>"+l+" "+cn[u]+"</b><small>"+[d[0],d[2]].map(y=>Je[u?2-y:y][0]).join(" → ")+"</small><span>"+d.map(y=>Ka(f,$t(f,u)[y])+(g[y].bop?"●":"")).join("　")+"</span>"+(p?"<small>也可能是 "+p.tooth+" 號牙</small>":""),h.dataset.tooth=l,h.disabled=!!jt,h.onclick=()=>Jp(l,u),G("faces").append(h)}o&&!wt.tail&&!wt.asks.length&&!bi.size&&!mn.size&&(G("suspect").textContent="數值少見，請再確認橘框"),G("faces").scrollLeft=G("faces").scrollWidth}let Pa=new Set,bi=new Set,mn=new Set,fs=new Map;function Jp(n,t){const e=wt.spans.filter(g=>g.n===n&&g.j===t);if(!e.length||e[0].step!==0)return gn("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");const i=e[0].offset,s=Zn(wt.s),r=s===1?"三個數字，例如 323":"三組，例如 34 34 56",a=e.length*s+(s===2&&e.at(-1).offset+2===wt.source.length-1&&/^[0-9]$/.test(wt.tail)?1:0),o=Ie(wt.s,n),c=fu(wt.s,n,t).map(g=>Ka(o,$t(o,t)[g])).join("　");gn("<h2>"+n+" "+cn[t]+" · 單面核對</h2><p>目前 "+c+'</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">'+[1,2,3,4,5,6,7,8].map(g=>"<option "+(g===a?"selected":"")+">"+g+"</option>").join("")+'</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報'+r+'" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>');const l=sy(n+"-"+t);l&&(G("clip").textContent="約略片段 · 依辨識時間定位",G("clip").append(l)),G("consume").onchange=()=>{G("range").textContent="從 "+wt.source.slice(i,i+ +G("consume").value)+" 開始取代"},G("consume").onchange(),G("fix").oninput=()=>Re.from("typed"),G("replace").onclick=()=>{try{const g=Km(wt,n,t,G("fix").value,+G("consume").value);bi.delete(n+"-"+t),mn.delete(n+"-"+t),fs.delete(n+"-"+t),He.close(),an(g)}catch(g){G("issue").textContent=g.message}};let u,h,f=!1;function d(g){u=null,!f&&(G("redo").disabled=!1,G("redo").textContent="重錄這一面",G("replace").disabled=!1,G("fix").disabled=!1,g&&(G("issue").textContent=g))}He.onclose=()=>{f=!0,u?.stop(),l?.pause(),He.onclose=null},G("redo").onclick=async()=>{if(u){u.stop();return}l?.pause(),G("issue").textContent="",h=!1,G("redo").textContent="停止",G("replace").disabled=!0,G("fix").disabled=!0;const g=(m,p=[])=>{f||(Re.from(We.value),G("fix").value=m,G("issue").textContent=p.length?"有一碼拖得較長，可能是重複的數字少聽到一次，請核對。":"")};gr();const v=Es[We.value];try{if(G("redo").disabled=!0,!v.available())throw Error();if(v.ready()||await v.load(),f)return;const m=await v.start({text:g,ended:d,broken(p){f||Le("alarm"),h=!0,d("語音中斷："+p)},paused(p){p||Le("lost"),f||(G("issue").textContent="語音停了一下，請等提示音")},resumed(){Le("ready"),f||(G("issue").textContent="已接回，請繼續")}});if(h)return;if(u=m,f)return u.stop();G("redo").disabled=!1,Le("ready")}catch{f||(G("redo").disabled=!1),d("無法啟動重錄，請手動修正")}}}G("simulate").onclick=()=>{if(!Ze())return;const n=ie(me()),t=Zn(me())===1;if(!n||n.wait){gn("<h2>請先繞回或切換象限</h2>");return}let e=["三四","三四","五六出血","二三","三三","四五","六七","二三","三四"].slice(0,Ge(me())[n.leg].faces.flatMap(a=>$t(a.t,a.j)).filter(a=>a.pd===null).length);t&&(e=e.map((a,o)=>a[0]+(o%3===2?a.slice(2):"")));let i=0;const s=()=>{clearInterval(r),jp(),Za(),ni(),Le(gp({said:!0,draft:Qt,doubt:nr})),Ja()};gr(),xi(),gi(),Si(!1),jt={stop:s},th(),Wp(),We.disabled=Ee.disabled=!0,G("status").textContent="示範中",Ae("模擬報數 · 點麥克風停止"),Re.from("example");const r=setInterval(()=>{i++,an(e.slice(0,i).map((a,o)=>a+(t?o%3===2?" ":"":" ")).join("")),$p(),i===e.length&&s()},650)};const ai=location.pathname.split("/").pop().split(".")[0];ai==="sample"&&(_e=og(),document.querySelector("h1").textContent="模擬測資",G("testLink").textContent="新紀錄",G("testLink").href="./",lg(),G("modes").firstElementChild.textContent="語音自測");location.protocol==="file:"&&(G("testLink").hidden=!0);let Zd;const Re=Jy({save:ai!=="sample"&&ai!=="patient"&&location.protocol!=="file:",read:()=>({all:_e,q:Zt,text:Ee.value,flagged:bi,missed:mn,busy:!!jt}),load:nb,dialog:gn,idle:Ze,jump:ih,importFile:ib,exportFile:()=>G("export").click(),refuse(){gr(),Le("count")}});function eb(){G("unchecked").replaceChildren(...Ry(_e).map(n=>{const t=document.createElement("div"),e=document.createElement("button"),i=document.createElement("button");return t.className="row warn",e.textContent="去看",e.dataset.jump=n.q||1,i.textContent="已核對",i.onclick=()=>{const s=Zt;Ti()||(Zt=n.q),po({...structuredClone(me()),unchecked:!1}),Zt=s,Tn(),ih()},t.append((n.q?ki[n.q-1]:"全口")+"還沒核對",e,i),t}))}function ih(){G("unchecked")&&eb(),He.querySelectorAll("[data-jump]").forEach(n=>n.onclick=()=>{Zt=xr=+n.dataset.jump,He.close(),Tn(),Xi("check")})}function nb({all:n,q:t,draft:e}){jt?.stop(),_e=n,Zt=t,_r=[],so={},xr=null,G("patient").open&&G("patient").close(),He.close(),Yn(),e&&(bi=new Set(e.flagged),mn=new Set(e.missed),Ee.value=e.text,qa=!0,ni(),Ja())}function ib(){gn('<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>');const n=G("recordFile");n.onchange=async()=>{const t=n.files[0];if(G("candidate").replaceChildren(),G("loadError").textContent="",!!t)try{const e=await Ep(t);if(!n.isConnected||n.files[0]!==t)return;const i=Ua(e.all,_e[0].route),s=Or(i);G("candidate").innerHTML="<p>已測 "+s.done+" / "+s.total+" 點，缺牙 "+s.missing+" 顆，BOP 已記 "+s.checked+" 點。檢查日期"+(e.exam.date?" "+e.exam.date:"未記")+"，"+Gu(e.exam.stage)+"。</p>"+Vy(i)+(e.history?"":'<p class="warn">檔案裡的修改紀錄讀不出來，不會匯入。</p>')+'<p>匯入會取代這份紀錄、修改紀錄與復原歷史。要留著這份，請先到紀錄管理按「下一位，另開一份」。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';for(const r of i)r.unchecked=!is(r);G("acceptFile").onclick=()=>Re.take({...e,all:i})}catch(e){n.isConnected&&n.files[0]===t&&(G("loadError").textContent=e.message)}}}if(ai!=="sample"&&ai!=="patient"){G("recordBar").hidden=G("records").hidden=G("saved").hidden=!1,G("manage").onclick=Re.manage,G("wipe").onclick=Re.clearDialog;for(const[n,t]of[["changesNow",Re.historyDialog],["compareNow",Re.compareDialog]])G(n).onclick=()=>Ze()&&t()}Re.start();window.addEventListener("beforeunload",n=>{Re.atRisk({busy:!!jt,text:Ee.value})&&(n.preventDefault(),n.returnValue=!0)});const Qp=location.hash.slice(1)||ai,Da=[...G("views").children];(Da.find(n=>n.dataset.view===Qp)||Da.find(n=>n.dataset.view==="pano")).click();window.addEventListener("hashchange",()=>{const n=Da.find(t=>t.dataset.view===location.hash.slice(1));n&&(n.click(),Xi("show"))});(Da.some(n=>n.dataset.view===Qp)||["sample","patient"].includes(ai))&&Xi("show");ai==="patient"&&np(ZM(),kn,!0);
