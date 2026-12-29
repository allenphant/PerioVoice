(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const xr={mobility:{nhi:{name:"健保紀錄表",note:"健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",grades:[[0,"檢查過，不會搖"],[1,"已會搖"],[2,"頰舌側水平搖動小於 1 mm"],[3,"頰舌側水平搖動 1 mm 以上"],["D","垂直方向可下壓"]]},miller:{name:"Miller",note:"和健保表的數字不同，這裡的 3 代表垂直也會動。",grades:[[0,"檢查過，只有正常的微小晃動"],[1,"水平搖動增加，最多 1 mm"],[2,"水平搖動超過 1 mm"],[3,"水平和垂直都會搖"]]}},furcation:{hamp:{name:"Hamp",note:"依水平探入的深度分級。健保表記的是幾 mm，目前還不能記。",grades:[[0,"檢查過，探不進根叉"],[1,"水平探入 3 mm 以內"],[2,"水平探入超過 3 mm，沒有貫穿"],[3,"貫穿到另一側"]]},glickman:{name:"Glickman",note:"依骨頭破壞的程度分級。",grades:[[0,"檢查過，沒有根叉病變"],[1,"只影響軟組織，骨頭流失輕微"],[2,"骨頭部分破壞，沒有貫穿"],[3,"貫穿，開口被牙齦蓋住"],[4,"貫穿，看得到開口"]]}}},Ze={mobility:"動搖度",furcation:"根叉"},cn=Object.keys(Ze),Sc={mobility:"nhi",furcation:"hamp"},gm={name:"標準未註明",note:"舊檔沒有寫用哪一套標準。",grades:[0,1,2,3].map(n=>[n,n?"意思未註明":"檢查過，正常"])},si=(n,t)=>xr[n][t]??gm,Ia=(n,t,e)=>si(n,t).grades.some(([i])=>i===e),oo=n=>[n.mobility?"M"+n.mobility:"",n.furcation?"FI"+n.furcation:""].filter(Boolean),dn=["近心","正中","遠心"],Me=n=>n?"內側":"外側",kn=(n,t)=>dn[n?2-t:t],qr=(n=[])=>n.map(t=>"先看 "+t.n+" "+Me(t.j)+kn(t.j,t.p)+"，那一點可能是 "+t.tooth+" 號牙。").join(""),mf=n=>n===1||n===4,bc=n=>mf(n.q)?[...n.teeth].reverse():n.teeth,Ji=(n,t)=>mf(n)!==!!t?[2,1,0]:[0,1,2],xh=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],vh=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Du={sop:{name:"SOP v3.0 分象限",note:"一次一個象限，外側從門牙往後，繞回後內側回到門牙。"},arch:{name:"全顎，下顎先外側",note:"上顎外側 18 到 28，內側回來。下顎外側 48 到 38，內側回來。"},archInner:{name:"全顎，下顎先內側",note:"上顎外側 18 到 28，內側回來。下顎內側 48 到 38，外側回來。"}},gf=n=>Object.hasOwn(Du,n);function Ns(n,t,e){return{j:t,jaw:e,name:(e??"")+Me(t),list:n.map((i,s)=>{const r=n[s-1],a=n[s+1],o=a&&Math.floor(a/10)===Math.floor(i/10)?a>i:i>r;return{n:i,order:o!==!!t?[0,1,2]:[2,1,0]}})}}const yl=n=>[...n].reverse(),Sl=new Map;function _f(n,t){const e=n+t;if(!Sl.has(e)){const i=Array.from({length:8},(s,r)=>t*10+r+1);Sl.set(e,n==="sop"?[Ns(i,0),Ns(yl(i),1)]:[Ns(xh,0,"上顎"),Ns(yl(xh),1,"上顎"),Ns(vh,+(n==="archInner"),"下顎"),Ns(yl(vh),+(n!=="archInner"),"下顎")])}return Sl.get(e)}const Bn=["buccal","lingual"],bs=["mesial","mid","distal"],xf=n=>({quadrant:Math.floor(n/10),tooth:n,is_missing:!1,is_implant:!1,mobility:null,mobility_scale:Sc.mobility,furcation:null,furcation_scale:Sc.furcation,report:"pair",measurements:Object.fromEntries(Bn.map((t,e)=>[t,(e?[...bs].reverse():bs).map(i=>({site:i,pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null}))]))});function Eo(n){return{q:n,route:"sop",leg:0,at:null,h:[],teeth:Array.from({length:8},(t,e)=>xf(10*n+e+1))}}const Pn=n=>n.teeth.filter(t=>!t.is_missing),je=(n,t)=>n.teeth.find(e=>e.tooth===+t),Kt=(n,t)=>n.measurements[Bn[t]],Xn=n=>[...Kt(n,0),...Kt(n,1)],Es=n=>n.tooth%10>=6||[14,24].includes(n.tooth),Cs=n=>n.teeth[0].report,$n=n=>Cs(n)==="pd"?1:2,Qi=(n,t)=>n.is_implant||t.pd===null?null:n.report==="pd"?t.margin_mm===null?null:t.pd+t.margin_mm:t.al,Ni=(n,t)=>Kt(n,t).map(e=>({...e,al:Qi(n,e)})),To=(n,t)=>!!n.skipped?.includes(Bn[t]);function Ne(n){return _f(n.route,n.q).map(({list:t,...e})=>({...e,faces:t.map(({n:i,order:s})=>({t:je(n,i),j:e.j,order:s})).filter(({t:i})=>!i.is_missing)}))}const tl=(n,t,e)=>_f(n.route,n.q).find(i=>i.j===e&&i.list.some(s=>s.n===+t)).list.find(i=>i.n===+t).order,Lu=({t:n,j:t})=>Kt(n,t).filter(e=>e.pd===null).length,ga=n=>Lu(n)>0&&!To(n.t,n.j);function oe(n){const t=Ne(n),{faces:e}=t[n.leg],i=n.at?e.findIndex(l=>l.t.tooth===n.at):0,s=e.slice(Math.max(0,i)).find(ga);if(s){const l=s.order.find(c=>Kt(s.t,s.j)[c].pd===null);return{t:s.t,j:s.j,p:l,left:Lu(s),order:s.order,leg:n.leg,wait:!1,gaps:[]}}const r=t.slice(0,n.leg+1).flatMap(l=>l.faces.filter(ga)),a=t.slice(n.leg+1).some(l=>l.faces.some(ga));if(!r.length&&!a)return null;const o=e.at(-1)??r[0];return{t:o.t,j:o.j,p:o.order[0],left:0,order:o.order,leg:n.leg,wait:!0,gaps:r}}const ao=n=>{const t=oe(n);return!t||t.wait&&!t.gaps.length},Qs=n=>Pn(n).length&&!oe(n)?3:n.leg?2:n.h.length?1:0;function Uo(n,t,e){n.leg=t,n.at=null;const i=oe(n);return e&&(i?.wait||i?.t.tooth!==e)&&(n.at=e),n}const _m={pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null};function bl(n,t,e){for(const i of Kt(t,e))Object.assign(i,_m);lo(t,e,!1),n.h=n.h.filter(i=>i.n!==t.tooth||i.j!==e),vr(n,li(n).filter(i=>i!==tr(t.tooth,e)))}const tr=(n,t)=>n+"-"+t,li=n=>n.loose??[];function vr(n,t){t.length?n.loose=[...new Set(t)]:delete n.loose,el(n,lr(n))}const lr=n=>n.late??[];function el(n,t){const e=li(n),i=[...new Set(t)].filter(s=>e.includes(s));i.length?n.late=i:delete n.late}function lo(n,t,e){const i=Bn.filter((s,r)=>r===t?e:To(n,r));i.length?n.skipped=i:delete n.skipped}function vf(n,t,e,i,{pd:s,al:r=null}){const a=Kt(t,e)[i];a.pd===null&&n.h.push({n:t.tooth,j:e,p:i}),Object.assign(a,{pd:s,al:t.report==="pd"?null:r}),lo(t,e,!1)}const Ua=n=>n.mobility!==null||n.furcation!==null||Xn(n).some(t=>t.pd!==null||t.bop!==null||t.pus!==null);function Mr(n,t,e){n[t]=e,t==="furcation"&&delete n.furcation_sites;const i=n.unsure?.filter(s=>s!==t);i?.length?n.unsure=i:delete n.unsure}const Mf=n=>Es(n)?n.tooth%10<6?["mesial","distal"]:n.tooth<30?["buccal","mesial","distal"]:["buccal","lingual"]:[];function xm(n,t,e){const i={...n.furcation_sites};e===null?delete i[t]:i[t]=e;const s=Object.values(i);Mr(n,"furcation",s.length?Math.max(...s):null),s.length&&(n.furcation_sites=i)}const wo=(n,t)=>Pn(n).filter(e=>e[t]===null&&(t==="mobility"||Es(e)&&!e.is_implant));function Iu(n,t){for(const e of wo(n,t))Mr(e,t,0);return n}function Na(n,t,e){const i=n.teeth.findIndex(o=>o.tooth===+t),{mobility_scale:s,furcation_scale:r,report:a}=n.teeth[i];n.teeth[i]=Object.assign(xf(+t),{mobility_scale:s,furcation_scale:r,report:a,is_missing:e}),n.h=n.h.filter(o=>o.n!==+t),vr(n,li(n).filter(o=>!o.startsWith(t+"-"))),n.at===+t&&(n.at=null)}function yf(n,t){for(const e of n.flatMap(i=>i.teeth))e.report=t;return n}function Sf(n,t){n.h=[],n.at=null,n.leg=0;const e=Ne(n),i=r=>r.faces.some(a=>Lu(a)<3);for(const r of e)for(const{t:a,j:o,order:l}of r.faces)for(const c of l)Kt(a,o)[c].pd!==null&&n.h.push({n:a.tooth,j:o,p:c});if(t&&e[t.leg])return n.leg=t.leg,je(n,t.at)&&(n.at=t.at),n;const s=e.findIndex(r=>r.faces.some(ga));return n.leg=s<0?e.length-1:s&&!i(e[s])?s-1:s,Pn(n).length||(n.leg=0),n}function nl(n,t,e=[]){const i=n.flatMap(a=>a.teeth),s=t!=="sop",r=a=>n.some(o=>o.unchecked&&o.teeth.some(l=>a.includes(l)));return(s?[i]:[1,2,3,4].map(a=>i.slice(8*a-8,8*a))).map((a,o)=>{const l={q:s?0:o+1,route:t,leg:0,at:null,h:[],teeth:a};return r(a)&&(l.unchecked=!0),vr(l,n.flatMap(li).filter(c=>a.some(u=>c.startsWith(u.tooth+"-")))),el(l,n.flatMap(lr)),Sf(l,e[o])})}const bf=n=>{const t=n.flatMap(e=>e.teeth);return[1,2,3,4].map(e=>({q:e,h:n.flatMap(i=>i.h).filter(i=>Math.floor(i.n/10)===e),teeth:t.slice(8*e-8,8*e).map(i=>({...i,measurements:Object.fromEntries(Bn.map((s,r)=>[s,Ni(i,r)]))}))}))},vi={pdMin:1,pdDeep:10,probe:15,recession:5,overlap:4,margin:7,step:5};function Oi(n,t){const{pd:e,al:i=null,margin_mm:s=null}=n[t];if(e==null)return"";const r=i!==null&&s===null,a=r?i-e:0,o=Math.max(...[n[t-1],n[t+1]].map(l=>l?.pd==null?0:Math.abs(l.pd-e)));return[e<vi.pdMin&&"PD 是 "+e,e>=vi.pdDeep&&"PD 有 "+e,i>vi.probe&&"AL 超過 "+vi.probe,a>=vi.recession&&"AL 比 PD 多 "+a,-a>=vi.overlap&&"PD 比 AL 多 "+-a,s>=vi.margin&&"退縮有 "+s,-s>=vi.margin&&"牙齦蓋過 "+-s,o>=vi.step&&"和旁邊的點差 "+o].filter(Boolean).join("、")}const Ts=n=>n.flatMap(t=>t.teeth);function Yr(n){const t=n.flatMap(Pn),e=t.flatMap(Xn),i=e.filter(a=>a.bop!=null),s=e.filter(a=>a.pd!=null),r=i.filter(a=>a.bop).length;return{total:e.length,done:s.length,checked:i.length,positive:r,odd:t.flatMap(a=>[Ni(a,0),Ni(a,1)]).reduce((a,o)=>a+o.filter((l,c)=>Oi(o,c)).length,0),deep:s.filter(a=>a.pd>=6).length,missing:32-t.length}}const il=5;function vm(n){const t=Ts(n).filter(r=>!r.is_missing),e=r=>!r.is_implant,i=r=>r.map(a=>a.tooth),s=t.filter(r=>Xn(r).some(a=>a.pd>=il));return{teeth:i(s.filter(e)),implants:i(s.filter(r=>r.is_implant)),partial:i(t.filter(r=>e(r)&&!s.includes(r)&&Xn(r).some(a=>a.pd===null)))}}function Ef(n){const{teeth:t,implants:e,partial:i}=vm(n),s=r=>r.length?"（"+r.join("、")+"）":"";return"PD ≥ "+il+" mm 共 "+t.length+" 顆牙"+s(t)+(e.length?"，另有植體 "+e.join("、"):"")+(i.length?"。還有 "+i.length+" 顆沒量完":"")}function Rn(n,t){if(!n)throw Error(t)}function Mh(n,t){return Number.isInteger(n)&&n>=0&&n<=t}function Mm(n,t,e){const i=t+"_scale",s=n[0]?.[i];return Rn(n.every(r=>r?.[i]===s),Ze[t]+"混用了不同的分級標準。"),s===void 0?n.some(r=>r?.[t])?null:e:(Rn(s===null||Object.hasOwn(xr[t],s),Ze[t]+"的分級標準無法辨識。"),s)}const ym=n=>Ts(n).map(t=>({quadrant:t.quadrant,tooth:t.tooth,is_missing:t.is_missing,mobility:yh(t.mobility),furcation:yh(t.furcation),measurements:Object.fromEntries(Object.entries(t.measurements).map(([e,i])=>[e,i.map(s=>({site:s.site,pd:s.pd,al:t.report==="pd"?Qi(t,s):s.al}))]))})),yh=n=>n==="D"?3:Math.min(n??0,3);function Sm(n){const t=Ts(n),e=t.filter(a=>a.is_implant),i=t.filter(a=>a.report==="pd").flatMap(a=>Xn(a).filter(o=>o.pd!==null&&Qi(a,o)===null)),s=[e.length&&e.map(a=>a.tooth).join("、")+" 是植體，標準版沒有這個欄位，看起來會像自然牙。",i.length&&"有 "+i.length+" 點沒有 AL，因為沒報牙齦邊緣，標準版會留空。"].filter(Boolean);return[...cn.flatMap(a=>{const o=n.flatMap(c=>wo(c,a)).length,l=t.filter(c=>c[a]==="D"||c[a]>3);return[o&&Ze[a]+"還有 "+o+" 顆未記，標準版會照舊寫成 0。",l.length&&l.map(c=>c.tooth).join("、")+" 的"+Ze[a]+"是 "+l[0][a]+"，標準版只有 0 到 3，會寫成 3。"].filter(Boolean)}),...s]}function bm(n){const t=n[0]?.report;return Rn(n.every(e=>e?.report===t),"檔案混用了不同的報法。"),Rn(t===void 0||t==="pair"||t==="pd","檔案的報法無法辨識。"),t??(n.some(e=>Object.values(e?.measurements??{}).flat().some(i=>i?.pd!=null&&i.al===null))?"pd":"pair")}const El=(n,...t)=>n==null||t.includes(n);function Em(n,t,e){if(!n)return null;let{pd:i,al:s,margin_mm:r=null,cej:a=null,bop:o=null,pus:l=null}=n;const c=i!==null;if(c&&!Mh(i,19)||!El(o,!0,!1)||!El(l,!0,!1))return null;if(t==="pair"){if((c?!Mh(s,19):s!==null)||r!==null||a!==null)return null}else if(!e&&c&&s!==null&&([r,s]=[s-i,null]),s!==null||!El(a,"hidden")||r!==null&&(!c||!Number.isInteger(r)||i+r<0))return null;return{pd:i,al:s,margin_mm:r,cej:a,bop:o,pus:l}}function Tf(n,t=[],e={}){Rn(Array.isArray(n)&&n.length===32,"請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。");const i=Object.fromEntries(cn.map(o=>[o,Mm(n,o,e[o])])),s=bm(n),r=n[0].report!==void 0,a=new Map(n.map(o=>[o?.tooth,o]));return[1,2,3,4].map(o=>{const l=Eo(o);for(const u of l.teeth){const h=a.get(u.tooth),f=u.tooth+" 號牙";Rn(h&&h.quadrant===o&&typeof h.is_missing=="boolean",f+" 的編號或缺牙狀態有誤。"),u.is_missing=h.is_missing,u.is_implant=h.is_implant??!1,u.report=s,Rn(typeof u.is_implant=="boolean"&&!(u.is_implant&&u.is_missing),f+" 的植體狀態有誤。");for(const d of cn){const g=d+"_scale",v=!(g in h),m=!u.is_missing&&(d==="mobility"||Es(u)&&!u.is_implant);let p=h[d],M=!v&&!!h.unsure?.includes?.(d);Rn(p===null?!v:Ia(d,i[d],p),f+" 的分級不適用。"),v&&p===0&&(p=null,M=!0),Rn(m||p===null,f+(u.is_missing?" 同時有缺牙與檢查資料。":" 的分級不適用。")),u[d]=p,i[d]!==void 0&&(u[g]=i[d]),M&&m&&p===null&&(u.unsure??=[]).push(d)}if(h.furcation_sites){const d=Object.entries(h.furcation_sites);Rn(d.length&&d.every(([g,v])=>Mf(u).includes(g)&&Ia("furcation",i.furcation,v))&&Math.max(...d.map(([,g])=>g))===u.furcation,f+" 的根叉位置有誤。"),u.furcation_sites={...h.furcation_sites}}h.skipped&&(Rn(!u.is_missing&&Array.isArray(h.skipped)&&h.skipped.length&&h.skipped.every(d=>Bn.includes(d)),f+" 的留白記號有誤。"),u.skipped=Bn.filter(d=>h.skipped.includes(d)));for(const[d,g]of Object.entries(u.measurements)){const v=h.measurements?.[d];Rn(Array.isArray(v)&&v.length===3,f+" 的位點數量有誤。");for(const m of g){const p=Em(v.find(M=>M?.site===m.site),s,r);Rn(p,f+" 的位點或數值有誤。"),Rn(!u.is_missing||Object.values(p).every(M=>M===null),f+" 同時有缺牙與檢查資料。"),Object.assign(m,p)}}}const c=t[o-1];return Sf(l,c===!0?{leg:1}:c&&typeof c=="object"?c:null)})}function Tm(n){return[1,2,3,4].map(t=>{const e=n.length===4?n[t-1]:n[0],i=Pn(e).filter(c=>c.quadrant===t),s=i.flatMap(Xn),r=s.filter(c=>c.pd!==null).length,a=oe(e),o=Ne(e).slice(0,e.leg+1).flatMap(c=>c.faces).filter(c=>a?.gaps.some(u=>u.t===c.t&&u.j===c.j)),l=s.length?r===s.length?"完成":a?a.wait?o.length?"漏 "+o[0].t.tooth+" "+Me(o[0].j):"待繞回":a.t.quadrant===t?a.t.tooth+" "+Me(a.j)+kn(a.j,a.p):"還沒報完":"其餘留白":"全缺牙";return{q:t,total:s.length,done:r,next:l}})}function wf(n){const t=Yr(n),e=t.total-t.done;return`<div class="summaryBox"><b>${t.done} / ${t.total} 位點</b> · 缺牙 ${t.missing} 顆<br>PD ≥ 6 mm 共 ${t.deep} 點<br>${Ef(n)}<br>BOP 陽性 ${t.positive} / 已檢 ${t.checked} 點 · 未記 ${t.total-t.checked} 點${t.odd?`<br><span class="warn">數值少見，請再確認 ${t.odd} 點</span>`:""}</div>
 <div class="checkRows">${Tm(n).map(({q:i,total:s,done:r,next:a})=>`<button data-jump="${i}"><b>Q${i}</b><span>${r} / ${s}</span><span>${a}</span></button>`).join("")}</div><p class="auditNote">${e?"還有 "+e+" 個位點未量測，匯出時留白。":"已無待測位點。"} 未記 BOP 不算陰性。${cn.map(i=>{const s=n.flatMap(r=>wo(r,i)).length;return s?Ze[i]+"還有 "+s+" 顆未記，不算正常。":""}).join("")}</p>`}function wm(n,t,e){let i=0,s="",r=!1,a=4,o=6;n.innerHTML=`<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;const l=M=>n.querySelector(M),c=l(".cScroll"),u=l(".cRow"),h=l("#cFold"),f=[...n.querySelectorAll(".cSides button")],[d,g]=n.querySelectorAll("select");let v;function m(){for(const[M,S,_,A]of[[d,1,o-1,a],[g,a+1,19,o]])M.innerHTML=Array.from({length:_-S+1},(E,R)=>"<option>"+(S+R)+"</option>").join(""),M.value=A}m(),d.onchange=g.onchange=()=>{a=+d.value,o=+g.value,m(),e(a,o)},f.forEach((M,S)=>M.onclick=()=>{i=S,r=!1,p(!0)}),h.onclick=()=>{r=!r,p(!0)},u.onclick=M=>{const S=M.target.closest("[data-tooth]");S&&t(+S.dataset.tooth)};function p(M){const{s:S,n:_,current:A,draft:E}=v,R=bc(S),w=Ji(S.q,i);if(l("#cName").textContent="Q"+S.q+" 判讀"+(E?" · 草稿":""),f.forEach((I,W)=>{I.textContent=Me(W),I.setAttribute("aria-pressed",W===i)}),h.textContent=r?"展開":"收合",h.setAttribute("aria-expanded",!r),l("#cBody").hidden=r,r)return;const x=R.map(I=>{const W=i?I.measurements.lingual:I.measurements.buccal;return w.map(z=>W[z])}),y=x.flat().some(I=>I.al>10)?20:10;l(".cLabels small").innerHTML="0<br>"+y;const D=c.scrollLeft;let U="",F="",X=!1;u.innerHTML=R.map((I,W)=>{const z=x[W],K=et=>'<span class="cValues">'+z.map((ft,dt)=>{const gt=ft[et],Tt=et==="bop",Q=A&&!A.wait&&A.t.tooth===I.tooth&&A.j===i&&A.p===w[dt],$=Tt?gt?"positive":"":et==="al"?"cBlue":gt>=o?"critical":gt>=a?"elevated":"",mt=Tt?gt?"出血":gt===!1?"未出血":"未記錄":gt==null?"未測":gt+" mm",Ct=Tt?"":Oi(i?I.measurements.lingual:I.measurements.buccal,w[dt]);return`<i title="${I.tooth} ${Me(i)}${kn(i,w[dt])} ${et.toUpperCase()} ${mt}${Ct&&"，請再確認："+Ct}" class="${$} ${Q?"cNext":""} ${gt==null?"cBlank":""} ${Ct&&"odd"}">${Tt?gt?"●":gt===!1?"−":"○":gt??"–"}</i>`}).join("")+"</span>";z.forEach((et,ft)=>{if(I.is_missing||et.al==null){X=!1;return}const dt=(3*W+ft)*24+12,gt=4+32*et.al/y;U+=(X?"L":"M")+dt+" "+gt,X=!0,F+='<circle cx="'+dt+'" cy="'+gt+'" r="2.6"/>'});const nt=oo(I).join(" ");return`<button class="cTooth ${I.tooth===_?"cActive":""} ${I.is_missing?"cAbsent":""}" data-tooth="${I.tooth}"><strong>${I.tooth} <small>${nt}</small></strong>${I.is_missing?"<span>缺牙</span>":K("bop")+K("pd")+K("al")}</button>`}).join("")+`<svg role="img" aria-label="AL 折線，向下增加，0 至 ${y} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${U}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${F}</g></svg>`;const B=u.querySelector(".cActive");c.scrollLeft=M&&B?B.offsetLeft+(B.offsetWidth-c.clientWidth)/2:D}return(M,S,_,A,E)=>{const R=S+"/"+_+"/"+(E?M.h.length:""),w=R!==s||!c.clientWidth;w&&(i=_),s=R,v={s:M,n:S,current:A,draft:E},p(w)}}const Ps=(n,t)=>{const e=t.charCodeAt(0)-n.charCodeAt(0),i=String.fromCharCode(n.charCodeAt(0)+9),s=RegExp("["+n+"-"+i+"]","g");return r=>r.replace(s,a=>String.fromCharCode(a.charCodeAt(0)+e))},co=Ps("0","０"),Cn=Ps("0","₀"),Am=Ps("0","٠"),sl=Ps("０","0"),Rm=Ps("₀","0"),Cm=Ps("٠","0"),rl=Ps("⑴","①"),_a=n=>Cm(Rm(sl(n))),Pm=n=>String.fromCharCode(9312+n-10),Af=n=>String.fromCharCode(9332+n-10),un=n=>{const t=rl(sl(n));return t>="①"&&t<="⑩"?t.charCodeAt(0)-9312+10:Number(t)},Dm=[[/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g,"$1外側"],[/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g,"$1內側"],[/(?:buccal|labial|facial)(?:\s*side)?/g,"外側"],[/(?:palatal|lingual)(?:\s*side)?/g,"內側"],[/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g,"外側"],[/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g,"內側"],[/mesi(?:al|o)|近中/g,"近心"],[/dist(?:al|o)|远心|遠中|远中/g,"遠心"],[/mid(?:dle)?|中央|中間|中间|中點/g,"正中"],[/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g,"$2$1"],[/(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,"未出血"],[/(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,"出血"],[/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g,"都"],[/missing|缺失/g,"缺牙"],[/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g,"動搖度"],[/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g,"根叉"],[/(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,(n,t,e)=>t+{one:1,two:2,three:3}[e]],[/(動搖度|根叉)\s*(?:class|grade|degree)/g,"$1"],[/(?:其他|其它|其余|剩下)的?/g,"其餘"],[/下[一1]?(?:[顆颗棵課课刻科克]|[個个]牙?)|\bnext(?:\s*tooth)?/g,"下顆"],[/(?:[這这那][一1]?[顆颗]\s*)?(?:跳過|跳过|略過|略过|\bskip\b)/g,"跳過"],[/跳至|先量|先報|先报|回到/g,"跳到"],[/从/g,"從"],[/(?:開始|开始)?(?:重新報|重新报|重报|重唸|重念)/g,"重報"],[/(從\s*[^\s，,。]{2,4}?)\s*(?:開始|开始)?(?:重報|重來|重来)/g,"$1重報"],[/\bimplant\b|植牙|植体/g,"植體"],[/(?:not?|without|無|无|沒有|没有|沒|没|未)\s*(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿|膿|脓)/g,"未溢膿"],[/(?:有\s*)?(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿)/g,"溢膿"],[/(?:更)?改(?:成|為|为)?/g,"改"],[/(?:沒有|没有|沒|没|無|无)\s*(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)|看不到\s*cej/g,"無退縮"],[/(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)/g,"退縮"],[/(?:牙齦|牙龈)?(?:蓋過|盖过)(?:\s*cej)?/g,"蓋過"],[/[換换]到?([上下])[顎腭颚]/g,"換$1顎"],[/[換换]到?外側/g,"換外側"],[/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g,"不對"],[/[換换]到?內側/g,"換內側"],[/绕回|繞迴|[換换][側邊面]/g,"繞回"],[/重来/g,"重來"],[/上[一1][颗顆]/g,"上一顆"],[/号/g,"號"],[new RegExp("(?<=[0-9一二三四五六七八號])\\s*(?:和|跟|與|及|還有)\\s*(?=[0-9一二三四十])","g"),"、"]],Lm=/^\s*(?:繞回|绕回|繞迴|[換换]到?(?:(?:內|内|外|頰|颊|唇|顎|腭|舌)[側侧]|[上下][顎腭颚])|換側|換邊|換面)/,Im=n=>Dm.reduce((t,[e,i])=>t.replace(e,i),n.toLowerCase()),Ec=n=>n.replaceAll("動搖度","M").replaceAll("根叉","F").replace(/上一顆|重來/g,"R").replace(/[零〇一二兩三四五六七八九幺]/g,t=>"0012234567891"["零〇一二兩三四五六七八九幺".indexOf(t)]).replace(/十([0-9]?)/g,(t,e)=>Pm(10+Number(e))).replace(/([MF])其餘正常/g,(t,e)=>"其餘"+e+"0").replace(/([MF])正常/g,(t,e)=>e+"0").replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g,"$1x").replace(/([MF][0-9d①-⑩])[度級级]/g,"$1"),Um=/[0-9①-⑩０-９⑴-⑽]/,Oa=/那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g,Nm=/^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞])+$/,Om=/1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g,ws="[零〇一二兩三四五六七八九幺十0-9０-９⑴-⑽]",Sh=RegExp("(?:"+ws+")+","y"),bh=RegExp("一(?:點|下|會|起|直|樣|定|邊|些|半)|"+ws+"+(?:秒|分鐘|個|次|天|週|歲|年|遍)","y"),Fm=RegExp("(?:動搖度|根叉)(?:其餘正常|正常|未檢查|沒檢查|沒有檢查|未記|d|"+ws+"[度級级]?)?|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞]|上一顆|重來|"+Oa.source+"|"+ws,"y"),Tc="\\s、,，。；;！!？?",km=RegExp("["+Tc+"]+|[^"+Tc+"]+","g"),Bm=RegExp("^["+Tc+"]"),Kr="",xa="",Uu="[ "+Kr+"]*",zm="[ 、"+Kr+"]*",Xi="[1-4][1-8]",Rf="外側|內側|缺牙|植體|M|F",Hm=RegExp("([2-4]?)([②-⑨])(?=(?: *、 *(?:"+Xi+"|[2-4]?[②-⑨])(?:號牙?)?)*(?:號|"+Uu+"(?:"+Rf+")))","g"),Vm=RegExp("(?<![0-9])((?:"+Xi+" *、 *)+)(?=[₁-₄][₁-₈])","g"),Gm=RegExp("((?:跳到|從) *)(?:("+Xi+")|([2-4]?)([②-⑨]))","g"),Wm=RegExp("((?:"+Xi+zm+")+)(?=[₁-₄][₁-₈]"+Uu+"缺牙)","g"),va=n=>n%10-Math.floor(n/10)>=4,wc=n=>{const t=[];for(let e=0;e<n.length;e+=2)t.push(n.slice(e,e+2).join("/"));return t.join(" ")},Zr=(n,t)=>{if(t===2)return wc(n);const e=[];for(let i=0;i<n.length;i+=3)e.push(n.slice(i,i+3).join("/"));return e.join(" ")};function jm(n,t){const e=[];let i=0;const s=r=>(r.lastIndex=i,r.exec(n)?.[0]??"");for(;i<n.length;){let r="",a="",o;for(;!s(bh)&&(o=s(Fm));)[r,i]=[r+o,i+o.length];if(i<n.length){const d=r.match(RegExp("(?:"+Oa.source+")+$"))?.[0]??"";[r,a]=[r.slice(0,r.length-d.length),d]}for(r&&e.push({piece:r,code:Ec(r.replace(Oa,""))});i<n.length&&((o=s(bh))||!s(Sh));)[a,i]=[a+(o||n[i]),i+(o.length||1)];if(!a)continue;const l=s(Sh),c=Ec(l).length%(t===1?3:2),u=l.slice(0,c),h=!c&&l.length<=6&&i+l.length===n.length,f=RegExp(ws+"$").exec(r)?.[0]??"";e.push({piece:a,lead:f,tight:!!f&&!!l&&a.length===2,code:xa,stretch:a,label:a+(c?u:h?l:""),drop:c||(h?l.length:0),whole:!!l&&!c,talk:a.length>1&&!c,open:!l||/^[上下這那]$/.test(a)&&l.length<2&&i+1===n.length})}return e}const Cf=n=>n.length>42?n.slice(0,40)+"…":n,Xm={"⊖":"負","⊕":"正","⊟":"減","⊞":"加"},$m={負:"⊖",负:"⊖","-":"⊖","−":"⊖","－":"⊖",minus:"⊖",正:"⊕","+":"⊕","＋":"⊕",plus:"⊕",減:"⊟",减:"⊟",加:"⊞"},qm=n=>n.replace(RegExp("(minus|plus|[負负正減减加]|[-−－+＋])(?=[\\s、,，]*"+ws+")","g"),(t,e,i,s)=>/[-−－+＋]/.test(e)&&/[0-9０-９]$/.test(s.slice(0,i))&&!RegExp("(?:退縮|蓋過)(?:"+ws+"|[-+\\s⊖⊕⊟⊞])*$").test(s.slice(0,i))?e:$m[e]),Pf=n=>n>=10?Af(+n):co(String(+n)),Ym="(1[0-9]|[0-9])\\s*/\\s*(1[0-9]|[0-9])";function Km(n,t,e=2){const i=E=>Wn(E,e),s=Im(sl(n).replaceAll("／","/")),r=(e===1?qm(s):s).replace(e===1?/(?:1[0-9]|[0-9])(?:\s*\/\s*(?:1[0-9]|[0-9]))+/g:RegExp(Ym,"g"),E=>" "+E.split("/").map(R=>Pf(R.trim())).join("")+" "),a=[],o=[],l=[];for(const E of r.match(km)??[]){if(Bm.test(E)){o.push({piece:E,code:/、/.test(E)?"、":" "});continue}const R=Ec(E.replace(Oa,"")).replace(/^((?:[0-9①-⑩]|號牙?)+)沒有$/,"$1缺牙");!R||Nm.test(R)?o.push({piece:E,code:R}):Um.test(R.replace(Om,""))?o.push(...jm(E,e)):(a.push(i(E)),o.push({piece:E,code:Kr}))}let c=o.map(E=>E.code).join("").replace(/([MF]) +(?=[0-9dx①-⑩])/g,"$1").replace(Gm,(E,R,w,x,y)=>R+Cn(w??(x||"1")+(un(y)-10))).replace(Hm,(E,R,w)=>(R||"1")+(un(w)-10)).replace(RegExp("("+Xi+")(?:號牙?|(?="+Uu+"(?:"+Rf+")))","g"),(E,R)=>Cn(R)).replace(/號牙?/g,"").replace(Wm,(E,R,w,x)=>{const y=E.match(RegExp(Xi,"g"));return!t.h.length&&!/[0-9①-⑩０-９⑴-⑽] *$/.test(x.slice(0,w))&&new Set(y).size===y.length&&y.every(D=>Nu(t,D))?E.replace(RegExp(Xi,"g"),Cn):E}).replace(Vm,E=>E.replace(RegExp(Xi,"g"),R=>(e===1||va(+R)?Cn:Am)(R)));const u=E=>i(E.map(R=>R.piece).join(""));o.forEach((E,R)=>{if(!E.stretch)return;const w=u(o.slice(0,R)),x=u(o.slice(R+1)),y=i(E.label),D=[];E.whole&&D.push({label:"不收「"+i(E.stretch)+"」，後面的數字照收",text:w+" "+x}),(!E.whole||E.drop)&&D.push({label:"略過這段",text:w+" "+x.slice(E.drop)}),l.push({label:y,note:"聽不懂「"+y+"」，裡面有數字，漏掉的話後面會錯位。",choices:D,said:i(E.stretch),items:[],offset:0,end:0,talk:E.talk?i(E.stretch):null,stretch:E.stretch,lead:E.lead,tight:E.tight,open:E.open&&!/\S/.test(u(o.slice(R+2)))})});const h=[],f=o.findIndex(E=>E.stretch),d=c.indexOf(xa),g=(e===1?Zm:Df)(d<0?c:c.slice(0,d),t);if(g.ask){const E=d<0?"":" "+u(o.slice(f));for(const R of g.ask.choices)R.text+=E;h.push({items:[],offset:0,end:0,...g.ask})}c=g.code+(d<0?"":c.slice(d)),e===2&&(c=rl(c));let v="",m=!1,p=!1;const M=new Set,S=new Set,_=new Set,A=new Map;for(const E of c){if(E==="、"&&(p=!0),E===Kr&&S.add(v.length),E===xa&&A.set(v.length,[...A.get(v.length)??[],l.shift()]),[" ","、",Kr,xa].includes(E)){m=!0;continue}p&&_.add(v.length),p=!1,m&&M.add(v.length),m=!1,v+=E}return{marked:v,starts:M,commas:_,talk:S,unread:A,asks:h,aside:a}}const Nu=(n,t)=>n.teeth.some(e=>!e.is_missing&&String(e.tooth)===t);function Zm(n){return{code:n.replace(new RegExp("(?<![0-9①-⑩０-９⑴-⑽₀-₉])(?:1[0-5]|[0-9])(?: +(?:1[0-5]|[0-9])(?![0-9①-⑩０-９⑴-⑽₀-₉]))+(?![0-9①-⑩０-９⑴-⑽₀-₉])","g"),t=>t.trim().split(/ +/).map(Pf).join(""))}}function Nr(n,t=15){let e=[[]];for(const i of n){const s=un(i),r=s>10&&i>="①"&&i<="⑩";e=e.flatMap(a=>r?[[...a,s],[...a,10,s-10]]:[[...a,s]]),e.length>64&&(e.length=64)}return e.filter(i=>i.every(s=>s<=t))}function Df(n,t){const e=n.replace(/([MF])[0-9①-⑩]/g,"$1$1");for(const{0:i,index:s}of e.matchAll(/[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g)){const r=e.slice(s+i.length),a=/^ *(?:近心|正中|遠心|都)*未?(?:出血|溢膿)/.test(r)&&i.slice(-2),o=a&&Nu(t,a)?i.slice(0,-2).trimEnd():i,l=Jm(o),c=l??Qm(i,r,t);if(!c)continue;const u=s+(c.skip??0),h=s+(l?o:i).length,f=g=>Wn(n.slice(0,u)+" ")+g+Wn(" "+n.slice(h)),d=n.slice(0,u)+c.code+n.slice(h);return c.choices?{code:d,ask:{label:Cf(Wn(n.slice(u,h)).trim()),note:c.note,choices:c.choices.map(({label:g,insert:v})=>({label:g,text:f(v)}))}}:(n=d,Df(n,t))}return{code:n}}const Fa=n=>" "+n.map(t=>t>=10?Af(t):co(String(t))).join("")+" ",Lf=n=>n.map(t=>({label:Cf(wc(t)),insert:wc(t)}));function Jm(n){const t=n.match(/[0-9①-⑩]+/g)?.find(r=>/[②-⑩]/.test(r)&&r[1]);if(!t)return null;let e=n.indexOf(t);n.slice(0,e).replace(/[ 、]/g,"").length%2&&(e=n.slice(0,e).search(/[^ 、][ 、]*$/));let i=[{values:[],deep:!1}];for(const r of n.slice(e).match(/[^ 、]+/g))for(const a of r){const o=un(rl(sl(a))),l=o>10&&r[1]&&/[②-⑩]/.test(a),c=({values:u,deep:h},...f)=>({values:[...u,...f],deep:h||a>="①"&&a<="⑩"&&f[0]>15});i=i.flatMap(u=>l?[c(u,o),c(u,10,o-10)]:[c(u,o)]),i.length>64&&(i.length=64)}if(i=i.filter(r=>r.values.length%2===0),!i.length)return null;const s=i.filter(r=>!r.deep);return s.length&&(i=s),i=i.map(r=>r.values),s.length===1?{skip:e,code:Fa(i[0])}:{skip:e,code:Fa(i[0]),note:"「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",choices:Lf(i.slice(0,6))}}function Qm(n,t,e){const i=n.match(/[^ 、]+/g);if(i.length<2||!i.every(a=>/^(?:[0-9]|1[0-5])$/.test(a))||!i.some(a=>a[1])||/^[ 、]*(?:[₁-₄]|未?(?:出血|溢膿))/.test(t)&&i.every(a=>Nu(e,a)))return null;const s=i.map(Number),r=[...i.join("")].map(Number);return s.length%2?null:r.length%2?{code:Fa(s)}:{code:Fa(r),note:"兩位數有兩種讀法。也可以改打 10/11 這種寫法。",choices:Lf([s,r])}}function Wn(n,t=2){return t===1&&(n=n.replace(/[０-９⑴-⑽]+/g,e=>" "+Zr([...e].map(un),1)+" ")),_a(rl(n).replace(/([₁-₄][₁-₈])/g," $1號").replace(/([١-٤][١-٨])/g," $1、").replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g,e=>/^[０-９①-⑩]{2}$/.test(e)&&/[０-９]/.test(e)?" "+[...e].map(i=>i>="①"&&i<="⑩"?un(i):i).join("/")+" ":e)).replace(/[①-⑩]/g,e=>" 十"+" 一二三四五六七八九"[un(e)-10].trim()+" ").replace(/([MF])x/g,"$1未檢查").replaceAll("R"," 重來 ").replaceAll("下顆"," 下一顆 ").replaceAll("M","動搖度").replaceAll("F","根叉").replace(/[⊖⊕⊟⊞]/g,e=>Xm[e]).replace(/[\u0001\u0002]/g," ")}function Se(n,t){if(!n)throw Error(t)}const on="[1-4][1-8]",Ai="(?:近心|正中|遠心)",Pi="[0-9①-⑩⑴-⑽]",No=n=>n.match(/../g),qe=n=>RegExp("^"+n),Be={signTeeth:qe("((?:"+on+")+)(未)?(出血|溢膿)"),sites:qe("((?:"+on+")+)(外側|內側)("+Ai+"+|都)(未)?(出血|溢膿)"),sideless:qe("("+on+")("+Ai+"+|都)(未)?(出血|溢膿)"),sign:qe("(外側|內側)?("+Ai+"+|都)?(未)?(出血|溢膿)"),missing:qe("((?:"+on+")+)缺牙"),implant:qe("((?:"+on+")+)植體"),grade:qe("((?:"+on+")+)([MF])([0-9dx①-⑩])"),entrance:qe("("+on+")?(外側|內側近心|內側遠心|內側|近心|遠心)F([0-9x①-⑩])"),rest:qe("其餘([MF])0"),restDry:qe("其餘未(出血|溢膿)"),next:qe("下顆"),wrap:qe("(繞回|換內側|換外側|換[上下]顎)"),notMissing:qe("不對(?=((?:"+on+")+)缺牙)"),back:qe("(?:R|重報|不對(?=[0-9①-⑩⑴-⑽]))"),again:qe("(從)?("+on+")(外側|內側)?重報"),jump:qe("跳到("+on+")(外側|內側)?"),skip:qe("("+on+")?(外側|內側)?跳過"),clear:qe("("+on+")清空"),change:qe("("+on+")?(外側|內側)?("+Ai+")?改("+Pi+"+)"),margin:qe("("+on+")?(外側|內側)?("+Ai+")?(退縮|蓋過)("+Pi+"+)"),signed:qe("(?:(?:"+on+")?(?:外側|內側)?(?:"+Ai+")?(?:退縮|蓋過)"+Pi+"*)?[⊖⊕⊟⊞](?:"+Pi+"|[⊖⊕⊟⊞])*"),noMargin:qe("("+on+")?(外側|內側)?("+Ai+")?無退縮")},tg=RegExp("^(?:"+on+")+缺牙"),Eh=RegExp("從("+on+")(外側|內側)?重報"),eg=RegExp("^(?:"+Pi+"\\s*(?=下顆))?(?:下顆)?((?:"+Pi+"|\\s)*)(?:下顆)?\\s*R"),Th=/[0-9①-⑩]/,qn=/[0-9①-⑩⑴-⑽]/,Os=n=>+(n==="內側"),ng=n=>bs[dn.indexOf(n)];function Ou(n,t){let e=structuredClone(n),i=[],s=[],r=[],a=[],o="",l="",c=new Set,u=new Set,h=new Set,f=new Map,d="",g=[],v=[],m=[],p=[],M=[];const S=new Map,_=$n(e),A=_===1,E=T=>{const V=je(e,T);return Se(V,"請確認目前象限與牙位 "+T),V},R=T=>{let V=E(T);return Se(!V.is_missing,T+" 已標記缺牙"),V},w=(T,V)=>T+" "+Me(V),x=e.h.at(-1);let y=x?Kt(E(x.n),x.j)[x.p]:null,D=x?{n:x.n,j:x.j}:null,U=null,F=!1,X=!1;const B=T=>{T?e.straddled=!0:delete e.straddled},I=T=>/^[₀-₉]{2}/.test(l.slice(T)),W=T=>/^[٠-٩]{2}/.test(l.slice(T)),z=T=>/^[０-９]{2}/.test(l.slice(T)),K=T=>I(T)||!z(T)&&Pn(e).some(V=>String(V.tooth)===o.slice(T,T+2)),nt=()=>{const T=oe(e);return T&&!T.wait?{n:T.t.tooth,j:T.j,p:T.p,step:3-T.left}:null},et=(T,V=l.length)=>Wn(Array.from(l.slice(T,V),(L,ht)=>(ht&&c.has(T+ht)?" ":"")+L).join(""),_),ft=T=>[...f.entries()].filter(([V])=>V>=T).reduce((V,[L,ht],xt,At)=>V+ht.map(qt=>" "+qt.said).join("")+" "+et(L,At[xt+1]?.[0]),et(T,[...f.keys()].find(V=>V>=T))),dt=T=>{const V=et(0,T);return tg.test(o.slice(T))?V:V.replace(/不對\s*$/," 重來 ")},gt=(T,V,L,ht,xt)=>{g.push({label:L,note:ht,items:[],offset:T,end:T+V,choices:xt.map(([At,qt])=>({label:At,text:dt(T)+" "+Wn(qt,_)+" "+ft(T+V)}))}),i.push(L+" 待確認")},Tt=(T,V)=>Ne(e)[e.leg].faces.findIndex(ht=>ht.t.tooth===T&&ht.j===V),Q=(T,V,L)=>{const ht=a.find(qt=>qt.n===T&&qt.j===V),xt=Kt(E(T),V),At=ht?ht.stored:xt.some(qt=>qt.pd!==null);return dt(ht?ht.offset:L)+(At?" "+T+"號"+Me(V)+"重報 ":" ")},$=()=>{const T=li(e);return Ne(e)[e.leg].faces.map(V=>({n:V.t.tooth,j:V.j})).filter(V=>T.includes(tr(V.n,V.j)))},mt=T=>$().every(V=>V.n===T.t.tooth&&V.j===T.j),Ct=T=>{const V=$(),[L]=V,ht=Y=>V.some(it=>it.n===Y.n&&it.j===Y.j),xt=a.filter(ht),At=V.filter(Y=>xt.find(it=>it.n===Y.n&&it.j===Y.j)?.stored??!xt.some(it=>it.n===Y.n&&it.j===Y.j)),{faces:qt}=Ne(e).find(Y=>Y.faces.some(it=>it.t.tooth===L.n&&it.j===L.j)),ge=qt.slice(qt.findIndex(Y=>Y.t.tooth===L.n)).map(Y=>({n:Y.t.tooth,j:Y.j,t:Y.t})).filter(Y=>Kt(Y.t,Y.j).some(it=>it.pd!==null)),k=Y=>Y.n+"號"+Me(Y.j)+"重報 ";return{label:"從 "+w(L.n,L.j)+" 重報",text:dt(xt[0]?.offset??T)+" "+(At.length?ge.every(ht)&&V.every(Y=>Y.j===L.j)?"從"+k(L):[...At].reverse().map(k).join("")+(At[0].n===L.n&&At[0].j===L.j?"":"跳到"+L.n+"號"+Me(L.j)+" "):"")}},vt=(T,{label:V,note:L,options:ht=[],range:xt=!1,open:At=!1,partial:qt=!1,fill:ge})=>{const k=nt(),Y=o.slice(T),it=Y.match(Eh);if(it){const[,Bt,ne]=it,xe=Tt(+Bt,ne?Os(ne):k?.j??oe(e)?.j),Oe=k?Tt(k.n,k.j):1/0;if(xe>=0&&xe<=Oe){i.push("放棄後面沒對齊的內容");for(const En of[...f.keys()])En<=T+it.index&&f.delete(En);const xi=$().filter(En=>{const P=Tt(En.n,En.j);return P>=0&&P<xe});return xt&&xi.length&&s.push(xi.map(En=>w(En.n,En.j)).join("、")+" 沒有對齊過，你從 "+Bt+" 重報，請核對。"),T+it.index}}const St=Y.match(eg),Rt=$(),Yt=e.h.at(-1);if(St&&Rt.length===1&&Rt[0].n===Yt.n&&Rt[0].j===Yt.j&&St[1].replace(/\s/g,"").length<6){const Bt=T+St[0].length-1;i.push("放棄後面沒對齊的內容");for(const ne of[...f.keys()])ne<=Bt&&f.delete(ne);return Bt}const ye=[];xt&&Rt.some(Bt=>Bt.n!==k?.n||Bt.j!==k.j)?ye.push(Ct(T)):k?ye.push({label:"從這一面重報",text:Q(k.n,k.j,T)}):ye.push({label:"從這裡重報",text:dt(T)});for(const Bt of k?p:[])Bt.n===k.n&&Bt.j===k.j&&ye.push({label:"前面那句是 "+Bt.tooth+" 號牙，不是深度",text:Bt.text});g.push({label:V,note:L,items:[],offset:T,end:T,halt:!0,since:Y.slice(1).match(/下顆|R/g)?.length??0,open:At,partial:qt,at:k&&{n:k.n,j:k.j,p:k.p},choices:[...ye,...ht]});for(const Bt of ge??[]){const ne=oe(e);if(!ne||ne.wait)break;Dt(ne,[Bt],T,1)}throw Error(L)},Xt=()=>{const T=oe(e),V=Ne(e)[T.leg].faces,L=Tt(T.t.tooth,T.j);return V.slice(L+1).find(ht=>Kt(ht.t,ht.j).every(xt=>xt.pd===null))?.t.tooth},Zt=()=>{const T=$(),V=nt()??T.at(-1),[L=V]=T;return L.n!==V.n||L.j!==V.j?w(L.n,L.j)+"到 "+w(V.n,V.j):w(V.n,V.j)},N=T=>A?T.left+" 個數字":T.left+" 組",he=(T,V,L)=>{const ht=oe(e);if(!ht||ht.wait||ht.left===3)return null;const xt=Xt(),At=ft(T+V),qt=mt(ht);return vt(T,{label:L,range:!0,note:w(ht.t.tooth,ht.j)+"還差 "+N(ht)+"就說「"+L+"」。"+(qt?"":Zt()+" 沒有對齊，")+"後面的還沒存。",options:xt&&qt&&qn.test(_a(At))&&L==="下一顆"?[{label:ht.t.tooth+" 先留白，後面從 "+xt+" 照收",text:Q(ht.t.tooth,ht.j,T)+" 跳到"+xt+"號 "+At}]:[]})},zt=()=>{const T=$().map(V=>tr(V.n,V.j)).filter(V=>!lr(e).includes(V));vr(e,li(e).filter(V=>!T.includes(V))),F=!0,B(!1)},Vt=()=>{const T=$();el(e,[...lr(e),...T.map(V=>tr(V.n,V.j))]);for(const V of T)M.some(L=>L.n===V.n&&L.j===V.j)||M.push(V)},Ot=T=>{const V=oe(e),L=V&&!V.wait;for(const xt of T)Na(e,xt,!0),i.push(xt+" 缺牙");const ht=oe(e);L&&(!ht||ht.wait&&!ht.gaps.length)&&Vt()},ae=(T,V)=>{const L=No(V[1]).map((xt,At)=>({n:+xt,at:T+At*2})),ht=L.findIndex(xt=>I(xt.at));return{teeth:L,doubtful:nt()?ht<0?L.length-1:ht:0}},Lt=T=>{const V=T.slice(1).map((L,ht)=>Math.sign(L-T[ht]));return V.every(L=>L&&L===V[0])},O=(T,V)=>{const{teeth:L,doubtful:ht}=ae(T,V),xt=nt()?.step;return L.every(At=>K(At.at))&&(!ht||Lt(L.map(At=>At.n)))&&!(xt&&ht&&(xt+ht)%3===0&&L.slice(0,ht).every(At=>!W(At.at)&&!va(At.n)))},at=(T,V,L)=>{const{teeth:ht,doubtful:xt}=ae(T,V);if(!xt)return ht.map(ge=>ge.n);const At=V[0].slice(V[1].length),qt=ge=>ge.map(k=>k.n).join("、");return gt(T,V[0].length,qt(ht)+L,qt(ht.slice(0,xt))+" 是牙號，還是深度？",Array.from({length:xt+1},(ge,k)=>[(k?"深度 "+ht.slice(0,k).map(Y=>[...String(Y.n)].join("/")).join(" ")+"，":"")+qt(ht.slice(k))+" 號"+L,ht.map((Y,it)=>(it<k?co:Cn)(String(Y.n))).join("")+At])),[]},ct=T=>T==="都"?dn:T.match(RegExp(Ai,"g")),C=(T,V,L)=>Kt(T,V).find(ht=>ht.site===ng(L)),b=T=>{const V=nt();return!!V&&ct(T).every(L=>kn(V.j,V.p)===L||C(E(V.n),V.j,L).pd!==null)},G={出血:"bop",溢膿:"pus"},tt=(T,V,L,ht,xt,At=!0)=>{const qt=R(T),ge=ct(L).filter(k=>C(qt,V,k).pd===null);for(const k of ct(L))C(qt,V,k)[G[xt]]=!ht;ge.length&&!ht&&r.push(w(T,V)+ge.join("、")),i.push(w(T,V)+(L==="都"?"三點":L)+" "+ht+xt),D={n:T,j:V,said:At}},ut=T=>Pn(e).some(V=>V.tooth===T&&Xn(V).some(L=>L.pd!==null)),rt=T=>(!a.length||nt()?.step===0)&&ut(T),Ft=T=>{const V=Math.floor(T/10);return V>=2&&T%10-V<=3},lt=T=>{const V=d.match(Be.signTeeth);if(!V)return null;const L=No(V[1]),ht=T+2*L.length-2,xt=L.every((ge,k)=>!k||h.has(T+2*k)),At=!A&&!I(ht)&&nt();if(!xt&&(!Lt(L)||qn.test(o[T-1]??"")||At?.step)||At&&Ft(+L.at(-1))&&!(L.length>1&&xt&&L.every(ge=>ut(+ge))))return null;const qt=No(V[1]).map((ge,k)=>({n:+ge,offset:T+k*2,depth:null}));return qt.every(ge=>K(ge.offset))?{items:qt,no:!!V[2],what:V[3],label:qt.map(ge=>ge.n).join("、")+(V[2]??"")+V[3],offset:T,end:T+V[0].length}:null},wt=T=>{let V=T,L=T;for(;V>0&&!c.has(V)&&qn.test(o[V-1]);)V--;for(;L<o.length&&qn.test(o[L])&&!(++L!==T&&c.has(L)););return{from:V,to:L}},Dt=(T,V,L,ht)=>{const{t:xt,j:At,p:qt,left:ge}=T,k=xt.tooth;if(ge===3){const it=_t(T.leg),St=it.indexOf(k),Rt=e.h.at(-1),Yt=X?St-1:Rt&&Rt.j===At&&it.includes(Rt.n)?it.indexOf(Rt.n):T.leg&&!e.at?St-1:e.at?it.indexOf(e.at)-1:-1,ye=it.slice(Yt+1,St),Bt=ye.filter(xe=>E(xe).is_missing),ne=ye.filter(xe=>!E(xe).is_missing);Bt.length&&s.push(Bt.join("、")+" 缺牙，請確認本組屬於 "+k),ne.length&&s.push(ne.join("、")+" 之前已經報過，這組記到 "+k+"，請核對")}X=!1;const Y=ge<3&&!a.some(it=>it.n===k&&it.j===At);y=Kt(xt,At)[qt],vf(e,xt,At,qt,{pd:V[0],al:V[1]}),vr(e,[...li(e),tr(k,At)]),D={n:k,j:At},a.push({n:k,j:At,p:qt,step:3-ge,done:ge===1,offset:L,size:ht,stored:Y}),F=!1,i.push(k+" "+Me(At)[0]+kn(At,qt).replace(/心|正/,"")+" "+V.join("/"))},_t=T=>{const V=e.teeth.filter(ht=>ht.is_missing);for(const ht of V)ht.is_missing=!1;const L=Ne(e)[T].faces.map(ht=>ht.t.tooth);for(const ht of V)ht.is_missing=!0;return L},It=()=>{const T=oe(e);return T?.wait?T.gaps:Ne(e).slice(0,e.leg+1).flatMap(V=>V.faces).filter(V=>Kt(V.t,V.j).some(L=>L.pd===null)&&!To(V.t,V.j))},te=T=>{const V=Ne(e)[e.leg].faces,L=V.slice(-T.length);return T.length&&T.length<=2&&T.length<V.length&&Ne(e)[e.leg+1]&&T.every((ht,xt)=>ht.t===L[xt].t&&ht.j===L[xt].j&&!ht.t.is_implant&&!Ua(ht.t))?T.map(ht=>ht.t.tooth):[]},$t=(T,V)=>te(It()).includes(T.tooth)&&Tt(T.tooth,V)>=0,Ut=T=>{const V=Ne(e)[e.leg+1].faces.find(L=>!T.includes(L.t.tooth)&&Kt(L.t,L.j).some(ht=>ht.pd===null));return V?"，從 "+w(V.t.tooth,V.j)+"接著報":"，換邊"},fe=(T,V)=>{const L=o.slice(T),ht=L.search(/缺牙/);if(ht<2||!RegExp("^(?:"+Pi+"|下顆)*$").test(L.slice(0,ht)))return null;const xt=[];let At=ht;for(;At>=2&&V.includes(+L.slice(At-2,At))&&!xt.includes(+L.slice(At-2,At))&&(I(T+At-2)||W(T+At-2)||At===2);)At-=2,xt.unshift(+L.slice(At,At+2));return xt.length?{teeth:xt,at:T+At,length:ht+2-At}:null},j=(T,V)=>{const L=he(T,V[0].length,"繞回");if(L!==null)return L;const ht=oe(e);Se(ht,"這裡已經量完"),Se(e.h.length,"請先完成外側三個位點");let xt=It(),At=te(xt);const qt=T+V[0].length;for(let St,Rt=qt;At.length&&(St=fe(Rt,At),!!St);Rt=St.at+St.length)Ot(St.teeth),S.set(St.at,St.length),xt=It(),At=te(xt);if(At.length){const St=o.slice(qt),Rt=St.match(Be.jump)??St.match(RegExp("^"+Eh.source));if(Rt&&Ne(e)[e.leg].faces.some(Yt=>Yt.t.tooth===+Rt[1]&&(!Rt[2]||Os(Rt[2])===Yt.j)))return i.push("先不繞回"),qt}const ge=Ne(e);if(xt.length){const St=[...new Set(xt.map(xe=>xe.j))].map(xe=>Me(xe)+" "+xt.filter(Oe=>Oe.j===xe).map(Oe=>Oe.t.tooth).join("、")).join("，"),Rt=xt[0],Yt=$().length?Zt():"",ye="跳到"+Rt.t.tooth+"號"+Me(Rt.j),Bt=At.join("、"),ne=Yt?[Ct(T)]:[];throw g.push({label:"繞回",note:At.length?Bt+" 還沒報。缺牙請說「"+Bt+" 缺牙」，或點下面。"+(Yt&&Bt+" 還在的話，先看 "+$().at(-1).n+" 的數字對不對，不對就是前面漏了一面。"):St+" 還沒報完，還不能換邊。"+(Yt&&Yt+" 沒有對齊，前面可能漏報了一面。"),items:[],offset:T,end:T,halt:!0,forgotten:At.length?At:void 0,at:{n:Rt.t.tooth,j:Rt.j},choices:[...At.length?[{label:Bt+" 缺牙"+Ut(At),text:dt(T)+" "+Wn(At.map(xe=>Cn(String(xe))).join("")+"缺牙",_)+" "+et(T)}]:ne,{label:"回去報 "+w(Rt.t.tooth,Rt.j),text:dt(T)+" "+ye+" "},{label:"這幾面留白，換邊",text:dt(T)+" "+xt.map(xe=>xe.t.tooth+"號"+Me(xe.j)+"跳過").join(" ")+" "+et(T)},...At.length?ne:[]]}),Error(g.at(-1).note)}const k=ge[e.leg+1],[,Y]=V;Se(k,"這裡已經量完"),Se(Y==="繞回"||Y==="換內側"&&k.j===1||Y==="換外側"&&k.j===0||k.jaw===Y.slice(1)&&k.jaw!==ge[e.leg].jaw,"接下來是"+k.name+"，請確認要去的地方"),zt(),Uo(e,e.leg+1),X=!0;const it=oe(e);return i.push("繞回 "+(it?w(it.t.tooth,it.j):k.name)),y=D=null,null},yt=(T,V)=>{const L=R(T),ht=Ne(e),xt=V?Os(V):oe(e)?.j??ht[e.leg].j,At=ht.findIndex(qt=>qt.j===xt&&qt.faces.some(ge=>ge.t===L));return{t:L,j:xt,leg:At}},Pt=(T,V,L,ht)=>{const xt=Ht(T,V);if(!xt)return null;const{n:At,j:qt}=xt,ge=E(At),k=L.map(it=>C(ge,qt,it)),Y=V[0].replace(RegExp(Pi+"+$"),"")+(ht??"");return k.some(it=>it.pd===null)?vt(T,{label:Y,note:w(At,qt)+"還沒有深度，先報深度才能記牙齦邊緣。"}):ht&&k.some((it,St)=>it.pd+ht[St]<0)?vt(T,{label:Y,note:w(At,qt)+"算出來 AL 會小於 0，有一個量錯了，請重量。",options:[{label:"先不收牙齦邊緣",text:dt(T)+" "+ft(T+V[0].length)}]}):(k.forEach((it,St)=>Object.assign(it,ht?{margin_mm:ht[St],cej:null}:{margin_mm:null,cej:"hidden"})),i.push(w(At,qt)+L.map((it,St)=>ht?it+(ht[St]<0?" 蓋 "+-ht[St]:" 退 "+ht[St])+(ge.is_implant?"":"，AL "+Qi(ge,k[St])):it+" 看不到 CEJ").join("、")),D={n:At,j:qt},null)},Ht=(T,V)=>{const L=+(V[1]??D?.n),ht=V[2]?Os(V[2]):L===D?.n?D.j:void 0;if(Se(L,"請先報數，或說出牙號和位置"),R(L),ht!==void 0)return{n:L,j:ht};const xt=V[0].slice(V[1].length);return gt(T,V[0].length,et(T,T+V[0].length).trim(),L+" 是哪一側？",[...[0,1].map(At=>[L+" 號"+Me(At),Cn(String(L))+Me(At)+l.slice(T+V[1].length,T+V[1].length+xt.length)])]),null},Mt=(T,V)=>tl(e,T,V).map(L=>kn(V,L));try{if(!A)for(const[,T,V]of t.replaceAll("／","/").replace(/[０-９]/g,_a).matchAll(/(\d+)\s*\/\s*(\d+)/g))Se([T,V].every(L=>/^(?:1[0-9]|[0-9])$/.test(L)),"PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。");for({marked:l,starts:c,commas:h,talk:u,unread:f,asks:g,aside:v}=Km(t,e,_),d=o=_a(l);;){let T,V=null;const L=o.length-d.length,ht=!A&&qn.test(d[0]??"")&&!I(L);for(const k of ht?[L,L+1]:[L]){const Y=nt(),it=k>L;u.delete(k)&&Y&&(Y.step||it)&&m.push(Y.n+"-"+Y.j);const St=f.get(k);if(!St||V!==null)continue;const[Rt,...Yt]=St;if(Rt.talk&&!it){v.push(Rt.talk),Y&&(Y.step||Rt.tight)&&m.push(Y.n+"-"+Y.j),Yt.length?f.set(k,Yt):f.delete(k),V=L;continue}V=vt(L,{...Rt,label:it?Rt.lead+Rt.stretch:Rt.label,options:Rt.choices})}if(V!==null){d=o.slice(V);continue}if(S.has(L)){d=d.slice(S.get(L)),S.delete(L);continue}if(!d)break;const xt=k=>k===null?!1:(d=o.slice(k),!0);if(L>=(g.at(-1)?.end??0)&&(!A||I(L))){const k=lt(L);if(k){for(const Y of k.items)R(Y.n);g.push(k)}}const At=g.at(-1),qt=At?.items.find(k=>k.offset===L);if(qt&&!I(L)){const k=nt();qt.depth=k&&{n:k.n,j:k.j,p:k.p}}const ge=A&&qn.test(d[0])&&!I(L);if(qt&&!qt.depth)T=[d.slice(0,At.end-L)],i.push(At.label+" 待確認");else if(ge){const{to:k}=wt(L),Y=oe(e),it=l.slice(L,k),St=o.slice(k).match(/^(未)?(出血|溢膿)/);if(Se(Y,qr(p)+"本象限已完成，請切換象限或補註"),Y.wait)T=pt(Y,L);else{const Rt=Oe=>Y.left===3?Oe%3===0:Oe===Y.left,Yt=Nr(it),ye=Yt.filter(Oe=>Rt(Oe.length)),Bt=o.slice(k-2,k),ne=St&&k-L>=2&&!ye.length&&K(k-2)&&Nr(it.slice(0,-2)).filter(Oe=>!Oe.length||Rt(Oe.length));let xe=ye;if(ne?.length&&(xe=ne,!ne[0].length)){const Oe=Bt+(St[1]??"")+St[2];R(Bt),T=[Bt+St[0]],g.push({items:[{n:+Bt,offset:L,depth:null}],no:!!St[1],what:St[2],label:Oe,offset:L,end:L+T[0].length}),i.push(Oe+" 待確認")}if(!T){!xe.length&&k===o.length&&!f.has(k)&&Yt.some(P=>P.length<Y.left)&&(xe=Yt.filter(P=>P.length<Y.left));const xi=[...it].map(un).join(" ");if(xe.length!==1){const P=vt(L,{label:Wn(it,1).trim(),note:xe.length>1?"「"+xi+"」有不同的拆法，請選一種。":Y.left<3?w(Y.t.tooth,Y.j)+"還差 "+N(Y)+"，這段的數量不對。":"「"+xi+"」不是三個一組，"+w(Y.t.tooth,Y.j)+" 沒有對齊。",open:k===o.length,partial:k===o.length&&Yt.length===1,fill:k===o.length&&Yt.length===1?Yt[0]:null,options:xe.length>1?xe.slice(0,4).map(Z=>({label:Zr(Z,1),text:dt(L)+" "+Zr(Z,1)+" "+ft(k)})):[]});if(xt(P))continue}let En=L;for(const P of xe[0])Dt(oe(e),[P],En,1),En=Math.min(En+1,k-1);T=[o.slice(L,ne?.length?k-2:k)]}}}else if((T=d.match(Be.notMissing))&&O(L+2,[T[1]+"缺牙",T[1]])){const k=e.h.at(-1)?.n;if(No(T[1]).includes(String(k))){const{j:Y}=e.h.at(-1);bl(e,E(k),Y),i.push("清掉 "+w(k,Y));for(let it=a.length-1;it>=0;it--)a[it].n===k&&a[it].j===Y&&a.splice(it,1);y=D=null}}else if((T=d.match(Be.missing))&&O(L,T)){const k=at(L,T,"缺牙"),Y=k.filter(it=>Ua(E(it)));Y.length?gt(L,T[0].length,k.join("、")+"缺牙",Y.join("、")+" 已有檢查資料，標成缺牙會清掉。",[["清掉 "+Y.join("、")+" 的資料，標成缺牙",Y.map(it=>Cn(String(it))+"清空").join("")+k.map(it=>Cn(String(it))).join("")+"缺牙"],["略過「"+k.join("、")+"缺牙」",""]]):Ot(k)}else if((T=d.match(Be.implant))&&O(L,T))for(const k of at(L,T,"植體")){const Y=R(k);Y.furcation!==null?gt(L,T[0].length,k+"植體",k+" 已經記了根叉，植體沒有根叉。",[["清掉根叉，標成植體",Cn(String(k))+"Fx"+Cn(String(k))+"植體"],["略過「"+k+"植體」",""]]):(Y.is_implant=!0,delete Y.unsure,i.push(k+" 植體"))}else if((T=d.match(Be.clear))&&I(L)){const k=E(T[1]).tooth;Na(e,k,!1),i.push(k+" 清空"),y=D=null}else if((T=d.match(Be.entrance))&&(!T[1]||K(L))){const k=T[1]??U;Se(k,"請說出牙號，例如「16 外側根叉二」");const Y=R(k),it=T[3]==="x"?null:un(T[3]),St={外側:"buccal",內側:"lingual",近心:"mesial",遠心:"distal"}[T[2].slice(-2)],Rt=si("furcation",Y.furcation_scale);T[1]&&nt()&&!I(L)&&at(L,T,""),Se(Es(Y),k+" 未開放根叉紀錄"),Se(!Y.is_implant,k+" 是植體，沒有根叉"),Se(Mf(Y).includes(St),k+" 的根叉沒有"+T[2]+"這個入口"),Se(it===null||Ia("furcation",Y.furcation_scale,it),"根叉目前用「"+Rt.name+"」，沒有 "+it+" 級"),xm(Y,St,it),U=k,i.push(k+" "+T[2]+"根叉 "+(it??"未記"))}else if((T=d.match(Be.grade))&&O(L,T)){const k=T[2]==="F"?"furcation":"mobility",Y=T[3]==="d"?"D":T[3]==="x"?null:un(T[3]),it=Ze[k]+" "+(Y??"未記");for(const St of at(L,T,it)){const Rt=R(St),Yt=si(k,Rt[k+"_scale"]);if(Se(k==="mobility"||Es(Rt),St+" 未開放根叉紀錄"),k==="furcation"&&Rt.is_implant){gt(L,T[0].length,St+it,St+" 是植體，沒有根叉。",[["不收「"+St+it+"」",""]]);continue}Se(Y===null||Ia(k,Rt[k+"_scale"],Y),Ze[k]+"目前用「"+Yt.name+"」，只能記 "+Yt.grades[0][0]+" 到 "+Yt.grades.at(-1)[0]),Mr(Rt,k,Y),U=St,i.push(St+" "+it)}}else if(T=d.match(Be.rest)){const k=T[1]==="F"?"furcation":"mobility",Y=wo(e,k).length;Iu(e,k),i.push(Ze[k]+"其餘正常 "+Y+" 顆")}else if((T=d.match(Be.sites))&&O(L,T)){const k=Os(T[2]),Y=T[4]??"";for(const it of at(L,T,T[2]+T[3]+Y+T[5]))tt(it,k,T[3],Y,T[5])}else if(T=d.match(Be.restDry)){const k=G[T[1]],Y=Pn(e).flatMap(Xn).filter(it=>it.pd!=null&&it[k]==null);Se(Y.length,"沒有已量測而未記"+T[1]+"的位點");for(const it of Y)it[k]=!1;i.push("其餘 "+Y.length+" 點未"+T[1])}else if((T=d.match(Be.sideless))&&K(L)&&(I(L)||va(+T[1])||!b(T[2])||rt(+T[1]))){const k=R(T[1]),Y=oe(e),it=[0,1].filter(Bt=>ct(T[2]).every(ne=>C(k,Bt,ne).pd!==null)),St=!I(L)&&!va(k.tooth)&&L>0&&qn.test(o[L-1]);if((!Y||Y.wait)&&it.length===1&&!St){tt(k.tooth,it[0],T[2],T[3]??"",T[4]),d=d.slice(T[0].length);continue}const Rt=R(T[1]).tooth,Yt=T[2]+(T[3]??"")+T[4],ye=!I(L)&&b(T[2]);gt(L,T[0].length,Rt+Yt,Y?.wait&&St?"這一側已經報滿，"+Rt+" 是牙號，還是前面多報了一組？":Rt+" 是哪一側？",[...[0,1].map(Bt=>[Rt+" 號 "+Me(Bt)+Yt,Cn(String(Rt))+Me(Bt)+Yt]),...ye?[["深度 "+[...String(Rt)].join("/")+"，再記"+Yt,co(String(Rt))+Yt]]:[]]),Y?.wait&&St&&$().length&&g.at(-1).choices.unshift({...Ct(L),label:"前面多報了一組，"+Ct(L).label})}else if(T=d.match(Be.sign)){const k=T[3]??"",Y=T[4];if(T[1]||T[2]){const it=T[2];Se(D&&it,"請說出牙號和位點，例如「16 外側近心出血」");const St=T[1]?Os(T[1]):D.j,Rt=R(D.n),Yt=ct(it).filter(ye=>C(Rt,St,ye).pd===null);if(Yt.length&&!D.said){const ye=w(D.n,St)+Yt.join("、"),Bt=vt(L,{label:T[0],range:!0,note:ye+"還沒有數字，可能漏報了一組。",options:[{label:"先不收「"+T[0]+"」",text:dt(L)+" "+ft(L+T[0].length)}]});if(xt(Bt))continue}tt(D.n,St,it,k,Y,D.said)}else{Se(y,"請指定"+Y+"位點或接在數值對後方");const it=a.length?e.h.at(-1):x;y[G[Y]]=!k,i.push((a.length?"":"前一批最後一點 ")+w(it.n,it.j)+kn(it.j,it.p)+" "+k+Y)}}else if(T=d.match(Be.next)){if(xt(he(L,T[0].length,"下一顆")))continue;const k=oe(e);if(k&&!k.wait&&(F||!a.length&&!e.h.length)){const Y=w(k.t.tooth,k.j),it=vt(L,{label:"下一顆",note:Y+"還沒有數字就說「下一顆」，可能漏聽了一整面。",options:[{label:Y+" 留白，往下一顆",text:dt(L)+" 跳過 "+ft(L+T[0].length)},{label:"不收這句「下一顆」",text:dt(L)+" "+ft(L+T[0].length)}]});if(xt(it))continue}zt()}else if(T=d.match(Be.wrap)){if(xt(j(L,T)))continue}else if((T=d.match(Be.skip))&&(!T[1]||I(L))){const k=oe(e),{t:Y,j:it}=T[1]||T[2]?yt(T[1]??k?.t.tooth,T[2]):{t:k?.t,j:k?.j};if(Se(Y&&(T[1]||!k.wait),"這一側沒有要跳過的牙"),Kt(Y,it).some(St=>St.pd!==null)){const St=w(Y.tooth,it),Rt=vt(L,{label:et(L,L+T[0].length).trim(),range:!0,note:St+"已經有數字，跳過會清掉。",options:[{label:"清掉 "+St+"，留白",text:Q(Y.tooth,it,L)+" "+Y.tooth+"號"+Me(it)+"跳過 "+ft(L+T[0].length)}]});if(xt(Rt))continue}$t(Y,it)&&Vt(),lo(Y,it,!0),i.push(w(Y.tooth,it)+" 留白"),k&&Y===k.t&&it===k.j&&zt(),F=!1,X=!0,y=D=null}else if(T=d.match(Be.jump)){if(xt(he(L,T[0].length,et(L,L+T[0].length).trim())))continue;const{t:k,j:Y,leg:it}=yt(T[1],T[2]),St=k.tooth;Kt(k,Y).every(Rt=>Rt.pd!==null)?gt(L,T[0].length,"跳到 "+St,w(St,Y)+"已經有數字了。",[["重報 "+w(St,Y),Cn(String(St))+Me(Y)+"重報"],["略過「跳到 "+St+"」",""]]):($t(k,Y)&&Vt(),lo(k,Y,!1),zt(),Uo(e,it,St),i.push("跳到 "+w(St,Y)),X=!0,F=!1,y=D=null)}else if((T=d.match(Be.again))&&I(L+!!T[1])){const{t:k,j:Y,leg:it}=yt(T[2],T[3]),St=Ne(e)[it].faces,Rt=St.findIndex(Bt=>Bt.t===k),Yt=T[1]?St.slice(Rt):[St[Rt]],ye=Yt.filter(Bt=>Kt(Bt.t,Bt.j).some(ne=>ne.pd!==null));for(const Bt of Yt)bl(e,Bt.t,Bt.j);a=a.filter(Bt=>!Yt.some(ne=>ne.t.tooth===Bt.n&&ne.j===Bt.j)),Uo(e,it,k.tooth),i.push((T[1]?"從 ":"")+w(k.tooth,Y)+" 重報"+(ye.length>1?"，清掉 "+ye.length+" 面":"")),B(!1),X=!0,F=!1,y=D=null}else if(T=d.match(Be.back)){Se(e.h.length,"沒有可回退的紀錄");const{n:k,j:Y}=e.h.at(-1);bl(e,E(k),Y),a=a.filter(it=>it.n!==k||it.j!==Y),Uo(e,Ne(e).findIndex(it=>it.j===Y&&it.faces.some(St=>St.t.tooth===k)),k),F=!1,B(!1),X=!0,i.push("重填 "+w(k,Y)),y=D=null}else if((T=d.match(Be.change))&&(!T[1]||K(L))){const k=L+T[0].length-T[4].length,Y=A?wt(k).to:k+2;T[0]=o.slice(L,Y);const it=A?Nr(l.slice(k,Y)).filter(Oe=>Oe.length===1):[[...T[4].slice(0,2)].map(un)];Se(it.length===1&&it[0].length===_,A?"請說要改成幾 mm":"請說 PD 和 AL 兩個數字");const St=Ht(L,T);if(!St){d=o.slice(Y);continue}const{n:Rt,j:Yt}=St,ye=E(Rt),Bt=T[3]??(T[1]||T[2]||!y?null:dn[bs.indexOf(y.site)]),ne=Bt&&C(ye,Yt,Bt);if(Se(ne,"請說出是近心、正中還是遠心"),ne.pd===null){const Oe=vt(L,{label:et(L,L+T[0].length).trim(),note:w(Rt,Yt)+Bt+"還沒有數字，不能改。"});if(xt(Oe))continue}const xe=A?ne.pd:ne.pd+"/"+ne.al;Se(!A||ne.margin_mm===null||it[0][0]+ne.margin_mm>=0,w(Rt,Yt)+Bt+"算出來 AL 會小於 0，請重量"),Object.assign(ne,{pd:it[0][0],al:A?null:it[0][1]}),i.push(w(Rt,Yt)+Bt+" "+xe+" 改成 "+it[0].join("/")),y=ne,D={n:Rt,j:Yt}}else if(T=d.match(Be.signed)){const k=T[0].search(/[⊖⊕⊟⊞][^⊖⊕⊟⊞]*$/)+L+1;let{to:Y}=wt(k);for(;Y-k<3&&!RegExp(Ai).test(T[0])&&wt(k).to===k+1&&wt(Y).to===Y+1;)Y++;T[0]=o.slice(L,Y),gt(L,T[0].length,et(L,L+T[0].length).trim(),"聽到正負號，各家的意思不同，所以沒有記。牙齦退到 CEJ 以下請說「退縮」，蓋過 CEJ 請說「蓋過」，後面只報數字。",[["先不收這段，等一下重說",""]])}else if((T=d.match(Be.margin)??d.match(Be.noMargin))&&(!T[1]||K(L)))if(!A)gt(L,T[0].length,et(L,L+T[0].length).trim(),"現在是 PD、AL 成對報，AL 已經報了，不收牙齦邊緣。",[["不收這段",""]]);else if(T[4]){const k=L+T[0].length-T[5].length,{to:Y}=wt(k);T[0]=o.slice(L,Y);const it=Ht(L,T);if(!it){d=o.slice(Y);continue}const{n:St,j:Rt}=it,Yt=T[3]?[T[3]]:Mt(St,Rt),ye=Nr(l.slice(k,Y)).filter(Bt=>Bt.length===Yt.length);if(ye.length!==1){const Bt=l.slice(k,Y),ne=Nr(Bt).filter(xe=>xe.length===1);gt(L,T[0].length,et(L,Y).trim(),ne.length===1?T[4]+"是哪一點？":T[4]+"要三個數字，或說出是哪一點。",[...ne.length===1&&!T[3]?Yt.map(xe=>[xe+T[4]+" "+ne[0][0],(T[1]?Cn(T[1]):"")+(T[2]??"")+xe+T[4]+Bt]):[],["不收這段",""]])}else{const Bt=Pt(L,T,Yt,ye[0].map(ne=>T[4]==="蓋過"&&ne?-ne:ne));if(xt(Bt))continue}}else{const k=Pt(L,T,T[3]?[T[3]]:dn,null);if(xt(k))continue}else if(I(L)){const k=+d.slice(0,2),Y=d.slice(2);R(k),Se(Th.test(Y[0]??"")||qn.test(Y[0]??"")||/^(?:下顆|$)/.test(Y),k+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");const it=oe(e);if(!Y&&it?.t.tooth!==k)throw Error(k+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");if(Se(it,qr(p)+"本象限已完成，請切換象限或補註"),T=[d.slice(0,2)],it.wait)T=pt(it,L);else if(it.t.tooth!==k){const St=Ne(e)[e.leg].faces,Rt=St.find(Bt=>Bt.t.tooth===k),Yt=Rt&&Kt(Rt.t,Rt.j).every(Bt=>Bt.pd!==null),ye=he(L,2,k+"號")??vt(L,{range:!0,label:k+"號",note:"接下來應該是 "+w(it.t.tooth,it.j)+"，你說 "+k+"。前面可能多報或少報了一面。",options:Rt?[{label:Yt?"重報 "+w(k,Rt.j):"就從 "+k+" 開始，中間先留白",text:dt(L)+" "+(Yt?k+"號"+Me(Rt.j)+"重報 ":"跳到"+k+"號 ")+ft(L+2)}]:[]});if(xt(ye))continue}else if(it.left<3){if(xt(he(L,2,k+"號")))continue}else zt();F=!1}else if(!A&&qn.test(d[0])&&/^.[^0-9①-⑩]/.test(d)){const k=oe(e),Y=k&&!k.wait&&Xt(),it=d.slice(1).match(Be.next),St=vt(L,{range:!0,label:un(d[0])+(it?" 下一顆":""),note:(k&&!k.wait?w(k.t.tooth,k.j)+"的":"")+"「"+un(d[0])+"」沒有成對，漏了一個數字。後面的還沒存。",options:it&&Y&&mt(k)&&qn.test(o.slice(L+1))?[{label:k.t.tooth+" 先留白，後面從 "+Y+" 照收",text:Q(k.t.tooth,k.j,L)+" 跳到"+Y+"號 "+ft(L+1+it[0].length)}]:[]});if(xt(St))continue}else if(!A&&qn.test(d[0])){Se(d.length>1,"最後的「"+un(d)+"」還沒有成對，請補另一個數字");const k=oe(e);if(Se(k,qr(p)+"本象限已完成，請切換象限或補註"),k.wait)T=pt(k,L);else{const Y=c.has(L+1),{to:it}=wt(L+Y),St=it-L-Y,Rt=Y||c.has(L)||!L,Yt=Rt&&St>0&&St%6===0&&Th.test(l[L+Y])&&(Y||k.left<3),ye=Yt&&(Y||e.straddled);if(Rt&&B(Yt),ye){const xe=Xt(),Oe=ft(L+Y),xi=vt(L,{label:ig(et(L+Y,it).trim()),range:!0,note:w(k.t.tooth,k.j)+"還差 "+N(k)+"，"+(Y?"":"連續兩段")+"後面卻是完整的一面，前面可能少報或多報了。",open:it===o.length,options:[...xe&&mt(k)?[{label:k.t.tooth+" 先留白，後面從 "+xe+" 照收",text:Q(k.t.tooth,k.j,L)+" 跳到"+xe+"號 "+Oe}]:[],...Y?[]:[{label:"沒有少，照順序收",text:dt(L)+" "+Zr([...o.slice(L,it)].map(un),2)+" "+ft(it)}]]});if(xt(xi))continue}const Bt=+d.slice(0,2),ne=d.slice(2).match(/^未?(?:出血|溢膿)/);ne&&!z(L)&&Ft(Bt)&&rt(Bt)&&p.push({n:k.t.tooth,j:k.j,p:k.p,offset:L,tooth:Bt,text:dt(L)+" "+Bt+"號"+ne[0]+" "+ft(L+2+ne[0].length)}),Dt(k,[un(d[0]),un(d[1])],L,2),T=[d.slice(0,2)]}}else if(f.size){const k=[...f.values()][0][0],Y=vt(L,{...k,options:k.choices});if(xt(Y))continue}else throw Error(d.startsWith("不對")?"「不對」後面請接這一面新的數字":"無法解析「"+Wn(d.slice(0,10),_).trim()+"」，請確認"+(A?"數字":" PD／AL 成對")+"及口令");d=d.slice(T[0].length),!/(?:出血|溢膿)$/.test(T[0])&&!a.length&&(y=D=null)}if(!i.length&&F){const T=oe(e);i.push("已對齊"+(T&&!T.wait?"，接著報 "+w(T.t.tooth,T.j):""))}Se(i.length||v.length||g.length,"請輸入口令"),Se(!g.length,g[0]?.note??"「"+g[0]?.label+"」可能是牙號，也可能是"+(A?"深度":" PD／AL")+"，請先確認。")}catch(T){throw T.prefix=Wt(d),T}return Wt("");function pt(T,V){if(!T.gaps.length)throw Error(Me(T.j)+"已完成，請先說「繞回」");const{t:L,j:ht}=T.gaps[0],xt=w(L.tooth,ht);throw g.push({label:Wn(d.slice(0,2),_).trim(),note:"這一側走到底了，"+xt+"還空著。",items:[],offset:V,end:V,halt:!0,at:{n:L.tooth,j:ht},choices:[{label:"這些數字從 "+xt+" 開始",text:dt(V)+" 跳到"+L.tooth+"號"+Me(ht)+" "+ft(V)},{label:"先不收這些數字",text:dt(V)}]}),Error(g.at(-1).note)}function Wt(T){return{s:e,log:i,warn:s,early:r,asks:g,aside:v,broken:m,late:M.filter(V=>lr(e).includes(tr(V.n,V.j))),maybeTooth:p.filter(V=>a.some(L=>L.n===V.n&&L.j===V.j&&L.offset===V.offset)),source:o,marked:l,starts:c,spans:a,loose:li(e),tail:T}}}const ig=n=>n.length>42?n.slice(0,40)+"…":n,If=({marked:n,starts:t})=>Array.from(n,(e,i)=>(t?.has(i)?" ":"")+e);function Tl(n,t,e=[]){const i=If(n),s=$n(n.s);for(const{items:r,no:a,what:o="出血",offset:l,end:c}of[...t].reverse()){if(!r.length)continue;const u=(a?"未":"")+o;i.splice(l,c-l," ",...r.map(({n:h},f)=>e[f]?.map(d=>" "+h+d+u+" ").join("")??co(String(h))),e[r.length-1]?"":u)}return Wn(i.join(""),s)}function sg(n,t,e,i,s){const r=n.spans.filter(f=>f.n===t&&f.j===e),a=$n(n.s),o=a===1?"請只報三個 PD":"請只報三組 PD／AL";Se(r.length&&r[0].step===0,"此面從先前批次開始，請改用表格更正"),Se(!/出血|溢膿/.test(i),o);const l=Ou(yf([Eo(1)],Cs(n.s))[0],i);Se(l.spans.length===3&&l.log.length===3,o);const c=r[0].offset,u=If(n),h=l.spans.map(({n:f,j:d,p:g})=>{const v=Kt(je(l.s,f),d)[g];return Zr(a===1?[v.pd]:[v.pd,v.al],a)});if(s!==r.length*a)Se(RegExp("^"+Pi+"+$").test(n.source.slice(c,c+s))&&c+s<=n.source.length,"範圍跨越指令，請直接修正口令"),u.splice(c,s," "+h.join(a===1?"/":" ")+" ");else if(a===1)u.splice(c,s," "+h.join("/")+" ");else for(let f=r.length-1;f>=0;f--)u.splice(r[f].offset,2," "+h.slice(f,f===r.length-1?3:f+1).join(" ")+" ");return Wn(u.join(""),a)}const Jr=Array.from("零一二三四五六七八九");function rg(){const n=Jr.flatMap((t,e)=>[t,...Jr.slice(e+1).flatMap(i=>[t,i])]);return Jr.map(t=>{const e=n.indexOf(t);return[...n.slice(e),...n.slice(0,e),t].join(" ")})}const ol="下一顆",Uf={"下 一颗":ol,出血:"出血",返回:"繞回",前往:"跳到",跳过:"跳過",重来:"重來"},uo={暂停:"暫停",继续:"繼續",确认:"確認",取消:"取消"},Nf=JSON.stringify([...rg(),...Object.keys({...Uf,...uo}).flatMap(n=>Jr.map(t=>[t,n,t].join(" ")))]),al=n=>Jr.includes(n);function Of(n,t=!1){let e="";return n.forEach((i,s)=>{if(al(i))return e+=i;if(uo[i])return e+=" ";if(i==="一颗"&&n[s-1]==="下"||i==="下"&&t&&s===n.length-1)return;const r=/^(?:下|一颗)$/.test(i)?ol:Uf[i];r&&(e+=" "+r+" ")}),e.replace(/  +/g," ").trim()}function og(n){const t=n.findLastIndex(e=>uo[e.word]);return t<0?null:{word:uo[n[t].word],last:t===n.length-1}}function ag(n){const[t,e]=n.slice(-2);return e&&uo[t.word]&&al(e.word)&&e.start-t.end<.05?n.slice(0,-1):n}function lg(n,t,e,i=""){const s=[...n],r=a=>a==="下"||a==="一颗";for(const a of t.filter(o=>o<=e)){const o=s.findIndex(u=>(u.start+u.end)/2>a),l=o<0?s.length:o;!(l?r(s[l-1].word):i.endsWith(ol))&&!r(s[l]?.word)&&s.splice(l,0,{word:"一颗",start:a,end:a})}return{words:s,ahead:t.filter(a=>a>e)}}const Qr=n=>Array.from(n.replaceAll(ol,"")).filter(al).length,cg="一二五",ug=1.4,wh=8;function Ff(n){const t=n.filter(i=>al(i.word)),e=t.map(i=>i.end-i.start);return t.flatMap(({word:i},s)=>{if(!cg.includes(i))return[];const r=[...e.slice(Math.max(0,s-wh),s),...e.slice(s+1,s+1+wh)].sort((l,c)=>l-c);if(r.length<3)return[];const a=r.length>>1,o=r.length%2?r[a]:(r[a-1]+r[a])/2;return e[s]>o*ug?[s]:[]})}const hg=40,kf=(n,t)=>[n,t].filter(Boolean).join(" ");let ho;const dg=()=>!!ho;async function Bf(){if(ho)return;window.Vosk||await new Promise((t,e)=>{const i=document.createElement("script");i.src="./local/vosk.js",i.onload=t,i.onerror=e,document.head.append(i)});let n;ho=await Promise.race([window.Vosk.createModel(new URL("./local/cn022.tar.gz",location.href).href,-1),new Promise((t,e)=>n=setTimeout(e,12e4))]).finally(()=>clearTimeout(n))}async function fg(n,t,e,{silence:i=8e3,grace:s=1500,guarded:r,trims:a=()=>!1}={}){const o=new AudioContext;let l,c,u,h,f,d,g=!1,v=!1,m="",p=[],M=0,S=!1,_=null,A=null,E=[],R=0,w=0,x=[],y=0;function D(z){M++,R+=z/o.sampleRate,w=performance.now(),x.push(R)}function U(z){z&&_&&_.length<hg&&_.push(z)}function F(){u&&(u.onaudioprocess=null,u.disconnect()),c?.disconnect(),l?.getTracks().forEach(z=>z.stop()),o.close().catch(()=>{})}function X(){clearTimeout(d),!g&&!S&&(d=setTimeout(()=>I("離線語音沒有回應，已停止聆聽"),i))}function B(z,K){setTimeout(()=>{!g&&!v&&z()&&I(K)},s)}function I(z){v||(v=!0,clearTimeout(f),clearTimeout(d),o.state!=="closed"&&F(),h?.remove(),t(z),A?.())}try{let z=function(K,nt){if(v)return;const et=nt&&(a()?ag(nt):nt),ft=nt&&et.length<nt.length?nt.at(-1).word:"";M--,y=x.shift()??1/0,X();let dt=K.split(/\s+/).filter(Boolean);if(et){const Q=lg(et,E,y,m);dt=Q.words.map($=>$.word),E=Q.ahead}const gt=kf(m,Of(dt,!et));if(et){const Q=Qr(m);p=p.concat(Ff(et).map($=>Q+$)),m=gt,ft&&p.push(Qr(gt)-1,Qr(gt))}n(gt,p);const Tt=et&&!g&&!S&&og(et);Tt&&r?.({...Tt,dropped:ft}),g&&M===0?I():S&&M===0&&A?.()};var W=z;await o.resume(),l=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:!0,echoCancellation:!0}});for(const K of l.getTracks())K.onended=()=>{g||I("麥克風斷線了")},K.onmute=()=>B(()=>K.muted,"麥克風被其他程式占用了");if(o.onstatechange=()=>B(()=>o.state!=="running","裝置暫停了收音"),e?.(l),h=new ho.KaldiRecognizer(o.sampleRate,Nf),h.setWords(!0),h.on("partialresult",K=>z(K.result.partial)),h.on("result",K=>z(K.result.text,K.result.result||[])),h.on("error",()=>I("辨識錯誤，請核對草稿")),c=o.createMediaStreamSource(l),o.audioWorklet){const K=URL.createObjectURL(new Blob([`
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
      `],{type:"text/javascript"}));try{await o.audioWorklet.addModule(K),u=new AudioWorkletNode(o,"perio-capture"),u.port.onmessage=({data:nt})=>{if(!v){if(nt===null){F(),h.retrieveFinalResult();return}if(S)return U(nt);D(nt.length),h.acceptWaveformFloat(nt,o.sampleRate)}}}catch{u=null}finally{URL.revokeObjectURL(K)}}return u||(u=o.createScriptProcessor(4096,1,1),u.onaudioprocess=K=>{if(!g){if(S){U(K.inputBuffer.getChannelData?.(0).slice());return}D(K.inputBuffer.length),h.acceptWaveform(K.inputBuffer)}}),c.connect(u),u.connect(o.destination),X(),{mark(){!g&&!S&&E.push(R+(w?(performance.now()-w)/1e3:0))},hold(K=!1){return g||v||S?Promise.resolve():(S=!0,_=K?[]:null,clearTimeout(d),M++,x.push(R),new Promise(nt=>{const et=setTimeout(nt,s);A=()=>{clearTimeout(et),nt()},h.retrieveFinalResult()}))},release(K=!1){if(g||v||!S)return;S=!1;const nt=K&&_||[];_=null,A=null,m="",p=[],E=[],X();for(const et of nt)D(et.length),h.acceptWaveformFloat(et,o.sampleRate)},stop(){g||(g=!0,clearTimeout(d),M++,u.port?u.port.postMessage("flush"):(F(),h.retrieveFinalResult()),f=setTimeout(()=>I("處理逾時，請核對草稿"),2e4))}}}catch(z){throw F(),h?.remove(),z}}async function pg(n){await Bf();const t=await fetch(n);if(!t.ok)throw Error("音檔無法讀取");const i=(await new OfflineAudioContext(1,1,16e3).decodeAudioData(await t.arrayBuffer())).getChannelData(0),s=new ho.KaldiRecognizer(16e3,Nf);s.setWords(!0);try{return await new Promise((r,a)=>{let o="",l=[],c=0;const u=setTimeout(()=>a(Error("辨識逾時")),9e4);function h(){if(c>i.length){clearTimeout(u),r({text:o,suspects:l});return}if(c===i.length){c++,s.retrieveFinalResult();return}const f=c;c=Math.min(c+4e3,i.length),s.acceptWaveformFloat(i.slice(f,c),16e3)}s.on("partialresult",h),s.on("result",f=>{const d=f.result.result||[],g=Qr(o);l.push(...Ff(d).map(v=>g+v)),o=kf(o,Of(d.map(v=>v.word))),h()}),s.on("error",()=>{clearTimeout(u),a(Error("辨識失敗"))}),h()})}finally{s.remove()}}const mg=[{file:"repeat.wav",seconds:5.2709375,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"fast.wav",seconds:4.2725,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"quadrant.wav",seconds:20.990875,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六",edits:4}],gg=[{file:"repeat.wav",seconds:7.1245,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"八四八四八四八四八四三四八四八四八四八四八四八",edits:12},{file:"fast.wav",seconds:4.5658125,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"四三九三九三九三九三九三九三九三九三九三九三",edits:12},{file:"quadrant.wav",seconds:22.385375,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"四三六六二三三六八三三六六七三三六二三三八三六六八六六八三六六二三六八六六七三三三六三六六八六六",edits:66}];function _g(){return[1,2,3,4].map(n=>{const t=[14,28,38,48][n-1],e=Array.from({length:8},(r,a)=>n*10+a+1).filter(r=>r!==t),i=(r,a)=>[0,1,2].map(o=>{const l=r*7+a*5+o*2,c=r===16&&!a&&o===1?6:r%10>=6?3+l%5:2+l%3,u=c+(c>=6?3:l%2);return c+"/"+u+(c>=5||l%11===0?"出血":"未出血")}).join(" "),s=Ou(Eo(n),[t+"缺牙",...e.map(r=>i(r,0)),"繞回",...e.reverse().map(r=>i(r,1)),n===1?"16根叉一 17動搖度二":""].join(" ")).s;return cn.reduce(Iu,s)})}function xg(n,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(const i of n){const s=[e[0]+1];for(let r=0;r<t.length;r++)s.push(Math.min(e[r+1]+1,s[r]+1,e[r]+ +(i!==t[r])));e=s}return e.at(-1)}function vg(){const n=r=>document.getElementById(r),t=[mg,gg].flatMap((r,a)=>r.map(({expected:o,file:l},c)=>({expected:o,url:"./clips/"+(a?"basic":"neural")+"-"+l,label:(a?"eSpeak NG":"Piper")+" · "+["重複","加速","長句"][c]+" "+o.length+" 碼"}))),e=document.querySelector(".right");e.hidden=!0,e.insertAdjacentHTML("afterend",`<article class="lab" data-for="read">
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
 </article>`);const i=n("clip"),s=n("testClip");i.onchange=()=>{const r=t[i.selectedIndex];n("player").src=r.url,n("truth").textContent="原文　"+r.expected,n("heardClip").textContent="",n("score").textContent="",n("maybe").textContent=""},i.onchange(),s.onclick=async()=>{const r=t[i.selectedIndex];s.disabled=i.disabled=!0,n("score").textContent="載入模型並辨識中…",n("heardClip").textContent="",n("maybe").textContent="";try{const{text:a,suspects:o}=await pg(r.url),l=a.replace(/[^零一二三四五六七八九]/g,"");n("heardClip").textContent="辨識　"+(l||"無輸出"),n("score").textContent="辨識 "+l.length+" 碼 · 編輯距離 "+xg(r.expected,l),o.length&&(n("maybe").textContent="疑似漏碼，請核對："+o.map(c=>"第 "+(c+1)+" 碼「"+l[c]+"」").join("、"))}catch{n("score").textContent="無法完成辨識，請確認網路與可用記憶體後重試。"}finally{s.disabled=i.disabled=!1}}}function Mg(n,t){const e=Math.min(19,210/Math.max(1,t),93/Math.max(1,n-t)),i=142;return{scale:e,cej:i,base:i+t*e,margin:i+(t-n)*e}}function yg(n){const{pd:t,al:e,bop:i}=n,s=t!=null&&e!=null,{scale:r,cej:a,base:o,margin:l}=Mg(t??0,e??0),c=l+7,u=o-l,h=(v,m,p,M)=>`<path d="M${v} ${m}V${p} M${v-5} ${m}h10 M${v-5} ${p}h10" stroke="${M}" stroke-width="2" fill="none"/>`,f=`M210 ${l} Q216 ${l+u*.3} 209 ${o} C220 ${o} 237 ${l+u*.6} 241 ${l}Z`,d=`M209 388 L209 ${o} C229 ${o} 232 ${c+Math.max(0,u*.5)} 238 ${c} Q241 ${l-6} 257 ${l+2} C278 ${l+12} 284 ${l+53} 331 ${l+63} Q364 ${l+69} 430 ${l+68} L430 388Z`,g=Array.from({length:Math.ceil(o/r)},(v,m)=>`<rect x="216" y="${o-(m+1)*r}" width="8" height="${(m+1)%5===0?5:1.8}" fill="#233a48"/>`).join("");return`<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${s?"PD "+t+"，AL "+e+" 毫米":"未測量"}，局部牙周剖面示意">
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
 <path d="M242 ${l}H398M212 ${o}H398" stroke="white" opacity=".73" stroke-dasharray="4 3"/>
 ${h(187,142,o,"#805725")}${h(383,l,o,"#fffaf6")}
 <g font-size="15" font-weight="600" text-anchor="middle">
 <rect x="112" y="${Math.max(164,(o+a)/2-14)}" width="69" height="28" rx="7" fill="#644321"/><text x="146" y="${Math.max(183,(o+a)/2+5)}" fill="#fff2d8">AL ${e}</text>
 <rect x="303" y="${Math.min(336,(o+l)/2-14)}" width="69" height="28" rx="7" fill="#092e3b"/><text x="337" y="${Math.min(355,(o+l)/2+5)}" fill="#89ffec">PD ${t}</text></g>
 <text x="303" y="${l-9}" font-size="13" fill="white">牙齦緣</text>
 ${i?`<g transform="translate(239 ${l-5})"><path d="M-6 4Q-12 -2 -5 -12L1 -21Q3 -15 9 -8C16 6 0 11 -6 4" fill="url(#blood)"/><ellipse cx="-3" cy="-6" rx="2" ry="4" fill="white" opacity=".71"/></g>`:""}`:'<rect width="424" height="380" fill="#081b29" opacity=".57"/><text x="212" y="190" fill="white" text-anchor="middle" font-size="18">此位點尚未量測</text>'}
 </svg>`}const Fu="180",cr={ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sg=0,Ah=1,bg=2,zf=1,Eg=2,wi=3,ts=0,Dn=1,hn=2,qi=0,ur=1,Rh=2,Ch=3,Ph=4,Tg=5,ms=100,wg=101,Ag=102,Rg=103,Cg=104,Pg=200,Dg=201,Lg=202,Ig=203,Ac=204,Rc=205,Ug=206,Ng=207,Og=208,Fg=209,kg=210,Bg=211,zg=212,Hg=213,Vg=214,Cc=0,Pc=1,Dc=2,yr=3,Lc=4,Ic=5,Uc=6,Nc=7,Hf=0,Gg=1,Wg=2,Yi=0,jg=1,Xg=2,$g=3,qg=4,Yg=5,Kg=6,Zg=7,Vf=300,Sr=301,br=302,Oc=303,Fc=304,ll=306,kc=1e3,xs=1001,Bc=1002,ni=1003,Jg=1004,Oo=1005,ci=1006,wl=1007,vs=1008,fi=1009,Gf=1010,Wf=1011,fo=1012,ku=1013,As=1014,Di=1015,Ao=1016,Bu=1017,zu=1018,po=1020,jf=35902,Xf=35899,$f=1021,qf=1022,ei=1023,mo=1026,go=1027,Yf=1028,Hu=1029,Kf=1030,Vu=1031,Gu=1033,Ma=33776,ya=33777,Sa=33778,ba=33779,zc=35840,Hc=35841,Vc=35842,Gc=35843,Wc=36196,jc=37492,Xc=37496,$c=37808,qc=37809,Yc=37810,Kc=37811,Zc=37812,Jc=37813,Qc=37814,tu=37815,eu=37816,nu=37817,iu=37818,su=37819,ru=37820,ou=37821,au=36492,lu=36494,cu=36495,uu=36283,hu=36284,du=36285,fu=36286,Qg=3200,t0=3201,Zf=0,e0=1,Wi="",Gn="srgb",Er="srgb-linear",ka="linear",Re="srgb",Fs=7680,Dh=519,n0=512,i0=513,s0=514,Jf=515,r0=516,o0=517,a0=518,l0=519,Lh=35044,Fo=35048,Ih="300 es",ui=2e3,Ba=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uh=1234567;const to=Math.PI/180,_o=180/Math.PI;function Ar(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Wu(n,t){return(n%t+t)%t}function c0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function u0(n,t,e){return n!==t?(e-n)/(t-n):0}function eo(n,t,e){return(1-e)*n+e*t}function h0(n,t,e,i){return eo(n,t,1-Math.exp(-e*i))}function d0(n,t=1){return t-Math.abs(Wu(n,t*2)-t)}function f0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function p0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function m0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function g0(n,t){return n+Math.random()*(t-n)}function _0(n){return n*(.5-Math.random())}function x0(n){n!==void 0&&(Uh=n);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function v0(n){return n*to}function M0(n){return n*_o}function y0(n){return(n&n-1)===0&&n!==0}function S0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function b0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function E0(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function er(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const za={DEG2RAD:to,RAD2DEG:_o,generateUUID:Ar,clamp:me,euclideanModulo:Wu,mapLinear:c0,inverseLerp:u0,lerp:eo,damp:h0,pingpong:d0,smoothstep:f0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:_0,seededRandom:x0,degToRad:v0,radToDeg:M0,isPowerOfTwo:y0,ceilPowerOfTwo:S0,floorPowerOfTwo:b0,setQuaternionFromProperEuler:E0,normalize:yn,denormalize:er};class ce{constructor(t=0,e=0){ce.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class es{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==g){let m=1-o;const p=l*f+c*d+u*g+h*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),E=Math.atan2(A,p*M);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}const _=o*M;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Al=new q,Nh=new es;class pe{constructor(t,e,i,s,r,a,o,l,c){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],S=s[4],_=s[7],A=s[2],E=s[5],R=s[8];return r[0]=a*v+o*M+l*A,r[3]=a*m+o*S+l*E,r[6]=a*p+o*_+l*R,r[1]=c*v+u*M+h*A,r[4]=c*m+u*S+h*E,r[7]=c*p+u*_+h*R,r[2]=f*v+d*M+g*A,r[5]=f*m+d*S+g*E,r[8]=f*p+d*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rl=new pe;function Qf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){const n=Ha("canvas");return n.style.display="block",n}const Oh={};function xo(n){n in Oh||(Oh[n]=!0,console.warn(n))}function w0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Fh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){const n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:t,whitePoint:i,transfer:ka,toXYZ:Fh,fromXYZ:kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Fh,fromXYZ:kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}const Ee=A0();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ks;class R0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=Ha("canvas")),ks.width=t.width,ks.height=t.height;const s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ha("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let C0=0;class ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?R0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let P0=0;const Pl=new q;class Ln extends Ds{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,i=xs,s=xs,r=ci,a=vs,o=ei,l=fi,c=Ln.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ar(),this.name="",this.source=new ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kc:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kc:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Vf;Ln.DEFAULT_ANISOTROPY=1;class Ye{constructor(t=0,e=0,i=0,s=1){Ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(d+1)/2,A=(p+1)/2,E=(u+f)/4,R=(h+v)/4,w=(g+m)/4;return S>_&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=R/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=w/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class D0 extends Ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ln(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ju(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends D0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class tp extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ro{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Bo.subVectors(this.max,Or),Bs.subVectors(t.a,Or),zs.subVectors(t.b,Or),Hs.subVectors(t.c,Or),Fi.subVectors(zs,Bs),ki.subVectors(Hs,zs),rs.subVectors(Bs,Hs);let e=[0,-Fi.z,Fi.y,0,-ki.z,ki.y,0,-rs.z,rs.y,Fi.z,0,-Fi.x,ki.z,0,-ki.x,rs.z,0,-rs.x,-Fi.y,Fi.x,0,-ki.y,ki.x,0,-rs.y,rs.x,0];return!Dl(e,Bs,zs,Hs,Bo)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,Bs,zs,Hs,Bo))?!1:(zo.crossVectors(Fi,ki),e=[zo.x,zo.y,zo.z],Dl(e,Bs,zs,Hs,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Mi=[new q,new q,new q,new q,new q,new q,new q,new q],Yn=new q,ko=new Ro,Bs=new q,zs=new q,Hs=new q,Fi=new q,ki=new q,rs=new q,Or=new q,Bo=new q,zo=new q,os=new q;function Dl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);const o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),u=i.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const I0=new Ro,Fr=new q,Ll=new q;class Rr{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):I0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);const e=Fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Ll)),this.expandByPoint(Fr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const yi=new q,Il=new q,Ho=new q,Bi=new q,Ul=new q,Vo=new q,Nl=new q;class Co{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Il.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Il);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=Bi.dot(this.direction),l=-Bi.dot(Ho),c=Bi.lengthSq(),u=Math.abs(1-a*a);let h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Il).addScaledVector(Ho,f),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){Ul.subVectors(e,t),Vo.subVectors(i,t),Nl.crossVectors(Ul,Vo);let a=this.direction.dot(Nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const l=o*this.direction.dot(Vo.crossVectors(Bi,Vo));if(l<0)return null;const c=o*this.direction.dot(Ul.cross(Bi));if(c<0||l+c>a)return null;const u=-o*Bi.dot(Nl);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(t,e,i,s,r,a,o,l,c,u,h,f,d,g,v,m){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,d,g,v,m)}set(t,e,i,s,r,a,o,l,c,u,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,v=c*h;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,N0)}lookAt(t,e,i){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),zi.crossVectors(i,On),zi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),zi.crossVectors(i,On)),zi.normalize(),Go.crossVectors(On,zi),s[0]=zi.x,s[4]=Go.x,s[8]=On.x,s[1]=zi.y,s[5]=Go.y,s[9]=On.y,s[2]=zi.z,s[6]=Go.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],S=i[7],_=i[11],A=i[15],E=s[0],R=s[4],w=s[8],x=s[12],y=s[1],D=s[5],U=s[9],F=s[13],X=s[2],B=s[6],I=s[10],W=s[14],z=s[3],K=s[7],nt=s[11],et=s[15];return r[0]=a*E+o*y+l*X+c*z,r[4]=a*R+o*D+l*B+c*K,r[8]=a*w+o*U+l*I+c*nt,r[12]=a*x+o*F+l*W+c*et,r[1]=u*E+h*y+f*X+d*z,r[5]=u*R+h*D+f*B+d*K,r[9]=u*w+h*U+f*I+d*nt,r[13]=u*x+h*F+f*W+d*et,r[2]=g*E+v*y+m*X+p*z,r[6]=g*R+v*D+m*B+p*K,r[10]=g*w+v*U+m*I+p*nt,r[14]=g*x+v*F+m*W+p*et,r[3]=M*E+S*y+_*X+A*z,r[7]=M*R+S*D+_*B+A*K,r[11]=M*w+S*U+_*I+A*nt,r[15]=M*x+S*F+_*W+A*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*d-i*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+m*(+e*c*h-e*o*d-r*a*h+i*a*d+r*o*u-i*c*u)+p*(-s*o*u-e*l*h+e*o*f+s*a*h-i*a*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*c-v*f*c+v*l*d-o*m*d-h*l*p+o*f*p,S=g*f*c-u*m*c-g*l*d+a*m*d+u*l*p-a*f*p,_=u*v*c-g*h*c+g*o*d-a*v*d-u*o*p+a*h*p,A=g*h*l-u*v*l-g*o*f+a*v*f+u*o*m-a*h*m,E=e*M+i*S+s*_+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=M*R,t[1]=(v*f*r-h*m*r-v*s*d+i*m*d+h*s*p-i*f*p)*R,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*d-i*l*d)*R,t[4]=S*R,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*d+e*l*d)*R,t[8]=_*R,t[9]=(g*h*r-u*v*r-g*i*d+e*v*d+u*i*p-e*h*p)*R,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*R,t[11]=(u*o*r-a*h*r-u*i*c+e*h*c+a*i*d-e*o*d)*R,t[12]=A*R,t[13]=(u*v*s-g*h*s+g*i*f-e*v*f-u*i*m+e*h*m)*R,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*R,t[15]=(a*h*s-u*o*s+u*i*l-e*h*l-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,v=a*u,m=a*h,p=o*h,M=l*c,S=l*u,_=l*h,A=i.x,E=i.y,R=i.z;return s[0]=(1-(v+p))*A,s[1]=(d+_)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+S)*R,s[9]=(m-M)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Vs.set(s[0],s[1],s[2]).length();const a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const c=1/r,u=1/a,h=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ui,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ui)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ba)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ui,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ui)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ba)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vs=new q,Kn=new ke,U0=new q(0,0,0),N0=new q(1,1,1),zi=new q,Go=new q,On=new q,Bh=new ke,zh=new es;class pi{constructor(t=0,e=0,i=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O0=0;const Hh=new q,Gs=new es,Si=new ke,Wo=new q,kr=new q,F0=new q,k0=new es,Vh=new q(1,0,0),Gh=new q(0,1,0),Wh=new q(0,0,1),jh={type:"added"},B0={type:"removed"},Ws={type:"childadded",child:null},Ol={type:"childremoved",child:null};class en extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new q,e=new pi,i=new es,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new pe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wo.copy(t):Wo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(kr,Wo,this.up):Si.lookAt(Wo,kr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Si),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}en.DEFAULT_UP=new q(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new q,bi=new q,Fl=new q,Ei=new q,js=new q,Xs=new q,Xh=new q,kl=new q,Bl=new q,zl=new q,Hl=new Ye,Vl=new Ye,Gl=new Ye;class Qn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),bi.subVectors(i,e),Fl.subVectors(t,e);const a=Zn.dot(Zn),o=Zn.dot(bi),l=Zn.dot(Fl),c=bi.dot(bi),u=bi.dot(Fl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),bi.subVectors(t,e),Zn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Zn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;js.subVectors(s,i),Xs.subVectors(r,i),kl.subVectors(t,i);const l=js.dot(kl),c=Xs.dot(kl);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);const u=js.dot(Bl),h=Xs.dot(Bl);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(js,a);zl.subVectors(t,r);const d=js.dot(zl),g=Xs.dot(zl);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Xs,o);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xh.subVectors(r,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Xh,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(js,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class de{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Wu(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){const i=ep[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Ee.workingToColorSpace(pn.copy(this),t),Math.round(me(pn.r*255,0,255))*65536+Math.round(me(pn.g*255,0,255))*256+Math.round(me(pn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(pn.copy(this),e);const i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Gn){Ee.workingToColorSpace(pn.copy(this),t);const e=pn.r,i=pn.g,s=pn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(jo);const i=eo(Hi.h,jo.h,e),s=eo(Hi.s,jo.s,e),r=eo(Hi.l,jo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new de;de.NAMES=ep;let z0=0;class Ls extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=ur,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Rc&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vo extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new q,Xo=new ce;let H0=0;class _n{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=er(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}}class np extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ip extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xe extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}}let V0=0;const Vn=new ke,jl=new en,$s=new q,Fn=new Ro,Br=new Ro,rn=new q;class ln extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?ip:np)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return jl.lookAt(t),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ro);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Fn.min,Br.min),Fn.expandByPoint(rn),rn.addVectors(Fn.max,Br.max),Fn.expandByPoint(rn)):(Fn.expandByPoint(Br.min),Fn.expandByPoint(Br.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),rn.add($s)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new q,l[w]=new q;const c=new q,u=new q,h=new q,f=new ce,d=new ce,g=new ce,v=new q,m=new q;function p(w,x,y){c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,x),h.fromBufferAttribute(i,y),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),o[w].add(v),o[x].add(v),o[y].add(v),l[w].add(m),l[x].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,x=M.length;w<x;++w){const y=M[w],D=y.start,U=y.count;for(let F=D,X=D+U;F<X;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new q,_=new q,A=new q,E=new q;function R(w){A.fromBufferAttribute(s,w),E.copy(A);const x=o[w];S.copy(x),S.sub(A.multiplyScalar(A.dot(x))).normalize(),_.crossVectors(E,x);const D=_.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,D)}for(let w=0,x=M.length;w<x;++w){const y=M[w],D=y.start,U=y.count;for(let F=D,X=D+U;F<X;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new _n(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $h=new ke,as=new Co,$o=new Rr,qh=new q,qo=new q,Yo=new q,Ko=new q,Xl=new q,Zo=new q,Yh=new q,Jo=new q;class Ke extends en{constructor(t=new ln,e=new vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Xl.fromBufferAttribute(h,t),a?Zo.addScaledVector(Xl,u):Zo.addScaledVector(Xl.sub(e),u))}e.add(Zo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),as.copy(t.ray).recast(t.near),!($o.containsPoint(as.origin)===!1&&(as.intersectSphere($o,qh)===null||as.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&($h.copy(r).invert(),as.copy(t.ray).applyMatrix4($h),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=S;_<A;_+=3){const E=o.getX(_),R=o.getX(_+1),w=o.getX(_+2);s=Qo(this,p,t,i,c,u,h,E,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=Qo(this,a,t,i,c,u,h,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=S;_<A;_+=3){const E=_,R=_+1,w=_+2;s=Qo(this,p,t,i,c,u,h,E,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,S=m+1,_=m+2;s=Qo(this,a,t,i,c,u,h,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function G0(n,t,e,i,s,r,a,o){let l;if(t.side===Dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ts,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:n}}function Qo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,qo),n.getVertexPosition(l,Yo),n.getVertexPosition(c,Ko);const u=G0(n,t,e,i,qo,Yo,Ko,Yh);if(u){const h=new q;Qn.getBarycoord(Yh,qo,Yo,Ko,h),s&&(u.uv=Qn.getInterpolatedAttribute(s,o,l,c,h,new ce)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,o,l,c,h,new ce)),a&&(u.normal=Qn.getInterpolatedAttribute(a,o,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new q,materialIndex:0};Qn.getNormal(qo,Yo,Ko,f.normal),u.face=f,u.barycoord=h}return u}class Po extends ln{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function g(v,m,p,M,S,_,A,E,R,w,x){const y=_/R,D=A/w,U=_/2,F=A/2,X=E/2,B=R+1,I=w+1;let W=0,z=0;const K=new q;for(let nt=0;nt<I;nt++){const et=nt*D-F;for(let ft=0;ft<B;ft++){const dt=ft*y-U;K[v]=dt*M,K[m]=et*S,K[p]=X,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=E>0?1:-1,u.push(K.x,K.y,K.z),h.push(ft/R),h.push(1-nt/w),W+=1}}for(let nt=0;nt<w;nt++)for(let et=0;et<R;et++){const ft=f+et+B*nt,dt=f+et+B*(nt+1),gt=f+(et+1)+B*(nt+1),Tt=f+(et+1)+B*nt;l.push(ft,dt,Tt),l.push(dt,gt,Tt),z+=6}o.addGroup(d,z,x),d+=z,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Tr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Sn(n){const t={};for(let e=0;e<n.length;e++){const i=Tr(n[e]);for(const s in i)t[s]=i[s]}return t}function W0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const j0={clone:Tr,merge:Sn};var X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class rp extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new q,Kh=new ce,Zh=new ce;class Jn extends rp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Zh),e.subVectors(Zh,Kh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(to*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qs=-90,Ys=1;class q0 extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(qs,Ys,t,e);s.layers=this.layers,this.add(s);const r=new Jn(qs,Ys,t,e);r.layers=this.layers,this.add(r);const a=new Jn(qs,Ys,t,e);a.layers=this.layers,this.add(a);const o=new Jn(qs,Ys,t,e);o.layers=this.layers,this.add(o);const l=new Jn(qs,Ys,t,e);l.layers=this.layers,this.add(l);const c=new Jn(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class op extends Ln{constructor(t=[],e=Sr,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Y0 extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new op(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Po(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:qi});r.uniforms.tEquirect.value=e;const a=new Ke(s,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=ci),new q0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class ir extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K0={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class pu extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ql=new q,Z0=new q,J0=new pe;class Gi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ql.subVectors(i,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||J0.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new Rr,Q0=new ce(.5,.5),ta=new q;class $u{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],S=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,p-g,A-M).normalize(),s[1].setComponents(c+a,d+u,p+g,A+M).normalize(),s[2].setComponents(c+o,d+h,p+v,A+S).normalize(),s[3].setComponents(c-o,d-h,p-v,A-S).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,A-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-_).normalize(),e===ui)s[5].setComponents(c+l,d+f,p+m,A+_).normalize();else if(e===Ba)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);const e=Q0.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ap extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Va=new q,Ga=new q,Jh=new ke,zr=new Co,ea=new Rr,Yl=new q,Qh=new q;class t1 extends en{constructor(t=new ln,e=new ap){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Va.fromBufferAttribute(e,s-1),Ga.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Va.distanceTo(Ga);t.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;Jh.copy(s).invert(),zr.copy(t.ray).applyMatrix4(Jh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=u.getX(v),M=u.getX(v+1),S=na(this,t,zr,l,p,M,v);S&&e.push(S)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),p=na(this,t,zr,l,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=na(this,t,zr,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=na(this,t,zr,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function na(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(Va.fromBufferAttribute(o,s),Ga.fromBufferAttribute(o,r),e.distanceSqToSegment(Va,Ga,Yl,Qh)>i)return;Yl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Yl);if(!(c<t.near||c>t.far))return{distance:c,point:Qh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const td=new q,ed=new q;class e1 extends t1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)td.fromBufferAttribute(e,s),ed.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+td.distanceTo(ed);t.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class n1 extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nd=new ke,mu=new Co,ia=new Rr,sa=new q;class id extends en{constructor(t=new ln,e=new n1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;nd.copy(s).invert(),mu.copy(t.ray).applyMatrix4(nd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);sa.fromBufferAttribute(h,m),sd(sa,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,v=d;g<v;g++)sa.fromBufferAttribute(h,g),sd(sa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sd(n,t,e,i,s,r,a){const o=mu.distanceSqToPoint(n);if(o<e){const l=new q;mu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class lp extends Ln{constructor(t,e,i=As,s,r,a,o=ni,l=ni,c,u=mo,h=1){if(u!==mo&&u!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ju(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cp extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qu extends ln{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=i/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function M(){const _=new q,A=new q;let E=0;const R=(e-t)/i;for(let w=0;w<=r;w++){const x=[],y=w/r,D=y*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,X=F*l+o,B=Math.sin(X),I=Math.cos(X);A.x=D*B,A.y=-y*i+m,A.z=D*I,h.push(A.x,A.y,A.z),_.set(B,R,I).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-y),x.push(g++)}v.push(x)}for(let w=0;w<s;w++)for(let x=0;x<r;x++){const y=v[x][w],D=v[x+1][w],U=v[x+1][w+1],F=v[x][w+1];(t>0||x!==0)&&(u.push(y,D,F),E+=3),(e>0||x!==r-1)&&(u.push(D,U,F),E+=3)}c.addGroup(p,E,0),p+=E}function S(_){const A=g,E=new ce,R=new q;let w=0;const x=_===!0?t:e,y=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const X=U/s*l+o,B=Math.cos(X),I=Math.sin(X);R.x=x*I,R.y=m*y,R.z=x*B,h.push(R.x,R.y,R.z),f.push(0,y,0),E.x=B*.5+.5,E.y=I*.5*y+.5,d.push(E.x,E.y),g++}for(let U=0;U<s;U++){const F=A+U,X=D+U;_===!0?u.push(X,X+1,F):u.push(X+1,X,F),w+=3}c.addGroup(p,w,_===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yu extends qu{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Yu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class i1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ce:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],r=[],a=[],o=new q,l=new ke;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Ku(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const ra=new q,Kl=new Ku,Zl=new Ku,Jl=new Ku;class s1 extends i1{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Kl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,m),Zl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,m),Jl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Zl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Jl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Kl.calc(l),Zl.calc(l),Jl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Do extends ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*f-a;for(let S=0;S<c;S++){const _=S*h-r;g.push(_,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const S=M+c*p,_=M+c*(p+1),A=M+1+c*(p+1),E=M+1+c*p;d.push(S,_,E),d.push(_,A,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.width,t.height,t.widthSegments,t.heightSegments)}}class Zu extends ln{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new q,g=new ce;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,S=M,_=M+i+1,A=M+i+2,E=M+1;o.push(S,_,E),o.push(_,A,E)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class cl extends ln{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new q,f=new q,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],S=p/i;let _=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const E=A/e;h.x=-t*Math.cos(s+E*r)*Math.sin(a+S*o),h.y=t*Math.cos(a+S*o),h.z=t*Math.sin(s+E*r)*Math.sin(a+S*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+_,1-S),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const S=u[p][M+1],_=u[p][M],A=u[p+1][M],E=u[p+1][M+1];(p!==0||a>0)&&d.push(S,_,E),(p!==i-1||l<Math.PI)&&d.push(_,A,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ql extends dr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class r1 extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o1 extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class up extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gu extends up{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tc=new ke,rd=new q,od=new q;class a1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $u,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Mo extends rp{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class l1 extends a1{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _u extends up{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new l1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class c1 extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ad=new ke;class u1{constructor(t,e,i=0,s=1/0){this.ray=new Co(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Xu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(t,e=!0,i=[]){return xu(t,this,i,e),i.sort(ld),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)xu(t[s],this,i,e);return i.sort(ld),i}}function ld(n,t){return n.distance-t.distance}function xu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)xu(r[a],t,e,!0)}}class cd{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class h1 extends Ds{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ud(n,t,e,i){const s=d1(i);switch(e){case $f:return n*t;case Yf:return n*t/s.components*s.byteLength;case Hu:return n*t/s.components*s.byteLength;case Kf:return n*t*2/s.components*s.byteLength;case Vu:return n*t*2/s.components*s.byteLength;case qf:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case Gu:return n*t*4/s.components*s.byteLength;case Ma:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Gc:return Math.max(n,16)*Math.max(t,8)/4;case zc:case Vc:return Math.max(n,8)*Math.max(t,8)/2;case Wc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case au:case lu:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uu:case hu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case du:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d1(n){switch(n){case fi:case Gf:return{byteLength:1,components:1};case fo:case Wf:case Ao:return{byteLength:2,components:1};case Bu:case zu:return{byteLength:2,components:4};case As:case ku:case Di:return{byteLength:4,components:1};case jf:case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fu);function hp(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function f1(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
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
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F1=`#define PI 3.141592653589793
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
} // validated`,k1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W1="gl_FragColor = linearToOutputTexel( gl_FragColor );",j1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,d_=`struct PhysicalMaterial {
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
}`,f_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,E_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:p1,alphahash_pars_fragment:m1,alphamap_fragment:g1,alphamap_pars_fragment:_1,alphatest_fragment:x1,alphatest_pars_fragment:v1,aomap_fragment:M1,aomap_pars_fragment:y1,batching_pars_vertex:S1,batching_vertex:b1,begin_vertex:E1,beginnormal_vertex:T1,bsdfs:w1,iridescence_fragment:A1,bumpmap_pars_fragment:R1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:P1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:L1,color_fragment:I1,color_pars_fragment:U1,color_pars_vertex:N1,color_vertex:O1,common:F1,cube_uv_reflection_fragment:k1,defaultnormal_vertex:B1,displacementmap_pars_vertex:z1,displacementmap_vertex:H1,emissivemap_fragment:V1,emissivemap_pars_fragment:G1,colorspace_fragment:W1,colorspace_pars_fragment:j1,envmap_fragment:X1,envmap_common_pars_fragment:$1,envmap_pars_fragment:q1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:o_,envmap_vertex:K1,fog_vertex:Z1,fog_pars_vertex:J1,fog_fragment:Q1,fog_pars_fragment:t_,gradientmap_pars_fragment:e_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:d_,lights_fragment_begin:f_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:v_,map_fragment:M_,map_pars_fragment:y_,map_particle_fragment:S_,map_particle_pars_fragment:b_,metalnessmap_fragment:E_,metalnessmap_pars_fragment:T_,morphinstance_vertex:w_,morphcolor_vertex:A_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:D_,normal_fragment_maps:L_,normal_pars_fragment:I_,normal_pars_vertex:U_,normal_vertex:N_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:z_,opaque_fragment:H_,packing:V_,premultiplied_alpha_fragment:G_,project_vertex:W_,dithering_fragment:j_,dithering_pars_fragment:X_,roughnessmap_fragment:$_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:K_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:Q_,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:_x,cube_frag:xx,depth_vert:vx,depth_frag:Mx,distanceRGBA_vert:yx,distanceRGBA_frag:Sx,equirect_vert:bx,equirect_frag:Ex,linedashed_vert:Tx,linedashed_frag:wx,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Px,meshmatcap_vert:Dx,meshmatcap_frag:Lx,meshnormal_vert:Ix,meshnormal_frag:Ux,meshphong_vert:Nx,meshphong_frag:Ox,meshphysical_vert:Fx,meshphysical_frag:kx,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:Hx,points_frag:Vx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:jx,sprite_frag:Xx},Nt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},oi={basic:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Sn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Sn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Sn([Nt.points,Nt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Sn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Sn([Nt.common,Nt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Sn([Nt.sprite,Nt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Sn([Nt.common,Nt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Sn([Nt.lights,Nt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};oi.physical={uniforms:Sn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const oa={r:0,b:0,g:0},cs=new pi,$x=new ke;function qx(n,t,e,i,s,r,a){const o=new de(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const A=g(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===ll)?(u===void 0&&(u=new Ke(new Po(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Tr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cs.copy(_.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(cs)),u.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Re,(h!==A||f!==A.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ke(new Do(2,2),new mi({name:"BackgroundMaterial",uniforms:Tr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Re,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,_){S.getRGB(oa,sp(n)),i.buffers.color.setClear(oa.r,oa.g,oa.b,_,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:m,dispose:M}}function Yx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(y,D,U,F,X){let B=!1;const I=h(F,U,D);r!==I&&(r=I,c(r.object)),B=d(y,F,U,X),B&&g(y,F,U,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(y,D,U,F),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,D,U){const F=U.wireframe===!0;let X=i[y.id];X===void 0&&(X={},i[y.id]=X);let B=X[D.id];B===void 0&&(B={},X[D.id]=B);let I=B[F];return I===void 0&&(I=f(l()),B[F]=I),I}function f(y){const D=[],U=[],F=[];for(let X=0;X<e;X++)D[X]=0,U[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,D,U,F){const X=r.attributes,B=D.attributes;let I=0;const W=U.getAttributes();for(const z in W)if(W[z].location>=0){const nt=X[z];let et=B[z];if(et===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),nt===void 0||nt.attribute!==et||et&&nt.data!==et.data)return!0;I++}return r.attributesNum!==I||r.index!==F}function g(y,D,U,F){const X={},B=D.attributes;let I=0;const W=U.getAttributes();for(const z in W)if(W[z].location>=0){let nt=B[z];nt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const et={};et.attribute=nt,nt&&nt.data&&(et.data=nt.data),X[z]=et,I++}r.attributes=X,r.attributesNum=I,r.index=F}function v(){const y=r.newAttributes;for(let D=0,U=y.length;D<U;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const U=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;U[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),X[y]!==D&&(n.vertexAttribDivisor(y,D),X[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let U=0,F=D.length;U<F;U++)D[U]!==y[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function S(y,D,U,F,X,B,I){I===!0?n.vertexAttribIPointer(y,D,U,X,B):n.vertexAttribPointer(y,D,U,F,X,B)}function _(y,D,U,F){v();const X=F.attributes,B=U.getAttributes(),I=D.defaultAttributeValues;for(const W in B){const z=B[W];if(z.location>=0){let K=X[W];if(K===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){const nt=K.normalized,et=K.itemSize,ft=t.get(K);if(ft===void 0)continue;const dt=ft.buffer,gt=ft.type,Tt=ft.bytesPerElement,Q=gt===n.INT||gt===n.UNSIGNED_INT||K.gpuType===ku;if(K.isInterleavedBufferAttribute){const $=K.data,mt=$.stride,Ct=K.offset;if($.isInstancedInterleavedBuffer){for(let vt=0;vt<z.locationSize;vt++)p(z.location+vt,$.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let vt=0;vt<z.locationSize;vt++)S(z.location+vt,et/z.locationSize,gt,nt,mt*Tt,(Ct+et/z.locationSize*vt)*Tt,Q)}else{if(K.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)p(z.location+$,K.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let $=0;$<z.locationSize;$++)S(z.location+$,et/z.locationSize,gt,nt,et*Tt,et/z.locationSize*$*Tt,Q)}}else if(I!==void 0){const nt=I[W];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(z.location,nt);break;case 3:n.vertexAttrib3fv(z.location,nt);break;case 4:n.vertexAttrib4fv(z.location,nt);break;default:n.vertexAttrib1fv(z.location,nt)}}}}M()}function A(){w();for(const y in i){const D=i[y];for(const U in D){const F=D[U];for(const X in F)u(F[X].object),delete F[X];delete D[U]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const D=i[y.id];for(const U in D){const F=D[U];for(const X in F)u(F[X].object),delete F[X];delete D[U]}delete i[y.id]}function R(y){for(const D in i){const U=i[D];if(U[y.id]===void 0)continue;const F=U[y.id];for(const X in F)u(F[X].object),delete F[X];delete U[y.id]}}function w(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Kx(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const w=R===Ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Di&&!w)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function Jx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Gi,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const M=r?0:i,S=M*4;let _=p.clippingState||null;l.value=_,_=u(g,f,S,d);for(let A=0;A!==S;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)a.copy(h[S]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Qx(n){let t=new WeakMap;function e(a,o){return o===Oc?a.mapping=Sr:o===Fc&&(a.mapping=br),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oc||o===Fc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Y0(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const sr=4,hd=[.125,.215,.35,.446,.526,.582],gs=20,ec=new Mo,dd=new de;let nc=null,ic=0,sc=0,rc=!1;const fs=(1+Math.sqrt(5))/2,Ks=1/fs,fd=[new q(-fs,Ks,0),new q(fs,Ks,0),new q(-Ks,0,fs),new q(Ks,0,fs),new q(0,fs,-Ks),new q(0,fs,Ks),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],tv=new q;class pd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=tv}=r;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Ao,format:ei,colorSpace:Er,depthBuffer:!1},s=md(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(r)),this._blurMaterial=nv(r,t,e)}return s}_compileMaterial(t){const e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,i,s,r){const l=new Jn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dd),h.toneMapping=Yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new vo({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new Ke(new Po,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(dd),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):_===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));const A=this._cubeSize;aa(s,_*A,S>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Sr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;aa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ec)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fd[(s-r-1)%fd.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ke(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);const p=[];let M=0;for(let R=0;R<gs;++R){const w=R/v,x=Math.exp(-w*w/2);p.push(x),R===0?M+=x:R<m&&(M+=2*x)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const _=this._sizeLods[s],A=3*_*(s>S-sr?s-S+sr:0),E=4*(this._cubeSize-_);aa(e,A,E,3*_,2*_),l.setRenderTarget(e),l.render(h,ec)}}function ev(n){const t=[],e=[],i=[];let s=n;const r=n-sr+1+hd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-sr?l=hd[a-n+sr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){const R=E%3*2/3-1,w=E>2?0:-1,x=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];M.set(x,v*g*E),S.set(f,m*g*E);const y=[E,E,E,E,E,E];_.set(y,p*g*E)}const A=new ln;A.setAttribute("position",new _n(M,v)),A.setAttribute("uv",new _n(S,m)),A.setAttribute("faceIndex",new _n(_,p)),t.push(A),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function md(n,t,e){const i=new Rs(n,t,e);return i.texture.mapping=ll,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function nv(n,t,e){const i=new Float32Array(gs),s=new q(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function gd(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function _d(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ju(){return`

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
	`}function iv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oc||l===Fc,u=l===Sr||l===br;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new pd(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new pd(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function sv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rv(n,t,e,i){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,_=M.length;S<_;S+=3){const A=M[S+0],E=M[S+1],R=M[S+2];f.push(A,E,E,R,R,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,_=M.length/3-1;S<_;S+=3){const A=S+0,E=S+1,R=S+2;f.push(A,E,E,R,R,A)}}else return;const m=new(Qf(f)?ip:np)(f,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function ov(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function av(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function lv(n,t,e){const i=new WeakMap,s=new Ye;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let y=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*E*4*h),w=new tp(R,A,E,h);w.type=Di,w.needsUpdate=!0;const x=_*4;for(let D=0;D<h;D++){const U=p[D],F=M[D],X=S[D],B=A*E*4*D;for(let I=0;I<U.count;I++){const W=I*x;g===!0&&(s.fromBufferAttribute(U,I),R[B+W+0]=s.x,R[B+W+1]=s.y,R[B+W+2]=s.z,R[B+W+3]=0),v===!0&&(s.fromBufferAttribute(F,I),R[B+W+4]=s.x,R[B+W+5]=s.y,R[B+W+6]=s.z,R[B+W+7]=0),m===!0&&(s.fromBufferAttribute(X,I),R[B+W+8]=s.x,R[B+W+9]=s.y,R[B+W+10]=s.z,R[B+W+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new ce(A,E)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function cv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const dp=new Ln,xd=new lp(1,1),fp=new tp,pp=new L0,mp=new op,vd=[],Md=[],yd=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function Cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ul(n,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function dv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function fv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function pv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),sn(e,i)}}function mv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Sd.set(i),n.uniformMatrix3fv(this.addr,!1,Sd),sn(e,i)}}function gv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;yd.set(i),n.uniformMatrix4fv(this.addr,!1,yd),sn(e,i)}}function _v(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function Mv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function yv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function bv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function Ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function Tv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=Jf,r=xd):r=dp,e.setTexture2D(t||r,s)}function wv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pp,s)}function Av(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mp,s)}function Rv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fp,s)}function Cv(n){switch(n){case 5126:return uv;case 35664:return hv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return _v;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return Mv;case 5125:return yv;case 36294:return Sv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(n,t){n.uniform1fv(this.addr,t)}function Dv(n,t){const e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function Lv(n,t){const e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function Iv(n,t){const e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function Uv(n,t){const e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nv(n,t){const e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ov(n,t){const e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fv(n,t){n.uniform1iv(this.addr,t)}function kv(n,t){n.uniform2iv(this.addr,t)}function Bv(n,t){n.uniform3iv(this.addr,t)}function zv(n,t){n.uniform4iv(this.addr,t)}function Hv(n,t){n.uniform1uiv(this.addr,t)}function Vv(n,t){n.uniform2uiv(this.addr,t)}function Gv(n,t){n.uniform3uiv(this.addr,t)}function Wv(n,t){n.uniform4uiv(this.addr,t)}function jv(n,t,e){const i=this.cache,s=t.length,r=ul(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||dp,r[a])}function Xv(n,t,e){const i=this.cache,s=t.length,r=ul(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pp,r[a])}function $v(n,t,e){const i=this.cache,s=t.length,r=ul(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mp,r[a])}function qv(n,t,e){const i=this.cache,s=t.length,r=ul(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fp,r[a])}function Yv(n){switch(n){case 5126:return Pv;case 35664:return Dv;case 35665:return Lv;case 35666:return Iv;case 35674:return Uv;case 35675:return Nv;case 35676:return Ov;case 5124:case 35670:return Fv;case 35667:case 35671:return kv;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return qv}}class Kv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cv(e.type)}}class Zv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yv(e.type)}}class Jv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function Ed(n,t){n.seq.push(t),n.map[t.id]=t}function Qv(n,t,e){const i=n.name,s=i.length;for(oc.lastIndex=0;;){const r=oc.exec(i),a=oc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ed(e,c===void 0?new Kv(o,n,t):new Zv(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Jv(o),Ed(e,h)),e=h}}}class Ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Qv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Td(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const tM=37297;let eM=0;function nM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const wd=new pe;function iM(n){Ee._getMatrix(wd,Ee.workingColorSpace,n);const t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case ka:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ad(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nM(n.getShaderSource(t),o)}else return r}function sM(n,t){const e=iM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rM(n,t){let e;switch(t){case jg:e="Linear";break;case Xg:e="Reinhard";break;case $g:e="Cineon";break;case qg:e="ACESFilmic";break;case Kg:e="AgX";break;case Zg:e="Neutral";break;case Yg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new q;function oM(){Ee.getLuminanceCoefficients(la);const n=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function lM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xr(n){return n!==""}function Rd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(uM,dM)}const hM=new Map;function dM(n,t){let e=_e[t];if(e===void 0){const i=hM.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vu(e)}const fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(n){return n.replace(fM,pM)}function pM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function mM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Eg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function gM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case br:t="ENVMAP_TYPE_CUBE";break;case ll:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _M(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===br&&(t="ENVMAP_MODE_REFRACTION"),t}function xM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case Gg:t="ENVMAP_BLENDING_MIX";break;case Wg:t="ENVMAP_BLENDING_ADD";break}return t}function vM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function MM(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=mM(e),c=gM(e),u=_M(e),h=xM(e),f=vM(e),d=aM(e),g=lM(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Yi?rM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,sM("linearToOutputTexel",e.outputColorSpace),oM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=vu(a),a=Rd(a,e),a=Cd(a,e),o=vu(o),o=Rd(o,e),o=Cd(o,e),a=Pd(a),o=Pd(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+a,_=M+p+o,A=Td(s,s.VERTEX_SHADER,S),E=Td(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(D){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(E)||"",B=U.trim(),I=F.trim(),W=X.trim();let z=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,E);else{const nt=Ad(s,A,"vertex"),et=Ad(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+nt+`
`+et)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||W==="")&&(K=!1);K&&(D.diagnostics={runnable:z,programLog:B,vertexShader:{log:I,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(E),w=new Ea(s,v),x=cM(s,v)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,tM)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let yM=0;class SM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new bM(t),e.set(t,i)),i}}class bM{constructor(t){this.id=yM++,this.code=t,this.usedTimes=0}}function EM(n,t,e,i,s,r,a){const o=new Xu,l=new SM,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,D,U,F){const X=U.fog,B=F.geometry,I=x.isMeshStandardMaterial?U.environment:null,W=(x.isMeshStandardMaterial?e:t).get(x.envMap||I),z=W&&W.mapping===ll?W.image.height:null,K=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,et=nt!==void 0?nt.length:0;let ft=0;B.morphAttributes.position!==void 0&&(ft=1),B.morphAttributes.normal!==void 0&&(ft=2),B.morphAttributes.color!==void 0&&(ft=3);let dt,gt,Tt,Q;if(K){const L=oi[K];dt=L.vertexShader,gt=L.fragmentShader}else dt=x.vertexShader,gt=x.fragmentShader,l.update(x),Tt=l.getVertexShaderID(x),Q=l.getFragmentShaderID(x);const $=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ct=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Xt=!!x.map,Zt=!!x.matcap,N=!!W,he=!!x.aoMap,zt=!!x.lightMap,Vt=!!x.bumpMap,Ot=!!x.normalMap,ae=!!x.displacementMap,Lt=!!x.emissiveMap,O=!!x.metalnessMap,at=!!x.roughnessMap,ct=x.anisotropy>0,C=x.clearcoat>0,b=x.dispersion>0,G=x.iridescence>0,tt=x.sheen>0,ut=x.transmission>0,rt=ct&&!!x.anisotropyMap,Ft=C&&!!x.clearcoatMap,lt=C&&!!x.clearcoatNormalMap,wt=C&&!!x.clearcoatRoughnessMap,Dt=G&&!!x.iridescenceMap,_t=G&&!!x.iridescenceThicknessMap,It=tt&&!!x.sheenColorMap,te=tt&&!!x.sheenRoughnessMap,$t=!!x.specularMap,Ut=!!x.specularColorMap,fe=!!x.specularIntensityMap,j=ut&&!!x.transmissionMap,yt=ut&&!!x.thicknessMap,Pt=!!x.gradientMap,Ht=!!x.alphaMap,Mt=x.alphaTest>0,pt=!!x.alphaHash,Wt=!!x.extensions;let T=Yi;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(T=n.toneMapping);const V={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:gt,defines:x.defines,customVertexShaderID:Tt,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&F.instanceColor!==null,instancingMorph:Ct&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Er,alphaToCoverage:!!x.alphaToCoverage,map:Xt,matcap:Zt,envMap:N,envMapMode:N&&W.mapping,envMapCubeUVHeight:z,aoMap:he,lightMap:zt,bumpMap:Vt,normalMap:Ot,displacementMap:f&&ae,emissiveMap:Lt,normalMapObjectSpace:Ot&&x.normalMapType===e0,normalMapTangentSpace:Ot&&x.normalMapType===Zf,metalnessMap:O,roughnessMap:at,anisotropy:ct,anisotropyMap:rt,clearcoat:C,clearcoatMap:Ft,clearcoatNormalMap:lt,clearcoatRoughnessMap:wt,dispersion:b,iridescence:G,iridescenceMap:Dt,iridescenceThicknessMap:_t,sheen:tt,sheenColorMap:It,sheenRoughnessMap:te,specularMap:$t,specularColorMap:Ut,specularIntensityMap:fe,transmission:ut,transmissionMap:j,thicknessMap:yt,gradientMap:Pt,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Mt,alphaHash:pt,combine:x.combine,mapUv:Xt&&v(x.map.channel),aoMapUv:he&&v(x.aoMap.channel),lightMapUv:zt&&v(x.lightMap.channel),bumpMapUv:Vt&&v(x.bumpMap.channel),normalMapUv:Ot&&v(x.normalMap.channel),displacementMapUv:ae&&v(x.displacementMap.channel),emissiveMapUv:Lt&&v(x.emissiveMap.channel),metalnessMapUv:O&&v(x.metalnessMap.channel),roughnessMapUv:at&&v(x.roughnessMap.channel),anisotropyMapUv:rt&&v(x.anisotropyMap.channel),clearcoatMapUv:Ft&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:lt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&v(x.sheenRoughnessMap.channel),specularMapUv:$t&&v(x.specularMap.channel),specularColorMapUv:Ut&&v(x.specularColorMap.channel),specularIntensityMapUv:fe&&v(x.specularIntensityMap.channel),transmissionMapUv:j&&v(x.transmissionMap.channel),thicknessMapUv:yt&&v(x.thicknessMap.channel),alphaMapUv:Ht&&v(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ot||ct),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Xt||Ht),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:T,decodeVideoTexture:Xt&&x.map.isVideoTexture===!0&&Ee.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(M(y,x),S(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)}function _(x){const y=g[x.type];let D;if(y){const U=oi[y];D=j0.clone(U.uniforms)}else D=x.uniforms;return D}function A(x,y){let D;for(let U=0,F=u.length;U<F;U++){const X=u[U];if(X.cacheKey===y){D=X,++D.usedTimes;break}}return D===void 0&&(D=new MM(n,y,x,r),u.push(D)),D}function E(x){if(--x.usedTimes===0){const y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),x.destroy()}}function R(x){l.remove(x)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:w}}function TM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ld(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Id(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,f,d,g,v,m){const p=a(h,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,g,v,m){const p=a(h,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||wM),i.length>1&&i.sort(f||Ld),s.length>1&&s.sort(f||Ld)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function AM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Id,n.set(i,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function RM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new de};break;case"SpotLight":e={position:new q,direction:new q,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function CM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let PM=0;function DM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function LM(n){const t=new RM,e=CM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new ke,a=new ke;function o(c){let u=0,h=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,S=0,_=0,A=0,E=0,R=0;c.sort(DM);for(let x=0,y=c.length;x<y;x++){const D=c[x],U=D.color,F=D.intensity,X=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*F,h+=U.g*F,f+=U.b*F;else if(D.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(D.sh.coefficients[I],F);R++}else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,z=e.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=D.shadow.matrix,M++}i.directional[d]=I,d++}else if(D.isSpotLight){const I=t.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(U).multiplyScalar(F),I.distance=X,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,i.spot[v]=I;const W=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,W.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[v]=W.matrix,D.castShadow){const z=e.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=B,_++}v++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(U).multiplyScalar(F),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=I,m++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const W=D.shadow,z=e.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=D.shadow.matrix,S++}i.point[g]=I,g++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(F),I.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,w.directionalLength=d,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=R,i.version=PM++)}function l(c,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(S.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Ud(n){const t=new LM(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function IM(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ud(n),t.set(s,[o])):r>=a.length?(o=new Ud(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const UM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
}`;function OM(n,t,e){let i=new $u;const s=new ce,r=new ce,a=new Ye,o=new r1({depthPacking:t0}),l=new o1,c={},u=e.maxTextureSize,h={[ts]:Dn,[Dn]:ts,[hn]:hn},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:UM,fragmentShader:NM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let p=this.type;this.render=function(E,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const x=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(qi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==wi&&this.type===wi,X=p===wi&&this.type!==wi;for(let B=0,I=E.length;B<I;B++){const W=E[B],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||F===!0||X===!0){const et=this.type!==wi?{minFilter:ni,magFilter:ni}:{};z.map!==null&&z.map.dispose(),z.map=new Rs(s.x,s.y,et),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const nt=z.getViewportCount();for(let et=0;et<nt;et++){const ft=z.getViewport(et);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),U.viewport(a),z.updateMatrices(W,et),i=z.getFrustum(),_(R,w,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===wi&&M(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,y,D)};function M(E,R){const w=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Rs(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,w,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,w,d,v,null)}function S(E,R,w,x){let y=null;const D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)y=D;else if(y=w.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=y.uuid,F=R.uuid;let X=c[U];X===void 0&&(X={},c[U]=X);let B=X[F];B===void 0&&(B=y.clone(),X[F]=B,R.addEventListener("dispose",A)),y=B}if(y.visible=R.visible,y.wireframe=R.wireframe,x===wi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=w}return y}function _(E,R,w,x,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const F=t.update(E),X=E.material;if(Array.isArray(X)){const B=F.groups;for(let I=0,W=B.length;I<W;I++){const z=B[I],K=X[z.materialIndex];if(K&&K.visible){const nt=S(E,K,x,y);E.onBeforeShadow(n,E,R,w,F,nt,z),n.renderBufferDirect(w,null,F,nt,E,z),E.onAfterShadow(n,E,R,w,F,nt,z)}}}else if(X.visible){const B=S(E,X,x,y);E.onBeforeShadow(n,E,R,w,F,B,null),n.renderBufferDirect(w,null,F,B,E,null),E.onAfterShadow(n,E,R,w,F,B,null)}}const U=E.children;for(let F=0,X=U.length;F<X;F++)_(U[F],R,w,x,y)}function A(E){E.target.removeEventListener("dispose",A);for(const w in c){const x=c[w],y=E.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const FM={[Cc]:Pc,[Dc]:Uc,[Lc]:Nc,[yr]:Ic,[Pc]:Cc,[Uc]:Dc,[Nc]:Lc,[Ic]:yr};function kM(n,t){function e(){let j=!1;const yt=new Ye;let Pt=null;const Ht=new Ye(0,0,0,0);return{setMask:function(Mt){Pt!==Mt&&!j&&(n.colorMask(Mt,Mt,Mt,Mt),Pt=Mt)},setLocked:function(Mt){j=Mt},setClear:function(Mt,pt,Wt,T,V){V===!0&&(Mt*=T,pt*=T,Wt*=T),yt.set(Mt,pt,Wt,T),Ht.equals(yt)===!1&&(n.clearColor(Mt,pt,Wt,T),Ht.copy(yt))},reset:function(){j=!1,Pt=null,Ht.set(-1,0,0,0)}}}function i(){let j=!1,yt=!1,Pt=null,Ht=null,Mt=null;return{setReversed:function(pt){if(yt!==pt){const Wt=t.get("EXT_clip_control");pt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),yt=pt;const T=Mt;Mt=null,this.setClear(T)}},getReversed:function(){return yt},setTest:function(pt){pt?$(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(pt){Pt!==pt&&!j&&(n.depthMask(pt),Pt=pt)},setFunc:function(pt){if(yt&&(pt=FM[pt]),Ht!==pt){switch(pt){case Cc:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Ic:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=pt}},setLocked:function(pt){j=pt},setClear:function(pt){Mt!==pt&&(yt&&(pt=1-pt),n.clearDepth(pt),Mt=pt)},reset:function(){j=!1,Pt=null,Ht=null,Mt=null,yt=!1}}}function s(){let j=!1,yt=null,Pt=null,Ht=null,Mt=null,pt=null,Wt=null,T=null,V=null;return{setTest:function(L){j||(L?$(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(L){yt!==L&&!j&&(n.stencilMask(L),yt=L)},setFunc:function(L,ht,xt){(Pt!==L||Ht!==ht||Mt!==xt)&&(n.stencilFunc(L,ht,xt),Pt=L,Ht=ht,Mt=xt)},setOp:function(L,ht,xt){(pt!==L||Wt!==ht||T!==xt)&&(n.stencilOp(L,ht,xt),pt=L,Wt=ht,T=xt)},setLocked:function(L){j=L},setClear:function(L){V!==L&&(n.clearStencil(L),V=L)},reset:function(){j=!1,yt=null,Pt=null,Ht=null,Mt=null,pt=null,Wt=null,T=null,V=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,_=null,A=null,E=null,R=new de(0,0,0),w=0,x=!1,y=null,D=null,U=null,F=null,X=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,W=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=W>=2);let K=null,nt={};const et=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),dt=new Ye().fromArray(et),gt=new Ye().fromArray(ft);function Tt(j,yt,Pt,Ht){const Mt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(j,pt),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<Pt;Wt++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(yt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return pt}const Q={};Q[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(yr),Vt(!1),Ot(Ah),$(n.CULL_FACE),he(qi);function $(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function mt(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function Ct(j,yt){return h[j]!==yt?(n.bindFramebuffer(j,yt),h[j]=yt,j===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=yt),j===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function vt(j,yt){let Pt=d,Ht=!1;if(j){Pt=f.get(yt),Pt===void 0&&(Pt=[],f.set(yt,Pt));const Mt=j.textures;if(Pt.length!==Mt.length||Pt[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Wt=Mt.length;pt<Wt;pt++)Pt[pt]=n.COLOR_ATTACHMENT0+pt;Pt.length=Mt.length,Ht=!0}}else Pt[0]!==n.BACK&&(Pt[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(Pt)}function Xt(j){return g!==j?(n.useProgram(j),g=j,!0):!1}const Zt={[ms]:n.FUNC_ADD,[wg]:n.FUNC_SUBTRACT,[Ag]:n.FUNC_REVERSE_SUBTRACT};Zt[Rg]=n.MIN,Zt[Cg]=n.MAX;const N={[Pg]:n.ZERO,[Dg]:n.ONE,[Lg]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[kg]:n.SRC_ALPHA_SATURATE,[Og]:n.DST_COLOR,[Ug]:n.DST_ALPHA,[Ig]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[Fg]:n.ONE_MINUS_DST_COLOR,[Ng]:n.ONE_MINUS_DST_ALPHA,[Bg]:n.CONSTANT_COLOR,[zg]:n.ONE_MINUS_CONSTANT_COLOR,[Hg]:n.CONSTANT_ALPHA,[Vg]:n.ONE_MINUS_CONSTANT_ALPHA};function he(j,yt,Pt,Ht,Mt,pt,Wt,T,V,L){if(j===qi){v===!0&&(mt(n.BLEND),v=!1);return}if(v===!1&&($(n.BLEND),v=!0),j!==Tg){if(j!==m||L!==x){if((p!==ms||_!==ms)&&(n.blendEquation(n.FUNC_ADD),p=ms,_=ms),L)switch(j){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rh:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}M=null,S=null,A=null,E=null,R.set(0,0,0),w=0,m=j,x=L}return}Mt=Mt||yt,pt=pt||Pt,Wt=Wt||Ht,(yt!==p||Mt!==_)&&(n.blendEquationSeparate(Zt[yt],Zt[Mt]),p=yt,_=Mt),(Pt!==M||Ht!==S||pt!==A||Wt!==E)&&(n.blendFuncSeparate(N[Pt],N[Ht],N[pt],N[Wt]),M=Pt,S=Ht,A=pt,E=Wt),(T.equals(R)===!1||V!==w)&&(n.blendColor(T.r,T.g,T.b,V),R.copy(T),w=V),m=j,x=!1}function zt(j,yt){j.side===hn?mt(n.CULL_FACE):$(n.CULL_FACE);let Pt=j.side===Dn;yt&&(Pt=!Pt),Vt(Pt),j.blending===ur&&j.transparent===!1?he(qi):he(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);const Ht=j.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Lt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(j){y!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),y=j)}function Ot(j){j!==Sg?($(n.CULL_FACE),j!==D&&(j===Ah?n.cullFace(n.BACK):j===bg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),D=j}function ae(j){j!==U&&(I&&n.lineWidth(j),U=j)}function Lt(j,yt,Pt){j?($(n.POLYGON_OFFSET_FILL),(F!==yt||X!==Pt)&&(n.polygonOffset(yt,Pt),F=yt,X=Pt)):mt(n.POLYGON_OFFSET_FILL)}function O(j){j?$(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function at(j){j===void 0&&(j=n.TEXTURE0+B-1),K!==j&&(n.activeTexture(j),K=j)}function ct(j,yt,Pt){Pt===void 0&&(K===null?Pt=n.TEXTURE0+B-1:Pt=K);let Ht=nt[Pt];Ht===void 0&&(Ht={type:void 0,texture:void 0},nt[Pt]=Ht),(Ht.type!==j||Ht.texture!==yt)&&(K!==Pt&&(n.activeTexture(Pt),K=Pt),n.bindTexture(j,yt||Q[j]),Ht.type=j,Ht.texture=yt)}function C(){const j=nt[K];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ut(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function lt(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function wt(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _t(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function It(j){dt.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),dt.copy(j))}function te(j){gt.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),gt.copy(j))}function $t(j,yt){let Pt=c.get(yt);Pt===void 0&&(Pt=new WeakMap,c.set(yt,Pt));let Ht=Pt.get(j);Ht===void 0&&(Ht=n.getUniformBlockIndex(yt,j.name),Pt.set(j,Ht))}function Ut(j,yt){const Ht=c.get(yt).get(j);l.get(yt)!==Ht&&(n.uniformBlockBinding(yt,Ht,j.__bindingPointIndex),l.set(yt,Ht))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},K=null,nt={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,_=null,A=null,E=null,R=new de(0,0,0),w=0,x=!1,y=null,D=null,U=null,F=null,X=null,dt.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:mt,bindFramebuffer:Ct,drawBuffers:vt,useProgram:Xt,setBlending:he,setMaterial:zt,setFlipSided:Vt,setCullFace:Ot,setLineWidth:ae,setPolygonOffset:Lt,setScissorTest:O,activeTexture:at,bindTexture:ct,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Dt,texImage3D:_t,updateUBOMapping:$t,uniformBlockBinding:Ut,texStorage2D:lt,texStorage3D:wt,texSubImage2D:tt,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ft,scissor:It,viewport:te,reset:fe}}function BM(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Ha("canvas")}function v(C,b,G){let tt=1;const ut=ct(C);if((ut.width>G||ut.height>G)&&(tt=G/Math.max(ut.width,ut.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const rt=Math.floor(tt*ut.width),Ft=Math.floor(tt*ut.height);h===void 0&&(h=g(rt,Ft));const lt=b?g(rt,Ft):h;return lt.width=rt,lt.height=Ft,lt.getContext("2d").drawImage(C,0,0,rt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+Ft+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,b,G,tt,ut=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt=b;if(b===n.RED&&(G===n.FLOAT&&(rt=n.R32F),G===n.HALF_FLOAT&&(rt=n.R16F),G===n.UNSIGNED_BYTE&&(rt=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.R8UI),G===n.UNSIGNED_SHORT&&(rt=n.R16UI),G===n.UNSIGNED_INT&&(rt=n.R32UI),G===n.BYTE&&(rt=n.R8I),G===n.SHORT&&(rt=n.R16I),G===n.INT&&(rt=n.R32I)),b===n.RG&&(G===n.FLOAT&&(rt=n.RG32F),G===n.HALF_FLOAT&&(rt=n.RG16F),G===n.UNSIGNED_BYTE&&(rt=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RG8UI),G===n.UNSIGNED_SHORT&&(rt=n.RG16UI),G===n.UNSIGNED_INT&&(rt=n.RG32UI),G===n.BYTE&&(rt=n.RG8I),G===n.SHORT&&(rt=n.RG16I),G===n.INT&&(rt=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),G===n.UNSIGNED_INT&&(rt=n.RGB32UI),G===n.BYTE&&(rt=n.RGB8I),G===n.SHORT&&(rt=n.RGB16I),G===n.INT&&(rt=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),G===n.UNSIGNED_INT&&(rt=n.RGBA32UI),G===n.BYTE&&(rt=n.RGBA8I),G===n.SHORT&&(rt=n.RGBA16I),G===n.INT&&(rt=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),b===n.RGBA){const Ft=ut?ka:Ee.getTransfer(tt);G===n.FLOAT&&(rt=n.RGBA32F),G===n.HALF_FLOAT&&(rt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(rt=Ft===Re?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(C,b){let G;return C?b===null||b===As||b===po?G=n.DEPTH24_STENCIL8:b===Di?G=n.DEPTH32F_STENCIL8:b===fo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===As||b===po?G=n.DEPTH_COMPONENT24:b===Di?G=n.DEPTH_COMPONENT32F:b===fo&&(G=n.DEPTH_COMPONENT16),G}function A(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ni&&C.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){const b=C.target;b.removeEventListener("dispose",E),w(b),b.isVideoTexture&&u.delete(b)}function R(C){const b=C.target;b.removeEventListener("dispose",R),y(b)}function w(C){const b=i.get(C);if(b.__webglInit===void 0)return;const G=C.source,tt=f.get(G);if(tt){const ut=tt[b.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&x(C),Object.keys(tt).length===0&&f.delete(G)}i.remove(C)}function x(C){const b=i.get(C);n.deleteTexture(b.__webglTexture);const G=C.source,tt=f.get(G);delete tt[b.__cacheKey],a.memory.textures--}function y(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ut=0;ut<b.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(b.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[tt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=C.textures;for(let tt=0,ut=G.length;tt<ut;tt++){const rt=i.get(G[tt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),a.memory.textures--),i.remove(G[tt])}i.remove(C)}let D=0;function U(){D=0}function F(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function X(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){const G=i.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function I(C,b){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Q(G,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function W(C,b){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Q(G,C,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function z(C,b){const G=i.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const K={[kc]:n.REPEAT,[xs]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},nt={[ni]:n.NEAREST,[Jg]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},et={[n0]:n.NEVER,[l0]:n.ALWAYS,[i0]:n.LESS,[Jf]:n.LEQUAL,[s0]:n.EQUAL,[a0]:n.GEQUAL,[r0]:n.GREATER,[o0]:n.NOTEQUAL};function ft(C,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===wl||b.magFilter===Oo||b.magFilter===vs||b.minFilter===ci||b.minFilter===wl||b.minFilter===Oo||b.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,K[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,K[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,K[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,nt[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,nt[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ni||b.minFilter!==Oo&&b.minFilter!==vs||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function dt(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));const tt=b.source;let ut=f.get(tt);ut===void 0&&(ut={},f.set(tt,ut));const rt=X(b);if(rt!==C.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ut[rt].usedTimes++;const Ft=ut[C.__cacheKey];Ft!==void 0&&(ut[C.__cacheKey].usedTimes--,Ft.usedTimes===0&&x(b)),C.__cacheKey=rt,C.__webglTexture=ut[rt].texture}return G}function gt(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Tt(C,b,G,tt){const rt=C.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,tt,b.data);else{rt.sort((_t,It)=>_t.start-It.start);let Ft=0;for(let _t=1;_t<rt.length;_t++){const It=rt[Ft],te=rt[_t],$t=It.start+It.count,Ut=gt(te.start,b.width,4),fe=gt(It.start,b.width,4);te.start<=$t+1&&Ut===fe&&gt(te.start+te.count-1,b.width,4)===Ut?It.count=Math.max(It.count,te.start+te.count-It.start):(++Ft,rt[Ft]=te)}rt.length=Ft+1;const lt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let _t=0,It=rt.length;_t<It;_t++){const te=rt[_t],$t=Math.floor(te.start/4),Ut=Math.ceil(te.count/4),fe=$t%b.width,j=Math.floor($t/b.width),yt=Ut,Pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),e.texSubImage2D(n.TEXTURE_2D,0,fe,j,yt,Pt,G,tt,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Q(C,b,G){let tt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=n.TEXTURE_3D);const ut=dt(C,b),rt=b.source;e.bindTexture(tt,C.__webglTexture,n.TEXTURE0+G);const Ft=i.get(rt);if(rt.version!==Ft.__version||ut===!0){e.activeTexture(n.TEXTURE0+G);const lt=Ee.getPrimaries(Ee.workingColorSpace),wt=b.colorSpace===Wi?null:Ee.getPrimaries(b.colorSpace),Dt=b.colorSpace===Wi||lt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let _t=v(b.image,!1,s.maxTextureSize);_t=at(b,_t);const It=r.convert(b.format,b.colorSpace),te=r.convert(b.type);let $t=S(b.internalFormat,It,te,b.colorSpace,b.isVideoTexture);ft(tt,b);let Ut;const fe=b.mipmaps,j=b.isVideoTexture!==!0,yt=Ft.__version===void 0||ut===!0,Pt=rt.dataReady,Ht=A(b,_t);if(b.isDepthTexture)$t=_(b.format===go,b.type),yt&&(j?e.texStorage2D(n.TEXTURE_2D,1,$t,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,$t,_t.width,_t.height,0,It,te,null));else if(b.isDataTexture)if(fe.length>0){j&&yt&&e.texStorage2D(n.TEXTURE_2D,Ht,$t,fe[0].width,fe[0].height);for(let Mt=0,pt=fe.length;Mt<pt;Mt++)Ut=fe[Mt],j?Pt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ut.width,Ut.height,It,te,Ut.data):e.texImage2D(n.TEXTURE_2D,Mt,$t,Ut.width,Ut.height,0,It,te,Ut.data);b.generateMipmaps=!1}else j?(yt&&e.texStorage2D(n.TEXTURE_2D,Ht,$t,_t.width,_t.height),Pt&&Tt(b,_t,It,te)):e.texImage2D(n.TEXTURE_2D,0,$t,_t.width,_t.height,0,It,te,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){j&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,$t,fe[0].width,fe[0].height,_t.depth);for(let Mt=0,pt=fe.length;Mt<pt;Mt++)if(Ut=fe[Mt],b.format!==ei)if(It!==null)if(j){if(Pt)if(b.layerUpdates.size>0){const Wt=ud(Ut.width,Ut.height,b.format,b.type);for(const T of b.layerUpdates){const V=Ut.data.subarray(T*Wt/Ut.data.BYTES_PER_ELEMENT,(T+1)*Wt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,T,Ut.width,Ut.height,1,It,V)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Ut.width,Ut.height,_t.depth,It,Ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,$t,Ut.width,Ut.height,_t.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Ut.width,Ut.height,_t.depth,It,te,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,$t,Ut.width,Ut.height,_t.depth,0,It,te,Ut.data)}else{j&&yt&&e.texStorage2D(n.TEXTURE_2D,Ht,$t,fe[0].width,fe[0].height);for(let Mt=0,pt=fe.length;Mt<pt;Mt++)Ut=fe[Mt],b.format!==ei?It!==null?j?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,Ut.width,Ut.height,It,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,$t,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Pt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ut.width,Ut.height,It,te,Ut.data):e.texImage2D(n.TEXTURE_2D,Mt,$t,Ut.width,Ut.height,0,It,te,Ut.data)}else if(b.isDataArrayTexture)if(j){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,$t,_t.width,_t.height,_t.depth),Pt)if(b.layerUpdates.size>0){const Mt=ud(_t.width,_t.height,b.format,b.type);for(const pt of b.layerUpdates){const Wt=_t.data.subarray(pt*Mt/_t.data.BYTES_PER_ELEMENT,(pt+1)*Mt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,_t.width,_t.height,1,It,te,Wt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,te,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,_t.width,_t.height,_t.depth,0,It,te,_t.data);else if(b.isData3DTexture)j?(yt&&e.texStorage3D(n.TEXTURE_3D,Ht,$t,_t.width,_t.height,_t.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,te,_t.data)):e.texImage3D(n.TEXTURE_3D,0,$t,_t.width,_t.height,_t.depth,0,It,te,_t.data);else if(b.isFramebufferTexture){if(yt)if(j)e.texStorage2D(n.TEXTURE_2D,Ht,$t,_t.width,_t.height);else{let Mt=_t.width,pt=_t.height;for(let Wt=0;Wt<Ht;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,$t,Mt,pt,0,It,te,null),Mt>>=1,pt>>=1}}else if(fe.length>0){if(j&&yt){const Mt=ct(fe[0]);e.texStorage2D(n.TEXTURE_2D,Ht,$t,Mt.width,Mt.height)}for(let Mt=0,pt=fe.length;Mt<pt;Mt++)Ut=fe[Mt],j?Pt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It,te,Ut):e.texImage2D(n.TEXTURE_2D,Mt,$t,It,te,Ut);b.generateMipmaps=!1}else if(j){if(yt){const Mt=ct(_t);e.texStorage2D(n.TEXTURE_2D,Ht,$t,Mt.width,Mt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,te,_t)}else e.texImage2D(n.TEXTURE_2D,0,$t,It,te,_t);m(b)&&p(tt),Ft.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function $(C,b,G){if(b.image.length!==6)return;const tt=dt(C,b),ut=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);const rt=i.get(ut);if(ut.version!==rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+G);const Ft=Ee.getPrimaries(Ee.workingColorSpace),lt=b.colorSpace===Wi?null:Ee.getPrimaries(b.colorSpace),wt=b.colorSpace===Wi||Ft===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,_t=b.image[0]&&b.image[0].isDataTexture,It=[];for(let pt=0;pt<6;pt++)!Dt&&!_t?It[pt]=v(b.image[pt],!0,s.maxCubemapSize):It[pt]=_t?b.image[pt].image:b.image[pt],It[pt]=at(b,It[pt]);const te=It[0],$t=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),fe=S(b.internalFormat,$t,Ut,b.colorSpace),j=b.isVideoTexture!==!0,yt=rt.__version===void 0||tt===!0,Pt=ut.dataReady;let Ht=A(b,te);ft(n.TEXTURE_CUBE_MAP,b);let Mt;if(Dt){j&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,fe,te.width,te.height);for(let pt=0;pt<6;pt++){Mt=It[pt].mipmaps;for(let Wt=0;Wt<Mt.length;Wt++){const T=Mt[Wt];b.format!==ei?$t!==null?j?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,0,0,T.width,T.height,$t,T.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,fe,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,0,0,T.width,T.height,$t,Ut,T.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,fe,T.width,T.height,0,$t,Ut,T.data)}}}else{if(Mt=b.mipmaps,j&&yt){Mt.length>0&&Ht++;const pt=ct(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,fe,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){j?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,It[pt].width,It[pt].height,$t,Ut,It[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,fe,It[pt].width,It[pt].height,0,$t,Ut,It[pt].data);for(let Wt=0;Wt<Mt.length;Wt++){const V=Mt[Wt].image[pt].image;j?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,0,0,V.width,V.height,$t,Ut,V.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,fe,V.width,V.height,0,$t,Ut,V.data)}}else{j?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,$t,Ut,It[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,fe,$t,Ut,It[pt]);for(let Wt=0;Wt<Mt.length;Wt++){const T=Mt[Wt];j?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,0,0,$t,Ut,T.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,fe,$t,Ut,T.image[pt])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),rt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function mt(C,b,G,tt,ut,rt){const Ft=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),wt=S(G.internalFormat,Ft,lt,G.colorSpace),Dt=i.get(b),_t=i.get(G);if(_t.__renderTarget=b,!Dt.__hasExternalTextures){const It=Math.max(1,b.width>>rt),te=Math.max(1,b.height>>rt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,wt,It,te,b.depth,0,Ft,lt,null):e.texImage2D(ut,rt,wt,It,te,0,Ft,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,ut,_t.__webglTexture,0,ae(b)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,ut,_t.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(C,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){const tt=b.depthTexture,ut=tt&&tt.isDepthTexture?tt.type:null,rt=_(b.stencilBuffer,ut),Ft=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=ae(b);Lt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,rt,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,rt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,rt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,C)}else{const tt=b.textures;for(let ut=0;ut<tt.length;ut++){const rt=tt[ut],Ft=r.convert(rt.format,rt.colorSpace),lt=r.convert(rt.type),wt=S(rt.internalFormat,Ft,lt,rt.colorSpace),Dt=ae(b);G&&Lt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,wt,b.width,b.height):Lt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,wt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,wt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ut=tt.__webglTexture,rt=ae(b);if(b.depthTexture.format===mo)Lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(b.depthTexture.format===go)Lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Xt(C){const b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){const ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",ut)};tt.addEventListener("dispose",ut),b.__depthDisposeCallback=ut}b.__boundDepthTexture=tt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const tt=C.texture.mipmaps;tt&&tt.length>0?vt(b.__webglFramebuffer[0],C):vt(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=n.createRenderbuffer(),Ct(b.__webglDepthbuffer[tt],C,!1);else{const ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,rt)}}else{const tt=C.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ct(b.__webglDepthbuffer,C,!1);else{const ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(C,b,G){const tt=i.get(C);b!==void 0&&mt(tt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Xt(C)}function N(C){const b=C.texture,G=i.get(C),tt=i.get(b);C.addEventListener("dispose",R);const ut=C.textures,rt=C.isWebGLCubeRenderTarget===!0,Ft=ut.length>1;if(Ft||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=b.version,a.memory.textures++),rt){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)G.__webglFramebuffer[lt][wt]=n.createFramebuffer()}else G.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)G.__webglFramebuffer[lt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let lt=0,wt=ut.length;lt<wt;lt++){const Dt=i.get(ut[lt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Lt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){const wt=ut[lt];G.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);const Dt=r.convert(wt.format,wt.colorSpace),_t=r.convert(wt.type),It=S(wt.internalFormat,Dt,_t,wt.colorSpace,C.isXRRenderTarget===!0),te=ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,It,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)mt(G.__webglFramebuffer[lt][wt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt);else mt(G.__webglFramebuffer[lt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let lt=0,wt=ut.length;lt<wt;lt++){const Dt=ut[lt],_t=i.get(Dt);let It=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(It=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(It,_t.__webglTexture),ft(It,Dt),mt(G.__webglFramebuffer,C,Dt,n.COLOR_ATTACHMENT0+lt,It,0),m(Dt)&&p(It)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,tt.__webglTexture),ft(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)mt(G.__webglFramebuffer[wt],C,b,n.COLOR_ATTACHMENT0,lt,wt);else mt(G.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,lt,0);m(b)&&p(lt),e.unbindTexture()}C.depthBuffer&&Xt(C)}function he(C){const b=C.textures;for(let G=0,tt=b.length;G<tt;G++){const ut=b[G];if(m(ut)){const rt=M(C),Ft=i.get(ut).__webglTexture;e.bindTexture(rt,Ft),p(rt),e.unbindTexture()}}}const zt=[],Vt=[];function Ot(C){if(C.samples>0){if(Lt(C)===!1){const b=C.textures,G=C.width,tt=C.height;let ut=n.COLOR_BUFFER_BIT;const rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(C),lt=b.length>1;if(lt)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);const wt=C.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);const _t=i.get(b[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_t,0)}n.blitFramebuffer(0,0,G,tt,0,0,G,tt,ut,n.NEAREST),l===!0&&(zt.length=0,Vt.length=0,zt.push(n.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(zt.push(rt),Vt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);const _t=i.get(b[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,_t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ae(C){return Math.min(s.maxSamples,C.samples)}function Lt(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function O(C){const b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function at(C,b){const G=C.colorSpace,tt=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Er&&G!==Wi&&(Ee.getTransfer(G)===Re?(tt!==ei||ut!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=I,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Zt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Lt}function zM(n,t){function e(i,s=Wi){let r;const a=Ee.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gf)return n.BYTE;if(i===Wf)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===ku)return n.INT;if(i===As)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===Ao)return n.HALF_FLOAT;if(i===$f)return n.ALPHA;if(i===qf)return n.RGB;if(i===ei)return n.RGBA;if(i===mo)return n.DEPTH_COMPONENT;if(i===go)return n.DEPTH_STENCIL;if(i===Yf)return n.RED;if(i===Hu)return n.RED_INTEGER;if(i===Kf)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===Gu)return n.RGBA_INTEGER;if(i===Ma||i===ya||i===Sa||i===ba)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Hc||i===Vc||i===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===jc||i===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===jc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$c||i===qc||i===Yc||i===Kc||i===Zc||i===Jc||i===Qc||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$c)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eu)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nu)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===iu)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===su)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ru)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ou)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===au||i===lu||i===cu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===au)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uu||i===hu||i===du||i===fu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`;class GM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new cp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new mi({vertexShader:HM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WM extends Ds{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new GM,p={},M=e.getContextAttributes();let S=null,_=null;const A=[],E=[],R=new ce;let w=null;const x=new Jn;x.viewport=new Ye;const y=new Jn;y.viewport=new Ye;const D=[x,y],U=new c1;let F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let $=A[Q];return $===void 0&&($=new $l,A[Q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Q){let $=A[Q];return $===void 0&&($=new $l,A[Q]=$),$.getGripSpace()},this.getHand=function(Q){let $=A[Q];return $===void 0&&($=new $l,A[Q]=$),$.getHandSpace()};function B(Q){const $=E.indexOf(Q.inputSource);if($===-1)return;const mt=A[$];mt!==void 0&&(mt.update(Q.inputSource,Q.frame,c||a),mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",W);for(let Q=0;Q<A.length;Q++){const $=E[Q];$!==null&&(E[Q]=null,A[Q].disconnect($))}F=null,X=null,m.reset();for(const Q in p)delete p[Q];t.setRenderTarget(S),d=null,f=null,h=null,s=null,_=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",I),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ct=null,vt=null;M.depth&&(vt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?go:mo,Ct=M.stencil?po:As);const Xt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Rs(f.textureWidth,f.textureHeight,{format:ei,type:fi,depthTexture:new lp(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Rs(d.framebufferWidth,d.framebufferHeight,{format:ei,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Q){for(let $=0;$<Q.removed.length;$++){const mt=Q.removed[$],Ct=E.indexOf(mt);Ct>=0&&(E[Ct]=null,A[Ct].disconnect(mt))}for(let $=0;$<Q.added.length;$++){const mt=Q.added[$];let Ct=E.indexOf(mt);if(Ct===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=E.length){E.push(mt),Ct=Xt;break}else if(E[Xt]===null){E[Xt]=mt,Ct=Xt;break}if(Ct===-1)break}const vt=A[Ct];vt&&vt.connect(mt)}}const z=new q,K=new q;function nt(Q,$,mt){z.setFromMatrixPosition($.matrixWorld),K.setFromMatrixPosition(mt.matrixWorld);const Ct=z.distanceTo(K),vt=$.projectionMatrix.elements,Xt=mt.projectionMatrix.elements,Zt=vt[14]/(vt[10]-1),N=vt[14]/(vt[10]+1),he=(vt[9]+1)/vt[5],zt=(vt[9]-1)/vt[5],Vt=(vt[8]-1)/vt[0],Ot=(Xt[8]+1)/Xt[0],ae=Zt*Vt,Lt=Zt*Ot,O=Ct/(-Vt+Ot),at=O*-Vt;if($.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(at),Q.translateZ(O),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),vt[10]===-1)Q.projectionMatrix.copy($.projectionMatrix),Q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const ct=Zt+O,C=N+O,b=ae-at,G=Lt+(Ct-at),tt=he*N/C*ct,ut=zt*N/C*ct;Q.projectionMatrix.makePerspective(b,G,tt,ut,ct,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function et(Q,$){$===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices($.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let $=Q.near,mt=Q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),U.near=y.near=x.near=$,U.far=y.far=x.far=mt,(F!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,X=U.far),U.layers.mask=Q.layers.mask|6,x.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const Ct=Q.parent,vt=U.cameras;et(U,Ct);for(let Xt=0;Xt<vt.length;Xt++)et(vt[Xt],Ct);vt.length===2?nt(U,x,y):U.projectionMatrix.copy(x.projectionMatrix),ft(Q,U,Ct)};function ft(Q,$,mt){mt===null?Q.matrix.copy($.matrixWorld):(Q.matrix.copy(mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply($.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy($.projectionMatrix),Q.projectionMatrixInverse.copy($.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=_o*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Q){return p[Q]};let dt=null;function gt(Q,$){if(u=$.getViewerPose(c||a),g=$,u!==null){const mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ct=!1;mt.length!==U.cameras.length&&(U.cameras.length=0,Ct=!0);for(let N=0;N<mt.length;N++){const he=mt[N];let zt=null;if(d!==null)zt=d.getViewport(he);else{const Ot=h.getViewSubImage(f,he);zt=Ot.viewport,N===0&&(t.setRenderTargetTextures(_,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(_))}let Vt=D[N];Vt===void 0&&(Vt=new Jn,Vt.layers.enable(N),Vt.viewport=new Ye,D[N]=Vt),Vt.matrix.fromArray(he.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(he.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(zt.x,zt.y,zt.width,zt.height),N===0&&(U.matrix.copy(Vt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ct===!0&&U.cameras.push(Vt)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const N=h.getDepthInformation(mt[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<mt.length;N++){const he=mt[N].camera;if(he){let zt=p[he];zt||(zt=new cp,p[he]=zt);const Vt=h.getCameraImage(he);zt.sourceTexture=Vt}}}}for(let mt=0;mt<A.length;mt++){const Ct=E[mt],vt=A[mt];Ct!==null&&vt!==void 0&&vt.update(Ct,$,c||a)}dt&&dt(Q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const Tt=new hp;Tt.setAnimationLoop(gt),this.setAnimationLoop=function(Q){dt=Q},this.dispose=function(){}}}const us=new pi,jM=new ke;function XM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,sp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,_=M.envMapRotation;S&&(m.envMap.value=S,us.copy(_),us.x*=-1,us.y*=-1,us.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(us)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $M(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const _=S.program;i.uniformBlockBinding(M,_)}function c(M,S){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));const A=S.program;i.updateUBOMapping(M,A);const E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function u(M){const S=h();M.__bindingPointIndex=S;const _=n.createBuffer(),A=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],_=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,R=_.length;E<R;E++){const w=Array.isArray(_[E])?_[E]:[_[E]];for(let x=0,y=w.length;x<y;x++){const D=w[x];if(d(D,E,x,A)===!0){const U=D.__offset,F=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let B=0;B<F.length;B++){const I=F[B],W=v(I);typeof I=="number"||typeof I=="boolean"?(D.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,U+X,D.__data)):I.isMatrix3?(D.__data[0]=I.elements[0],D.__data[1]=I.elements[1],D.__data[2]=I.elements[2],D.__data[3]=0,D.__data[4]=I.elements[3],D.__data[5]=I.elements[4],D.__data[6]=I.elements[5],D.__data[7]=0,D.__data[8]=I.elements[6],D.__data[9]=I.elements[7],D.__data[10]=I.elements[8],D.__data[11]=0):(I.toArray(D.__data,X),X+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,S,_,A){const E=M.value,R=S+"_"+_;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{const w=A[R];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return A[R]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function g(M){const S=M.uniforms;let _=0;const A=16;for(let R=0,w=S.length;R<w;R++){const x=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,D=x.length;y<D;y++){const U=x[y],F=Array.isArray(U.value)?U.value:[U.value];for(let X=0,B=F.length;X<B;X++){const I=F[X],W=v(I),z=_%A,K=z%W.boundary,nt=z+K;_+=K,nt!==0&&A-nt<W.storage&&(_+=A-nt),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=W.storage}}}const E=_%A;return E>0&&(_+=A-E),M.__size=_,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class gp{constructor(t={}){const{canvas:e=T0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Gn;let E=0,R=0,w=null,x=-1,y=null;const D=new Ye,U=new Ye;let F=null;const X=new de(0);let B=0,I=e.width,W=e.height,z=1,K=null,nt=null;const et=new Ye(0,0,I,W),ft=new Ye(0,0,I,W);let dt=!1;const gt=new $u;let Tt=!1,Q=!1;const $=new ke,mt=new q,Ct=new Ye,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Zt(){return w===null?z:1}let N=i;function he(P,Z){return e.getContext(P,Z)}try{const P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fu}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){const Z="webgl2";if(N=he(Z,P),N===null)throw he(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let zt,Vt,Ot,ae,Lt,O,at,ct,C,b,G,tt,ut,rt,Ft,lt,wt,Dt,_t,It,te,$t,Ut,fe;function j(){zt=new sv(N),zt.init(),$t=new zM(N,zt),Vt=new Zx(N,zt,t,$t),Ot=new kM(N,zt),Vt.reversedDepthBuffer&&f&&Ot.buffers.depth.setReversed(!0),ae=new av(N),Lt=new TM,O=new BM(N,zt,Ot,Lt,Vt,$t,ae),at=new Qx(_),ct=new iv(_),C=new f1(N),Ut=new Yx(N,C),b=new rv(N,C,ae,Ut),G=new cv(N,b,C,ae),_t=new lv(N,Vt,O),lt=new Jx(Lt),tt=new EM(_,at,ct,zt,Vt,Ut,lt),ut=new XM(_,Lt),rt=new AM,Ft=new IM(zt),Dt=new qx(_,at,ct,Ot,G,d,l),wt=new OM(_,G,Vt),fe=new $M(N,ae,Vt,Ot),It=new Kx(N,zt,ae),te=new ov(N,zt,ae),ae.programs=tt.programs,_.capabilities=Vt,_.extensions=zt,_.properties=Lt,_.renderLists=rt,_.shadowMap=wt,_.state=Ot,_.info=ae}j();const yt=new WM(_,N);this.xr=yt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=zt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=zt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(I,W,!1))},this.getSize=function(P){return P.set(I,W)},this.setSize=function(P,Z,st=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=P,W=Z,e.width=Math.floor(P*z),e.height=Math.floor(Z*z),st===!0&&(e.style.width=P+"px",e.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(I*z,W*z).floor()},this.setDrawingBufferSize=function(P,Z,st){I=P,W=Z,z=st,e.width=Math.floor(P*st),e.height=Math.floor(Z*st),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,Z,st,ot){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,Z,st,ot),Ot.viewport(D.copy(et).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,Z,st,ot){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,Z,st,ot),Ot.scissor(U.copy(ft).multiplyScalar(z).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(P){Ot.setScissorTest(dt=P)},this.setOpaqueSort=function(P){K=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,st=!0){let ot=0;if(P){let J=!1;if(w!==null){const Et=w.texture.format;J=Et===Gu||Et===Vu||Et===Hu}if(J){const Et=w.texture.type,kt=Et===fi||Et===As||Et===fo||Et===po||Et===Bu||Et===zu,jt=Dt.getClearColor(),Gt=Dt.getClearAlpha(),se=jt.r,le=jt.g,Jt=jt.b;kt?(g[0]=se,g[1]=le,g[2]=Jt,g[3]=Gt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=se,v[1]=le,v[2]=Jt,v[3]=Gt,N.clearBufferiv(N.COLOR,0,v))}else ot|=N.COLOR_BUFFER_BIT}Z&&(ot|=N.DEPTH_BUFFER_BIT),st&&(ot|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Dt.dispose(),rt.dispose(),Ft.dispose(),Lt.dispose(),at.dispose(),ct.dispose(),G.dispose(),Ut.dispose(),fe.dispose(),tt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",xt),yt.removeEventListener("sessionend",At),qt.stop()};function Pt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=ae.autoReset,Z=wt.enabled,st=wt.autoUpdate,ot=wt.needsUpdate,J=wt.type;j(),ae.autoReset=P,wt.enabled=Z,wt.autoUpdate=st,wt.needsUpdate=ot,wt.type=J}function Mt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pt(P){const Z=P.target;Z.removeEventListener("dispose",pt),Wt(Z)}function Wt(P){T(P),Lt.remove(P)}function T(P){const Z=Lt.get(P).programs;Z!==void 0&&(Z.forEach(function(st){tt.releaseProgram(st)}),P.isShaderMaterial&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,st,ot,J,Et){Z===null&&(Z=vt);const kt=J.isMesh&&J.matrixWorld.determinant()<0,jt=Bt(P,Z,st,ot,J);Ot.setMaterial(ot,kt);let Gt=st.index,se=1;if(ot.wireframe===!0){if(Gt=b.getWireframeAttribute(st),Gt===void 0)return;se=2}const le=st.drawRange,Jt=st.attributes.position;let ve=le.start*se,Ae=(le.start+le.count)*se;Et!==null&&(ve=Math.max(ve,Et.start*se),Ae=Math.min(Ae,(Et.start+Et.count)*se)),Gt!==null?(ve=Math.max(ve,0),Ae=Math.min(Ae,Gt.count)):Jt!=null&&(ve=Math.max(ve,0),Ae=Math.min(Ae,Jt.count));const $e=Ae-ve;if($e<0||$e===1/0)return;Ut.setup(J,ot,jt,st,Gt);let Fe,De=It;if(Gt!==null&&(Fe=C.get(Gt),De=te,De.setIndex(Fe)),J.isMesh)ot.wireframe===!0?(Ot.setLineWidth(ot.wireframeLinewidth*Zt()),De.setMode(N.LINES)):De.setMode(N.TRIANGLES);else if(J.isLine){let ie=ot.linewidth;ie===void 0&&(ie=1),Ot.setLineWidth(ie*Zt()),J.isLineSegments?De.setMode(N.LINES):J.isLineLoop?De.setMode(N.LINE_LOOP):De.setMode(N.LINE_STRIP)}else J.isPoints?De.setMode(N.POINTS):J.isSprite&&De.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))De.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ie=J._multiDrawStarts,Ge=J._multiDrawCounts,be=J._multiDrawCount,Un=Gt?C.get(Gt).bytesPerElement:1,Us=Lt.get(ot).currentProgram.getUniforms();for(let Nn=0;Nn<be;Nn++)Us.setValue(N,"_gl_DrawID",Nn),De.render(ie[Nn]/Un,Ge[Nn])}else if(J.isInstancedMesh)De.renderInstances(ve,$e,J.count);else if(st.isInstancedBufferGeometry){const ie=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ge=Math.min(st.instanceCount,ie);De.renderInstances(ve,$e,Ge)}else De.render(ve,$e)};function V(P,Z,st){P.transparent===!0&&P.side===hn&&P.forceSinglePass===!1?(P.side=Dn,P.needsUpdate=!0,Rt(P,Z,st),P.side=ts,P.needsUpdate=!0,Rt(P,Z,st),P.side=hn):Rt(P,Z,st)}this.compile=function(P,Z,st=null){st===null&&(st=P),p=Ft.get(st),p.init(Z),S.push(p),st.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),P!==st&&P.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const ot=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Et=J.material;if(Et)if(Array.isArray(Et))for(let kt=0;kt<Et.length;kt++){const jt=Et[kt];V(jt,st,J),ot.add(jt)}else V(Et,st,J),ot.add(Et)}),p=S.pop(),ot},this.compileAsync=function(P,Z,st=null){const ot=this.compile(P,Z,st);return new Promise(J=>{function Et(){if(ot.forEach(function(kt){Lt.get(kt).currentProgram.isReady()&&ot.delete(kt)}),ot.size===0){J(P);return}setTimeout(Et,10)}zt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let L=null;function ht(P){L&&L(P)}function xt(){qt.stop()}function At(){qt.start()}const qt=new hp;qt.setAnimationLoop(ht),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(P){L=P,yt.setAnimationLoop(P),P===null?qt.stop():qt.start()},yt.addEventListener("sessionstart",xt),yt.addEventListener("sessionend",At),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Z),Z=yt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Z,w),p=Ft.get(P,S.length),p.init(Z),S.push(p),$.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),gt.setFromProjectionMatrix($,ui,Z.reversedDepth),Q=this.localClippingEnabled,Tt=lt.init(this.clippingPlanes,Q),m=rt.get(P,M.length),m.init(),M.push(m),yt.enabled===!0&&yt.isPresenting===!0){const Et=_.xr.getDepthSensingMesh();Et!==null&&ge(Et,Z,-1/0,_.sortObjects)}ge(P,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,nt),Xt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Xt&&Dt.addToRenderList(m,P),this.info.render.frame++,Tt===!0&&lt.beginShadows();const st=p.state.shadowsArray;wt.render(st,P,Z),Tt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(J.length>0)for(let kt=0,jt=Et.length;kt<jt;kt++){const Gt=Et[kt];Y(ot,J,P,Gt)}Xt&&Dt.render(P);for(let kt=0,jt=Et.length;kt<jt;kt++){const Gt=Et[kt];k(m,P,Gt,Gt.viewport)}}else J.length>0&&Y(ot,J,P,Z),Xt&&Dt.render(P),k(m,P,Z);w!==null&&R===0&&(O.updateMultisampleRenderTarget(w),O.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(_,P,Z),Ut.resetDefaultState(),x=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Tt===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ge(P,Z,st,ot){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)st=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||gt.intersectsSprite(P)){ot&&Ct.setFromMatrixPosition(P.matrixWorld).applyMatrix4($);const kt=G.update(P),jt=P.material;jt.visible&&m.push(P,kt,jt,st,Ct.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||gt.intersectsObject(P))){const kt=G.update(P),jt=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ct.copy(P.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Ct.copy(kt.boundingSphere.center)),Ct.applyMatrix4(P.matrixWorld).applyMatrix4($)),Array.isArray(jt)){const Gt=kt.groups;for(let se=0,le=Gt.length;se<le;se++){const Jt=Gt[se],ve=jt[Jt.materialIndex];ve&&ve.visible&&m.push(P,kt,ve,st,Ct.z,Jt)}}else jt.visible&&m.push(P,kt,jt,st,Ct.z,null)}}const Et=P.children;for(let kt=0,jt=Et.length;kt<jt;kt++)ge(Et[kt],Z,st,ot)}function k(P,Z,st,ot){const J=P.opaque,Et=P.transmissive,kt=P.transparent;p.setupLightsView(st),Tt===!0&&lt.setGlobalState(_.clippingPlanes,st),ot&&Ot.viewport(D.copy(ot)),J.length>0&&it(J,Z,st),Et.length>0&&it(Et,Z,st),kt.length>0&&it(kt,Z,st),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Y(P,Z,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Rs(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Ao:fi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const Et=p.state.transmissionRenderTarget[ot.id],kt=ot.viewport||D;Et.setSize(kt.z*_.transmissionResolutionScale,kt.w*_.transmissionResolutionScale);const jt=_.getRenderTarget(),Gt=_.getActiveCubeFace(),se=_.getActiveMipmapLevel();_.setRenderTarget(Et),_.getClearColor(X),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Xt&&Dt.render(st);const le=_.toneMapping;_.toneMapping=Yi;const Jt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),Tt===!0&&lt.setGlobalState(_.clippingPlanes,ot),it(P,st,ot),O.updateMultisampleRenderTarget(Et),O.updateRenderTargetMipmap(Et),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ae=0,$e=Z.length;Ae<$e;Ae++){const Fe=Z[Ae],De=Fe.object,ie=Fe.geometry,Ge=Fe.material,be=Fe.group;if(Ge.side===hn&&De.layers.test(ot.layers)){const Un=Ge.side;Ge.side=Dn,Ge.needsUpdate=!0,St(De,st,ot,ie,Ge,be),Ge.side=Un,Ge.needsUpdate=!0,ve=!0}}ve===!0&&(O.updateMultisampleRenderTarget(Et),O.updateRenderTargetMipmap(Et))}_.setRenderTarget(jt,Gt,se),_.setClearColor(X,B),Jt!==void 0&&(ot.viewport=Jt),_.toneMapping=le}function it(P,Z,st){const ot=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Et=P.length;J<Et;J++){const kt=P[J],jt=kt.object,Gt=kt.geometry,se=kt.group;let le=kt.material;le.allowOverride===!0&&ot!==null&&(le=ot),jt.layers.test(st.layers)&&St(jt,Z,st,Gt,le,se)}}function St(P,Z,st,ot,J,Et){P.onBeforeRender(_,Z,st,ot,J,Et),P.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(_,Z,st,ot,P,Et),J.transparent===!0&&J.side===hn&&J.forceSinglePass===!1?(J.side=Dn,J.needsUpdate=!0,_.renderBufferDirect(st,Z,ot,J,P,Et),J.side=ts,J.needsUpdate=!0,_.renderBufferDirect(st,Z,ot,J,P,Et),J.side=hn):_.renderBufferDirect(st,Z,ot,J,P,Et),P.onAfterRender(_,Z,st,ot,J,Et)}function Rt(P,Z,st){Z.isScene!==!0&&(Z=vt);const ot=Lt.get(P),J=p.state.lights,Et=p.state.shadowsArray,kt=J.state.version,jt=tt.getParameters(P,J.state,Et,Z,st),Gt=tt.getProgramCacheKey(jt);let se=ot.programs;ot.environment=P.isMeshStandardMaterial?Z.environment:null,ot.fog=Z.fog,ot.envMap=(P.isMeshStandardMaterial?ct:at).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,se===void 0&&(P.addEventListener("dispose",pt),se=new Map,ot.programs=se);let le=se.get(Gt);if(le!==void 0){if(ot.currentProgram===le&&ot.lightsStateVersion===kt)return ye(P,jt),le}else jt.uniforms=tt.getUniforms(P),P.onBeforeCompile(jt,_),le=tt.acquireProgram(jt,Gt),se.set(Gt,le),ot.uniforms=jt.uniforms;const Jt=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Jt.clippingPlanes=lt.uniform),ye(P,jt),ot.needsLights=xe(P),ot.lightsStateVersion=kt,ot.needsLights&&(Jt.ambientLightColor.value=J.state.ambient,Jt.lightProbe.value=J.state.probe,Jt.directionalLights.value=J.state.directional,Jt.directionalLightShadows.value=J.state.directionalShadow,Jt.spotLights.value=J.state.spot,Jt.spotLightShadows.value=J.state.spotShadow,Jt.rectAreaLights.value=J.state.rectArea,Jt.ltc_1.value=J.state.rectAreaLTC1,Jt.ltc_2.value=J.state.rectAreaLTC2,Jt.pointLights.value=J.state.point,Jt.pointLightShadows.value=J.state.pointShadow,Jt.hemisphereLights.value=J.state.hemi,Jt.directionalShadowMap.value=J.state.directionalShadowMap,Jt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Jt.spotShadowMap.value=J.state.spotShadowMap,Jt.spotLightMatrix.value=J.state.spotLightMatrix,Jt.spotLightMap.value=J.state.spotLightMap,Jt.pointShadowMap.value=J.state.pointShadowMap,Jt.pointShadowMatrix.value=J.state.pointShadowMatrix),ot.currentProgram=le,ot.uniformsList=null,le}function Yt(P){if(P.uniformsList===null){const Z=P.currentProgram.getUniforms();P.uniformsList=Ea.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function ye(P,Z){const st=Lt.get(P);st.outputColorSpace=Z.outputColorSpace,st.batching=Z.batching,st.batchingColor=Z.batchingColor,st.instancing=Z.instancing,st.instancingColor=Z.instancingColor,st.instancingMorph=Z.instancingMorph,st.skinning=Z.skinning,st.morphTargets=Z.morphTargets,st.morphNormals=Z.morphNormals,st.morphColors=Z.morphColors,st.morphTargetsCount=Z.morphTargetsCount,st.numClippingPlanes=Z.numClippingPlanes,st.numIntersection=Z.numClipIntersection,st.vertexAlphas=Z.vertexAlphas,st.vertexTangents=Z.vertexTangents,st.toneMapping=Z.toneMapping}function Bt(P,Z,st,ot,J){Z.isScene!==!0&&(Z=vt),O.resetTextureUnits();const Et=Z.fog,kt=ot.isMeshStandardMaterial?Z.environment:null,jt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Er,Gt=(ot.isMeshStandardMaterial?ct:at).get(ot.envMap||kt),se=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,le=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Jt=!!st.morphAttributes.position,ve=!!st.morphAttributes.normal,Ae=!!st.morphAttributes.color;let $e=Yi;ot.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&($e=_.toneMapping);const Fe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,De=Fe!==void 0?Fe.length:0,ie=Lt.get(ot),Ge=p.state.lights;if(Tt===!0&&(Q===!0||P!==y)){const Mn=P===y&&ot.id===x;lt.setState(ot,P,Mn)}let be=!1;ot.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Ge.state.version||ie.outputColorSpace!==jt||J.isBatchedMesh&&ie.batching===!1||!J.isBatchedMesh&&ie.batching===!0||J.isBatchedMesh&&ie.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ie.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ie.instancing===!1||!J.isInstancedMesh&&ie.instancing===!0||J.isSkinnedMesh&&ie.skinning===!1||!J.isSkinnedMesh&&ie.skinning===!0||J.isInstancedMesh&&ie.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ie.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ie.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ie.instancingMorph===!1&&J.morphTexture!==null||ie.envMap!==Gt||ot.fog===!0&&ie.fog!==Et||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==lt.numPlanes||ie.numIntersection!==lt.numIntersection)||ie.vertexAlphas!==se||ie.vertexTangents!==le||ie.morphTargets!==Jt||ie.morphNormals!==ve||ie.morphColors!==Ae||ie.toneMapping!==$e||ie.morphTargetsCount!==De)&&(be=!0):(be=!0,ie.__version=ot.version);let Un=ie.currentProgram;be===!0&&(Un=Rt(ot,Z,J));let Us=!1,Nn=!1,Ur=!1;const We=Un.getUniforms(),zn=ie.uniforms;if(Ot.useProgram(Un.program)&&(Us=!0,Nn=!0,Ur=!0),ot.id!==x&&(x=ot.id,Nn=!0),Us||y!==P){Ot.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),We.setValue(N,"projectionMatrix",P.projectionMatrix),We.setValue(N,"viewMatrix",P.matrixWorldInverse);const Tn=We.map.cameraPosition;Tn!==void 0&&Tn.setValue(N,mt.setFromMatrixPosition(P.matrixWorld)),Vt.logarithmicDepthBuffer&&We.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&We.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Nn=!0,Ur=!0)}if(J.isSkinnedMesh){We.setOptional(N,J,"bindMatrix"),We.setOptional(N,J,"bindMatrixInverse");const Mn=J.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),We.setValue(N,"boneTexture",Mn.boneTexture,O))}J.isBatchedMesh&&(We.setOptional(N,J,"batchingTexture"),We.setValue(N,"batchingTexture",J._matricesTexture,O),We.setOptional(N,J,"batchingIdTexture"),We.setValue(N,"batchingIdTexture",J._indirectTexture,O),We.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&We.setValue(N,"batchingColorTexture",J._colorsTexture,O));const Hn=st.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&_t.update(J,st,Un),(Nn||ie.receiveShadow!==J.receiveShadow)&&(ie.receiveShadow=J.receiveShadow,We.setValue(N,"receiveShadow",J.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(zn.envMap.value=Gt,zn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Z.environment!==null&&(zn.envMapIntensity.value=Z.environmentIntensity),Nn&&(We.setValue(N,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&ne(zn,Ur),Et&&ot.fog===!0&&ut.refreshFogUniforms(zn,Et),ut.refreshMaterialUniforms(zn,ot,z,W,p.state.transmissionRenderTarget[P.id]),Ea.upload(N,Yt(ie),zn,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Ea.upload(N,Yt(ie),zn,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&We.setValue(N,"center",J.center),We.setValue(N,"modelViewMatrix",J.modelViewMatrix),We.setValue(N,"normalMatrix",J.normalMatrix),We.setValue(N,"modelMatrix",J.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Mn=ot.uniformsGroups;for(let Tn=0,Ml=Mn.length;Tn<Ml;Tn++){const ss=Mn[Tn];fe.update(ss,Un),fe.bind(ss,Un)}}return Un}function ne(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function xe(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,Z,st){const ot=Lt.get(P);ot.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Lt.get(P.texture).__webglTexture=Z,Lt.get(P.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:st,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){const st=Lt.get(P);st.__webglFramebuffer=Z,st.__useDefaultFramebuffer=Z===void 0};const Oe=N.createFramebuffer();this.setRenderTarget=function(P,Z=0,st=0){w=P,E=Z,R=st;let ot=!0,J=null,Et=!1,kt=!1;if(P){const Gt=Lt.get(P);if(Gt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(N.FRAMEBUFFER,null),ot=!1;else if(Gt.__webglFramebuffer===void 0)O.setupRenderTarget(P);else if(Gt.__hasExternalTextures)O.rebindTextures(P,Lt.get(P.texture).__webglTexture,Lt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Jt=P.depthTexture;if(Gt.__boundDepthTexture!==Jt){if(Jt!==null&&Lt.has(Jt)&&(P.width!==Jt.image.width||P.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(P)}}const se=P.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(kt=!0);const le=Lt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(le[Z])?J=le[Z][st]:J=le[Z],Et=!0):P.samples>0&&O.useMultisampledRTT(P)===!1?J=Lt.get(P).__webglMultisampledFramebuffer:Array.isArray(le)?J=le[st]:J=le,D.copy(P.viewport),U.copy(P.scissor),F=P.scissorTest}else D.copy(et).multiplyScalar(z).floor(),U.copy(ft).multiplyScalar(z).floor(),F=dt;if(st!==0&&(J=Oe),Ot.bindFramebuffer(N.FRAMEBUFFER,J)&&ot&&Ot.drawBuffers(P,J),Ot.viewport(D),Ot.scissor(U),Ot.setScissorTest(F),Et){const Gt=Lt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Gt.__webglTexture,st)}else if(kt){const Gt=Z;for(let se=0;se<P.textures.length;se++){const le=Lt.get(P.textures[se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+se,le.__webglTexture,st,Gt)}}else if(P!==null&&st!==0){const Gt=Lt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,st)}x=-1},this.readRenderTargetPixels=function(P,Z,st,ot,J,Et,kt,jt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Gt=Gt[kt]),Gt){Ot.bindFramebuffer(N.FRAMEBUFFER,Gt);try{const se=P.textures[jt],le=se.format,Jt=se.type;if(!Vt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-ot&&st>=0&&st<=P.height-J&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+jt),N.readPixels(Z,st,ot,J,$t.convert(le),$t.convert(Jt),Et))}finally{const se=w!==null?Lt.get(w).__webglFramebuffer:null;Ot.bindFramebuffer(N.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(P,Z,st,ot,J,Et,kt,jt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Gt=Gt[kt]),Gt)if(Z>=0&&Z<=P.width-ot&&st>=0&&st<=P.height-J){Ot.bindFramebuffer(N.FRAMEBUFFER,Gt);const se=P.textures[jt],le=se.format,Jt=se.type;if(!Vt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+jt),N.readPixels(Z,st,ot,J,$t.convert(le),$t.convert(Jt),0);const Ae=w!==null?Lt.get(w).__webglFramebuffer:null;Ot.bindFramebuffer(N.FRAMEBUFFER,Ae);const $e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await w0(N,$e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.deleteBuffer(ve),N.deleteSync($e),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,st=0){const ot=Math.pow(2,-st),J=Math.floor(P.image.width*ot),Et=Math.floor(P.image.height*ot),kt=Z!==null?Z.x:0,jt=Z!==null?Z.y:0;O.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,st,0,0,kt,jt,J,Et),Ot.unbindTexture()};const xi=N.createFramebuffer(),En=N.createFramebuffer();this.copyTextureToTexture=function(P,Z,st=null,ot=null,J=0,Et=null){Et===null&&(J!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=J,J=0):Et=0);let kt,jt,Gt,se,le,Jt,ve,Ae,$e;const Fe=P.isCompressedTexture?P.mipmaps[Et]:P.image;if(st!==null)kt=st.max.x-st.min.x,jt=st.max.y-st.min.y,Gt=st.isBox3?st.max.z-st.min.z:1,se=st.min.x,le=st.min.y,Jt=st.isBox3?st.min.z:0;else{const Hn=Math.pow(2,-J);kt=Math.floor(Fe.width*Hn),jt=Math.floor(Fe.height*Hn),P.isDataArrayTexture?Gt=Fe.depth:P.isData3DTexture?Gt=Math.floor(Fe.depth*Hn):Gt=1,se=0,le=0,Jt=0}ot!==null?(ve=ot.x,Ae=ot.y,$e=ot.z):(ve=0,Ae=0,$e=0);const De=$t.convert(Z.format),ie=$t.convert(Z.type);let Ge;Z.isData3DTexture?(O.setTexture3D(Z,0),Ge=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(O.setTexture2DArray(Z,0),Ge=N.TEXTURE_2D_ARRAY):(O.setTexture2D(Z,0),Ge=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);const be=N.getParameter(N.UNPACK_ROW_LENGTH),Un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Us=N.getParameter(N.UNPACK_SKIP_PIXELS),Nn=N.getParameter(N.UNPACK_SKIP_ROWS),Ur=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Fe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Fe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,se),N.pixelStorei(N.UNPACK_SKIP_ROWS,le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt);const We=P.isDataArrayTexture||P.isData3DTexture,zn=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){const Hn=Lt.get(P),Mn=Lt.get(Z),Tn=Lt.get(Hn.__renderTarget),Ml=Lt.get(Mn.__renderTarget);Ot.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let ss=0;ss<Gt;ss++)We&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,J,Jt+ss),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(Z).__webglTexture,Et,$e+ss)),N.blitFramebuffer(se,le,kt,jt,ve,Ae,kt,jt,N.DEPTH_BUFFER_BIT,N.NEAREST);Ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Lt.has(P)){const Hn=Lt.get(P),Mn=Lt.get(Z);Ot.bindFramebuffer(N.READ_FRAMEBUFFER,xi),Ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,En);for(let Tn=0;Tn<Gt;Tn++)We?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Hn.__webglTexture,J,Jt+Tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Hn.__webglTexture,J),zn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mn.__webglTexture,Et,$e+Tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mn.__webglTexture,Et),J!==0?N.blitFramebuffer(se,le,kt,jt,ve,Ae,kt,jt,N.COLOR_BUFFER_BIT,N.NEAREST):zn?N.copyTexSubImage3D(Ge,Et,ve,Ae,$e+Tn,se,le,kt,jt):N.copyTexSubImage2D(Ge,Et,ve,Ae,se,le,kt,jt);Ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else zn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ge,Et,ve,Ae,$e,kt,jt,Gt,De,ie,Fe.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ge,Et,ve,Ae,$e,kt,jt,Gt,De,Fe.data):N.texSubImage3D(Ge,Et,ve,Ae,$e,kt,jt,Gt,De,ie,Fe):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Et,ve,Ae,kt,jt,De,ie,Fe.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Et,ve,Ae,Fe.width,Fe.height,De,Fe.data):N.texSubImage2D(N.TEXTURE_2D,Et,ve,Ae,kt,jt,De,ie,Fe);N.pixelStorei(N.UNPACK_ROW_LENGTH,be),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Us),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ur),Et===0&&Z.generateMipmaps&&N.generateMipmap(Ge),Ot.unbindTexture()},this.initRenderTarget=function(P){Lt.get(P).__webglFramebuffer===void 0&&O.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?O.setTextureCube(P,0):P.isData3DTexture?O.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?O.setTexture2DArray(P,0):O.setTexture2D(P,0),Ot.unbindTexture()},this.resetState=function(){E=0,R=0,w=null,Ot.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}const Nd={type:"change"},Qu={type:"start"},_p={type:"end"},ca=new Co,Od=new Gi,qM=Math.cos(70*za.DEG2RAD),tn=new q,wn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ac=1e-6;class xp extends h1{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new es,this._lastTargetPosition=new q,this._quat=new es().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cd,this._sphericalDelta=new cd,this._scale=1,this._panOffset=new q,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new q,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KM.bind(this),this._onPointerDown=YM.bind(this),this._onPointerUp=ZM.bind(this),this._onContextMenu=sy.bind(this),this._onMouseWheel=ty.bind(this),this._onKeyDown=ey.bind(this),this._onTouchStart=ny.bind(this),this._onTouchMove=iy.bind(this),this._onMouseDown=JM.bind(this),this._onMouseMove=QM.bind(this),this._interceptControlDown=ry.bind(this),this._interceptControlUp=oy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nd),this.update(),this.state=Pe.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=tn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ca.origin.copy(this.object.position),ca.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ca.direction))<qM?this.object.lookAt(this.target):(Od.setFromNormalAndCoplanarPoint(this.object.up,this.target),ca.intersectPlane(Od,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ac||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ac||this._lastTargetPosition.distanceToSquared(this.target)>ac?(this.dispatchEvent(Nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ce,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function YM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function KM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ZM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_p),this.state=Pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function JM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pe.DOLLY;break;case cr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}break;case cr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Qu)}function QM(n){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ty(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(n.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_p))}function ey(n){this.enabled!==!1&&this._handleKeyDown(n)}function ny(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Pe.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pe.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Qu)}function iy(n){switch(this._trackPointer(n),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pe.NONE}}function sy(n){this.enabled!==!1&&n.preventDefault()}function ry(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ay(n,t){const e=new gp({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),n.append(e.domElement);const i=new pu,s=new Mo(-2,2,1.5,-1.5,.01,50),r=new xp(s,e.domElement);s.position.set(.5,1.65,8),r.enablePan=!1,r.minPolarAngle=.72,r.maxPolarAngle=1.81,r.minAzimuthAngle=-.84,r.maxAzimuthAngle=.84,r.minZoom=.84,r.maxZoom=2.2,r.update(),r.saveState();const a=()=>e.render(i,s);r.addEventListener("change",a);const o=new ResizeObserver(()=>{const S=n.clientWidth,_=n.clientHeight;if(!S||!_)return;const A=Math.max(3.03/S,2.75/_)/2;Object.assign(s,{left:-A*S,right:A*S,top:A*_,bottom:-A*_}),s.updateProjectionMatrix(),e.setSize(S,_),a()});o.observe(n),i.add(new gu(16775669,12820380,1.36));for(const[S,_,A,E]of[[-3,5,4,2.3],[4,2,3,.8],[1,4,-3,1.75]]){const R=new _u(16775406,E);R.position.set(S,_,A),i.add(R)}const l=new Ql({color:16775398,roughness:.33,clearcoat:.44,clearcoatRoughness:.18,side:hn}),c=new dr({color:15254160,roughness:.54,side:hn}),u=new ir;i.add(u);const h=new Ql({color:16777215,vertexColors:!0,clearcoat:.26,clearcoatRoughness:.32,roughness:.57,side:hn}),f=new Ql({color:11534360,clearcoat:.78,roughness:.21}),d=new cl(.053,20,14),g=new dr({color:5302233,metalness:.18,roughness:.4}),v=new Yu(.062,.122,24),m=new Do(1,1,192,56);m.setAttribute("color",new _n(new Float32Array(m.attributes.position.count*3),3));const p=new Ke(m,h);i.add(p);function M(S,_,A,E){u.clear();const R=S.tooth,w=t.toothShape(R),x=2.03*w.w,y=[10767189,13923708,15570577,15769758,13002092].map(I=>new de(I)),D=_?[...Kt(S,1)].reverse():Kt(S,0),U=D.map(I=>I.pd==null?0:za.clamp((I.al-I.pd)*.09,-.35,1.08)),F=_?1:-1;for(let I=-1;I<=1;I++){const W=new Ke(w.crown,l);W.rotation.x=-Math.PI/2,W.scale.y=F,W.position.set(I*x,-.024*Math.abs(I),-.075*Math.abs(I));const z=new Ke(w.root,c);W.add(z),u.add(W)}const X=I=>I*I*(3-2*I);function B(I,W){const z=Math.round(I/x),K=(I/x-z)*2,nt=Math.abs(K),et=X(Math.min(1,nt/.65)),ft=z===0?za.lerp(U[1],U[K<0?0:2],et)*(1-X(Math.max(0,(nt-.65)/.35))):0,dt=-.065+.25*Math.pow(nt,2.4)-ft,gt=w.h*(.83-.39*nt**4)-.045*Math.abs(z)-.072*ft,Tt=Math.sin(Math.min(1,W/.22)*Math.PI),Q=X(Math.max(0,(W-.12)/.88)),$=dt+.06*Tt-(1.86+dt)*Q,mt=gt+(.22+.2*nt**4)*(1-Math.exp(-W*15))+.064*Tt+.105*Math.sin(Q*3.4)-.36*Q*Q;return[I,$,mt]}for(let I=0;I<=56;I++)for(let W=0;W<=192;W++){const z=(W/192-.5)*3.7*x,K=I/56,nt=I*193+W,et=B(z,K),ft=Math.min(3.999,K<.12?K/.12*3:3+(K-.12)/.88),dt=y[Math.floor(ft)].clone().lerp(y[Math.floor(ft)+1],ft%1);dt.multiplyScalar(1+.022*Math.sin(73*W+21*I)),m.attributes.position.setXYZ(nt,...et),m.attributes.color.setXYZ(nt,dt.r,dt.g,dt.b)}m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),h.transparent=E,h.opacity=E?.36:1,h.depthWrite=!E,h.needsUpdate=!0,D.forEach((I,W)=>{const z=(W-1)*.65*w.w,[,K,nt]=B(z,.07);if(I.bop){const et=new Ke(d,f);et.position.set(z,K+.01,nt+.03),et.scale.set(.9,1.25,.8),u.add(et)}if(W===(_?2-A:A)){const et=new Ke(v,g);et.rotation.z=Math.PI,et.position.set(z,K+.205,Math.max(nt+.07,w.h+.06)),u.add(et)}}),a()}return{set:M,reset:()=>r.reset(),dispose(){o.disconnect(),r.dispose();for(const S of[m,d,v,h,g,f,l,c])S.dispose();e.dispose(),e.domElement.remove()}}}const Le=n=>document.getElementById(n);function ly(){const n=[1,2,3,4].map(Eo);for(const[t,e]of[[16,[[4,5],[6,9,!0],[5,7],[3,4],[4,5],[3,4]]],[15,[[3,3],[2,2],[3,4],[3,3],[2,3],[3,3]]],[46,[[5,6],[4,5],[6,7,!0],[3,3],[3,4],[3,4]]]]){const i=n[Math.floor(t/10)-1].teeth[t%10-1];e.forEach(([s,r,a=!1],o)=>Object.assign(Kt(i,+(o>=3))[o%3],{pd:s,al:r,bop:a}))}return n}function vp(n,t,e=!1){const s=bf(n).flatMap(p=>p.teeth).filter(p=>!p.is_missing).filter(p=>Object.values(p.measurements).flat().some(M=>M.pd!=null&&M.al!=null));if(!s.length)return;const r=Le("patient");let a,o,l,c=!1,u,h;const f=s.reduce((p,M)=>p+Object.values(M.measurements).flat().filter(S=>S.pd!=null).length,0);r.innerHTML=`<div class="phead"><div><small>${e?"模擬案例 · 不寫入紀錄":"已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
 <div class="patientBody">
 <div class="patientImage">
 <div class="pModes"><button id="natural">立體牙齦</button><button id="cut">探診剖面</button></div>
 <div id="pScene"></div><div id="pSlice" hidden></div>
 <div class="pTools"><button id="transparent">透視牙根</button><button id="straight">回正</button><button id="playProbe" hidden>▶ 播放探診</button><small id="gesture">拖曳旋轉 · 雙指縮放</small></div>
 </div>
 <div class="patientDetails">
 <div class="pPick"><select aria-label="展示牙位" id="pTooth">${s.map(p=>'<option value="'+p.tooth+'">'+p.tooth+" 號牙</option>").join("")}</select><small>${e?"範例":"已測"} ${f} 個位點</small></div>
 <div id="pSites"></div>
 <div id="pReading"></div>
 </div></div>
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`,r.showModal(),Le("returnChart").onclick=()=>r.close(),r.onclose=()=>{h?.cancel(),u?.dispose(),r.replaceChildren()};try{t.toothShape&&(u=ay(Le("pScene"),t))}catch{}let d=!u;Le("natural").disabled=!u;function g(){h?.cancel(),Le("natural").setAttribute("aria-pressed",!d),Le("cut").setAttribute("aria-pressed",d),Le("pScene").hidden=Le("transparent").hidden=Le("straight").hidden=d,Le("pSlice").hidden=Le("playProbe").hidden=!d,Le("gesture").textContent=d?"探針由牙齦緣到探診底":"拖曳旋轉 · 雙指縮放",d?Le("pSlice").innerHTML=yg(Kt(a,o)[l]):u.set(a,o,l,c)}Le("playProbe").onclick=()=>{h?.cancel();const p=Le("probeMove");p&&(h=p.animate([{transform:"translateY(-"+p.dataset.distance+"px)"},{transform:"translateY(0)"}],{duration:2e3,easing:"ease-in-out",fill:"forwards"}))},Le("natural").onclick=()=>{d=!1,g()},Le("cut").onclick=()=>{d=!0,g()},Le("transparent").onclick=()=>{c=!c,Le("transparent").textContent=c?"顯示牙齦":"透視牙根",g()},Le("straight").onclick=()=>u.reset();function v(){const p=Kt(a,o)[l],M=p.al-p.pd,{quadrant:S}=a;Le("pSites").innerHTML="<div><small>PD / AL</small>"+Ji(S,0).map(_=>"<small>"+kn(0,_)+"</small>").join("")+"</div>"+[0,1].map(_=>"<div><b>"+Me(_)+"</b>"+Ji(S,_).map(A=>{const E=Kt(a,_)[A];return'<button data-pick="'+_+A+'" aria-pressed="'+(_===o&&l===A)+'" '+(E.pd==null||E.al==null?"disabled":"")+">"+(E.pd==null?"–":E.pd+" / "+(E.al??"–"))+"</button>"}).join("")+"</div>").join(""),Le("pSites").querySelectorAll("button").forEach(_=>_.onclick=()=>{[o,l]=[..._.dataset.pick].map(Number),v()}),Le("pReading").innerHTML=`<h3>${a.tooth} 號牙 · ${Me(o)}${kn(o,l)}</h3>
 <div><span>探診深度 PD</span><strong>${p.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${p.al} mm</strong></div>
 <div><span>探診出血</span><strong>${p.bop==null?"未記錄":p.bop?"有":"無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${p.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${M===0?"估計齦緣與交界齊平。":"估計齦緣朝牙"+(M>0?"根":"冠")+"方向 "+Math.abs(M)+" mm。"}</p>`,g()}Le("pTooth").onchange=()=>{a=s.find(S=>S.tooth===+Le("pTooth").value);const p=[...Kt(a,0),...Kt(a,1)],M=p.reduce((S,_,A)=>_.pd!=null&&_.al!=null&&(S<0||_.pd>p[S].pd)?A:S,-1);o=+(M>=3),l=M%3,v()};const m=p=>Math.max(...[...Kt(p,0),...Kt(p,1)].filter(M=>M.pd!=null&&M.al!=null).map(M=>M.pd));Le("pTooth").value=String(s.reduce((p,M)=>m(M)>m(p)?M:p).tooth),Le("pTooth").onchange()}const cy=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],uy=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Mp=(n,t,e)=>n==null?"#a9c4d4":n>=e?"#ff855f":n>=t?"#ffce65":"#48e8cb";function Fd(n,t,e,i,s,r,a,o){const l=n.tooth,c=l%10,u=l<30,h=l<20||l>40,f=c>=6,d=c===4&&u,g=[0,u?18:14,15,17,17,17,21,20,19][c],v=[0,55,56,67,54,55,56,52,46][c],m=f?u?[[0,-2,1,11],[-7,-15,.93,8],[7,15,.85,7]]:[[-7,-14,.98,9],[7,14,.92,8]]:d?[[-3,-8,1,9],[3,8,.89,8]]:[[0,3,1,12]],M="M-14 0 C-16 7 -22 14 -20 24 "+(f?"Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24":c===3?"Q-6 34 0 37 Q5 36 20 24":c<3?"Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24":"Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24")+" C22 14 16 7 14 0 Q0 -5 -14 0Z",S=n.is_missing?"×":o?oo(n).join("/"):"";let _="";if(i==="layers"&&s.bone&&(_+='<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>'),i!=="layers"||s.roots)for(const[R,w,x,y]of m){const D=-v*x,U=w<0?4:1,F=`M${R-y} 1 C${R-y} -20 ${w-y*.42} ${D+13} ${w+U-1.6} ${D+1.3} Q${w+U} ${D-2} ${w+U+1.6} ${D+1.3} C${w+y*.68} ${D+17} ${R+y} -20 ${R+y} 1Z`;_+='<path class="radix" d="'+F+'"/><path class="canal" d="M'+R+" 5 Q"+w+" -29 "+(w+U)+" "+(D+7)+'"/>'}(i!=="layers"||s.crowns)&&(_+='<path class="enamel" d="'+M+'"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>'),i==="layers"&&s.gums&&(_+='<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>');const A=[...n.measurements.buccal,...n.measurements.lingual];let E="";return!n.is_missing&&(i!=="layers"||s.findings)&&A.forEach((R,w)=>{if(R[e]==null&&!R.bop)return;const x=(w<3?w-1:4-w)*12;E+='<circle cx="'+x+'" cy="'+(w<3?17:4)+'" r="4.4" fill="'+Mp(R[e],r,a)+'" stroke="'+(R.bop?"#ff435d":"#0c2233")+'" stroke-width="'+(R.bop?3:1)+'"/>'}),`<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${t?"hot":""} ${n.is_missing?"absent":""}" style="transform:scaleY(${u?1:-1})"><g transform="scale(${(h?-1:1)*g/20} 1)">${_}${E}</g>${S?'<text y="-14" transform="scale(1 '+(u?1:-1)+')" text-anchor="middle" font-size="'+(n.is_missing?35:13)+'" fill="#ffc6a5">'+S+"</text>":""}</svg>`}const hy=n=>n.is_missing||!oo(n).length?"":'<em class="toothSigns">'+oo(n).join("<br>")+"</em>";function dy(n,t){return n.addEventListener("click",e=>{const i=e.target.closest("[data-fdi]");i&&t(+i.dataset.fdi)}),function(i,s,r,a,o,l,c,u,h=4,f=6){const d=A=>i[Math.floor(A/10)-1].teeth[A%10-1],g=a?.n??r?.t.tooth??i[s-1].h.at(-1)?.n??s*10+1,v=a?.j??r?.j??i[s-1].h.at(-1)?.j??0,m=d(g),p=l==="dots"?"dots":l;n.dataset.kind=p;function M(A){return'<div class="panRow">'+A.map(E=>`<button class="panTooth ${g===E?"picked":""}" data-fdi="${E}" aria-label="${E} 號牙${d(E).is_missing?"，缺牙":""}">${Fd(d(E),g===E,o,l,c,h,f)}<span>${E}</span>${hy(d(E))}</button>`).join("")+"</div>"}const S=Math.floor(g/10),_=[m.measurements.buccal,m.measurements.lingual].map((A,E)=>'<div class="siteRow '+(v===E?"onSide":"")+'"><b>'+Me(E)[0]+"</b>"+Ji(S,E).map(R=>[A[R],R]).map(([R,w])=>`<span class="${R.bop?"bleeding":""} ${r&&!r.wait&&r.t.tooth===g&&r.j===E&&r.p===w?"nextSite":""}" style="color:${Mp(R[o],h,f)}">${R.pd==null?"–":R.pd+" / "+(R.al??"–")}</span>`).join("")+"</div>").join("");n.innerHTML=`<div class="panHeader"><b>全口展開</b><span>${u?"2D 備用視圖 · ":""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${M(cy)}${M(uy)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${g}" aria-label="放大牙位 ${g}">${Fd(m,!0,o,l,c,h,f,!0)}</button><div class="readings"><div><b>${g} 號牙　${Me(v)}</b><small>${m.is_missing?"缺牙":"PD / AL · mm"}</small></div><div class="siteRow"><i></i>${Ji(S,0).map(A=>"<small>"+kn(0,A)+"</small>").join("")}</div>${_}</div></div>`}}const th=document.getElementById("replays");let Ie,ai=[];function yp(n,t=!1){if(!window.MediaRecorder){t&&n.getTracks().forEach(e=>e.stop());return}try{const e=new MediaRecorder(n),i=[],s={stream:n,owned:t,recorder:e,marks:new Map,start:performance.now(),end:0,skipped:0,restedAt:null};e.ondataavailable=r=>{r.data.size&&i.push(r.data)},e.onstop=()=>{if(!ai.includes(s)||!i.length)return;const r=s.url=URL.createObjectURL(new Blob(i,{type:e.mimeType})),a=s.audio=document.createElement("audio");a.src=r,a.controls=!0,a.preload="metadata";const o=document.createElement("div"),l=document.createElement("small");l.textContent="錄音 "+(ai.indexOf(s)+1)+" · 點上方牙位可定位約略片段";const c=document.createElement("button");c.textContent="刪除",c.onclick=()=>{nh(s),ai=ai.filter(u=>u!==s),o.remove()},o.append(l,c,a),th.append(o)},e.start(),ai.push(s),Ie=s}catch{t&&n.getTracks().forEach(e=>e.stop())}}function fy(n){if(!Ie)return;let t=((Ie.restedAt??performance.now())-Ie.start-Ie.skipped)/1e3;for(const e of n)Ie.marks.has(e)||Ie.marks.set(e,{start:Ie.end,end:t}),Ie.marks.get(e).end=t;Ie.end=t}function Ta(n){if(!(!Ie||n===(Ie.restedAt!==null))){try{n?Ie.recorder.pause():Ie.recorder.resume()}catch{return}n?Ie.restedAt=performance.now():(Ie.skipped+=performance.now()-Ie.restedAt,Ie.restedAt=null)}}function py(){if(!Ie)return Sp();const{stream:n,owned:t,recorder:e,restedAt:i}=Ie;Ie=null,ai.forEach(nh),ai=[],th.replaceChildren(),e.state!=="inactive"&&e.stop(),yp(n,t),i!==null&&Ta(!0)}function eh(){Ie&&(Ie.recorder.state!=="inactive"&&Ie.recorder.stop(),Ie.owned&&Ie.stream.getTracks().forEach(n=>n.stop()),Ie=null)}function nh(n){n.audio?.pause(),n.url&&URL.revokeObjectURL(n.url)}function Sp(){eh(),ai.forEach(nh),ai=[],th.replaceChildren()}function my(n){const t=ai.findLast(r=>r.audio&&r.marks.has(n));if(!t)return;const{start:e,end:i}=t.marks.get(n),s=document.createElement("audio");return s.src=t.url,s.controls=!0,s.preload="metadata",s.onloadedmetadata=()=>{s.currentTime=Math.max(0,e-1.5)},s.ontimeupdate=()=>{s.currentTime>i+.6&&!s.paused&&s.pause()},s}const bp={web:"瀏覽器語音",local:"離線語音",typed:"打字",tap:"點選",import:"匯入",undo:"復原",example:"範例"},gy=5e3,Ep=["pd","al","margin_mm","cej","bop","pus"],Tp=["is_missing","is_implant",...cn,"furcation_sites","skipped"],wp=[...cn.map(n=>n+"_scale"),"report"],_y=["exam_date","exam_stage"],Ap=(n,t)=>JSON.stringify(n)===JSON.stringify(t);function lc(n,t,e){const i={},s={};for(const r of e){const[a,o]=[n[r]??null,t[r]??null];Ap(a,o)||(i[r]=a,s[r]=o)}return Object.keys(s).length?{from:i,to:s}:null}function xy(n,t){const e=[],i=new Map(n.flatMap(a=>a.teeth).map(a=>[a.tooth,a])),s=t.flatMap(a=>a.teeth),r=lc(i.get(s[0].tooth),s[0],wp);r&&e.push(r);for(const a of s){const o=i.get(a.tooth);if(o===a)continue;const l=lc(o,a,Tp);l&&e.push({tooth:a.tooth,...l});for(const c of Bn)a.measurements[c].forEach((u,h)=>{const f=lc(o.measurements[c][h],u,Ep);f&&e.push({tooth:a.tooth,side:c,site:u.site,...f})})}return e}function Rp(n,t=gy){let e=n.reduce((s,r)=>s+r.changes.length,0),i=0;for(;e-i>t&&n.length>1;)i+=n.shift().changes.length;return i}const vy=n=>n===null||n===!1,cc=n=>Object.values(n.from).some(t=>!vy(t)),ua="空白",My=n=>n>0?"退縮 "+n:n<0?"蓋過 "+-n:"齊平",kd=n=>n===null?"未記":String(n),Mu={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},Bd=n=>t=>t===null?"未註明":si(n,t).name,yy={pd:["PD",n=>n??ua],al:["AL",n=>n??ua],margin_mm:["牙齦邊緣",n=>n===null?ua:My(n)],cej:["CEJ",n=>n?"看不到":ua],bop:["出血",n=>n===null?"未記":n?"有":"無"],pus:["溢膿",n=>n===null?"未記":n?"有":"無"],is_missing:["缺牙",n=>n?"是":"否"],is_implant:["植體",n=>n?"是":"否"],mobility:[Ze.mobility,kd],furcation:[Ze.furcation,kd],furcation_sites:["根叉入口",n=>n?Object.entries(n).map(([t,e])=>Mu[t]+" "+e).join("、"):"未記"],skipped:["留白",n=>n?n.map(t=>Mu[t]).join("、"):"無"],mobility_scale:["動搖度標準",Bd("mobility")],furcation_scale:["根叉標準",Bd("furcation")],report:["報法",n=>n==="pd"?"只報 PD":"報 PD、AL"],exam_date:["檢查日期",n=>n??"未記"],exam_stage:["術前或術後",n=>({before:"術前",after:"術後"})[n]??"未選"]};function Sy({tooth:n,side:t,site:e}){return n?t?n+" "+Me(Bn.indexOf(t))+dn[bs.indexOf(e)]:n+" 號牙":"整份"}const by=n=>Sy(n)+"　"+Object.keys(n.to).map(t=>{const[e,i]=yy[t];return e+" "+i(n.from[t])+" → "+i(n.to[t])}).join("，"),Ey=n=>n.by.map(t=>bp[t]).join("加")+(n.written==="key"?"，按鍵寫入":""),yo={pd:n=>Number.isInteger(n)&&n>=0&&n<=19,margin_mm:n=>Number.isInteger(n)&&Math.abs(n)<=38,cej:n=>n==="hidden",mobility:n=>[0,1,2,3,"D"].includes(n),furcation:n=>[0,1,2,3,4].includes(n),furcation_sites:n=>typeof n=="object"&&Object.entries(n).every(([t,e])=>Object.hasOwn(Mu,t)&&yo.furcation(e)),skipped:n=>Array.isArray(n)&&n.every(t=>Bn.includes(t)),mobility_scale:n=>Object.hasOwn(xr.mobility,n),furcation_scale:n=>Object.hasOwn(xr.furcation,n),report:n=>["pair","pd"].includes(n),exam_date:ih,exam_stage:n=>["before","after"].includes(n)};yo.al=yo.pd;for(const n of["bop","pus","is_missing","is_implant"])yo[n]=t=>typeof t=="boolean";function ih(n){if(typeof n!="string"||!/^\d{4}-\d\d-\d\d$/.test(n))return!1;const t=new Date(n+"T00:00:00Z");return!isNaN(t)&&t.toISOString().startsWith(n)}function Ty(n){const t=n.side?Ep:n.tooth?Tp:[...wp,..._y],e=Object.keys(n.to);if(!((n.tooth===void 0||Number.isInteger(n.tooth)&&/^[1-4][1-8]$/.test(n.tooth))&&(n.side===void 0?n.site===void 0:n.tooth&&Bn.includes(n.side)&&bs.includes(n.site))&&e.length&&Ap([...e].sort(),Object.keys(n.from).sort())&&e.every(c=>t.includes(c)&&[n.from[c],n.to[c]].every(u=>u===null||yo[c](u)))))throw Error();const{tooth:s,side:r,site:a,from:o,to:l}=n;return JSON.parse(JSON.stringify({tooth:s,side:r,site:a,from:o,to:l}))}function Cp(n){try{return n.map(t=>{const e=new Date(t.at);if(!(!isNaN(e)&&t.by.length&&t.by.every(s=>Object.hasOwn(bp,s))&&[void 0,"key"].includes(t.written)))throw Error();return{at:e.toISOString(),by:[...t.by],...t.written&&{written:t.written},...Number.isInteger(t.sites)&&{sites:t.sites},changes:t.changes.map(Ty)}})}catch{return null}}const Pp="PerioVoice",wa=2,no={before:"術前",after:"術後"},sh=n=>no[n]??"未選術前術後",Wa=()=>({date:null,stage:null});function Hr(n=new Date){const t=e=>String(e).padStart(2,"0");return[n.getFullYear(),t(n.getMonth()+1),t(n.getDate())].join("-")}const wy=(n,t)=>{const e=n[0].teeth[0][t+"_scale"],{name:i,grades:s}=si(t,e);return{id:e,name:i,grades:Object.fromEntries(s)}},Ay=(n,{exam:t=Wa(),history:e=[],dropped:i=0}={},s=new Date)=>({format:Pp,version:wa,exported_at:s.toISOString(),exam:{date:t.date,stage:t.stage},scales:Object.fromEntries(cn.map(r=>[r,wy(n,r)])),teeth:Ts(n),history:e,history_dropped:i}),Ry=n=>["PerioVoice-full",n.date,n.stage].filter(Boolean).join("-")+".json";function Zs(n,t){if(!n)throw Error(t)}function Cy(n){if(Array.isArray(n))return{teeth:n,exam:Wa(),history:[],dropped:0,version:1};Zs(n?.format===Pp,"這不是 PerioVoice 的匯出檔。"),Zs(n.version===wa,n.version>wa?"這個檔案來自較新的版本，請重新整理網頁後再試。":"檔案的格式版本無法辨識。");const{date:t=null,stage:e=null}=n.exam??{};Zs(t===null||ih(t),"檔案的檢查日期有誤。"),Zs(e===null||Object.hasOwn(no,e),"檔案的術前術後無法辨識。"),Zs(Array.isArray(n.teeth),"檔案裡沒有牙位資料。");for(const r of cn)Zs(n.scales?.[r]?.id===n.teeth[0]?.[r+"_scale"],Ze[r]+"的分級標準前後不一致。");const i=Cp(n.history??[]),s=Number.isInteger(n.history_dropped)?n.history_dropped:0;return{teeth:n.teeth,exam:{date:t,stage:e},dropped:s+(i?Rp(i):0),history:i,version:wa}}const $r=2,ha=n=>n.flatMap(t=>t.teeth);function Py(n,t){const e=new Map(ha(t).map(c=>[c.tooth,c])),i={sites:[],implants:[],gone:[],goneDepth:{},returned:[],absent:[],implanted:[],unmeasured:0,grades:[],gradeSkips:[],mixed:ha(n)[0].report!==ha(t)[0].report};for(const c of ha(n)){const u=e.get(c.tooth);if(c.is_missing||u.is_missing){(c.is_missing&&u.is_missing?i.absent:c.is_missing?i.returned:i.gone).push(c.tooth);const f=Xn(c).flatMap(d=>d.pd??[]);!c.is_missing&&f.length&&(i.goneDepth[c.tooth]=Math.max(...f));continue}if(c.is_implant!==u.is_implant){i.implanted.push(c.tooth);continue}const h=c.is_implant?i.implants:i.sites;if(Bn.forEach((f,d)=>Kt(c,d).forEach((g,v)=>{const m=Kt(u,d)[v];if(g.pd===null||m.pd===null){c.is_implant||i.unmeasured++;return}const p=[Qi(c,g),Qi(u,m)];h.push({tooth:c.tooth,side:f,site:g.site,pd:[g.pd,m.pd],al:p.includes(null)?null:p,bop:g.bop===null||m.bop===null?null:[g.bop,m.bop]})})),!c.is_implant)for(const f of cn){if(c[f]===null||u[f]===null)continue;const d=f+"_scale";c[d]!==u[d]||c[d]===null?i.gradeSkips.includes(f)||i.gradeSkips.push(f):c[f]!==u[f]&&i.grades.push({tooth:c.tooth,kind:f,scale:c[d],grade:[c[f],u[f]]})}}const{sites:s}=i,r=c=>u=>u[c]?u[c][1]-u[c][0]:0,a=(c,u)=>s.filter(h=>u*r(c)(h)>=$r).sort((h,f)=>u*(r(c)(f)-r(c)(h))),o=c=>new Set(s.filter(u=>u.pd[c]>=il).map(u=>u.tooth)).size,l=s.filter(c=>c.bop);return{...i,teeth:new Set(s.map(c=>c.tooth)).size,deep:[o(0),o(1)],deeper:a("pd",1),shallower:a("pd",-1),alMore:a("al",1),alLess:a("al",-1),alCompared:s.filter(c=>c.al).length,bop:[0,1].map(c=>l.filter(u=>u.bop[c]).length),bopCompared:l.length}}const zd=({date:n,stage:t})=>(n??"日期未記")+"　"+sh(t),Dp=n=>n.tooth+" "+Me(Bn.indexOf(n.side))+dn[bs.indexOf(n.site)],da=(n,t,e)=>t.length?"<h3>"+n+"（"+t.length+" 點）</h3><ul>"+t.map(i=>"<li>"+Dp(i)+"　"+e.toUpperCase()+" <b>"+i[e][0]+" → "+i[e][1]+"</b></li>").join("")+"</ul>":"";function Dy(n,t){const e=n,i=[e.gone.length&&"後一次缺牙："+e.gone.map(o=>o in e.goneDepth?o+"（前一次最深 "+e.goneDepth[o]+" mm）":o).join("、"),e.returned.length&&"只有前一次標缺牙："+e.returned.join("、"),e.absent.length&&"兩次都缺牙："+e.absent.join("、"),e.implanted.length&&"只有一次標成植體："+e.implanted.join("、"),e.unmeasured&&"至少有一次沒量到："+e.unmeasured+" 點"].filter(Boolean),s='<div class="exams"><span>前一次<b>'+zd(t[0])+"</b></span><span>後一次<b>"+zd(t[1])+"</b></span></div>",r=i.length?"<h3>沒有拿來比的</h3><p>"+i.join("<br>")+"</p>":"";if(!e.sites.length)return s+'<p class="warn">兩次沒有同時量到的自然牙位點，沒辦法比較。</p>'+r;const a=e.sites.length-e.deeper.length-e.shallower.length;return s+'<div class="summaryBox"><b>PD ≥ '+il+" mm："+e.deep[0]+" 顆 → "+e.deep[1]+" 顆</b><br>只算兩次都量到的位點，"+e.teeth+" 顆牙、"+e.sites.length+" 點<br>PD 變淺 "+$r+" mm 以上 "+e.shallower.length+" 點 · 變深 "+e.deeper.length+" 點 · 其餘 "+a+" 點差不到 "+$r+" mm<br>"+(e.alCompared?"AL 增加 "+$r+" mm 以上 "+e.alMore.length+" 點 · 減少 "+e.alLess.length+" 點（可比 "+e.alCompared+" 點）":"AL 沒有兩次都有的位點")+"<br>"+(e.bopCompared?"出血 "+e.bop[0]+" 點 → "+e.bop[1]+" 點（兩次都記了的 "+e.bopCompared+" 點）":"出血沒有兩次都記的位點")+'</div><p class="auditNote">同一點重量常差 1 mm，所以差 '+$r+" mm 以上才算變化。這個界線由 AI 提出，還沒有牙醫確認。"+(e.mixed?"兩次的報法不同，AL 一次是報的、一次是算的，請留意。":"")+"</p>"+da("PD 變深",e.deeper,"pd")+da("PD 變淺",e.shallower,"pd")+da("AL 增加",e.alMore,"al")+da("AL 減少",e.alLess,"al")+(e.grades.length?"<h3>分級不同</h3><ul>"+e.grades.map(o=>"<li>"+o.tooth+" "+Ze[o.kind]+"　<b>"+o.grade.join(" → ")+"</b>（"+si(o.kind,o.scale).name+"）</li>").join("")+"</ul>":"")+(e.gradeSkips.length?'<p class="warn">'+e.gradeSkips.map(o=>Ze[o]).join("、")+"兩次用的分級標準不同或沒註明，數字不能直接比，所以沒有列。</p>":"")+(e.implants.length?"<h3>植體，不算進上面</h3><ul>"+e.implants.map(o=>"<li>"+Dp(o)+"　PD <b>"+o.pd.join(" → ")+"</b></li>").join("")+"</ul>":"")+r}function Ly(n,t){return n.date&&t.date&&n.date!==t.date?n.date<t.date?0:1:n.stage&&t.stage&&n.stage!==t.stage?n.stage==="before"?0:1:null}const Iy=n=>n.n+"-"+n.j,rh=n=>n?n.spans.filter(t=>t.done).map(Iy):[],Lp=({at:n,label:t})=>(n?"停在 "+n.n+" "+Me(n.j)+"，":"")+"「"+t+"」";function ja(n){if(!n)return null;if(n.asks?.length){const a=Lp(n.asks[0]),o=qr(n.maybeTooth);return{kind:n.asks[0].partial?"short":n.asks[0].open?"unsaid":"ask",id:"ask-"+a+"-"+(n.asks[0].since??0),text:a+"待確認"+(o&&"。"+o)}}const t=oe(n.s),e=n.tail||"",i=Cs(n.s)==="pd",s=i?" 個數字":" 組";if((!t||t.wait)&&(i?/^[0-9①-⑩⑴-⑽]/:/^[0-9①-⑩]{2}/).test(e)&&!/^[₀-₉]/.test(n.marked.slice(-e.length)))return{kind:Pn(n.s).some(a=>String(a.tooth)===e)?"unsaid":"extra",id:"extra-"+n.s.h.length,text:(t?Me(t.j):"本象限")+"已經滿了，又多收到數字。"+(li(n.s).some(a=>!Ne(n.s)[n.s.leg].faces.some(o=>a===o.t.tooth+"-"+o.j))?"前一側沒有對齊過，可能漏報了一面。":"")+qr(n.maybeTooth)};if(n.early?.length)return{kind:"ask",id:"early-"+n.early[0],text:n.early[0]+"還沒有數字，前面可能漏報"};const r=/^[0-9①-⑩]$/.test(e);return!r&&(!t||t.wait||t.left===3)?null:{kind:r?"odd":"short",id:r?"odd-"+n.s.h.length:"short-"+t.t.tooth+"-"+t.j,text:!t||t.wait?"多一個數字":t.t.tooth+(t.j?" 內側":" 外側")+"還差 "+t.left+s+(r?"，還有一個數字沒有成對":"")}}const fr={ask:0,extra:0,unsaid:1500,odd:4e3,short:6e3};function Uy(n,t){const e=ja(n);return e&&t>=fr[e.kind]?{...e,tone:e.kind==="short"?"wait":"count"}:null}const Hd=n=>n?"inner":"ready",Ip=({said:n,draft:t,doubt:e})=>!n||!t||e?"count":ao(t.s)?"end":"partway",Up=(n,t)=>n.length===1?[]:[1,2,3].map(e=>(t-1+e)%4+1),hl=(n,t)=>Up(n,t).find(e=>oe(n[e-1]))??null,Ny=(n,t,{picked:e,fewWords:i}={})=>oe(n[t-1]??n[0])||e===t&&!i?t:hl(n,t)??t,dl=n=>Pn(n).flatMap(Xn).filter(t=>t.pd!=null&&t.bop==null),Oy=(n,t)=>Up(n,t).find(e=>dl(n[e-1]).length)??null;function Fy(n){const t=dl(n);for(const e of t)e.bop=!1;return t.length}const wr=n=>!!oe(n)&&ao(n),ky=(n,t,e)=>t.trim()?!!e&&wr(e.s):wr(n),By=n=>n.filter(t=>t.unchecked),ps=n=>n.teeth.every(t=>!t.is_missing&&!t.is_implant&&!Ua(t)),zy=n=>n.spans.some(({n:t,j:e,p:i})=>Oi(Ni(je(n.s,t),e),i));function Hy({recording:n,typed:t,state:e,draft:i,live:s,doubt:r,fewWords:a,more:o}){return n?"stop":t.trim()?i?oe(i.s)?"start":r||i.aside.length||i.maybeTooth.length||zy(i)?"look":"confirm":s?.asks?.[0]?.forgotten&&!a||s&&!s.asks?.length&&/^[0-9]$/.test(s.tail)?"start":"look":a&&!oe(e)&&!o?"full":"start"}const Vy={code:"Space",key:" "},Gy={code:"",key:"Enter"},Np=n=>!n.ctrlKey&&!n.altKey&&!n.metaKey&&!["Tab","Escape","Shift","Control","Alt","Meta","Unidentified","Process","Dead"].includes(n.key)&&!!(n.key||n.code),pr=(n,t)=>Np(t)&&(n.code&&t.code?n.code===t.code:n.key.toLowerCase()===(t.key||"").toLowerCase()),io=({key:n,code:t})=>n===" "?"空白鍵":{Enter:"Enter",PageDown:"Page Down",PageUp:"Page Up",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[n]||(n?.length===1?n.toUpperCase():n||t),Op="perio.way",oh={pair:{name:"每點報 PD、AL",note:"SOP v3.0 的報法，一面六個數字。AL 照報的存。"},pd:{name:"每點只報 PD",note:"一面三個數字。有退縮才加報，例如「三二三 退縮一二一」，AL 由程式算。沒報牙齦邊緣時 AL 留空。"}};function Wy(){const n={route:"sop",report:"pair"};try{const t=JSON.parse(localStorage.getItem(Op))??{};gf(t.route)&&(n.route=t.route),Object.hasOwn(oh,t.report)&&(n.report=t.report)}catch{}return n}const jy=n=>Du[n[0].route].name+"，"+oh[Cs(n[0])].name;function Xy(n,t,e){const i={route:t[0].route,report:Cs(t[0])},s=t.some(l=>l.h.length),r=(l,c)=>Object.entries(c).map(([u,{name:h,note:f}])=>'<label class="way"><input type="radio" name="'+l+'" value="'+u+'"'+(u===i[l]?" checked":"")+(l==="report"&&s?" disabled":"")+"/><span><b>"+h+"</b><small>"+f+"</small></span></label>").join("");n("<h2>報法</h2><p>預設照 SOP v3.0。其他選項由 AI 提出，還沒有牙醫確認。</p><h3>順序</h3>"+r("route",Du)+"<p>換順序不會動到已經記好的數字。</p><h3>每點報什麼</h3>"+r("report",oh)+(s?"<p>這份紀錄已經有數字，中途不能換。同一串數字在兩種報法裡意思不同。</p>":"")+'<button class="solid" id="useWay">套用</button>');const a=document.getElementById("modal"),o=l=>a.querySelector('[name="'+l+'"]:checked').value;document.getElementById("useWay").onclick=()=>{const l={route:o("route"),report:o("report")};try{localStorage.setItem(Op,JSON.stringify(l))}catch{}if(l.route===i.route&&l.report===i.report)return a.close();const c=structuredClone(t);if(l.report!==i.report)for(const u of c.flatMap(h=>h.teeth))u.report=l.report;e(nl(c,l.route))}}const Fp="perio.scales";function fl(){const n={...Sc};try{const t=JSON.parse(localStorage.getItem(Fp))??{};for(const e of cn)Object.hasOwn(xr[e],t[e])&&(n[e]=t[e])}catch{}return n}function $y(n,t){try{localStorage.setItem(Fp,JSON.stringify({...fl(),[n]:t}))}catch{}}const kp=(n,t,e)=>{for(const i of n.flatMap(s=>s.teeth))i[t+"_scale"]=e;return n};function Bp(){const n=fl(),t=[1,2,3,4].map(i=>Eo(i));for(const i of cn)kp(t,i,n[i]);const e=Wy();return nl(yf(t,e.report),e.route)}const qy=(n,t)=>{const e=si(t,n[t+"_scale"]);return n[t]+"，"+e.grades.find(([i])=>i===n[t])[1]+"（"+e.name+"）"},Yy={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},zp=n=>n.furcation===null?"":n.furcation_sites?Object.entries(n.furcation_sites).map(([t,e])=>Yy[t]+" "+e+" 級").join("、"):"入口未記";function Ky(n,t){const e=n.teeth[0][t+"_scale"];return Ze[t]+"<small"+(e===null?' class="warn"':"")+">"+si(t,e).name+"</small>"}function Zy(n,t){return n.is_missing||t==="furcation"&&(!Es(n)||n.is_implant)?' title="不適用">—':n.unsure?.includes(t)?' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？':n[t]===null?' title="未記">未記':' class="filled" title="'+qy(n,t)+(t==="furcation"?"。"+zp(n):"")+'">'+n[t]}function Jy(n,t){const e=new Map;for(const i of cn){if(i==="furcation"&&(!Es(t)||t.is_implant))continue;const s=si(i,t[i+"_scale"]),r=document.createElement("label"),a=document.createElement("select");r.className="gradeField",r.append(Ze[i]+"（"+s.name+"）",a),a.id=i,a.add(new Option("未記",""));for(const[o,l]of s.grades)a.add(new Option(o+"　"+l,o));if(a.value=t[i]??"",n.append(r),t.unsure?.includes(i)){const o=document.createElement("small");o.className="warn",o.textContent="舊檔寫 0，看不出有沒有檢查，請確認。",n.append(o)}i==="furcation"&&t.furcation!==null&&n.append(Object.assign(document.createElement("small"),{textContent:zp(t)+"。說「16 外側根叉二」可以記入口。"})),e.set(i,a)}return()=>{const i={};for(const[s,r]of e){const a=si(s,t[s+"_scale"]).grades.find(([o])=>String(o)===r.value)?.[0]??null;a!==t[s]&&(i[s]=a)}return i}}function Qy(n){const t=n.flatMap(e=>e.teeth);return cn.map(e=>{const i=t.filter(r=>r.unsure?.includes(e)).length,s=t[0][e+"_scale"]===null;return(i?'<p class="warn">'+Ze[e]+"有 "+i+" 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>":"")+(s?'<p class="warn">'+Ze[e]+"沒有註明分級標準，匯入後請按「分級標準」選擇。</p>":"")}).join("")}function tS(n,t,e){const i=o=>t.flatMap(l=>l.teeth).filter(l=>l[o]).length;n("<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>"+cn.map(o=>{const l=t[0].teeth[0][o+"_scale"];return'<label class="gradeField">'+Ze[o]+'<select data-kind="'+o+'">'+(l===null?'<option value="">標準未註明</option>':"")+Object.entries(xr[o]).map(([c,u])=>'<option value="'+c+'"'+(c===l?" selected":"")+">"+u.name+"</option>").join("")+'</select></label><div data-about="'+o+'"></div>'}).join("")+'<button class="solid" id="useScales">套用</button>');const s=document.getElementById("modal"),r=[...s.querySelectorAll("[data-kind]")],a=o=>{const l=o.dataset.kind,c=si(l,o.value),u=s.querySelector('[data-about="'+l+'"]'),h=t[0].teeth[0][l+"_scale"],f=i(l),d=document.createElement("ul");u.replaceChildren(Object.assign(document.createElement("small"),{textContent:c.note}));for(const[g,v]of c.grades)d.append(Object.assign(document.createElement("li"),{textContent:g+"："+v}));u.append(d),f&&o.value!==(h??"")&&u.append(Object.assign(document.createElement("p"),{className:"warn",textContent:h===null?"已記的 "+f+" 顆數字不變，會當成用這套標準記的。":"數字不能直接換算，已記的 "+f+" 顆會改回未記，請重新分級。可按復原。"}))};for(const o of r)o.onchange=()=>a(o),a(o);document.getElementById("useScales").onclick=()=>{let o=structuredClone(t),l=!1;for(const{dataset:c,value:u}of r){const{kind:h}=c,f=t[0].teeth[0][h+"_scale"];if(u&&($y(h,u),u!==f)){if(l=!0,f!==null)for(const d of o.flatMap(g=>g.teeth))d[h]&&Mr(d,h,null);kp(o,h,u)}}l?e(o):s.close()}}function eS(n,t,e){const i=cn.map(r=>[r,wo(t,r)]).filter(([,r])=>r.length);if(!i.length)return n("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");const s=i.map(([r])=>[r]);i.length>1&&s.push(cn),n("<h2>其餘正常 · "+(t.q?"Q"+t.q:"全口")+"</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>"+i.map(([r,a])=>"<p><b>"+Ze[r]+"未記：</b>"+a.map(o=>o.tooth).join("、")+"</p>").join("")+'<div class="row restRow">'+s.map((r,a)=>'<button class="'+(a===s.length-1?"solid":"")+'">'+(r.length>1?"兩項都":Ze[r[0]]+"其餘")+"正常</button>").join("")+"</div>"),document.getElementById("modal").querySelectorAll(".restRow button").forEach((r,a)=>r.onclick=()=>{const o=structuredClone(t);for(const l of s[a])Iu(o,l);e(o)})}const Js="perio.record.",Vd="perio.keep",Gd=36e5,nS=12,Xa=30,ah=[[1,"1 小時"],[4,"4 小時"],[12,"12 小時"],[72,"3 天"],[168,"7 天"]],uc=n=>ah.find(([t])=>t===n)[1];function iS(n,t=Date.now){const e=s=>n.removeItem(Js+s),i={hours(){const s=Number(n.getItem(Vd));return ah.some(([r])=>r===s)?s:nS},setHours:s=>n.setItem(Vd,String(s)),isExpired:s=>t()-s>i.hours()*Gd,get(s){let r;try{r=JSON.parse(n.getItem(Js+s))}catch{}return Number.isFinite(r?.at)?(r.at=Math.min(r.at,t()),i.isExpired(r.at)?(e(s),null):r):(e(s),null)},put(s,r){const a=t();return n.setItem(Js+s,JSON.stringify({...r,at:a})),a},drop:e,list(){return Array.from({length:n.length},(r,a)=>n.key(a)).filter(r=>r?.startsWith(Js)).map(r=>r.slice(Js.length)).map(r=>({id:r,record:i.get(r)})).filter(r=>r.record).sort((r,a)=>a.record.at-r.record.at)},expiredBy:s=>i.list().filter(({record:r})=>t()-r.at>s*Gd),clear:()=>i.list().forEach(({id:s})=>e(s)),wasRemoved:(s,r)=>s.storageArea===n&&(s.key===null||s.key===Js+r&&s.newValue===null)};return i}const sS=400,ue=n=>document.getElementById(n),_s="perio.tab",rS=500,hc=6e4,oS=5e6,dc=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),Vr=n=>new Date(n).toLocaleString("zh-TW",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}),aS=n=>new Date(n).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1}),lS=n=>({data:Ts(n),route:n[0].route,sections:n.map(t=>({leg:t.leg,at:t.at,h:t.h,loose:li(t),late:lr(t),straddled:!!t.straddled,unchecked:!!t.unchecked}))});function cS({data:n,route:t,sections:e=[]}){const i=nl(Tf(n,[],fl()),gf(t)?t:"sop",e);return i.forEach((s,r)=>{const a=e[r]??{},o=c=>c.n+"-"+c.j+"-"+c.p,l=new Set(s.h.map(o));a.h?.length===s.h.length&&new Set(a.h.map(o)).size===s.h.length&&a.h.every(c=>l.has(o(c)))&&(s.h=a.h.map(({n:c,j:u,p:h})=>({n:c,j:u,p:h}))),vr(s,a.loose??[]),el(s,a.late??[]),a.straddled&&(s.straddled=!0),a.unchecked&&(s.unchecked=!0)}),i}async function Hp(n){if(n.size>oS)throw Error("檔案超過 5 MB。");let t;try{t=JSON.parse(await n.text())}catch{throw Error("無法解析 JSON，原紀錄未變更。")}const{teeth:e,...i}=Cy(t);return{...i,all:Tf(e,[],fl())}}function Gr(n,t,e=!1){return navigator.locks?new Promise(i=>{const s=new AbortController,r=setTimeout(()=>s.abort(),1500);let a=!1;navigator.locks.request(_s+"."+n,e?{steal:e}:{signal:s.signal},()=>(clearTimeout(r),a=!0,new Promise(o=>i(o)))).catch(o=>a?t():i(o.name==="AbortError"?null:()=>{}))}):Promise.resolve(()=>{})}async function Wd(){const{held:n=[]}=await navigator.locks?.query()??{};return new Set(n.map(t=>t.name.slice(_s.length+1)))}function uS(n){let t=null,e=null;if(n.save)try{e=sessionStorage,t=iS(localStorage),t.hours()}catch{t=null}let i=null,s=()=>{},r=!0,a=[],o=0,l="",c=Wa(),u=!1,h=null,f=[],d=0,g=new Set,v=null,m=null,p=Date.now(),M=!1,S=!1,_=!1,A=!1,E=!1;const R=({all:O,text:at})=>!!at.trim()||!!f.length||!!c.date||!!c.stage||!O.every(ps);function w(){const O=ue("saved");if(O.classList.toggle("warn",S),!t)return O.textContent="僅此頁，請匯出備份";if(S)return O.textContent="沒有存到，請匯出備份";const at=document.createElement("span"),ct=document.createElement("b"),C=n.read().text.trim();at.className="wide",at.textContent="，沒用就自動清除。限模擬資料",ct.textContent=M?$({exam:c,started:h,all:n.read().all})+"。":"",O.replaceChildren(ct,(C&&M?"草稿已存，還沒確認":M?"已存":"自動存")+"，留 "+uc(t.hours()),at)}function x(){if(clearTimeout(m),m=null,!t||r)return;const O=n.read();p=Date.now(),R(O)&&(h??=p);try{R(O)?t.put(i,{v:1,...lS(O.all),q:O.q,exam:c,dated:u,started:h,history:f,dropped:d,draft:O.text.trim()?{text:O.text,by:[...g],flagged:[...O.flagged],missed:[...O.missed]}:null}):t.drop(i),M=R(O),S=!1}catch{S=!0}w()}function y(O,at){!O.length&&!at||(f.push({at:new Date().toISOString(),by:g.size?[...g]:["tap"],...v&&{written:v},...at,changes:O}),d+=Rp(f))}function D(){if(r)return;const{all:O,q:at,text:ct}=n.read(),C=O.length!==a.length||O.some((tt,ut)=>tt!==a[ut]);if(C){const tt=a.every(ps);y(xy(a,O).filter(ut=>ut.tooth||!tt)),a=O.slice(),!u&&!O.every(ps)&&(c={...c,date:c.date??Hr()},u=!0)}const b=C||at!==o||l&&!ct.trim(),G=ct!==l;o=at,l=ct,ct.trim()||(g.clear(),v=null),b?x():G&&!m&&(m=setTimeout(x,rS))}function U(O,at){r=!0,_=!1,clearTimeout(m),m=null,c=O.exam??Wa(),u=O.dated??!!c.date,h=O.started??null,f=O.history??[],d=O.dropped??0,n.load(O);const ct=n.read();if(a=ct.all.slice(),o=ct.q,l=ct.text,g=new Set(O.draft?.by??[]),v=null,r=!1,!at)return x();p=at,M=!0,w()}const F=()=>U({all:Bp(),q:1});function X(O){const at=Cp(O.history??[]),{date:ct=null,stage:C=null}=O.exam??{},b=O.draft;return{all:cS(O),q:[1,2,3,4].includes(O.q)?O.q:1,exam:{date:ih(ct)?ct:null,stage:Object.hasOwn(no,C)?C:null},dated:!!O.dated,started:Number.isFinite(O.started)?O.started:Date.parse(at?.[0]?.at)||O.at,history:at??[],dropped:O.dropped||0,draft:b?.text?.trim()?{text:b.text,by:b.by??[],flagged:b.flagged??[],missed:b.missed??[]}:null}}const B=O=>{try{return X(O)}catch{return null}};async function I(O,at){const ct=t.get(O),C=ct&&B(ct);if(!C)return!1;const b=await Gr(O,K,at);return b?(W(),i=O,s=b,e.setItem(_s,i),U(C),!0):!1}function W(){x(),s()}async function z(){const O=dc(),at=await Gr(O,K);W(),i=O,s=at??(()=>{}),e.setItem(_s,i),F()}async function K(){r=!0,clearTimeout(m),i=dc(),e.setItem(_s,i),s=await Gr(i,K)??(()=>{}),F(),n.dialog("<h2>這份紀錄搬走了</h2><p>它已經在另一個分頁打開，請到那裡繼續。這個分頁現在是空白的。</p>")}function nt(){const O=uc(t.hours());F(),n.dialog("<h2>紀錄已自動清除</h2><p>這份紀錄超過 "+O+"沒有使用，已經從這台裝置清掉。要改保留多久，請到「紀錄管理」。</p>")}function et(){if(r||!t)return;const O=n.read();O.busy?p=Date.now():t.isExpired(p)&&R(O)&&nt(),t.list()}function ft(O){return O.preventDefault?.(),O.stopImmediatePropagation?.(),!0}function dt(O){return O.key==="Tab"&&(A=!0),A?!1:(O.repeat||n.refuse?.(),ft(O))}function gt(O,at){if(r||!t)return!1;if(_&&!ue("modal").open&&(_=!1),_)return at&&dt(O);const ct=n.read();if(ct.busy)return!1;if(t.isExpired(p))et();else if(R(ct)&&Q(p))mt();else return Date.now()-p<=hc||(M?x():p=Date.now()),!1;return E=!at,at&&_?dt(O):ft(O)}const Tt=O=>(E=!1,gt(O,!0)),Q=O=>Date.now()-O>Xa*hc;function $({exam:O,started:at,all:ct}){const C=at&&Hr(new Date(at));return(O.date?"檢查日期 "+O.date:ct?.every(ps)?"新紀錄":"檢查日期未記")+(O.stage?"，"+no[O.stage]:"")+(at?"，"+(C===O.date?aS(at):Vr(at))+" 開始":"")}function mt(O=!1){const at=Q(p),ct=n.read(),C=Yr(ct.all);if(n.dialog((at?"<h2>還是同一位嗎？</h2><p>這份紀錄超過 "+Xa+" 分鐘沒有使用。</p>":"<h2>接回剛才的紀錄</h2>")+"<p><b>"+$({exam:c,started:h,all:ct.all})+"</b><br>最後使用 "+Vr(p)+"<br>已量 "+C.done+" / "+C.total+" 點，停在 Q"+ct.q+"</p>"+(ct.text.trim()?'<p class="warn">還有一段草稿沒有確認'+(O?"，已經放回報數區":"")+"。它還不算紀錄，請核對後再寫入。</p>":"")+(c.date&&c.date!==Hr()?"<p>接著量的數值也會算在這個檢查日期。</p>":"")+'<button id="resume" class="solid">'+(at?"同一位，接著做":"繼續這份紀錄")+'</button><button id="nextPatient">下一位，另開一份</button>'+(at?"":'<button id="reviewOld">核對或清空</button>')+"<p>另開一份時，這一份會留在裝置上。</p>"),ue("resume").onclick=()=>{_=!1,x(),ue("modal").close()},ue("nextPatient").onclick=z,!at)return ue("reviewOld").onclick=()=>{ue("modal").close(),zt()};_=!0,A=!1,ue("close").remove()}const Ct=O=>{const at=B(O);if(!at)return null;const ct=Yr(at.all);return $(at)+"，"+ct.done+" / "+ct.total+" 點"+(at.draft?"，有草稿還沒確認":"")+"，最後使用 "+Vr(O.at)};function vt(O,at,ct){O.replaceChildren(...t.list().filter(C=>C.id!==i).map(({id:C,record:b})=>{const G=document.createElement("div"),tt=document.createElement("span"),ut=Ct(b);if(G.className="savedRow",tt.textContent=(ut??"有一份讀不出來，"+Vr(b.at))+(at.has(C)?"。另一個分頁還開著":""),G.append(tt),ut){const Ft=document.createElement("button");Ft.textContent=at.has(C)?"搬到這裡":ct.open,Ft.className=ct.main?"solid":"",Ft.onclick=async()=>{Ft.disabled=!0,!await I(C,at.has(C))&&(Ft.disabled=!1,tt.textContent="這份打不開。可能剛被清除，或另一個分頁正在用。")},G.append(Ft)}if(at.has(C))return G;const rt=document.createElement("button");return rt.className="danger",rt.textContent="刪除",Vt(rt,"確定刪除？",()=>{t.drop(C),G.remove()}),G.append(rt),G}))}function Xt(){const O="perio.tab.v1."+location.pathname;try{const at=JSON.parse(e.getItem(O));if(e.removeItem(O),!at)return null;const ct=at.places??at.wrapped?.map(C=>({leg:+!!C}));return B({...at,sections:ct?.map((C,b)=>({...C,loose:at.loose?.[b],unchecked:at.unchecked?.[b]}))})}catch{return null}}async function Zt(){if(a=n.read().all.slice(),!t)return r=!1,w();let O=e.getItem(_s),at=O&&await Gr(O,K);at?i=O:(O=null,i=dc(),at=await Gr(i,K)),s=at??(()=>{}),e.setItem(_s,i);const ct=O&&t.get(O),C=ct&&B(ct)||Xt();if(r=!1,a=n.read().all.slice(),addEventListener("pagehide",()=>m&&x()),document.addEventListener("visibilitychange",()=>document.hidden?m&&x():et()),addEventListener("pointerdown",G=>{E=!1,gt(G,!1)},!0),addEventListener("keydown",Tt,!0),addEventListener("keyup",G=>_&&!A&&G.preventDefault(),!0),addEventListener("click",G=>{E?ft(G):gt(G,!1),E=!1},!0),addEventListener("storage",G=>{t.wasRemoved(G,i)&&M&&!n.read().busy?(F(),n.dialog("<h2>紀錄已清除</h2><p>另一個分頁清除了這台裝置上的紀錄，或這份已經超過保留時間。</p>")):w()}),setInterval(et,hc/2),w(),C)return U(C,ct?.at),mt(!0);const b=await Wd();!t.list().some(G=>G.id!==i)||R(n.read())||ue("modal").open||(n.dialog('<h2>這台裝置上有先前的紀錄</h2><p>選一份繼續，或開新的一份。沒選的會留到保留時間到為止。</p><div id="others"></div><button id="newRecord">開新的一份</button>'),vt(ue("others"),b,{open:"繼續這份",main:!0}),ue("newRecord").onclick=()=>ue("modal").close(),_=!0,A=!1)}const N=()=>'<div class="examFields"><label>檢查日期<input type="date" id="examDate" max="'+Hr()+'"/></label><label>術前或術後<select id="examStage"><option value="">未選</option>'+Object.entries(no).map(([O,at])=>'<option value="'+O+'">'+at+"</option>").join("")+'</select></label><small id="examNote" class="warn" role="status"></small></div>';function he(){const O=ue("examDate"),at=ue("examStage"),ct=C=>{const b={},G={};for(const tt of["date","stage"])C[tt]!==c[tt]&&(b["exam_"+tt]=c[tt],G["exam_"+tt]=C[tt]);Object.values(b).some(Boolean)&&y([{from:b,to:G}]),c=C,u=!0,x()};O.value=c.date??"",at.value=c.stage??"",O.onchange=()=>{const C=O.value>Hr()||!!O.validity?.badInput;if(ue("examNote").textContent=C?"日期不對或晚於今天，沒有更改。":"",C)return O.value=c.date??"";ct({...c,date:O.value||null})},at.onchange=()=>ct({...c,stage:at.value||null})}function zt(){if(!n.idle()||(n.dialog("<h2>全口核對</h2>"+wf(n.read().all)+'<div id="unchecked"></div>'+N()+'<div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button id="compare">前後比較</button><button id="changes">修改紀錄</button>'+(t?'<button id="another">下一位，另開一份</button>':"")+'<button class="danger" id="resetChart">清除</button></div>'+(t?'<label class="keep">沒有使用多久就自動清除<select id="keep">'+ah.map(([ct,C])=>'<option value="'+ct+'">'+C+"</option>").join("")+'</select></label><p class="auditNote">紀錄、草稿和修改紀錄都存在這台裝置的瀏覽器裡，沒有加密，也不會傳出去。別人用同一個瀏覽器就看得到。共用裝置用完請按「清除」。只能放模擬資料。</p><div id="others"></div>':'<p class="auditNote">這個頁面不會自動存，關掉前請匯出完整版。只能放模擬資料。</p>')),n.jump(),he(),ue("saveFile").onclick=n.exportFile,ue("importFile").onclick=n.importFile,ue("compare").onclick=Lt,ue("changes").onclick=ae,ue("resetChart").onclick=Ot,!t))return;ue("another").onclick=z,ue("keep").value=t.hours();const O=ue("others"),at=async()=>{const ct=await Wd();O.isConnected&&(vt(O,ct,{open:"打開"}),O.childElementCount&&O.prepend(Object.assign(document.createElement("h3"),{textContent:"這台裝置上的其他紀錄"})))};ue("keep").onchange=()=>{const ct=+ue("keep").value,C=()=>{try{t.setHours(ct)}catch{S=!0}w()},b=t.expiredBy(ct).filter(tt=>tt.id!==i).length;if(!b)return C(),at();const G=uc(ct);n.dialog("<h2>保留時間改成 "+G+"？</h2><p>這台裝置上另外 "+b+" 份已經超過 "+G+'沒有使用，改了會馬上刪除，找不回來。</p><button id="shorten" class="danger">改成 '+G+"，刪除 "+b+' 份</button><button id="keepLonger">不要改</button>',{deletes:!0}),ue("shorten").onclick=()=>{C(),zt()},ue("keepLonger").onclick=zt},at()}function Vt(O,at,ct){const C=O.textContent;let b=null;O.onclick=()=>{if(b===null){for(const G of ue("modal").querySelectorAll("[data-sure]"))G.undo();b=performance.now(),O.dataset.sure="",O.textContent=at,ue("close")?.focus({preventScroll:!0})}else performance.now()-b>sS&&ct()},O.undo=()=>{b=null,delete O.dataset.sure,O.textContent=C}}function Ot(){if(!n.idle())return;const O=t?t.list().filter(at=>at.id!==i).length:0;n.dialog('<h2>清除紀錄</h2><p>清掉的紀錄、草稿和修改紀錄都找不回來。要留著請先匯出完整版。</p><button id="erase" class="danger">清空這一份</button>'+(t?'<button id="eraseAll" class="danger">全部清除'+(O?"，含另外 "+O+" 份":"")+'</button><p class="auditNote">「全部清除」會清掉這台裝置上的每一份，其他開著的分頁也會清空，正在錄音的分頁除外。按鍵、提示音等設定和離線語音模型會留著。</p>':""),{deletes:!0}),Vt(ue("erase"),"再按一次，清空這一份",F),t&&Vt(ue("eraseAll"),"再按一次，全部清除",()=>{t.clear(),F()})}function ae(){n.dialog('<h2>修改紀錄</h2><p>程式沒有帳號，只知道在這台裝置上什麼時候改了哪裡，不知道是誰改的。完整版匯出會帶著這份紀錄。</p><div class="examFields"><label>牙位<select id="onlyTooth"><option value="">全部</option></select></label><label class="tick"><input type="checkbox" id="onlyFixes"/>只看改掉原有數值的</label></div><div id="log"></div>');const O=new Set(f.flatMap(ct=>ct.changes.map(C=>C.tooth)).filter(Boolean));for(const ct of[...O].sort((C,b)=>C-b))ue("onlyTooth").add(new Option(ct+" 號牙",ct));const at=()=>{const ct=+ue("onlyTooth").value,C=ue("onlyFixes").checked,b=f.map(G=>({e:G,changes:G.changes.filter(tt=>(!ct||tt.tooth===ct)&&(!C||cc(tt)))})).filter(({e:G,changes:tt})=>tt.length||!ct&&!C&&G.sites).reverse();ue("log").replaceChildren(...b.map(({e:G,changes:tt})=>{const ut=document.createElement("details"),rt=document.createElement("summary"),Ft=tt.filter(cc).length,lt=tt.length-Ft;rt.textContent=Vr(G.at)+"　"+Ey(G)+"　"+[G.sites!==void 0&&"帶入 "+G.sites+" 點",lt&&"新增 "+lt+" 處",Ft&&"改 "+Ft+" 處"].filter(Boolean).join("、"),ut.append(rt);const wt=()=>{if(ut.childElementCount>1)return;const Dt=document.createElement("ul");Dt.append(...tt.map(_t=>Object.assign(document.createElement("li"),{textContent:by(_t),className:cc(_t)?"fixed":""}))),ut.append(Dt)};return ut.ontoggle=wt,tt.length&&tt.length<=6&&(ut.open=!0,wt()),ut})),b.length||(ue("log").textContent=f.length?"沒有符合的修改。":"還沒有修改。"),d&&ue("log").append(Object.assign(document.createElement("p"),{textContent:"更早的 "+d+" 處已經刪掉，因為紀錄太長。"}))};ue("onlyTooth").onchange=ue("onlyFixes").onchange=at,at()}function Lt(){const O=n.read(),at=t?t.list().filter(lt=>lt.id!==i):[],ct=[null,null];let C=null;const b='<option value="">請選擇</option><option value="file">選檔案</option>'+(O.all.every(ps)?"":'<option value="now">目前這份</option>')+at.map(({id:lt,record:wt})=>[lt,Ct(wt)]).filter(([,lt])=>lt).map(([lt,wt])=>'<option value="'+lt+'">裝置上：'+wt+"</option>").join("");n.dialog("<h2>前後比較</h2><p>選兩次檢查。程式不知道是不是同一位病人，請自己核對。</p>"+[0,1].map(lt=>'<div class="pick"><label>第 '+(lt+1)+' 份<select data-source="'+lt+'">'+b+'</select></label><input type="file" data-file="'+lt+'" accept=".json,application/json" aria-label="第 '+(lt+1)+' 份的檔案"/><small data-note="'+lt+'" role="status"></small></div>').join("")+'<div id="result"></div>');const G=ue("modal"),tt=(lt,wt)=>G.querySelector("[data-"+lt+'="'+wt+'"]'),ut=()=>{if(!ct[0]||!ct[1])return ue("result").replaceChildren();const lt=Ly(ct[0].exam,ct[1].exam),[wt,Dt]=C??lt===1?[ct[1],ct[0]]:ct,_t=[lt===null&&"看不出哪一次在前，請確認順序，不對就按「前後對調」。",lt!==null&&C!==null&&C!==(lt===1)&&"現在的順序和檢查日期或術前術後相反。",wt.exam.stage==="after"&&Dt.exam.stage==="before"&&"前一次是術後、後一次是術前，請核對有沒有選錯。",JSON.stringify(Ts(wt.all))===JSON.stringify(Ts(Dt.all))&&"兩份的內容一樣，可能選到同一份。"].filter(Boolean);ue("result").innerHTML=_t.map(It=>'<p class="warn">'+It+"</p>").join("")+Dy(Py(wt.all,Dt.all),[wt.exam,Dt.exam])+'<button id="flip">前後對調</button>',ue("flip").onclick=()=>{C=!(C??lt===1),ut()}},rt=lt=>{const wt=tt("source",lt).value,Dt=tt("file",lt);if(C=null,ct[lt]=null,Dt.hidden=wt!=="file",tt("note",lt).textContent="",!wt)return ut();if(wt==="now")ct[lt]={all:O.all,exam:c};else if(wt!=="file"){const _t=t.get(wt);ct[lt]=_t&&B(_t)}else if(Dt.files[0])return Ft(lt,Dt.files[0]);ut()},Ft=async(lt,wt)=>{try{const Dt=await Hp(wt);if(tt("file",lt)?.files[0]!==wt)return;ct[lt]=Dt,tt("note",lt).textContent=(Dt.exam.date??"沒有檢查日期")+"，"+sh(Dt.exam.stage)}catch(Dt){tt("note",lt)&&(tt("note",lt).textContent=Dt.message)}ue("result")&&ut()};for(const lt of[0,1])tt("source",lt).onchange=tt("file",lt).onchange=()=>rt(lt);O.all.every(ps)||(tt("source",1).value="now"),rt(0),rt(1)}return{start:Zt,sync:D,write:x,manage:zt,clearDialog:Ot,historyDialog:ae,compareDialog:Lt,examHtml:N,wireExam:he,from:O=>g.add(O),guardKey:Tt,isAsking:()=>_&&ue("modal").open,lastUsed(O){x(),p=O},byKey:()=>v="key",atRisk:({busy:O,text:at})=>O||(!t||S)&&!!at.trim(),file:()=>Ay(n.read().all,{exam:c,history:f,dropped:d}),fileName:()=>Ry(c),take({all:O,exam:at,history:ct,dropped:C}){const b=[...ct??[]];b.push({at:new Date().toISOString(),by:["import"],sites:Yr(O).done,changes:[]}),U({all:O,q:O.length===1?Math.floor((oe(O[0])?.t.tooth??11)/10):O.find(G=>oe(G))?.q??1,exam:at,dated:!0,history:b,dropped:C})}}}const An=(n,t,e,i="")=>{const s=Object.assign(document.createElement(t),{textContent:e,className:i});return n.append(s),s},hS=n=>Math.floor(n/10),dS=({n,j:t,p:e})=>n+" "+Me(t)+kn(t,e),jd=n=>n.map(t=>dS(t.depth)+" "+[...String(t.n)].join("/")).join("、");function fS(n,t){const{asks:e}=n,[i]=e,{items:s}=i,r=(i.no?"未":"")+(i.what??"出血"),a=e.flatMap(u=>u.items),o=[],l=document.createElement("section");if(l.className="ask",i.choices){An(l,"b",i.note),i.at?An(l,"small","停在 "+i.at.n+" "+Me(i.at.j)):i.label&&An(l,"small","聽到的是「"+i.label+"」");for(const{label:u,text:h}of i.choices)An(l,"button",u).onclick=()=>t(h);return l}const c=u=>{const{n:h,depth:f}=s[u],d=u===s.length-1,g=s.slice(0,u).map(M=>M.n);l.replaceChildren(),An(l,"b",d&&!f?h+" 號牙哪裡"+r+"？":d?"「"+i.label+"」的 "+h+" 是深度，還是 "+h+" 號牙？":"前面的 "+h+" 是深度，還是 "+h+" 號牙？"),d&&e.length>1&&An(l,"small","共 "+e.length+" 處要確認，先看第一處。"),g.length&&An(l,"small",(f?h+" 選牙號的話，":"")+"會接著問前面的 "+g.join("、")+"。"),f&&(An(l,"button",(u?"都是深度，記成 ":"深度，記成 ")+jd(s.slice(0,u+1))).onclick=()=>t(Tl(n,[i],o)),d&&e.length>1&&e.every(M=>M.items.length)&&a.every(M=>M.depth)&&(An(l,"button","全部 "+e.length+" 處都是深度").onclick=()=>t(Tl(n,e)),An(l,"small",jd(a)))),An(l,"span",h+" 號牙，請點選"+r+"的位點，可複選");const v=new Set,m=An(l,"div","","askSites");for(const M of[0,1])for(const S of Ji(hS(h),M)){const _=Me(M)+kn(M,S),A=An(m,"button",_);A.setAttribute("aria-pressed",!1),A.onclick=()=>{v.delete(_)||v.add(_),A.setAttribute("aria-pressed",v.has(_)),p.disabled=!v.size}}const p=An(l,"button","記為 "+h+" 號牙"+r);p.disabled=!0,p.onclick=()=>{o[u]=[...v],u?c(u-1):t(Tl(n,[i],o))}};return c(s.length-1),l}const pS={fewWords:!0,available:()=>!0,ready:dg,load:Bf,async start(n){let t=!1;const e=await fg(n.text,i=>t?n.ended(i):n.broken(i),n.capture,{guarded:n.guarded,trims:n.trims});return{stop(){t=!0,e.stop()},mark:e.mark,hold:e.hold,release(i){e.release(i),i||n.resumed?.()}}}},Xd={"not-allowed":"麥克風沒有開放使用，請到瀏覽器設定允許","service-not-allowed":"這個瀏覽器不允許使用語音辨識","audio-capture":"找不到麥克風","language-not-supported":"這個瀏覽器不支援中文語音",network:"網路斷線，瀏覽器語音無法使用"},$d=()=>globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,mS={fewWords:!1,available:()=>!!$d(),ready:()=>!0,load:async()=>{},async start(n,{quiet:t=15e3,retry:e=150,limit:i=3,closing:s=4e3}={}){const r=/Android/i.test(globalThis.navigator?.userAgent||"");let a="",o="",l=!1,c=!1,u=!1,h=!1,f=!1,d,g=0,v,m;const p=()=>[a,o].filter(Boolean).join(" ");function M(w){u||(u=!0,clearTimeout(m),w(),d?.())}function S(w){clearTimeout(m),m=setTimeout(()=>{try{w.abort?.()}catch{}A(w,"")},t)}function _(){h&&(h=!1,n.resumed?.())}function A(w,x){if(u||w!==v)return;v=null,clearTimeout(m);const y=!!o.trim();a=p(),o="";const D=l;if(l=!1,c)return M(()=>n.ended(D?"保留未定稿語音，請逐點核對":void 0));if(Xd[x])return M(()=>n.broken(Xd[x]));if(f)return d?.();if(g=y||n.resting?.()?0:g+1,g>=i)return M(()=>n.broken("一段時間沒有聽到聲音，已停止聆聽"));h=!0,n.paused?.(r&&y),m=setTimeout(E,e)}function E(){try{R()}catch{M(()=>n.broken("瀏覽器語音無法重新啟動"))}}function R(){const w=v=new($d());let x="";w.lang="zh-TW",w.continuous=!r,w.interimResults=!0,w.onstart=()=>w===v&&_(),w.onresult=y=>{if(u||w!==v)return;_(),!c&&!f&&S(w);const D=Array.from(y.results).filter(F=>F[0].transcript.trim()),U=r?D.slice(-1):D;o=U.map(F=>F[0].transcript).join(" "),l=U.some(F=>!F.isFinal),n.text(p(),[])},w.onerror=y=>x=y.error,w.onend=()=>A(w,x),S(w),w.start()}try{R()}catch(w){throw u=!0,clearTimeout(m),w}return n.capture&&globalThis.navigator?.mediaDevices?.getUserMedia({audio:!0}).then(w=>{u?w.getTracks().forEach(x=>x.stop()):n.capture(w,!0)}).catch(()=>{}),{stop(){if(c||u)return;c=!0;const w=v;if(!w)return M(()=>n.ended());clearTimeout(m),m=setTimeout(()=>A(w,""),s),w.stop()},hold(){if(c||u||f)return Promise.resolve();f=!0,clearTimeout(m);const w=v;return w?new Promise(x=>{d=x,m=setTimeout(()=>A(w,""),s),w.stop()}):Promise.resolve()},release(){c||u||!f||(f=!1,d=null,a=o="",g=0,h=!0,E())}}}},Is={web:mS,local:pS},lh={ready:{name:"開始聽了",notes:[[660,0,.08],[990,.1,.12]]},inner:{name:"開始聽了，從內側開始",notes:[[880,0,.06],[880,.1,.06],[1320,.2,.14]]},face:{name:"收到一面（三組）",notes:[[1320,0,.07]]},count:{name:"數量不對，或有地方要核對",notes:[[520,0,.16],[520,.22,.24]]},wait:{name:"一面還沒報完，正在等",volume:.12,notes:[[1100,0,.06],[880,.12,.1]]},partway:{name:"停止，這一側還有牙沒報",notes:[[740,0,.32]]},end:{name:"停止，這一側報完了",notes:[[990,0,.08],[660,.1,.12]]},side:{name:"這一側報滿了，等你確認",notes:[[990,0,.08],[990,.12,.08],[1320,.24,.16]]},rest:{name:"已暫停，說什麼都不記",notes:[[880,0,.1],[590,.13,.2]]},saved:{name:"已寫入",notes:[[660,0,.08],[830,.1,.08],[1100,.2,.16]]},lost:{name:"語音自己停了一下，正在接回",notes:[[440,0,.14]],always:!0},alarm:{name:"語音中斷，後面的數字沒有收到",notes:[0,.3,.6,1.1,1.4,1.7].map((n,t)=>[t%2?620:930,n,.24]),always:!0}},gS=.3,_S=n=>Math.max(...lh[n].notes.map(([,t,e])=>t+e));let ji,qd=0,pl=!1;try{pl=localStorage.getItem("perio.sound")==="off"}catch{}const Vp=()=>pl;function xS(n){pl=n;try{localStorage.setItem("perio.sound",n?"off":"on")}catch{}}function Pr(){try{ji??=new AudioContext,ji.state!=="running"&&ji.resume().catch(()=>{})}catch{}}function ze(n,t=1,e=!1){const{notes:i,always:s,volume:r=gS}=lh[n];if(pl&&!s&&!e||(Pr(),!ji))return!1;try{for(let a=0;a<t;a++){const o=Math.max(ji.currentTime+.01,qd);for(const[l,c,u]of i){const h=ji.createOscillator(),f=ji.createGain();h.frequency.value=l,f.gain.setValueAtTime(0,o+c),f.gain.linearRampToValueAtTime(r,o+c+.008),f.gain.setValueAtTime(r,o+c+u-.02),f.gain.linearRampToValueAtTime(0,o+c+u),h.connect(f).connect(ji.destination),h.start(o+c),h.stop(o+c+u)}qd=o+_S(n)+.07}return!0}catch{return!1}}const Ii=()=>globalThis.speechSynthesis,vS=n=>n.lang.replace("_","-").toLowerCase(),MS=[/^(zh|cmn)-(hant-)?tw/,/^(zh|cmn)(?!-(hant-)?(hk|mo))/],Gp=()=>!!Ii()&&typeof globalThis.SpeechSynthesisUtterance=="function";function Wp(n){const t=Ii().getVoices().filter(e=>!n||e.localService);for(const e of MS){const i=t.filter(s=>e.test(vS(s)));if(i.length)return i.find(s=>s.localService)??i[0]}return null}try{Ii()?.getVoices()}catch{}let ml=!1;try{ml=localStorage.getItem("perio.voice")==="off"}catch{}const Yd=()=>ml;function yS(n){ml=n,n&&Ci();try{localStorage.setItem("perio.voice",n?"off":"on")}catch{}}function jp(n=!1){return ml||!Gp()?!1:Ii().getVoices().length>0?!!Wp(n):!n}let Kd=!1;function SS(){if(!(Kd||!Gp()))try{const n=new SpeechSynthesisUtterance(" ");n.volume=0,Ii().speak(n),Kd=!0}catch{}}let rr=null;function Ci(){if(!rr)return;const{end:n}=rr;n(!1);try{Ii().cancel()}catch{}}function so(n,{local:t=!1,start:e=3e3,perChar:i=450}={}){return Ci(),jp(t)?new Promise(s=>{let r;const a=l=>{rr?.end===a&&(clearTimeout(r),rr=null,s(l))},o=()=>{a(!1);try{Ii().cancel()}catch{}};try{const l=new SpeechSynthesisUtterance(n),c=Wp(t);l.lang=c?.lang??"zh-TW",c&&(l.voice=c),l.rate=1.1,l.onstart=()=>{clearTimeout(r),r=setTimeout(o,2e3+n.length*i)},l.onend=()=>a(!0),l.onerror=()=>a(!1),rr={line:l,end:a},r=setTimeout(o,e),Ii().resume?.(),Ii().speak(l)}catch{rr={end:a},a(!1)}}):Promise.resolve(!1)}const ch="[0-9零〇一二兩三四五六七八九十]",Xp="[\\s、,，。.；;！!？?]",fc="(?<=^|"+Xp+"|"+ch+"|[好嗯喔哦啊恩血膿顆颗來来回牙報报過过對对號号])",pc="[了喔哦啊吧囉啦呀]*(?=$|"+Xp+"|"+ch+"{2})",bS=RegExp("(?<pause>(?<![不別别沒没有要])(?:暫停|暂停)(?:一下)?)|(?<go>(?:"+fc+"|(?<=我們|我们|那|請|请))(?:繼續|继续)"+pc+")|(?<yes>"+fc+"(?:確認|确认)(?:寫入|写入)?"+pc+")|(?<no>(?:"+fc+"|(?<=確認|确认))取消"+pc+")","g"),ES={go:"continue",yes:"confirm",no:"cancel"};function yu(n,t=!1){let e="",i=0,s=!1;for(const{0:a,index:o,groups:l}of n.matchAll(bS)){const[c]=Object.entries(l).find(([,u])=>u!==void 0);if(s){if(c!=="go")continue;s=!1,i=o+a.length;continue}if(e+=n.slice(i,o)+" ",i=o+a.length,c==="pause")s=!0;else if(c!=="go"||t)return{text:Su(e),resting:s,order:ES[c],after:n.slice(i).trim(),during:""}}const r=n.slice(i);return{text:Su(s?e:e+r),resting:s,order:null,after:"",during:s?r.trim():""}}function $p(n){const{order:t,after:e,text:i,resting:s}=yu(n,!0);return t?Su(i+" "+$p(e)):s?n:i}const TS=n=>RegExp("(?:"+ch+"\\s*){6}|下[一1]?[顆颗棵課科]").test(n),Su=n=>n.replace(/\s+/g," ").trim(),Ri=n=>n===2?"兩":String(n),Dr=n=>Array.from(String(n),t=>"零一二三四五六七八九"[t]).join(""),uh=n=>n.replace(new RegExp("(?<![0-9])[1-4][1-8](?=\\s*(?:外側|內側|號|缺牙))","g"),Dr).replace(/[「」]/g," "),or=n=>n.slice(0,3).map(Dr).join("、")+(n.length>3?"這幾顆":""),hh=(n,t,e)=>Ne(n).findIndex(i=>i.faces.some(s=>s.t.tooth===t&&s.j===e)),wS=n=>Kt(n.t,n.j).some(t=>t.pd!==null);function Zd(n){const t=n?.spans.at(-1);if(!t)return!1;if(ao(n.s))return!0;const e=oe(n.s);return hh(n.s,t.n,t.j)<e.leg&&!Ne(n.s)[e.leg].faces.some(wS)}const Wr=n=>JSON.stringify(n.s.teeth),Jd="零一二三四五六七八九十",Qd=n=>n>10?"十"+Jd[n-10]:n===null?"沒有":Jd[n],tf=n=>n.flatMap(t=>Kt(t.t,t.j)).filter(t=>t.bop).length;function qp({s:n,spans:t}){const e=Ne(n);return[...new Set(t.map(i=>hh(n,i.n,i.j)))].sort((i,s)=>i-s).map(i=>({...e[i],i,full:e[i].faces.filter(s=>Kt(s.t,s.j).every(r=>r.pd!==null))}))}const Yp=n=>qp(n).map(({i:t,full:e})=>t+":"+e.length).join(),Kp=(n,t)=>!!t&&!!n&&t.sides===Yp(n);function AS(n,t,e){const i={bleeding:0,values:0,graded:[],gone:[],back:[],implants:[]};for(const s of t.teeth){const r=je(n,s.tooth);if(s.is_missing!==r.is_missing&&i[s.is_missing?"gone":"back"].push(s.tooth),!s.is_missing){s.is_implant&&!r.is_implant&&i.implants.push(s.tooth),(s.mobility!==r.mobility||s.furcation!==r.furcation)&&i.graded.push(s.tooth);for(const a of[0,1])e.has(hh(t,s.tooth,a))||Kt(s,a).forEach((o,l)=>{const c=Kt(r,a)[l];o.bop&&!c.bop&&i.bleeding++,(o.pd!==c.pd||o.al!==c.al)&&i.values++})}}return[i.gone.length&&"缺牙，"+or(i.gone),i.back.length&&"不再是缺牙，"+or(i.back),i.implants.length&&"植體 "+or(i.implants),i.graded.length&&"動搖度或根叉，"+or(i.graded),i.values&&"另外改了 "+Ri(i.values)+" 點深度",i.bleeding&&"另外補了出血 "+Ri(i.bleeding)+" 點"].filter(Boolean)}function RS(n,t){const{s:e,spans:i}=n,s=new Set([...t,...n.broken]),r=new Map;for(const a of n.maybeTooth)s.add(a.n+"-"+a.j);for(const{n:a,j:o,p:l}of i){const c=Ni(je(e,a),o);if(!Oi(c,l))continue;const{pd:u,al:h}=c[l];r.set([a,o,l,u,h].join(),{key:a+"-"+o,words:Dr(a)+kn(o,l)+" PD "+Qd(u)+(h===null?"":"、AL "+Qd(h))})}return{vague:s,rare:r}}const CS=2;function Aa(n,t,e,i=[],s=null){const{s:r}=t,a=Kp(t,s)?s:null,o=qp(t),l=new Set(o.map(({i:_})=>_)),{vague:c,rare:u}=RS(t,i),h=o.reduce((_,A)=>_+tf(A.faces),0),f=[];if(a){const _=o.flatMap(({faces:A})=>A).filter(A=>{const E=Kt(je(a.s,A.t.tooth),A.j);return Kt(A.t,A.j).some((R,w)=>R.pd!==E[w].pd||R.al!==E[w].al||R.margin_mm!==E[w].margin_mm)});_.length&&f.push(or([...new Set(_.map(A=>A.t.tooth))])+"改過"),h!==a.bleeding&&f.push(h?"出血共 "+Ri(h)+" 點":"沒有出血了")}else for(const{faces:_,full:A,name:E}of o){const R=_.filter(x=>!A.includes(x)&&!To(x.t,x.j)),w=tf(_);f.push((Ne(r).length>2?"":e)+E+" "+Ri(A.length)+" 顆，"+(w?"出血 "+Ri(w)+" 點":"沒有報出血")+(R.length?"，還有 "+Ri(R.length)+" 顆沒報完":""))}f.push(...AS(a?.s??n,r,l));const d=[...u].filter(([_])=>!a?.rare.has(_)),g=[...c].filter(_=>!a?.vague.has(_)),v=new Set([...d.map(([,_])=>_.key),...g]),m=d.length<=CS?d:[],p=[...new Set([...v].filter(_=>!m.some(([,A])=>A.key===_)).map(_=>_.split("-")[0]))];v.size&&f.push(Ri(v.size)+" 處要看，"+[...m.map(([,_])=>_.words),p.length&&or(p)].filter(Boolean).join("，"));const M=t.aside.length-(a?.aside??0);if(M>0&&f.push(Ri(M)+" 句話沒有記"),a&&!f.length)return Aa(n,t,e,i);f.length||f.push(uh(t.log.slice(0,3).join("，")));const S=new Set([...a?.said??[],...m.map(([_])=>_)]);return{text:f.filter(Boolean).join("。")+"。",clear:!c.size&&!t.aside.length&&[...u.keys()].every(_=>S.has(_)),sides:Yp(t),s:r,bleeding:h,rare:u,vague:c,aside:t.aside.length,said:S}}const PS=n=>{const t=n.map(Dr).join("、");return t+" 還沒報，缺牙請說"+t+"缺牙"},DS=n=>n.warn.some(t=>!/缺牙，請確認本組屬於/.test(t))||!!n.early.length;function LS(n){const t=oe(n);return t?(t.wait&&!t.gaps.length?"":"從"+Dr(t.t.tooth))+Me(t.j)+(t.wait&&!t.gaps.length?"報完了":""):"都量完了"}const ef="沒有還沒寫入的內容。",mc=(n,t=!1)=>{const e=new Set(n?.spans.map(i=>i.n+"-"+i.j)).size;return"要清掉這次"+(e?"報的 "+Ri(e)+" 面":"還沒寫入的內容")+(t?"嗎？請按「清掉」或「留著」。":"嗎？再說一次取消就清掉，要留著請說繼續。")},IS=(n,t=!1,e="")=>e?"「"+e+"」沒記，是數字請再報":t&&n!=="暫停"?"請按「清掉」或「留著」":n==="繼續"?"正在聽，直接報就好":"沒有"+(n==="確認"?"寫入":n)+"，離線要用按鍵",US=(n,t=!1,e="button")=>t&&n!=="暫停"?"離線要用按的，請按「清掉」或「留著」。":{確認:e==="none"?ef:e==="no"?"還不能寫入，前面還沒報完整。離線要用按鍵，按一下停止，看畫面上的提醒。":"沒有寫入。離線要用按鍵，按一下停止，再按「確認寫入」"+(e==="button"?"。":"，或再按一次"+e+"。"),取消:e==="none"?ef:"沒有取消。離線要用按鍵，按一下停止，再按「取消」。",暫停:"沒有暫停。離線要用按鍵，請按「暫停」。",繼續:"正在聽，直接報就好。"}[n];const Zp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Jp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Jp(s);i.appendChild(r)}),i},NS=(n,t={})=>{const i={...Zp,...t};return Jp(["svg",i,n])};const OS=(...n)=>{const t=new Set;for(const e of n)if(typeof e=="string")for(const i of e.split(/\s+/))i&&t.add(i);return[...t].join(" ")};const FS=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1};const kS=n=>{let t="",e=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){e=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=e?i.toUpperCase():i,e=!1}return t};const BS=n=>{const t=kS(n);return t.charAt(0).toUpperCase()+t.slice(1)};const zS=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),nf=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],sf=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=BS(s),a=e[r];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const o=zS(n),l=FS(o)?{}:{"aria-hidden":"true"},c={...Zp,"data-lucide":s,...l,...i,...o},u=nf(o),h=nf(i),f=OS("lucide",`lucide-${s}`,...u,...h);f&&Object.assign(c,{class:f});const d=NS(a,c);return n.parentNode?.replaceChild(d,n)};const HS=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const VS=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];const GS=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const WS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const jS=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];const XS=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const $S=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];const qS=[["path",{d:"M5 12h14"}]];const YS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const KS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const ZS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const JS=[["path",{d:"M3 9h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const QS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Qp=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document,inTemplates:s}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach(a=>sf(a,{nameAttr:t,icons:n,attrs:e})),s&&Array.from(i.querySelectorAll("template")).forEach(o=>Qp({icons:n,nameAttr:t,attrs:e,root:o.content,inTemplates:s})),t==="data-lucide"){const a=i.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>sf(o,{nameAttr:"icon-name",icons:n,attrs:e})))}},gc=new WeakMap;function _c(n){if(gc.has(n))return gc.get(n);const t=n.attributes.position,e=n.attributes.normal,i=n.index,s=[],r=[],a=new Map,o=i?i.count:t.count,l=[new q,new q,new q],c=l.map(()=>new q),u=new q,h=new q;function f(g,v,m,p,M,S){const _=Math.round(m*1e3)*1e6+Math.round(g*30)*500+Math.round(v*30);a.has(_)||(a.set(_,!0),s.push(g,v,m),r.push(p,M,S))}for(let g=0;g<o;g+=3){for(let M=0;M<3;M++){const S=i?i.getX(g+M):g+M;l[M].fromBufferAttribute(t,S),c[M].fromBufferAttribute(e,S)}const v=Math.min(l[0].z,l[1].z,l[2].z),m=Math.max(l[0].z,l[1].z,l[2].z),p=.092;for(let M=Math.ceil(v/p)*p;M<m;M+=p)for(let S=0;S<3;S++){const _=l[S],A=(S+1)%3,E=l[A];if(_.z<=M==E.z<=M)continue;const R=(M-_.z)/(E.z-_.z);u.lerpVectors(_,E,R),h.lerpVectors(c[S],c[A],R),f(u.x,u.y,u.z,h.x,h.y,h.z)}}const d=new ln;return d.setAttribute("position",new Xe(s,3)),d.setAttribute("normal",new Xe(r,3)),gc.set(n,d),d}function xc(n){return new mi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{tint:{value:new de(n)},size:{value:2}},vertexShader:`uniform float size;varying float intensity;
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
  }`})}class tb extends Ke{constructor(t,e,i=!1,s=!1,r=1e4){const a=new ln;super(a,e),this.isMarchingCubes=!0;const o=this,l=new Float32Array(36),c=new Float32Array(36),u=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(M){this.resolution=M,this.isolation=80,this.size=M,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const S=r*3;this.positionArray=new Float32Array(S*3);const _=new _n(this.positionArray,3);_.setUsage(Fo),a.setAttribute("position",_),this.normalArray=new Float32Array(S*3);const A=new _n(this.normalArray,3);if(A.setUsage(Fo),a.setAttribute("normal",A),this.enableUvs){this.uvArray=new Float32Array(S*2);const E=new _n(this.uvArray,2);E.setUsage(Fo),a.setAttribute("uv",E)}if(this.enableColors){this.colorArray=new Float32Array(S*3);const E=new _n(this.colorArray,3);E.setUsage(Fo),a.setAttribute("color",E)}a.boundingSphere=new Rr(new q,1)};function h(M,S,_){return M+(S-M)*_}function f(M,S,_,A,E,R,w,x,y,D){const U=(_-w)/(x-w),F=o.normal_cache;l[S+0]=A+U*o.delta,l[S+1]=E,l[S+2]=R,c[S+0]=h(F[M+0],F[M+3],U),c[S+1]=h(F[M+1],F[M+4],U),c[S+2]=h(F[M+2],F[M+5],U),u[S+0]=h(o.palette[y*3+0],o.palette[D*3+0],U),u[S+1]=h(o.palette[y*3+1],o.palette[D*3+1],U),u[S+2]=h(o.palette[y*3+2],o.palette[D*3+2],U)}function d(M,S,_,A,E,R,w,x,y,D){const U=(_-w)/(x-w),F=o.normal_cache;l[S+0]=A,l[S+1]=E+U*o.delta,l[S+2]=R;const X=M+o.yd*3;c[S+0]=h(F[M+0],F[X+0],U),c[S+1]=h(F[M+1],F[X+1],U),c[S+2]=h(F[M+2],F[X+2],U),u[S+0]=h(o.palette[y*3+0],o.palette[D*3+0],U),u[S+1]=h(o.palette[y*3+1],o.palette[D*3+1],U),u[S+2]=h(o.palette[y*3+2],o.palette[D*3+2],U)}function g(M,S,_,A,E,R,w,x,y,D){const U=(_-w)/(x-w),F=o.normal_cache;l[S+0]=A,l[S+1]=E,l[S+2]=R+U*o.delta;const X=M+o.zd*3;c[S+0]=h(F[M+0],F[X+0],U),c[S+1]=h(F[M+1],F[X+1],U),c[S+2]=h(F[M+2],F[X+2],U),u[S+0]=h(o.palette[y*3+0],o.palette[D*3+0],U),u[S+1]=h(o.palette[y*3+1],o.palette[D*3+1],U),u[S+2]=h(o.palette[y*3+2],o.palette[D*3+2],U)}function v(M){const S=M*3;o.normal_cache[S]===0&&(o.normal_cache[S+0]=o.field[M-1]-o.field[M+1],o.normal_cache[S+1]=o.field[M-o.yd]-o.field[M+o.yd],o.normal_cache[S+2]=o.field[M-o.zd]-o.field[M+o.zd])}function m(M,S,_,A,E){const R=A+1,w=A+o.yd,x=A+o.zd,y=R+o.yd,D=R+o.zd,U=A+o.yd+o.zd,F=R+o.yd+o.zd;let X=0;const B=o.field[A],I=o.field[R],W=o.field[w],z=o.field[y],K=o.field[x],nt=o.field[D],et=o.field[U],ft=o.field[F];B<E&&(X|=1),I<E&&(X|=2),W<E&&(X|=8),z<E&&(X|=4),K<E&&(X|=16),nt<E&&(X|=32),et<E&&(X|=128),ft<E&&(X|=64);const dt=eb[X];if(dt===0)return 0;const gt=o.delta,Tt=M+gt,Q=S+gt,$=_+gt;dt&1&&(v(A),v(R),f(A*3,0,E,M,S,_,B,I,A,R)),dt&2&&(v(R),v(y),d(R*3,3,E,Tt,S,_,I,z,R,y)),dt&4&&(v(w),v(y),f(w*3,6,E,M,Q,_,W,z,w,y)),dt&8&&(v(A),v(w),d(A*3,9,E,M,S,_,B,W,A,w)),dt&16&&(v(x),v(D),f(x*3,12,E,M,S,$,K,nt,x,D)),dt&32&&(v(D),v(F),d(D*3,15,E,Tt,S,$,nt,ft,D,F)),dt&64&&(v(U),v(F),f(U*3,18,E,M,Q,$,et,ft,U,F)),dt&128&&(v(x),v(U),d(x*3,21,E,M,S,$,K,et,x,U)),dt&256&&(v(A),v(x),g(A*3,24,E,M,S,_,B,K,A,x)),dt&512&&(v(R),v(D),g(R*3,27,E,Tt,S,_,I,nt,R,D)),dt&1024&&(v(y),v(F),g(y*3,30,E,Tt,Q,_,z,ft,y,F)),dt&2048&&(v(w),v(U),g(w*3,33,E,M,Q,_,W,et,w,U)),X<<=4;let mt,Ct,vt,Xt=0,Zt=0;for(;fa[X+Zt]!=-1;)mt=X+Zt,Ct=mt+1,vt=mt+2,p(l,c,u,3*fa[mt],3*fa[Ct],3*fa[vt]),Zt+=3,Xt++;return Xt}function p(M,S,_,A,E,R){const w=o.count*3;if(o.positionArray[w+0]=M[A],o.positionArray[w+1]=M[A+1],o.positionArray[w+2]=M[A+2],o.positionArray[w+3]=M[E],o.positionArray[w+4]=M[E+1],o.positionArray[w+5]=M[E+2],o.positionArray[w+6]=M[R],o.positionArray[w+7]=M[R+1],o.positionArray[w+8]=M[R+2],o.material.flatShading===!0){const x=(S[A+0]+S[E+0]+S[R+0])/3,y=(S[A+1]+S[E+1]+S[R+1])/3,D=(S[A+2]+S[E+2]+S[R+2])/3;o.normalArray[w+0]=x,o.normalArray[w+1]=y,o.normalArray[w+2]=D,o.normalArray[w+3]=x,o.normalArray[w+4]=y,o.normalArray[w+5]=D,o.normalArray[w+6]=x,o.normalArray[w+7]=y,o.normalArray[w+8]=D}else o.normalArray[w+0]=S[A+0],o.normalArray[w+1]=S[A+1],o.normalArray[w+2]=S[A+2],o.normalArray[w+3]=S[E+0],o.normalArray[w+4]=S[E+1],o.normalArray[w+5]=S[E+2],o.normalArray[w+6]=S[R+0],o.normalArray[w+7]=S[R+1],o.normalArray[w+8]=S[R+2];if(o.enableUvs){const x=o.count*2;o.uvArray[x+0]=M[A+0],o.uvArray[x+1]=M[A+2],o.uvArray[x+2]=M[E+0],o.uvArray[x+3]=M[E+2],o.uvArray[x+4]=M[R+0],o.uvArray[x+5]=M[R+2]}o.enableColors&&(o.colorArray[w+0]=_[A+0],o.colorArray[w+1]=_[A+1],o.colorArray[w+2]=_[A+2],o.colorArray[w+3]=_[E+0],o.colorArray[w+4]=_[E+1],o.colorArray[w+5]=_[E+2],o.colorArray[w+6]=_[R+0],o.colorArray[w+7]=_[R+1],o.colorArray[w+8]=_[R+2]),o.count+=3}this.addBall=function(M,S,_,A,E,R){const w=Math.sign(A);A=Math.abs(A);const x=R!=null;let y=new de(M,S,_);if(x)try{y=R instanceof de?R:Array.isArray(R)?new de(Math.min(Math.abs(R[0]),1),Math.min(Math.abs(R[1]),1),Math.min(Math.abs(R[2]),1)):new de(R)}catch{y=new de(M,S,_)}const D=this.size*Math.sqrt(A/E),U=_*this.size,F=S*this.size,X=M*this.size;let B=Math.floor(U-D);B<1&&(B=1);let I=Math.floor(U+D);I>this.size-1&&(I=this.size-1);let W=Math.floor(F-D);W<1&&(W=1);let z=Math.floor(F+D);z>this.size-1&&(z=this.size-1);let K=Math.floor(X-D);K<1&&(K=1);let nt=Math.floor(X+D);nt>this.size-1&&(nt=this.size-1);let et,ft,dt,gt,Tt,Q,$,mt,Ct,vt,Xt;for(dt=B;dt<I;dt++)for(Tt=this.size2*dt,mt=dt/this.size-_,Ct=mt*mt,ft=W;ft<z;ft++)for(gt=Tt+this.size*ft,$=ft/this.size-S,vt=$*$,et=K;et<nt;et++)if(Q=et/this.size-M,Xt=A/(1e-6+Q*Q+vt+Ct)-E,Xt>0){this.field[gt+et]+=Xt*w;const Zt=Math.sqrt((et-X)*(et-X)+(ft-F)*(ft-F)+(dt-U)*(dt-U))/D,N=1-Zt*Zt*Zt*(Zt*(Zt*6-15)+10);this.palette[(gt+et)*3+0]+=y.r*N,this.palette[(gt+et)*3+1]+=y.g*N,this.palette[(gt+et)*3+2]+=y.b*N}},this.addPlaneX=function(M,S){const _=this.size,A=this.yd,E=this.zd,R=this.field;let w,x,y,D,U,F,X,B=_*Math.sqrt(M/S);for(B>_&&(B=_),w=0;w<B;w++)if(F=w/_,D=F*F,U=M/(1e-4+D)-S,U>0)for(x=0;x<_;x++)for(X=w+x*A,y=0;y<_;y++)R[E*y+X]+=U},this.addPlaneY=function(M,S){const _=this.size,A=this.yd,E=this.zd,R=this.field;let w,x,y,D,U,F,X,B,I=_*Math.sqrt(M/S);for(I>_&&(I=_),x=0;x<I;x++)if(F=x/_,D=F*F,U=M/(1e-4+D)-S,U>0)for(X=x*A,w=0;w<_;w++)for(B=X+w,y=0;y<_;y++)R[E*y+B]+=U},this.addPlaneZ=function(M,S){const _=this.size,A=this.yd,E=this.zd,R=this.field;let w,x,y,D,U,F,X,B,I=_*Math.sqrt(M/S);for(I>_&&(I=_),y=0;y<I;y++)if(F=y/_,D=F*F,U=M/(1e-4+D)-S,U>0)for(X=E*y,x=0;x<_;x++)for(B=X+x*A,w=0;w<_;w++)R[B+w]+=U},this.setCell=function(M,S,_,A){const E=this.size2*_+this.size*S+M;this.field[E]=A},this.getCell=function(M,S,_){const A=this.size2*_+this.size*S+M;return this.field[A]},this.blur=function(M=1){const S=this.field,_=S.slice(),A=this.size,E=this.size2;for(let R=0;R<A;R++)for(let w=0;w<A;w++)for(let x=0;x<A;x++){const y=E*x+A*w+R;let D=_[y],U=1;for(let F=-1;F<=1;F+=2){const X=F+R;if(!(X<0||X>=A))for(let B=-1;B<=1;B+=2){const I=B+w;if(!(I<0||I>=A))for(let W=-1;W<=1;W+=2){const z=W+x;if(z<0||z>=A)continue;const K=E*z+A*I+X,nt=_[K];U++,D+=M*(nt-D)/U}}}S[y]=D}},this.reset=function(){for(let M=0;M<this.size3;M++)this.normal_cache[M*3]=0,this.field[M]=0,this.palette[M*3]=this.palette[M*3+1]=this.palette[M*3+2]=0},this.update=function(){this.count=0;const M=this.size-2;for(let S=1;S<M;S++){const _=this.size2*S,A=(S-this.halfsize)/this.halfsize;for(let E=1;E<M;E++){const R=_+this.size*E,w=(E-this.halfsize)/this.halfsize;for(let x=1;x<M;x++){const y=(x-this.halfsize)/this.halfsize,D=R+x;m(y,w,A,D,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}}const eb=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),fa=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),$a=n=>Math.max(0,Math.min(1,n));function pa(n){return n=$a(n),n*n*(3-2*n)}function nb(n,t,e=.045){const i=$a(.5+.5*(t-n)/e);return n*i+t*(1-i)-e*i*(1-i)}const vc=new Map;let hs;function Mc(n,t,e,i){const s=n+":"+t;if(vc.has(s))return vc.get(s);const r=48;hs??=new tb(r,new vo,!1,!1,26e3),hs.reset(),hs.isolation=0;const a=n>=5,o=n===3&&t,l=[1,.79,.51][n-5],c=(t?[1.37,1.39,1.77,1.34,1.38,1.43,1.34,1.12]:[1.23,1.33,1.56,1.42,1.43,1.39,1.32,1.09])[n],u=e*(a?.81:t?.74:.63),h=i*(a?.8:.86),f=a?t?[[c*.98,-.347*l,.285*l,.156,.206,.1,-.035],[c*.88,.312*l,.215*l,.15,.164,-.028,.014],[c,.014,-.45*l,.229,.184,.045,.145]]:[[c,-.337*l,0,.181,.364,.119,.03],[c*.93,.31*l,0,.184,.303,.038,-.025]]:o?[[c,0,.242,.188,.18,.063,-.034],[c*.92,0,-.22,.173,.165,.053,.018]]:[[c,.048,n===2?.095:-.028,u,h,n===1?.123:.068,n===1?-.052:.018]],d=o?.57:n===5?.245:n===6?.32:.45,g=.8,v=1.26,m=-.87;for(let M=0;M<r;M++){const S=-(M*2/r-1)*v-m,_=Math.max(0,S/c),A=.93-.16*pa(_/d),E=pa((_-d+.26)/.43),R=f.map(([w,x,y,D,U,F,X])=>{const B=$a(S/w),I=pa((B-.62)/.38),W=f.length>1?pa((B-d+.32)/.95)**.55:B,z=(1-.31*B-.36*B*B)*Math.sqrt($a((1-B)/.11));return[x*W+F*I,y*W+X*I,D,U,z,w]});for(let w=0;w<r;w++)for(let x=0;x<r;x++){const y=(x*2/r-1)*g,D=(w*2/r-1)*g;let U=10;for(const[F,X,B,I,W,z]of R){const K=(y-F)/B,nt=(D-X)/I,et=a||n===3?.13*Math.exp(-nt*nt*9):0,ft=Math.sqrt(K*K*(1+et)+nt*nt);U=nb(U,Math.max((ft-W)*Math.min(B,I),S-z))}f.length>1&&E<1&&(U=(Math.hypot(y/u,D/h)-A)*u*(1-E)+U*E),hs.field[x+r*(w+r*M)]=-Math.max(U,-S+.085)}}hs.update();const p=new ln;for(const M of["position","normal"])p.setAttribute(M,new _n(hs.geometry.attributes[M].array.slice(0,hs.count*3),3));return p.scale(g,g,v),p.translate(0,0,m),vc.set(s,p),p}function ib(n,t){let e;try{e=new gp({antialias:!0,alpha:!0})}catch{return{unavailable:!0,reset(){},zoom(){},update(){}}}e.setPixelRatio(Math.min(2,devicePixelRatio)),n.append(e.domElement);const i=new pu,s=new Mo(-5,5,5,-5,.1,100),r=new xp(s,e.domElement);r.enablePan=!1,r.minZoom=.7,r.maxZoom=2.4,s.position.set(0,-3,20),r.update(),r.saveState();const a=new ir;i.add(a,new gu(16775935,13404313,1.7));for(let[B,I,W,z]of[[-4,6,8,2.1],[5,-4,4,.65]]){let K=new _u(16777215,z);K.position.set(B,I,W),i.add(K)}const o=[[.47,2.54],[1.33,2.33],[2,1.87],[2.43,1.14],[2.68,.33],[2.84,-.62],[2.92,-1.72],[2.94,-2.78]],l=(B,I,W=0)=>new q(B,I,W),c=new s1([...o.map(([B,I])=>l(-B,I)).reverse(),...o.map(([B,I])=>l(B,I))]);function u(B,I,W,z){let K=[],nt=[],et=[];for(let gt=0;gt<=B;gt++)for(let Tt=0;Tt<I;Tt++){let[Q,$,mt,Ct]=W(gt/B,Tt*2*Math.PI/I);K.push(Q,$,mt),et.push(Ct,Ct,Ct);let vt=gt*I+Tt,Xt=gt*I+(Tt+1)%I;gt&&nt.push(vt-I,Xt-I,vt,Xt-I,Xt,vt)}let ft=new ln;ft.setAttribute("position",new Xe(K,3)),ft.setAttribute("color",new Xe(et,3)),ft.setIndex(nt),ft.computeVertexNormals();let dt=new Ke(ft,new dr({color:z,vertexColors:!0,side:hn,roughness:.38}));return a.add(dt),dt}const h=u(340,80,(B,I)=>{let W=Math.max(0,Math.min(1,(B-.04)/.92)),z=c.getPoint(W),K=c.getTangent(W),nt=(B-.04-.92*W)*23;z.addScaledVector(K,nt);let et=(.62+.23*Math.abs(W*2-1)+.035*Math.cos(W*30*Math.PI))*Math.sqrt(Math.max(0,1-(nt/.92)**2)),ft=et*Math.cos(I);return[z.x-K.y*ft,z.y+K.x*ft,et*Math.sin(I)*.78-.53,.88-.38*Math.max(0,Math.sin(I))**8]},15700123);function f(B,I,W,z,K,nt,et){const ft=B.geometry.attributes.position,dt=[];function gt($,mt){let Ct=$*W+mt%W;dt.push(ft.getX(Ct),ft.getY(Ct),ft.getZ(Ct))}for(let $ of z)for(let mt=0;mt<W;mt++)gt($,mt),gt($,mt+1);for(let $=0;$<W;$+=K)for(let mt=0;mt<I;mt++)gt(mt,$),gt(mt+1,$);const Tt=new ln;Tt.setAttribute("position",new Xe(dt,3));const Q=new e1(Tt,new ap({color:nt,transparent:!0,opacity:et,depthWrite:!1,depthTest:!1}));return B.add(Q),Q}const d=f(h,340,80,Array.from({length:35},(B,I)=>I*10),8,6597053,.26),g=new cl(.073,12,8),v=new Zu(.085,.118,24);function m(B,I,W,z,K,nt){const et=new Ke(I,new vo({color:W,transparent:!0,depthWrite:!1,depthTest:!1,side:hn}));return et.position.set(z,K,nt),et.renderOrder=5,B.add(et),et}const p=new Ke(h.geometry,new dr({color:15193773,transparent:!0,opacity:.52,depthWrite:!1,side:hn}));p.position.z=-.94,p.scale.set(.99,.99,1.25),a.add(p);const S=new mi({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}",side:hn}),_=xc(12381951),A=xc(8505085),E=xc(5767130),R=new vo({visible:!1}),w=[_,A,E];let x=1;const y=new dr({color:16770488,roughness:.6,side:hn});let D="";const U=[];for(let B of[-1,1])o.forEach(([I,W],z)=>{let K=z>=5,nt=z<3,et=[.47,.41,.45,.42,.43,.57,.54,.5][z],ft=[.33,.32,.4,.49,.5,.59,.57,.52][z];const dt=Zt=>Math.sign(Zt)*Math.abs(Zt)**(nt?.74:.62);let gt=u(68,96,(Zt,N)=>{let he=Zt>.55,zt=he?Math.cos((Zt-.55)/.45*Math.PI/2):.66+.34*Math.sin(Zt/.55*Math.PI/2),Vt=zt*dt(Math.cos(N)),Ot=zt*dt(Math.sin(N)),ae=(at,ct,C)=>Math.exp(-((Vt-at)**2+(Ot-ct)**2)/C),Lt=0;if(nt)Lt=.22*ae(0,.22,z===2?.34:.5)+.08*ae(.55,.3,.22)+.08*ae(-.55,.3,.22);else for(let at of[-1,1])Lt+=K?.18*ae(.46,at*.47,.16)+.21*ae(-.46,at*.47,.16):.23*ae(0,at*.48,.23);let O=he?.57+.16*Math.sqrt(1-zt*zt)+Lt-.07*ae(0,0,.2):-.28+.85*Zt/.55;return[Vt*et,Ot*ft,O,he?.78+Lt*1.1-.17*ae(0,0,.12):.36+.44*Zt/.55]},16775658);gt.position.set(B*I,W,0);let Tt=c.getTangent((7.5+B*(z+.5))/15);gt.rotation.z=Math.atan2(Tt.y,Tt.x);let Q=document.createElement("button");Q.className="number",n.append(Q);let $=f(gt,68,96,[0,22,38,48,55,61],8,10280685,.52),mt=Array.from({length:6},(Zt,N)=>{let he=N<3?0:1,zt=B*(he?1:-1)*(1-N%3)*et*.62,Vt=(he?-1:1)*ft*.83;return[m(gt,g,16777215,zt,Vt,.42),m(gt,v,16733289,zt,Vt,.42)]}),Ct=document.createElement("span");Ct.className="badge",n.append(Ct);const vt=new Ke(new ln,y);gt.add(vt);const Xt={roots:vt,w:et,h:ft,solid:gt.material,lines:$,marks:mt,badge:Ct,mesh:gt,label:Q,side:B,i:z,pos:l(B*I-Tt.y*(ft+.57),W+Tt.x*(ft+.57),.4)};Q.onclick=()=>t(Xt.n),U.push(Xt)});function F(){if(!(!n.clientWidth||!n.clientHeight)){for(const B of w)B.uniforms.size.value=e.getPixelRatio()*Math.min(3.6,Math.max(1.55,x*s.zoom*.042));s.updateMatrixWorld(),e.render(i,s);for(let{label:B,pos:I,mesh:W,badge:z,marks:K}of U){if(!z.hidden){let et=W.position.clone().applyMatrix4(a.matrixWorld).project(s);z.style.left=(et.x+1)*50+"%",z.style.top=(1-et.y)*50+"%"}for(let[,et]of K)et.visible&&et.quaternion.copy(W.getWorldQuaternion(new es).invert().multiply(s.quaternion));let nt=I.clone().applyMatrix4(a.matrixWorld).project(s);B.style.left=(nt.x+1)*50+"%",B.style.top=(1-nt.y)*50+"%"}}}new ResizeObserver(()=>{if(!n.clientWidth||!n.clientHeight)return;let B=n.clientWidth,I=n.clientHeight,W=Math.max(10/B,8.65/I)/2;Object.assign(s,{left:-B*W,right:B*W,top:I*W,bottom:-I*W}),s.updateProjectionMatrix(),x=1/(2*W),e.setSize(B,I),F()}).observe(n),r.addEventListener("change",F);let X;return e.domElement.onpointerdown=B=>X=[B.clientX,B.clientY],e.domElement.onclick=B=>{if(!X||Math.hypot(B.clientX-X[0],B.clientY-X[1])>5)return;let I=new u1,W=n.getBoundingClientRect();I.setFromCamera({x:2*(B.clientX-W.left)/W.width-1,y:1-2*(B.clientY-W.top)/W.height},s);let z=I.intersectObjects(U.flatMap(K=>[K.mesh,...K.roots.visible?[K.roots]:[]]),!1)[0];z&&t(U.find(K=>K.mesh===z.object||K.roots===z.object).n)},{toothShape(B){const I=U.find(W=>W.i===B%10-1);return{crown:I.mesh.geometry,root:Mc(I.i,B<30,I.w,I.h),w:I.w,h:I.h}},profiles(B){const I=U.find(Q=>Q.i===B%10-1&&Q.side===([1,4].includes(Math.floor(B/10))?-1:1));if(!I)return;const W=B<30,z=new pu,K=n.clientWidth||480,nt=n.clientHeight||410,et=new Mo(-2.15,2.15,1.48,-1.48,.1,25);et.position.set(0,0,10),z.add(new gu(16775922,11836301,1.72));const ft=new _u(16777215,2.5);ft.position.set(-3,5,4),z.add(ft);const dt=I.solid.clone();dt.color.set(16775661),dt.visible=!0,dt.vertexColors=!1;for(const Q of[-1,1]){const $=new Ke(I.mesh.geometry,dt),mt=new Ke(Mc(I.i,W,I.w,I.h),y);$.add(mt),mt.scale.x=I.side,$.rotation.order="XYZ",$.rotation.x=W?Math.PI/2:-Math.PI/2,$.rotation.z=Q===-1?W?.17:Math.PI+.17:Math.PI/2+.06,$.position.set(Q*1.02,W?-.37:.37,0),z.add($)}const gt=document.createElement("canvas");gt.width=640,gt.height=440;const Tt=gt.getContext("2d");return e.setSize(640/e.getPixelRatio(),440/e.getPixelRatio(),!1),e.render(z,et),Tt.drawImage(e.domElement,0,0),e.setSize(K,nt),dt.dispose(),F(),gt},reset:()=>{r.reset(),F()},zoom:B=>{s.zoom=za.clamp(s.zoom*B,.7,2.4),s.updateProjectionMatrix(),F()},update(B,I,W,z,K,nt){const et=z==="wire",ft=z==="radio",dt=z==="layers",gt=z==="dots",Tt=ft||dt||gt,Q=z!=="solid"&&(!dt||nt.findings);D!==z&&(s.position.set(gt?5:0,gt?-12:Tt?-15:-3,gt?17:Tt?13:20),s.zoom=1,s.updateProjectionMatrix(),r.update(),r.saveState(),D=z),h.material.visible=z==="solid"||dt&&nt.gums,h.material.transparent=dt,h.material.opacity=dt?.55:1,h.material.depthWrite=!dt,d.visible=et,p.visible=dt&&nt.bone,a.scale.y=B>2?-1:1;for(let $ of U){let{mesh:mt,label:Ct,side:vt,i:Xt}=$,Zt=$.n=(B>2?vt<0?4:3:vt<0?1:2)*10+Xt+1,N=I[Math.floor(Zt/10)-1].teeth[Xt];mt.visible=!0,mt.material=gt?R:ft&&!N.is_missing?S:$.solid,$.solid.visible=!et&&!N.is_missing&&(!dt||nt.crowns),$.roots.visible=Tt&&!N.is_missing&&(!dt||nt.roots),Tt&&($.roots.material=gt?R:ft?S:y,$.roots.geometry=Mc(Xt,B<=2,$.w,$.h),$.roots.scale.x=vt),gt&&($.cloud||($.cloud=new id(_c(mt.geometry),_),$.fibers=new id(_c($.roots.geometry),A),mt.add($.cloud),$.roots.add($.fibers)),$.cloud.material=Zt===W?E:_,$.fibers.material=Zt===W?E:A,$.fibers.geometry=_c($.roots.geometry)),$.cloud&&($.cloud.visible=$.fibers.visible=gt&&!N.is_missing),$.lines.visible=et,$.lines.material.color.set(N.is_missing?8820133:Zt===W?3211215:10610170),$.lines.material.opacity=N.is_missing?.18:Zt===W?.95:.55,$.badge.textContent=N.is_missing?"×":oo(N).join(" "),$.badge.hidden=!Q||!$.badge.textContent;const he=[...N.measurements.buccal,...N.measurements.lingual];$.marks.forEach(([zt,Vt],Ot)=>{let ae=he[Ot],Lt=ae[K];zt.visible=Q&&!N.is_missing&&Lt!=null,zt.material.color.set(Lt>=6?16744532:Lt>=4?16764763:3467207),Vt.visible=Q&&!N.is_missing&&ae.bop===!0}),$.solid.color.set(Zt===W?2344117:N.measurements.buccal[0].pd!=null?12185314:16775658),Ct.textContent=Zt,Ct.className="number"+(W===Zt?" active":"")+(N.is_missing?" missing":"")}F()}}}Qp({icons:{Box:GS,CircleHelp:WS,Download:XS,RotateCcw:ZS,Plus:KS,Minus:qS,AudioLines:VS,Mic:$S,ArrowRight:HS,Undo2:QS,CornerDownLeft:jS,Play:YS,Table2:JS}});const H=n=>document.getElementById(n),Ue=H("words"),He=H("modal"),ti=H("preview");let we=Bp(),re=1,Lr=[],ee,gl=!1,Qt;const ns=()=>we.length===1,gi=()=>ns()?0:re-1,Te=()=>we[gi()],$i=["右上","左上","左下","右下"],vn=["外側","內側"],ar=(n=gi())=>ns()?"全口":$i[n],_l=n=>Math.floor(n/10),xl=(n,t)=>t.pd==null?"·":Cs(Te())==="pd"?t.pd+(t.margin_mm===null?"":dh(t)):t.pd+"/"+t.al,dh=n=>n.cej==="hidden"?"看不到":n.margin_mm===null?"–":n.margin_mm>0?"退"+n.margin_mm:n.margin_mm<0?"蓋"+-n.margin_mm:"平";function fh(n){if(bt&&!Qt){const t=bt.spans.findLast(e=>e.n===n);if(t)return pm(n,t.j)}an()&&(re=Math.floor(n/10),In(),bu(je(Te(),n)))}const jn=ib(H("scene"),fh);let Ra=[4,6];const sb=wm(H("clinical"),fh,(n,t)=>{Ra=[n,t],In()}),rb=dy(H("pan"),fh);jn.unavailable&&(H("views").querySelector('[data-view="radio"]').textContent="牙根圖");H("plus").onclick=()=>jn.zoom(1.2);H("minus").onclick=()=>jn.zoom(.83);H("reset").onclick=jn.reset;document.querySelectorAll(".wave").forEach(n=>n.innerHTML=[6,13,8,20,12,28,16,42,23,14,34,20,11,25,14,7].map((t,e)=>'<div style="height:'+t+"px;animation-delay:-"+e*.13+'s"></div>').join(""));let mr="read";function is(n){const t=mr!==n;mr=n,document.body.dataset.mode=n;for(const e of H("modes").children)e.setAttribute("aria-pressed",e.dataset.mode===n);t&&(scrollTo(0,0),In())}for(const n of H("modes").children)n.onclick=()=>is(n.dataset.mode);function an(){if(Qt||Ue.value.trim()){let n=H("pending");n||(n=document.createElement("div"),n.id="pending",n.className="warn",n.role="status",ti.prepend(n)),n.textContent=Qt?"請先停止錄音。":"還有草稿，請先確認寫入或取消。",ti.scrollTop=0;let t=H("pendingHint");return t||(t=document.createElement("button"),t.id="pendingHint",document.body.append(t),t.onclick=()=>{is("read"),(Qt?H("mic"):ti).scrollIntoView({block:"center"}),t.remove()}),t.textContent=Qt?"錄音中 · 回到麥克風":"草稿尚未確認 · 前往核對",clearTimeout(pf),pf=setTimeout(()=>t.remove(),4500),!1}return!0}function Lo(n){Lr.push({q:re,s:Te()}),we[gi()]=n,ii()}function ii(){mh(),gl=!1,H("restDone").textContent="",H("pendingHint")?.remove(),Ru(),ri(),clearTimeout(La),Ci(),Qt?py():Sp(),bt=null,di.clear(),xn.clear(),Ss.clear(),Ue.value="",ee=null,ti.replaceChildren(),H("whole").hidden=!0,Ui(!1),In()}function Ms(n){let t=structuredClone(Te());n(t),He.close(),Lo(t)}function bn(n,{deletes:t=!1}={}){He.innerHTML=n+'<button id="close"'+(t?" autofocus":"")+">關閉</button>",H("close").onclick=()=>He.close(),He.toggleAttribute("data-deletes",t),He.showModal(),t&&H("close").focus()}function bu(n){let t=n.tooth;const e=Ua(n);if(bn("<h2>"+t+" 號牙 · "+$i[_l(t)-1]+(n.is_implant?" · 植體":"")+"</h2>"+(n.is_missing?"已標記缺牙":'<div id="grades"></div><button class="solid" id="save">儲存分級</button>')+'<div class="row"><button id="missing">'+(n.is_missing?"恢復牙位":e?"標記缺牙，清掉這顆的資料":"標記缺牙")+"</button>"+(n.is_missing?"":'<button id="implant">'+(n.is_implant?"改回自然牙":"標成植體")+"</button>")+"</div>"+[0,1].filter(s=>To(n,s)).map(s=>'<button data-unskip="'+s+'">'+vn[s]+"已留白，改回要報</button>").join("")),!n.is_missing){let s=document.createElement("table");s.style.minWidth="0",s.innerHTML="<tr><th>位點</th><th>PD</th><th>"+(n.is_implant&&n.report==="pair"?"第二個數字":"AL")+"</th><th>BOP</th></tr>"+[0,1].map(a=>Kt(n,a).map((o,l)=>"<tr><td>"+vn[a]+dn[a?2-l:l]+"</td><td>"+(o.pd??"–")+(o.margin_mm===null&&!o.cej?"":" "+dh(o))+"</td><td>"+((n.is_implant?o.al:Qi(n,o))??"–")+"</td><td>"+(o.bop==null?"–":o.bop?"出血":"未出血")+(o.pus?"、溢膿":"")+"</td></tr>").join("")).join(""),He.querySelector("h2").after(s);const r=jn.profiles?.(t);if(r){let a=document.createElement("section");a.className="profile",a.innerHTML="<b>"+t+" · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>",a.lastChild.before(r),s.before(a)}}if(H("missing").onclick=()=>Ms(s=>Na(s,t,!n.is_missing)),He.querySelectorAll("[data-unskip]").forEach(s=>s.onclick=()=>Ms(r=>lo(je(r,t),+s.dataset.unskip,!1))),n.is_missing)return;H("implant").onclick=()=>Ms(s=>{const r=je(s,t);r.is_implant=!n.is_implant,r.is_implant&&Mr(r,"furcation",null)});const i=Jy(H("grades"),n);H("save").onclick=()=>{const s=i();Ms(r=>{for(const[a,o]of Object.entries(s))Mr(je(r,t),a,o)})}}function ob(n,t,e,i){let s=je(Te(),n),r=Kt(s,t)[e];if(i)return Ms(h=>Kt(je(h,n),t)[e].bop=r.bop?null:!0);const a=s.report==="pd",o=(h,f)=>f+' <input type="number" required min="0" max="19" id="'+h+'" value="'+(r[h]??"")+'">',l=(h,f)=>'<option value="'+h+'"'+(String(r.cej??r.margin_mm??"")===String(h)?" selected":"")+">"+f+"</option>",c=Array.from({length:15},(h,f)=>f+1);bn("<h2>"+n+" "+vn[t]+dn[t?2-e:e]+'（mm）</h2><form><div class="row">'+o("pd","PD")+(a?'牙齦邊緣 <select id="edge">'+l("","沒量")+l(0,"和 CEJ 齊平")+c.map(h=>l(h,"退縮 "+h)).join("")+c.map(h=>l(-h,"蓋過 "+h)).join("")+l("hidden","看不到 CEJ")+"</select>":o("al",s.is_implant?"第二個數字":"AL"))+'</div><label><input type="checkbox" id="pus"'+(r.pus?" checked":"")+'/> 溢膿</label><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>');let u="";H("pd").focus(),He.querySelector("form").onsubmit=h=>{h.preventDefault();const f={pd:+H("pd").value,al:a?null:+H("al").value},d=a?H("edge").value:"",g=d===""||d==="hidden"?null:+d,v=d==="hidden"?"hidden":null,m=[f.pd,f.al,d].join();if(g!==null&&f.pd+g<0){H("second").textContent="算出來 AL 會小於 0，有一個量錯了，請重量。";return}const p={...s,measurements:structuredClone(s.measurements)};Object.assign(Kt(p,t)[e],f,{margin_mm:g,cej:v});const M=Oi(Ni(p,t),e);if(M&&u!==m){u=m,H("second").textContent=M+"，數值少見。確定的話再按一次就會記錄。";return}const S=H("pus").checked||(r.pus===null?null:!1);Ms(_=>{const A=je(_,n);vf(_,A,t,e,f),Object.assign(Kt(A,t)[e],{margin_mm:g,cej:v,pus:S})})}}let bt=null,Ir=null,gr=!1,mn="pano",Ca="pd";const rf=()=>Object.fromEntries(Array.from(H("layers").querySelectorAll("input"),n=>[n.id,n.checked]));H("layers").onchange=()=>In();for(const n of H("views").children)n.onclick=()=>{mn===n.dataset.view&&jn.reset(),mn=n.dataset.view;const t=mn==="pano"||!!jn.unavailable;if(H("stage").classList.toggle("expanded",t),H("pan").hidden=!t,location.protocol!=="file:")try{mr==="show"&&history.replaceState(null,"","#"+mn)}catch{}for(const e of H("views").children)e.setAttribute("aria-pressed",e===n);H("stage").classList.toggle("xray",mn==="wire"||mn==="radio"||mn==="dots"),H("scale").hidden=mn==="solid",H("layers").hidden=mn!=="layers",H("sketch").hidden=mn!=="layers"&&mn!=="radio"&&mn!=="dots",document.querySelector(".legend").hidden=mn!=="solid",In()};H("metric").onchange=n=>{Ca=n.target.value,In()};function ph(){H("present").hidden=!!Qt||!!Ue.value.trim()||!we.some(n=>Pn(n).some(t=>Xn(t).some(e=>Qi(t,e)!==null)))}H("present").onclick=()=>{an()&&vp(we,jn)};function In(){Ve.sync(),ph();const n=we.slice();bt&&(n[gi()]=bt.s);const t=bf(n),e=t[re-1],i=Cs(n[0])==="pd";let s=n[gi()],r=oe(s),a=r?.t.tooth,o=n.reduce((x,y)=>x+Pn(y).length*6,0),l=n.reduce((x,y)=>x+y.h.length,0);H("progress").innerHTML=(bt?"含草稿 <b>":"全口進度 <b>")+l+" / "+o+' 位點</b><div class="track"><div style="width:'+(o?l/o*100:0)+'%"></div></div>',H("quadrants").innerHTML=$i.map((x,y)=>'<button class="'+(re===y+1?"chosen":"")+'">'+x+" Q"+(y+1)+"</button>").join(""),Array.from(H("quadrants").children).forEach((x,y)=>x.onclick=()=>{an()&&(re=Ir=y+1,ii(),In())}),H("arch").textContent=re<3?"上顎":"下顎";const[c,u]=Ca==="pd"?Ra:[4,6];H("range1").textContent="0–"+(c-1),H("range2").textContent=c===u-1?c:c+"–"+(u-1),H("range3").textContent="≥"+u;const h=bt?.spans.at(-1),f=h&&(!r||r.j===h.j)?h:!r&&_i==="sample"&&!e.teeth[5].is_missing?{n:re*10+6,j:0}:null;mr==="check"&&sb(e,f?.n??a??e.h.at(-1)?.n??re*10+1,f?.j??r?.j??e.h.at(-1)?.j??0,r,!!bt),H("deepList").textContent=Ef(n),mr==="show"&&(mn==="pano"||jn.unavailable?rb(t,re,r,f,Ca,mn,rf(),jn.unavailable,c,u):jn.update(re,t,a,mn,Ca,rf()));const d=r?.gaps??[],g=r?d.length?[...new Set(d.map(x=>x.t.tooth+" "+vn[x.j]))].join("、")+"。說「跳到 "+d[0].t.tooth+"」回去報":r.wait?"說「繞回」切換至"+Ne(s)[r.leg+1].name:Qs(s)===0?"可先宣告缺牙，或直接報數":bt?.spans.length?"":r.order.map(x=>dn[r.j?2-x:x]).join(" → ")+(i?"　只報 PD":"　PD / AL")+" · 每面說完接「下一顆」":"";if(H("target").innerHTML=r?"<strong>"+a+"</strong><div><b>"+vn[r.j]+"</b><span>"+(bt&&!r.wait?"下一點 · ":"")+$i[_l(a)-1]+" · "+(d.length?"還有 "+d.length+" 面沒報":r.wait?"等待繞回":dn[r.j?2-r.p:r.p])+"</span>"+(g&&"<small>"+g+"</small>")+"</div>"+of()+'<div class="sp"></div><button id="info">'+(Qs(s)?"牙位詳情":"設定缺牙")+"</button>":'<b class="full">'+(ns()?"全口":"本象限")+"已完成 · 可補註"+(ns()?"":"或切換象限")+"</b>"+of(),H("way").textContent="報法："+jy(n),H("way").disabled=!!Qt,bt&&mr==="show"&&bt.spans.length){const x=document.querySelector("#magnify .readings b");x&&x.prepend("草稿 · ")}r&&(H("info").onclick=()=>{if(!an())return;if(Qs(s))return bu(je(Te(),a));bn("<h2>設定缺牙 · "+$i[re-1]+'</h2>選取缺牙牙位<div class="opts">'+bc(e).map(y=>'<button data-tooth="'+y.tooth+'" class="'+(y.is_missing?"solid":"")+'">'+y.tooth+"</button>").join("")+'</div><button id="save">套用</button>');let x=[...He.querySelectorAll(".opts button")];x.forEach(y=>y.onclick=()=>y.classList.toggle("solid")),H("save").onclick=()=>Ms(y=>x.forEach(D=>{const U=+D.dataset.tooth,F=D.classList.contains("solid");F!==je(y,U).is_missing&&Na(y,U,F)}))}),H("undo").disabled=H("undoChart").disabled=!Lr.length||!!Qt||!!Ue.value.trim(),H("back").disabled=!s.h.length,Da(),H("wrap").disabled=!wr(s),H("qname").textContent=$i[re-1]+" Q"+re;const v=x=>bc(e).map(x).join("");let m='<tr><th colspan="2">牙位 FDI</th>'+v(x=>'<th colspan="3" class="'+(x.tooth===a?"current":"")+'" data-i="'+x.tooth%10+'">'+x.tooth+(x.is_missing?" 缺牙":x.is_implant?" 植體":"")+"</th>")+"</tr>";const p=["pd",...i?["margin_mm"]:[],"al","bop"];e.teeth.some(x=>Xn(x).some(y=>y.pus!==null))&&p.push("pus");const M={margin_mm:"邊緣",pus:"溢膿"},S=(x,y,D,U)=>{const F=Kt(x,y)[D];if(U==="margin_mm")return F.pd===null?"–":dh(F);if(U==="bop"||U==="pus")return F[U]?"●":F[U]===!1?"−":"○";if(U==="al"&&x.is_implant&&!i){const X=Kt(je(s,x.tooth),y)[D].al;return X===null?"–":"("+X+")"}return F[U]??"–"};for(let x of[0,1]){m+='<tr><th rowspan="'+(p.length+1)+'">'+vn[x]+"</th><th>位點</th>"+v(()=>Ji(re,x).map(y=>"<th>"+dn[x?2-y:y]+"</th>").join(""))+"</tr>";for(let y of p)m+="<tr><th>"+(M[y]??y.toUpperCase())+"</th>"+v(D=>D.is_missing?'<td colspan="3">×</td>':Ji(re,x).map(U=>{const F=Kt(D,x)[U],X=y==="pd"||y==="al"?Oi(Kt(D,x),U):"",B=y!=="pd"||F.pd===null?"":F.pd>=Ra[1]?" critical":F.pd>=Ra[0]?" elevated":"";return'<td class="'+(r&&!r.wait&&D.tooth===a&&x===r.j&&U===r.p?"cursor":"")+'"><button class="'+((y==="bop"||y==="pus")&&F[y]?"red":F[y]!=null?"filled":"")+B+(X?' odd" title="請再確認：'+X:y==="al"&&D.is_implant&&!i?'" title="植體的第二個數字，不是 AL':"")+'" data-edit="'+[D.tooth,x,U,+(y==="bop")].join()+'">'+S(D,x,U,y)+"</button></td>"}).join(""))+"</tr>"}for(let x of cn)m+='<tr><th colspan="2">'+Ky(e,x)+"</th>"+v(y=>'<td colspan="3"><button data-i="'+y.tooth%10+'"'+Zy(y,x)+"</button></td>")+"</tr>";const _=H("grid"),A=_.scrollLeft;_.innerHTML="<table>"+m+"</table>";const E=_.querySelector("td.cursor");if(E&&(bt||!A||_.dataset.q!==String(re))){const x=E.getBoundingClientRect().left-_.getBoundingClientRect().left+_.scrollLeft;_.scrollLeft=x-_.clientWidth/2}else _.scrollLeft=A;_.dataset.q=String(re),H("grid").querySelectorAll("[data-i]").forEach(x=>x.onclick=()=>an()&&bu(je(Te(),re*10+ +x.dataset.i))),H("grid").querySelectorAll("[data-edit]").forEach(x=>x.onclick=()=>an()&&ob(...x.dataset.edit.split(",").map(Number))),H("qname").textContent+=bt?" · 未寫入":s.unchecked?" · 未核對":"",Za();const R=i?"三二三":"三四 三四 五六";let w={0:[re+"4、"+re+"8缺牙",R,"下一顆"],1:[R,"下一顆",i?"退縮一二一":"遠心出血","重來"],3:[re+"7動搖度二",re+"6根叉一"]};w=w[Qs(s)===2?1:Qs(s)],H("quick").innerHTML=w.map(x=>"<button>"+x+"</button>").join("");for(let x of H("quick").children)x.onclick=()=>{Qt||gn(Ue.value+" "+x.textContent)}}function of(){const n=bt?.spans.at(-1);if(!n)return"";const{n:t,j:e,p:i}=n,s=je(bt.s,t),r=Ni(s,e),a=r.some(l=>l.pd===null),o=bt.maybeTooth.find(l=>l.n===t&&l.j===e);return'<div class="got"><small>'+(a?"正在報 ":"剛報完 ")+t+" "+vn[e]+"</small><div>"+tl(bt.s,t,e).map(l=>{const c=Kt(s,e)[l];return'<b class="'+(Oi(r,l)?"odd ":"")+(o?.p===l?"maybe ":"")+(a&&l===i?"now":"")+'" title="'+dn[e?2-l:l]+'">'+xl(s,c)+(c.bop?'<i class="red">●</i>':"")+"</b>"}).join(" ")+"</div>"+(o?"<small>也可能是 "+o.tooth+" 號牙</small>":"")+"</div>"}function gn(n){Qt&&Ue.value===n.trim()||(Ue.value=n.trim(),hi())}function hi(){if(H("mic").setAttribute("aria-label",Qt?"停止報數":"開始語音"),H("pendingHint")?.remove(),ti.replaceChildren(),H("whole").hidden=!0,ee=null,bt=null,gr=!1,mh(),!Ue.value.trim()){Qt||Ui(!1),In();return}const n=(r,a="")=>{a&&a!=="aside"&&!/缺牙，請確認本組屬於|^本面尚差/.test(r)&&(gr=!0),ti.append(Object.assign(document.createElement("div"),{textContent:r,className:a}))};try{bt=ee=Ou(Te(),Ue.value),af();const r=$n(Te())===1?" 個數字":" 組";if(ee.s.h.length>Te().h.length){const a=oe(ee.s);a&&!a.wait&&a.left<3&&n("本面尚差 "+a.left+r+"，請確認有無漏報。","warn")}ee.warn.forEach(a=>n(a,"warn")),ee.early.length&&n(ee.early.join("、")+"還沒有深度就先記了，前面可能漏報，請核對。","warn");for(const{n:a,j:o,p:l}of ee.spans){const c=je(ee.s,a),u=Ni(c,o),h=Kt(c,o)[l],f=Oi(u,l);f&&n("請再確認 "+a+" "+vn[o]+dn[o?2-l:l]+" "+xl(c,h)+"："+f+"。沒錯就直接寫入。","warn")}$n(Te())===2&&ee.spans.some(({offset:a})=>/^1[0-9]/.test(ee.marked.slice(a,a+2)))&&n("請核對分組，兩位數請用 10/11 或「十、十一」。","warn")}catch(r){bt=r.prefix||null,af(),gr=!0,!Qt&&bt?.asks.length?ti.append(fS(bt,a=>{Ss.clear(),gn(a)})):n(Qt&&(bt?.tail?.length===1||bt?.asks.length&&!fm())?"等待下一碼…":r.message,"warn")}if(gl&&n("這段草稿是上次留下的，還沒確認，請核對後再寫入。","warn"),bt&&!bt.asks.length)for(const{n:r,j:a,p:o,tooth:l,text:c}of bt.maybeTooth){if(n(r+" "+vn[a]+dn[a?2-o:o]+" 先記成深度，也可能是 "+l+" 號牙。沒錯就直接寫入。","warn"),Qt)continue;const u=document.createElement("button");u.className="swap",u.textContent="改成 "+l+" 號牙",u.onclick=()=>{Ss.clear(),gn(c),Io()},ti.append(u)}bt?.aside.length&&n("放旁邊沒有記錄："+bt.aside.map(r=>"「"+r+"」").join("、"),"aside");const t=bt?.log.filter(r=>/^跳到 \d/.test(r))??[];if(t.length&&Is[Qe.value].fewWords&&n("離線語音聽到「"+t.join("、")+"」，請核對牙號。","warn"),ns()&&bt){const r=bt.spans.at(-1)?.n??oe(bt.s)?.t.tooth;r&&(re=_l(r))}In(),!Qt&&ee&&di.size&&n("語音曾修訂已完成的牙面，請先核對橘框。","warn"),!Qt&&bt?.broken.length&&n("橘框旁有聽不懂的話，可能少了一組，請先核對。","warn"),!Qt&&bt&&xn.size&&n("橘框內可能少了一碼，例如重複的數字只聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。","warn");const e=ee?ab(ee):[];if(e.length&&n("另外記了："+e.join("、")),ee?.late.length){const[r,a]=[ee.late[0],ee.late.at(-1)].map(o=>o.n+" "+vn[o.j]);n((r===a?r:r+"到 "+a)+"沒說過「下一顆」，可能漏了一面，請看一下牙號對不對。")}H("whole").hidden=!ee?.log.length,H("whole").lastElementChild.textContent=ee?.log.join("　")??"";let i=document.createElement("div");if(i.className="row",ti.append(i),ee?.log.length){let r=document.createElement("button");if(r.className="solid",r.textContent="確認寫入",r.disabled=!!Qt,r.onclick=()=>gh(),i.append(r),wr(ee.s)&&!Qt){const a=document.createElement("button");a.textContent="接續繞回",a.onclick=()=>gn(Ue.value+" 繞回 "),i.append(a)}}let s=document.createElement("button");s.textContent="取消",s.disabled=!!Qt,s.onclick=ii,i.append(s)}function ab({log:n,spans:t}){const e=new Set(t.map(i=>i.n+" "+vn[i.j]));return n.filter(i=>!/^\d\d [外內][近中遠] /.test(i)&&!/^(?:繞回|已對齊|先不繞回|跳到)/.test(i)&&!(/(?:出血|溢膿)$/.test(i)&&e.has(i.slice(0,5))))}Ue.oninput=()=>{Ve.from("typed"),hi()};Ue.onkeydown=n=>{n.key==="Enter"&&!n.isComposing&&hi()};H("send").onclick=hi;H("undo").onclick=H("undoChart").onclick=()=>{if(an()){let n=Lr.pop();if(!n)return;Ve.from("undo"),re=n.q,n.all?we=n.all:we[gi()]=n.s,ii(),In()}};H("wrap").onclick=()=>{an()&&gn("繞回")};H("back").onclick=()=>{an()&&gn("上一顆")};H("sample").onclick=()=>{if(!an())return;if(!Pn(Te()).length){bn("<h2>本象限全數缺牙</h2>請切換象限。");return}const n=Te(),t=$n(n)===1,e=t?"三二三":"三四 三四 五六",i=t?"四三四":"四五 三四 三三",s=oe(n);if(Ve.from("example"),!Qs(n)&&!n.teeth.some(r=>r.is_missing))gn(re+"4、"+re+"8缺牙 "+(ns()?e:e+"出血"));else if(!s)gn((Pn(n).at(-1)?.tooth??re+"7")+"動搖度二");else if(wr(n))gn("繞回 "+i);else if(s.wait)gn("跳到"+s.gaps[0].t.tooth+"號"+vn[s.gaps[0].j]);else{const r=Ne(n)[s.leg].faces,a=r.slice(r.findIndex(l=>l.t===s.t)).filter(l=>Kt(l.t,l.j).every(c=>c.pd===null)).length,o=s.j?i:e;gn([s.left<3?t?[...o].slice(-s.left).join(""):o.split(" ").slice(-s.left).join(" "):"",...Array(a).fill(o)].filter(Boolean).join(t?" ":" 下一顆 "))}};let qa;function mh(){clearInterval(qa),qa=null}function gh(n=!1){if(Qt||!ee||qa)return;if(!ee.log.length)return ii(),Ce("剛才沒有要記錄的內容");if(/其[餘余]未出血/.test(ee.source)&&Ki()){const e=()=>{if(Ki())return Ce("出血會晚幾秒出現，"+Ki()+" 秒後自動寫入");mh(),gh(n)};return qa=setInterval(e,250),e()}n&&Ve.byKey(),tm(n)&&em(ar()+"已寫入。")}function tm(n){const t=!!oe(Te())&&!oe(ee.s);return n&&(ee.s.unchecked=!0),Ir=null,Lo(ee.s),ze("saved"),t}const Eu=()=>{const n=hl(we,re);return n?"再按一下，從"+$i[n-1]+"開始":we.some(t=>dl(t).length)?"全口都量完了，請到「核對」點有出血的位置，再按「其餘未出血」":"全口都量完了"},em=n=>Ce(n+Eu()),lb=1e4;let So={},bo;function af(){const n=bt?.s.h.length??0;n>Te().h.length&&So[gi()]?.count!==n&&(So[gi()]={count:n,at:performance.now()})}const Ki=()=>So[gi()]?Math.max(0,Math.ceil((So[gi()].at+lb-performance.now())/1e3)):0;function Pa(){clearInterval(bo),bo=null}function Da(){const n=dl(Te()).length,t=!!Qt||!!Ue.value.trim();(t||!n)&&Pa(),H("rest").disabled=t||!n,H("rest").textContent=bo?"等 "+Ki()+" 秒再補，點一下取消":n?"其餘 "+n+" 點未出血":"其餘未出血"}function lf(){const n=structuredClone(Te()),t=Fy(n),e=ar();if(!t)return;Lo(n),ze("saved"),Ir=null;const i=e+"其餘 "+t+" 點記為未出血，可按復原。";if(H("restDone").textContent=i,!oe(n)&&hl(we,re))return em(i);oe(n)||(re=Oy(we,re)??re),In(),Ce(i)}H("rest").onclick=()=>{if(bo)return Pa(),Da();if(!an())return;if(Pr(),!Ki())return lf();const n=re;bo=setInterval(()=>{if(re!==n)Pa();else if(!Ki())return Pa(),lf();Da()},250),Da()};const Qe=H("asr"),nm=document.querySelector(".privacy"),cb=nm.textContent;location.protocol==="file:"&&(Qe.options[1].disabled=!0);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});function im(n){H("voice").classList.toggle("live",n),H("mic").setAttribute("aria-label",n?"停止報數":"開始語音"),n&&(is("read"),scrollTo(0,0),H("between").scrollTop=0)}function vl(){const n=Qe.value==="local";nm.textContent=n?"只聽得懂 0–9 和六個口令，「暫停」「確認」請用按鍵 · 限模擬資料":cb,H("speak").textContent=n&&!Is.local.ready()?"點麥克風載入離線包（約 50 MB）":"點擊麥克風開始報數"}try{location.protocol!=="file:"&&localStorage.getItem("perio.engine")==="local"&&(Qe.value="local",vl())}catch{}document.documentElement.hasAttribute("data-local-only")&&(Qe.options[0].disabled=!0,Qe.value="local",vl());Qe.onchange=()=>{try{localStorage.setItem("perio.engine",Qe.value)}catch{}vl()};let Ya=!0,Tu=!1;try{Ya=localStorage.getItem("perio.practice")!=="off"}catch{}for(const n of["三四五五二二","五五三四一一"])H("readingText").append(Object.assign(document.createElement("span"),{textContent:n}));function Ui(n){Tu=n,H("reading").hidden=!Ya||!Tu,H("readingOn").hidden=Ya}function sm(n){Ya=n;try{localStorage.setItem("perio.practice",n?"on":"off")}catch{}Ui(n||Tu)}H("readingOff").onclick=()=>sm(!1);H("readingOn").onclick=()=>sm(!0);Ui(!1);function ub(n,t,e){if(!bt)return;const i=[...xn].join(),s=[...bt.source.matchAll(/[0-9]/g)].map(a=>a.index),r=s.length-Qr(n);xn=new Set(e);for(const a of t){const o=bt.spans.find(({offset:c})=>s[r+a]>=c&&s[r+a]<c+$n(bt.s)),l=o&&o.n+"-"+o.j;bt.loose.includes(l)&&xn.add(l)}[...xn].join()!==i&&Za()}const Ce=n=>H("speak").textContent=n;let ys=new Set,_r=[],rm=0,wu;function om(){Ja.clear(),ys=new Set(rh(bt)),im(!0),wu=navigator.wakeLock?.request("screen").catch(()=>{})}function am(){_r.forEach(clearTimeout),eh(),Qt=null,H("nextFace").hidden=H("hold").hidden=!0,rm=performance.now(),Qe.disabled=Ue.disabled=H("mic").disabled=!1,im(!1),H("status").textContent="● 待命中",wu?.then(n=>n?.release()),wu=null}const hb=300,lm=2500,db=5e3;function Au(n,t=lm){_r.forEach(clearTimeout),_r=[hb,fr.unsaid,fr.odd,fr.short].map(e=>setTimeout(()=>{if(!Qt)return;const i=[...new Set(rh(bt))].filter(r=>!ys.has(r));i.forEach(r=>ys.add(r)),i.length&&ze("face",i.length);const s=Uy(bt,e);s&&(ys.has(s.id)||(ys.add(s.id),ze(s.tone),hi()),H("suspect").textContent=s.text)},e)),n&&_r.push(setTimeout(n,t))}function Io(){ti.childElementCount&&requestAnimationFrame(()=>{H("between").scrollTop=0,ti.scrollIntoView({block:"nearest"})})}function Ru(n){const t=H("broken");if(t.hidden=!n,t.replaceChildren(),!n)return;const e=bt?.spans.at(-1),i=bt&&oe(bt.s);for(const[s,r]of[["b","語音中斷："+n],["span",(e?"最後收到 "+e.n+" "+vn[e.j]+"第 "+(e.step+1)+($n(Te())===1?" 個數字。":" 組。"):"這次還沒有收到數字。")+(i&&!i.wait?"請從 "+i.t.tooth+" "+vn[i.j]+dn[i.j?2-i.p:i.p]+"繼續。":"")]])t.append(Object.assign(document.createElement(s),{textContent:r}))}async function fb(n){const t=H("mic");t.disabled=Qe.disabled=!0,Ce("正在載入中文模型…");try{await n.load(),Ce("離線模型就緒，再點一次開始報數"),ze("saved")}catch{Ui(!1),Ce("模型載入失敗，請確認網路與裝置空間"),ze("count")}finally{Qe.disabled=t.disabled=!1}}function ri(n,t=[]){const e=H("talk");if(e.hidden=!n,e.replaceChildren(),!n)return;e.append(Object.assign(document.createElement("b"),{textContent:n}));const i=document.createElement("div");i.className="row";for(const[s,r]of t){const a=document.createElement("button");a.textContent=s,a.onclick=r,i.append(a)}t.length&&e.append(i),H("between").scrollTop=0}const yc=()=>[...di,...xn],Ti=async(n,t="side")=>{const e=await so(uh(n),{local:Is[Qe.value].fewWords});return e||ze(t),e};let La;const cf=(n,{fewWords:t})=>t?n.map(Dr).join("、")+" 還沒報，缺牙請停下來點一下":PS(n),uf=n=>n.replace("，或點下面。","，或停下來點選。"),jr=n=>new Promise(t=>setTimeout(t,n)),pb=500,hf=250,ds=1e4,mb=Xa*6e4;async function cm(){const n=Is[Qe.value],t=H("mic");if(t.disabled||Ve.isAsking())return;if(clearTimeout(La),Ci(),Pr(),SS(),is("read"),Ru(),ri(),!n.available()){Ce("瀏覽器不支援語音，請使用文字或範例"),ze("count");return}if(Ui(!0),!n.ready())return fb(n);const e=Ue.value;if(!e.trim()){const O=Ny(we,re,{picked:Ir,fewWords:n.fewWords});O!==re&&(re=O,ii(),Ui(!0))}let i=ky(Te(),e,ee),s=i?e+" 繞回":e,r=e,a=new Set(xn),o="",l="",c=!1,u=!1,h=!1,f,d=null,g=null,v=!1,m=!1,p=!1,M=!1,S="",_=null,A=!1,E=-ds,R="",w="",x="",y=new Map,D=-ds,U=Date.now(),F=null,X=null,B;function I(){U=Date.now(),clearTimeout(X),X=setTimeout(()=>{F=U,Qt.stop()},mb)}Qe.disabled=Ue.disabled=t.disabled=!0,Qt={stop:()=>u=!0},ph(),gn(s),hi(),Ce("正在啟動麥克風…");const W=()=>n.fewWords?"離線報數中，再點一次停止":"聆聽中。報完一側會唸摘要，說「確認」就寫入";function z(O){m=O,_r.forEach(clearTimeout),Ta(O),(O||!p)&&ze(O?"rest":"ready"),O?(ri(p?"暫停中，麥克風已關。按「繼續」再報":"暫停中，說什麼都不記。說「繼續」再報",[["繼續",Ot]]),Ce("暫停中")):(K(),Ce(W())),H("hold").textContent=O?"繼續":"暫停",H("status").textContent=O?p?"● 麥克風已關":"● 暫停中":"● 聆聽中",Za()}function K(){v?ri(mc(bt,n.fewWords),[["清掉",()=>Tt("cancel")],["留著",()=>Tt("continue")]]):d&&ee&&d.key===Wr(ee)?ri(d.text,[["確認寫入",()=>Tt("tap")],["取消",()=>Tt("cancel")]]):bt?.asks[0]?.forgotten&&D>0?ri(uf(bt.asks[0].note)):ri(R)}function nt({word:O,last:at,dropped:ct}){if(h||M||m||(c=!0,I(),w=O,x=IS(O,v,ct),Ce(x),!at)||(R=et()+(ct?"後面的「"+ct+"」沒有記，是數字請再報一次。":""),K(),performance.now()-(y.get(O)??-ds)<ds))return;const C=()=>y.set(O,performance.now());if(ja(bt))return C(),ze("count");Au(()=>{C(),Tt("guarded")},fr.unsaid)}const et=()=>US(w,v,/^(?:繞回)?$/.test(Ue.value.trim())?"none":ee?.log.length?dm(!1)==="confirm"?io(Zi):"button":"no");function ft(O,at){const ct=[l,O.trim()].filter(Boolean).join(" "),C=o!==ct,b=n.fewWords?{text:ct,resting:!1,order:null,during:""}:yu(ct,v);o=ct,ct&&(c=!0,Ve.from(Qe.value));const G=i?b.text.replace(Lm,""):b.text;if(gn(s+" "+G),ub(G,at,a),!M&&(b.resting!==m&&z(b.resting),b.order?B??=setTimeout(()=>Tt(),pb):(clearTimeout(B),B=null),!!C)){if(m){TS(b.during)&&performance.now()-E>ds&&gt();return}I(),x&&Ce(W()),R=x="",(d||v||!H("talk").hidden)&&K(),dt(b.order)}}function dt(O){const at=bt?.asks[0]?.forgotten;Au(O?null:()=>Tt(at?"forgotten":"side"),at?fr.unsaid:Kp(ee,g)?db:lm)}async function gt(){if(E=performance.now(),M=!0,await f.hold(),h)return;const O=Ct();if(O.resting&&(l="暫停",ze("count"),await jr(600),h||await so("還在暫停",{local:n.fewWords}),await jr(hf)),!h){if(M=!1,_){const at=_;return _=null,Tt(at)}if(A)return A=!1,ae();O.resting||z(!1),vt()}}async function Tt(O){if(h||!f||Ve.isAsking())return;if(M){!["side","forgotten"].includes(O)&&!p&&(_=O,Ci());return}if(O==="side"&&!mt())return;if(O==="forgotten"){if(performance.now()-D<ds)return;D=performance.now()}M=!0,_r.forEach(clearTimeout),clearTimeout(B),B=null;const at=n.fewWords&&["side","forgotten","guarded"].includes(O),ct=o;if(await f.hold(at),h)return;if(at&&o!==ct&&!_)return Q();H("status").textContent="● 麥克風先停",Ta(!0);const C=Ct();if(C.resting&&!m)l="暫停";else{for(_=O==="side"||O==="forgotten"?C.order??O:O??C.order;_;){const b=_;_=null;const G=await Xt(b);if(h)return;if(G)return S=ar()+"已寫入。",Qt.stop()}l=$p(l)}if(m=!1,H("hold").textContent="暫停",Ta(!1),await jr(hf),!h){if(M=!1,K(),A)return A=!1,ae();vt()}}function Q(){if(Ct(),$(),R=x="",M=!1,K(),Ce(W()),A)return A=!1,ae();f.release(!0),dt()}function $(){const O=bt&&oe(bt.s);if(O&&!O.wait&&(O.left<3||bt.tail))for(const at of[a,xn])at.add(O.t.tooth+"-"+O.j);Za()}const mt=()=>Zd(ee)&&d?.key!==Wr(ee);function Ct(){const O=n.fewWords?{text:o,resting:!1,order:null,after:""}:yu(o,v);return s=r=Ue.value,i=!1,a=new Set(xn),l=O.after,o="",O}function vt(){f.release(),l&&ft("",[])}async function Xt(O){if(O==="cancel")await he();else{if(O==="confirm")return zt();if(O==="tap")return zt(!0);if(O==="continue"){if(!v)return!1;v=!1,g=null,ee&&await N()}else O==="forgotten"?await Zt():O==="guarded"?(await Ti(et(),"count"),!h&&!v&&mt()&&await N()):mt()&&await N()}return!1}async function Zt(){const O=bt?.asks[0]?.forgotten;O&&(Ce(uf(bt.asks[0].note)),await Ti(cf(O,n),"count"))}async function N(){const O=Wr(ee),at=Aa(Te(),ee,ar(),yc(),g),ct=n.fewWords?oe(ee.s)?"接內側請說返回。":"請按一下停止。":"確認嗎？";d={key:O,text:Aa(Te(),ee,ar(),yc()).text},Ce(jp(n.fewWords)?"正在唸摘要，麥克風先停":d.text),K(),!(!await Ti(at.text+ct)||!d)&&(g=at,d.heard=at.clear&&!DS(ee)&&!gl)}async function he(){if(/^(?:繞回)?$/.test(Ue.value.trim()))return Ti("沒有還沒寫入的內容。","count");if(!v)return v=!0,d=null,K(),Ti(mc(bt,n.fewWords),"count");v=!1,d=g=null,ii(),Vt(),await Ti("清掉了，"+LS(bt?.s??Te())+"。","side")}async function zt(O){if(v)return await Ti(mc(bt,n.fewWords),"count"),!1;if(!ee){const b=ja(bt)?.text,G=b?"還不能寫入。"+b:"沒有還沒寫入的內容。";return Ce(G),await Ti(G,"count"),!1}if(d?.key!==Wr(ee))return await N(),!1;for(;/其[餘余]未出血/.test(ee.source)&&Ki();)if(Ce("出血會晚幾秒出現，"+Ki()+" 秒後寫入"),await jr(250),h||!ee)return!1;const at=!O&&!d.heard,ct=ee.log.length>0,C=ct&&tm(at);return ct||ii(),d=g=null,C?!0:(Vt(),await jr(400),!1)}function Vt(){R=x="",i=wr(Te()),r="",s=i?"繞回":"",a=new Set,Ja.clear(),gn(s),hi(),ys=new Set(rh(bt))}async function Ot(){if(!(h||!f))return p?(z(!1),p=M=!1,vt()):m?Tt("continue"):M?(A=!0,Ci()):ae()}async function ae(){M=p=!0,clearTimeout(B),B=null,await f.hold(),!h&&(Ct(),z(!0))}function Lt(O,at){if(h)return;h=!0,clearTimeout(B),clearTimeout(X),Ci();const ct=d?.key;am(),H("hold").textContent="暫停",Ue.value.trim()===s.trim()&&(Ue.value=r),hi(),ri();const C=!Ue.value.trim();if(at?(Ru(O),ze("alarm")):(!S||!C)&&ze(Ip({said:c,draft:ee,doubt:gr})),at||Io(),S&&C&&!at)return Ui(!1),Ce(S+Eu()),Ti(S+Eu(),"end");if(Ce(O||(c?n.fewWords?"請逐點核對離線辨識結果":"請核對後寫入":"沒有收到語音，請重試或改用文字。")),F)return Ve.lastUsed(F),Ce("超過 "+Xa+" 分鐘沒有報數，已停止收音");const b=bt?.asks[0]?.forgotten;if(!at&&b&&performance.now()-D>ds&&(La=setTimeout(()=>so(cf(b,n),{local:n.fewWords}),600)),!at&&Zd(ee)&&ct!==Wr(ee)){const{text:G}=Aa(Te(),ee,ar(),yc());ri(G),La=setTimeout(()=>so(uh(G),{local:n.fewWords}),600)}}try{if(f=await n.start({text:ft,guarded:nt,trims:()=>$n(Te())===2,ended:O=>Lt(O),broken:O=>Lt(O,!0),resting:()=>m,paused(O){!c&&/Android/i.test(navigator.userAgent)&&eh(),!m&&(O||ze("lost"),H("status").textContent="● 接回中",Ce("語音停了一下，請等提示音再繼續"),$())},resumed(){m||(ze(Hd(i&&!o)),H("status").textContent="● 聆聽中",Ce(R&&x||(v?n.fewWords?"請按「清掉」或「留著」":"再說一次「取消」就清掉，說「繼續」留著":d?n.fewWords?"接內側請說「返回」，或點一下停止":"說「確認」寫入，要改直接說":"請繼續報數")))},capture:yp}),h)return;if(Qt={stop(){t.disabled=!0,Ci(),Ce("正在處理剩餘語音…"),H("nextFace").hidden=H("hold").hidden=!0,f.stop()},mark:f.mark,hold:Ot},u)return Qt.stop();t.disabled=!1,om(),I(),H("nextFace").hidden=!Qt.mark,H("hold").hidden=!1,H("status").textContent="● 聆聽中",Ce(W()),ze(Hd(i))}catch{Lt("無法啟動語音，請確認麥克風權限",!0)}}H("hold").onclick=()=>Qt?.hold?.();H("mic").onclick=()=>Qt?Qt.stop():cm();const um=(n,t)=>{try{const e=JSON.parse(localStorage.getItem(n));if(e?.key)return e}catch{}return t};let Zi=um("perio.key",Vy),ro=um("perio.next",Gy),df=-1e3,ff=-1e3,Cu=!0;function hm(){const n=performance.now();!Qt?.mark||n-ff<400||(ff=n,Qt.mark())}H("nextFace").onclick=hm;const Pu=()=>H("handsfree").textContent="按鍵與提示音（"+io(Zi)+"，聲音"+(Vp()?"關":"開")+"）";Pu();const dm=n=>Hy({recording:n,typed:Ue.value,state:Te(),draft:ee,live:bt,doubt:gr||!!(di.size||xn.size||bt?.broken.length),fewWords:Is[Qe.value].fewWords,more:hl(we,re)});function gb(){const n=performance.now();if(n-df<400)return;df=n;const t=dm(!!Qt);if(t==="stop")return Qt.stop();if(t==="start")return cm();if(t==="confirm")return n-rm<700||gh(!0);if(ze("count"),is("read"),t==="full")return Ce("全口都量完了");Ce("還有提醒要看，請核對後點確認寫入"),Io()}addEventListener("pointerdown",()=>Cu=!0,!0);addEventListener("keydown",n=>{if(Ve.guardKey(n))return;if(n.key==="Tab"&&(Cu=!1),He.open&&"deletes"in He.dataset&&pr(Zi,n)){n.preventDefault(),n.stopPropagation(),Ka=!0;return}const t=!!Qt?.mark&&pr(ro,n);if(!(t||pr(Zi,n))||H("patient").open)return;const e=document.activeElement;if(!(e?.matches("input:not([type=checkbox])")&&/^(.|Enter)$/.test(n.key))&&!(!Cu&&e?.matches("button,a,select,input"))&&!(He.open&&!H("redo"))&&(n.preventDefault(),n.stopPropagation(),Ka=!0,!n.repeat)){if(t)return hm();if(He.open)return H("redo").disabled||H("redo").click();gb()}},!0);let Ka=!1;addEventListener("keyup",n=>{Ka&&(pr(Zi,n)||pr(ro,n))&&n.preventDefault(),Ka=!1},!0);H("handsfree").onclick=()=>{if(Qt)return;bn('<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p>離線語音沒聽到「下一顆」時，可以在報數中按第二個鍵，或點畫面上的「下一顆」，效果和用說的一樣。</p><div class="row"><b id="nextNow"></b><button id="learnNext">換第二個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="voiceOn" /> 走完一側唸出摘要</label><p>唸的時候麥克風會先停，唸完響一聲再繼續收。關掉後摘要只顯示在畫面上，說「確認」寫入的象限會標「未核對」。</p><button id="tryVoice">▷ 試聽摘要的聲音</button><p id="voiceNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>');const n=()=>{H("keyNow").textContent="目前是 "+io(Zi),H("nextNow").textContent="「下一顆」是 "+io(ro)};n();let t;const e=i=>{t?.(),H("learnNote").textContent="請踩踏板，或按一下要用的鍵";const s=a=>{if(!He.open||!H("learn")||a.key==="Escape")return r();if(!Np(a))return;if(a.preventDefault(),a.stopPropagation(),addEventListener("keyup",l=>l.preventDefault(),{capture:!0,once:!0}),pr(i?Zi:ro,a)){H("learnNote").textContent="兩個鍵不能一樣，請換一個";return}const o={key:a.key||a.code,code:a.code||""};i?ro=o:Zi=o;try{localStorage.setItem(i?"perio.next":"perio.key",JSON.stringify(o))}catch{}r(),n(),Pu(),H("learnNote").textContent="已改成 "+io(o)},r=t=()=>{removeEventListener("keydown",s,!0),H("learnNote")&&(H("learnNote").textContent="")};addEventListener("keydown",s,!0)};H("learn").onclick=()=>e(!1),H("learnNext").onclick=()=>e(!0),H("voiceOn").checked=!Yd(),H("voiceOn").onchange=()=>yS(!H("voiceOn").checked),H("tryVoice").onclick=async()=>{const i=await so("右上外側 8 顆，出血 3 點。確認嗎？",{local:Is[Qe.value].fewWords});H("voiceNote")&&(H("voiceNote").textContent=i?"":Yd()?"摘要的聲音已關掉":"這台裝置沒有可用的中文聲音，摘要只會顯示在畫面上")},H("soundOn").checked=!Vp(),H("soundOn").onchange=()=>{xS(!H("soundOn").checked),Pu()};for(const[i,{name:s}]of Object.entries(lh)){const r=document.createElement("button");r.textContent="▷ "+s,r.onclick=()=>ze(i,1,!0),H("tones").append(r)}};H("scales").onclick=()=>{an()&&tS(bn,we,n=>{Lr.push({q:re,all:we}),we=n,He.close(),ii()})};H("way").onclick=()=>{an()&&Xy(bn,we,n=>{Lr.push({q:re,all:we}),we=n,ns()&&(re=_l(oe(we[0])?.t.tooth??re*10)),He.close(),ii()})};H("restNormal").onclick=()=>{an()&&eS(bn,Te(),n=>{He.close(),Lo(n)})};H("export").onclick=()=>{if(an()){bn("<h2>匯出全口 JSON</h2>"+wf(we)+'<div id="unchecked"></div><p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。'+Sm(we).join("")+"要保留請用完整版。</p>"+Ve.examHtml()+'<p class="auditNote">檢查日期、術前術後和修改紀錄只會放進完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>'),_h(),Ve.wireExam();for(let n of["std","full"])H(n).onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n==="std"?ym(we):Ve.file(),null,2)],{type:"application/json"}));const e=n==="std"?"PerioVoice-std.json":Ve.fileName();t.download=_i==="sample"?e.replace("-","-sample-"):e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),He.close()}}};H("help").onclick=()=>bn("<h2>操作指南 · SOP v3.0</h2><p>上面三個分頁：「報數」只留牙位、剛收到的數字和麥克風。「核對」放紀錄表、判讀表和紀錄管理。「說明」放圖和患者展示。引擎、報法、打字和範例在「報數」下面的「更多」。</p><p>用瀏覽器語音時，報完一側停一下，程式會唸摘要，例如「右上外側 8 顆，出血 6 點，兩處要看」。唸的時候麥克風先停，唸完響一聲再繼續收。說「確認」才寫入，然後自動接到內側。要改就直接說，改完只再唸有變動的地方。少見的數值超過兩處，或有沒聽懂的話，用說的確認會標「未核對」，有空再看畫面。說「取消」會再問一次。說「暫停」以後說什麼都不記，說「繼續」再接著報。忘了說「繼續」就報數，會聽到「還在暫停」。暫停時瀏覽器語音仍在聽，麥克風旁的「暫停」按鈕才會真的關掉麥克風。離線語音聽到「確認」「取消」「暫停」「繼續」不會照做，只會提醒按哪裡，請用按鍵。</p><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面，先打開最深的那顆。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。「核對」裡的象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。紀錄表的報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。紫色虛框是少見的數值，請再確認一次，不會擋下寫入。PD 的橘字和紅字是深度，門檻和判讀表一樣。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。草稿和紀錄會自動存在這台裝置，關掉再開可以接著做，太久沒用會自動清除，時間在「紀錄管理」可以改。超過 30 分鐘沒用，會先問是不是同一位。「修改紀錄」列出每次改了什麼，「前後比較」對照兩次檢查。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線語音首次需連線載入約 50 MB，只聽得懂 0–9 和六個口令：「下一顆」「出血」「重來」「返回」（就是繞回）「前往一六」（就是跳到 16）「跳過」。每面說完請接「下一顆」，數量不對會響低音，說「重來」再把那一面報一次就好。沒有出血不要用說的，可能聽成出血，最後按「其餘未出血」。10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」，量到一半才發現也可以說「一二缺牙」。每點先 PD 後 AL，每面三組。每面說完接「下一顆」，數量不對時會停在那一顆，不會往後錯。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。「一一外側遠心改四四」只改一點。「跳到一六」先報別顆，「跳過」留白，「從一三重報」清掉 13 之後的同一側再報。表格任何一格都可以直接點來填。空著的牙面會在換邊時列出來。智齒缺牙忘了先說就「繞回」時，程式會問，說「一八缺牙」就從 17 內側接著報。</p><p>「三六植體」標成植體，第二個數字照存但不當成 AL。「一六外側根叉二」記下入口。「一六內側遠心溢膿」和出血分開記。</p><p>「報法」按鈕可以改成全顎路線，或每點只報 PD。只報 PD 時一面三個數字，有退縮再說「退縮一二一」或「正中退縮二」，牙齦蓋過牙冠說「蓋過三三三」，AL 由程式算。沒報邊緣時 AL 留空。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。「三四出血」是剛報的那一點，若也可能是量過的牙號會標橘框。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>");const fm=()=>!!bt?.asks.length&&(!Qt||ys.has(ja(bt).id));function Za(){const n=bt?.spans||[],t=[...new Set(n.map(l=>l.n+"-"+l.j))];H("stream").hidden=!bt,H("faces").replaceChildren();const e=Qt&&bt?.aside.at(-1);if(H("setAside").hidden=!e,H("setAside").textContent=e?"沒有記錄：「"+e+"」":"",!bt)return;const i=oe(bt.s),s=n.at(-1),r=s&&!s.done,a=$n(bt.s)===1;H("streamLabel").textContent="即時草稿 · "+t.length+" 面 · "+(Qt?"辨識中":"點牙位核對"),_b(bt),H("suspect").textContent=bt.tail?"核對 "+(s?.n??i?.t.tooth??"")+" 附近":r?"尚差 "+(2-s.step)+(a?" 個數字":" 組"):bt.warn.length?"請看下方提醒":a?"PD":"PD / AL",fm()&&(H("suspect").textContent=Lp(bt.asks[0])+(Qt?"停止後":"")+"待確認"),Qt&&s&&fy(t.filter(l=>!Ja.has(l)||l===t.at(-1))),Qt&&t.forEach(l=>Ja.add(l));let o=!1;for(const l of t){const[c,u]=l.split("-").map(Number),h=document.createElement("button"),f=je(bt.s,c),d=tl(bt.s,c,u),g=Ni(f,u),v=g.map(M=>M.pd+"/"+M.al).join(" ");Qt&&g.every(M=>M.pd!=null)&&(Ss.has(l)&&Ss.get(l)!==v&&di.add(l),Ss.set(l,v));const m=xn.has(l)||bt.broken.includes(l);(di.has(l)||m)&&(h.className="revised",H("suspect").textContent=m?"可能漏碼，請核對橘框":"辨識有變動，請核對橘框");const p=bt.maybeTooth.find(M=>M.n===c&&M.j===u);p&&h.classList.add("revised"),g.some((M,S)=>Oi(g,S))&&(h.classList.add("odd"),o=!0),h.innerHTML="<b>"+c+" "+vn[u]+"</b><small>"+[d[0],d[2]].map(M=>dn[u?2-M:M][0]).join(" → ")+"</small><span>"+d.map(M=>xl(f,Kt(f,u)[M])+(g[M].bop?"●":"")).join("　")+"</span>"+(p?"<small>也可能是 "+p.tooth+" 號牙</small>":""),h.dataset.tooth=c,h.disabled=!!Qt,h.onclick=()=>pm(c,u),H("faces").append(h)}o&&!bt.tail&&!bt.asks.length&&!di.size&&!xn.size&&(H("suspect").textContent="數值少見，請再確認紫框"),H("faces").scrollLeft=H("faces").scrollWidth}let ma=null;function _b({loose:n,s:t}){ma===null&&n.length>1&&!ao(t)?ma=n[1]:n.length>2&&(ma="");const e=n.length===2&&n[1]===ma&&!ao(t);H("nextHint").hidden=!e}let Ja=new Set,di=new Set,xn=new Set,Ss=new Map;function pm(n,t){const e=bt.spans.filter(g=>g.n===n&&g.j===t);if(!e.length||e[0].step!==0)return bn("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");const i=e[0].offset,s=$n(bt.s),r=s===1?"三個數字，例如 323":"三組，例如 34 34 56",a=e.length*s+(s===2&&e.at(-1).offset+2===bt.source.length-1&&/^[0-9]$/.test(bt.tail)?1:0),o=je(bt.s,n),l=tl(bt.s,n,t).map(g=>xl(o,Kt(o,t)[g])).join("　");bn("<h2>"+n+" "+vn[t]+" · 單面核對</h2><p>目前 "+l+'</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">'+[1,2,3,4,5,6,7,8].map(g=>"<option "+(g===a?"selected":"")+">"+g+"</option>").join("")+'</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報'+r+'" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>');const c=my(n+"-"+t);c&&(H("clip").textContent="約略片段 · 依辨識時間定位",H("clip").append(c)),H("consume").onchange=()=>{H("range").textContent="從 "+bt.source.slice(i,i+ +H("consume").value)+" 開始取代"},H("consume").onchange(),H("fix").oninput=()=>Ve.from("typed"),H("replace").onclick=()=>{try{const g=sg(bt,n,t,H("fix").value,+H("consume").value);di.delete(n+"-"+t),xn.delete(n+"-"+t),Ss.delete(n+"-"+t),He.close(),gn(g)}catch(g){H("issue").textContent=g.message}};let u,h,f=!1;function d(g){u=null,!f&&(H("redo").disabled=!1,H("redo").textContent="重錄這一面",H("replace").disabled=!1,H("fix").disabled=!1,g&&(H("issue").textContent=g))}He.onclose=()=>{f=!0,u?.stop(),c?.pause(),He.onclose=null},H("redo").onclick=async()=>{if(u){u.stop();return}c?.pause(),H("issue").textContent="",h=!1,H("redo").textContent="停止",H("replace").disabled=!0,H("fix").disabled=!0;const g=(m,p=[])=>{f||(Ve.from(Qe.value),H("fix").value=m,H("issue").textContent=p.length?"有一碼拖得較長，可能是重複的數字少聽到一次，請核對。":"")};Pr();const v=Is[Qe.value];try{if(H("redo").disabled=!0,!v.available())throw Error();if(v.ready()||await v.load(),f)return;const m=await v.start({text:g,guarded({word:p}){f||(H("issue").textContent="「"+p+"」離線要用按鍵。報完請按停止，再按「更新草稿」。")},ended:d,broken(p){f||ze("alarm"),h=!0,d("語音中斷："+p)},paused(p){p||ze("lost"),f||(H("issue").textContent="語音停了一下，請等提示音")},resumed(){ze("ready"),f||(H("issue").textContent="已接回，請繼續")}});if(h)return;if(u=m,f)return u.stop();H("redo").disabled=!1,ze("ready")}catch{f||(H("redo").disabled=!1),d("無法啟動重錄，請手動修正")}}}H("simulate").onclick=()=>{if(!an())return;const n=oe(Te()),t=$n(Te())===1;if(!n||n.wait){bn("<h2>請先繞回或切換象限</h2>");return}let e=["三四","三四","五六出血","二三","三三","四五","六七","二三","三四"].slice(0,Ne(Te())[n.leg].faces.flatMap(a=>Kt(a.t,a.j)).filter(a=>a.pd===null).length);t&&(e=e.map((a,o)=>a[0]+(o%3===2?a.slice(2):"")));let i=0;const s=()=>{clearInterval(r),am(),vl(),hi(),ze(Ip({said:!0,draft:ee,doubt:gr})),Io()};Pr(),Ci(),ri(),Ui(!1),Qt={stop:s},ph(),om(),Qe.disabled=Ue.disabled=!0,H("status").textContent="示範中",Ce("模擬報數 · 點麥克風停止"),Ve.from("example");const r=setInterval(()=>{i++,gn(e.slice(0,i).map((a,o)=>a+(t?o%3===2?" ":"":" ")).join("")),Au(),i===e.length&&s()},650)};const _i=location.pathname.split("/").pop().split(".")[0];_i==="sample"&&(we=_g(),document.querySelector("h1").textContent="模擬測資",H("testLink").textContent="新紀錄",H("testLink").href="./",vg(),H("modes").firstElementChild.textContent="語音自測");location.protocol==="file:"&&(H("testLink").hidden=!0);let pf;const Ve=uS({save:_i!=="sample"&&_i!=="patient"&&location.protocol!=="file:",read:()=>({all:we,q:re,text:Ue.value,flagged:di,missed:xn,busy:!!Qt}),load:vb,dialog:bn,idle:an,jump:_h,importFile:Mb,exportFile:()=>H("export").click(),refuse(){Pr(),ze("count")}});function xb(){H("unchecked").replaceChildren(...By(we).map(n=>{const t=document.createElement("div"),e=document.createElement("button"),i=document.createElement("button");return t.className="row warn",e.textContent="去看",e.dataset.jump=n.q||1,i.textContent="已核對",i.onclick=()=>{const s=re;ns()||(re=n.q),Lo({...structuredClone(Te()),unchecked:!1}),re=s,In(),_h()},t.append((n.q?$i[n.q-1]:"全口")+"還沒核對",e,i),t}))}function _h(){H("unchecked")&&xb(),He.querySelectorAll("[data-jump]").forEach(n=>n.onclick=()=>{re=Ir=+n.dataset.jump,He.close(),In(),is("check")})}function vb({all:n,q:t,draft:e}){Qt?.stop(),we=n,re=t,Lr=[],So={},Ir=null,H("patient").open&&H("patient").close(),He.close(),ii(),e&&(di=new Set(e.flagged),xn=new Set(e.missed),Ue.value=e.text,gl=!0,hi(),Io())}function Mb(){bn('<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>');const n=H("recordFile");n.onchange=async()=>{const t=n.files[0];if(H("candidate").replaceChildren(),H("loadError").textContent="",!!t)try{const e=await Hp(t);if(!n.isConnected||n.files[0]!==t)return;const i=nl(e.all,we[0].route),s=Yr(i);H("candidate").innerHTML="<p>已測 "+s.done+" / "+s.total+" 點，缺牙 "+s.missing+" 顆，BOP 已記 "+s.checked+" 點。檢查日期"+(e.exam.date?" "+e.exam.date:"未記")+"，"+sh(e.exam.stage)+"。</p>"+Qy(i)+(e.history?"":'<p class="warn">檔案裡的修改紀錄讀不出來，不會匯入。</p>')+'<p>匯入會取代這份紀錄、修改紀錄與復原歷史。要留著這份，請先到紀錄管理按「下一位，另開一份」。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';for(const r of i)r.unchecked=!ps(r);H("acceptFile").onclick=()=>Ve.take({...e,all:i})}catch(e){n.isConnected&&n.files[0]===t&&(H("loadError").textContent=e.message)}}}if(_i!=="sample"&&_i!=="patient"){H("recordBar").hidden=H("records").hidden=H("saved").hidden=!1,H("manage").onclick=Ve.manage,H("wipe").onclick=Ve.clearDialog;for(const[n,t]of[["changesNow",Ve.historyDialog],["compareNow",Ve.compareDialog]])H(n).onclick=()=>an()&&t()}Ve.start();window.addEventListener("beforeunload",n=>{Ve.atRisk({busy:!!Qt,text:Ue.value})&&(n.preventDefault(),n.returnValue=!0)});const mm=location.hash.slice(1)||_i,Qa=[...H("views").children];(Qa.find(n=>n.dataset.view===mm)||Qa.find(n=>n.dataset.view==="pano")).click();window.addEventListener("hashchange",()=>{const n=Qa.find(t=>t.dataset.view===location.hash.slice(1));n&&(n.click(),is("show"))});(Qa.some(n=>n.dataset.view===mm)||["sample","patient"].includes(_i))&&is("show");_i==="patient"&&vp(ly(),jn,!0);
